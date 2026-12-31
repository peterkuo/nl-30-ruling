'use strict';

const el = id => document.getElementById(id);
const storageKey = 'nl-30-ruling.language';
const stateKey = 'nl-30-ruling.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  regime: '2026',
  tier: 'standard',
  grossAnnual: 85000
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatEur(amount) {
  const loc = currentLang() === 'nl' ? 'nl-NL' : 'en-US';
  return '€' + Math.round(amount).toLocaleString(loc);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  const more = el('moreApps');
  if (more && t.moreAppsAria) more.setAttribute('aria-label', t.moreAppsAria);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'nl-30-ruling', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(result) {
  const svg = el('rulingSvg');
  if (!svg) return;
  const W = 640;
  const H = 236;
  const pad = { top: 28, right: 20, bottom: 28, left: 54 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const curve = computeComparisonCurve(state);
  const minG = CHART_MIN;
  const maxG = CHART_MAX;
  const minN = 20000;
  const maxN = 220000;

  const xOf = g => pad.left + ((Math.min(maxG, Math.max(minG, g)) - minG) / (maxG - minG)) * plotW;
  const yOf = n => pad.top + (1 - (Math.min(maxN, Math.max(minN, n)) - minN) / (maxN - minN)) * plotH;

  const nodes = [];

  // Horizontal gridlines (40k to 200k)
  for (let val = 40000; val <= 200000; val += 40000) {
    const y = yOf(val);
    nodes.push(svgEl('line', {
      x1: pad.left, y1: y, x2: W - pad.right, y2: y,
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    nodes.push(svgEl('text', {
      x: pad.left - 8, y: y + 4,
      'text-anchor': 'end', fill: '#55606e', 'font-size': 11
    }, '€' + (val / 1000) + 'k'));
  }

  // X-axis labels
  for (let val = 50000; val <= 300000; val += 50000) {
    const x = xOf(val);
    nodes.push(svgEl('text', {
      x, y: H - 8, 'text-anchor': 'middle', fill: '#55606e', 'font-size': 11
    }, '€' + (val / 1000) + 'k'));
  }

  // Threshold vertical marker (if applicable)
  if (curve.threshold > 0) {
    const xt = xOf(curve.threshold);
    nodes.push(svgEl('line', {
      x1: xt, y1: pad.top, x2: xt, y2: H - pad.bottom,
      stroke: '#c6c3b6', 'stroke-width': 1.2, 'stroke-dasharray': '3 3'
    }));
    nodes.push(svgEl('text', {
      x: xt + 4, y: 15, 'text-anchor': 'start', fill: '#55606e', 'font-size': 10.5
    }, 'Norm €' + Math.round(curve.threshold / 1000) + 'k'));
  }

  // WNT cap vertical marker
  const xw = xOf(curve.wntCap);
  nodes.push(svgEl('line', {
    x1: xw, y1: pad.top, x2: xw, y2: H - pad.bottom,
    stroke: '#c6c3b6', 'stroke-width': 1.2, 'stroke-dasharray': '3 3'
  }));
  nodes.push(svgEl('text', {
    x: xw - 4, y: 15, 'text-anchor': 'end', fill: '#55606e', 'font-size': 10.5
  }, 'WNT €' + Math.round(curve.wntCap / 1000) + 'k'));

  // Without-ruling polyline
  const ptsWithout = curve.points.map(p => `${xOf(p.gross).toFixed(1)},${yOf(p.netWithout).toFixed(1)}`).join(' ');
  nodes.push(svgEl('polyline', {
    fill: 'none', stroke: '#8a94a0', 'stroke-width': 1.8, 'stroke-dasharray': '4 4',
    points: ptsWithout
  }));

  // With-ruling polyline
  const ptsWith = curve.points.map(p => `${xOf(p.gross).toFixed(1)},${yOf(p.netWith).toFixed(1)}`).join(' ');
  nodes.push(svgEl('polyline', {
    fill: 'none', stroke: '#1f4568', 'stroke-width': 2.6, 'stroke-linejoin': 'round',
    points: ptsWith
  }));

  // Current salary marker (clamped to chart range)
  const gx = xOf(result.gross);
  const gyWith = yOf(result.withRuling.netAnnual);
  const gyWithout = yOf(result.withoutRuling.netAnnual);
  nodes.push(svgEl('line', {
    x1: gx, y1: gyWith, x2: gx, y2: gyWithout,
    stroke: '#1f4568', 'stroke-width': 1.5, 'stroke-opacity': 0.5
  }));
  nodes.push(svgEl('circle', {
    cx: gx, cy: gyWithout, r: 4,
    fill: '#fffef9', stroke: '#8a94a0', 'stroke-width': 2
  }));
  nodes.push(svgEl('circle', {
    cx: gx, cy: gyWith, r: 5.5,
    fill: '#1f4568', stroke: '#fffef9', 'stroke-width': 2
  }));

  svg.replaceChildren(...nodes);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const result = evaluateSalary(state.grossAnnual, state);
  state = result.config;

  const ratePct = Math.round(result.nominalRate * 100);
  const statusMap = {
    full: t.statusFull.replace('{rate}', String(ratePct)),
    partial: t.statusPartial,
    capped: t.statusCapped,
    below: t.statusBelow
  };
  const pill = el('statusPill');
  pill.dataset.status = result.status;
  pill.textContent = statusMap[result.status];

  el('annualNetValue').textContent = formatEur(result.withRuling.netAnnual);
  el('monthlyNetValue').textContent = t.monthlySuffix.replace('{val}', formatEur(result.withRuling.netMonthly));
  el('boostValue').textContent = (result.annualBoost > 0 ? '+' : '') + formatEur(result.annualBoost);
  el('boostMonthly').textContent = result.monthlyBoost > 0
    ? t.boostMonthly.replace('{val}', formatEur(result.monthlyBoost))
    : t.boostZero;

  const effPct = (result.effectiveRulingRate * 100).toFixed(1);
  el('allowanceMeta').textContent = t.allowanceMeta
    .replace('{pct}', effPct)
    .replace('{amt}', formatEur(result.allowance));

  // Threshold note
  const noteEl = el('thresholdInfo');
  if (result.tier === 'exempt' || result.threshold === 0) {
    noteEl.textContent = t.thresholdExempt;
  } else if (result.status === 'below') {
    noteEl.textContent = t.thresholdBelow
      .replace('{norm}', formatEur(result.threshold))
      .replace('{shortfall}', formatEur(result.threshold - result.gross))
      .replace('{rate}', String(ratePct))
      .replace('{fullMin}', formatEur(result.fullMinGross));
  } else if (result.status === 'partial') {
    noteEl.textContent = t.thresholdPartial
      .replace('{gross}', formatEur(result.gross))
      .replace('{norm}', formatEur(result.threshold))
      .replace('{rate}', String(ratePct))
      .replace('{fullMin}', formatEur(result.fullMinGross));
  } else if (result.status === 'capped') {
    noteEl.textContent = t.thresholdCapped
      .replace('{wntCap}', formatEur(result.wntCap))
      .replace('{amt}', formatEur(result.allowance));
  } else {
    noteEl.textContent = t.thresholdOk
      .replace('{taxable}', formatEur(result.taxableWithRuling))
      .replace('{norm}', formatEur(result.threshold))
      .replace('{buf}', formatEur(result.taxableWithRuling - result.threshold));
  }

  // Tier labels reflect active year's thresholds
  el('tierStandardBtn').textContent = t.tierStandard.replace('{norm}', formatEur(result.spec.thresholds.standard));
  el('tierUnder30Btn').textContent = t.tierUnder30.replace('{norm}', formatEur(result.spec.thresholds.under30));

  for (const btn of document.querySelectorAll('[data-regime]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.regime === state.regime));
  }
  for (const btn of document.querySelectorAll('[data-tier]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.tier === state.tier));
  }

  const grossInput = el('gross');
  if (document.activeElement !== grossInput) grossInput.value = String(state.grossAnnual);
  el('grossRange').value = String(Math.min(300000, Math.max(30000, state.grossAnnual)));
  el('grossSub').textContent = t.grossSub
    .replace('{monthly}', formatEur(result.gross / 12))
    .replace('{wntCap}', formatEur(result.wntCap));

  // Comparison table
  el('tblWithTaxable').textContent = formatEur(result.taxableWithRuling);
  el('tblNoTaxable').textContent = formatEur(result.gross);
  el('tblWithTax').textContent = '−' + formatEur(result.withRuling.tax);
  el('tblNoTax').textContent = '−' + formatEur(result.withoutRuling.tax);
  el('tblWithRate').textContent = (result.withRuling.effectiveTaxRate * 100).toFixed(1) + '%';
  el('tblNoRate').textContent = (result.withoutRuling.effectiveTaxRate * 100).toFixed(1) + '%';
  el('tblWithNet').textContent = formatEur(result.withRuling.netAnnual);
  el('tblNoNet').textContent = formatEur(result.withoutRuling.netAnnual);

  renderChart(result);
}

// Event wiring
for (const btn of document.querySelectorAll('[data-regime]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, regime: btn.dataset.regime });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-tier]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, tier: btn.dataset.tier });
    saveState();
    render();
  };
}

function updateGross(next) {
  state = normalizeConfig({ ...state, grossAnnual: next });
  saveState();
  render();
}

el('grossDown').onclick = () => updateGross(state.grossAnnual - 2500);
el('grossUp').onclick = () => updateGross(state.grossAnnual + 2500);
el('gross').oninput = () => {
  const v = Number(el('gross').value);
  if (Number.isFinite(v) && v >= 20000) updateGross(v);
};
el('gross').onblur = () => { el('gross').value = String(state.grossAnnual); };
el('grossRange').oninput = () => updateGross(Number(el('grossRange').value));

function scrubSvg(clientX) {
  const svg = el('rulingSvg');
  if (!svg) return;
  const rect = svg.getBoundingClientRect();
  if (!rect.width) return;
  const svgX = ((clientX - rect.left) / rect.width) * 640;
  const ratio = Math.max(0, Math.min(1, (svgX - 54) / (640 - 54 - 20)));
  const raw = CHART_MIN + ratio * (CHART_MAX - CHART_MIN);
  updateGross(Math.round(raw / 1000) * 1000);
}

el('rulingSvg').addEventListener('pointerdown', e => {
  scrubSvg(e.clientX);
});

el('shareBtn').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = evaluateSalary(state.grossAnnual, state);
  const regimeLabel = t['regime' + state.regime] || state.regime;
  const tierLabel = state.tier === 'standard' ? t.tierStandard.replace('{norm}', formatEur(res.threshold))
    : state.tier === 'under30' ? t.tierUnder30.replace('{norm}', formatEur(res.threshold))
      : t.tierExempt;

  const summary = t.summaryTemplate
    .replace('{regime}', regimeLabel)
    .replace('{tier}', tierLabel)
    .replace('{gross}', formatEur(res.gross))
    .replace('{net}', formatEur(res.withRuling.netAnnual))
    .replace('{netMo}', formatEur(res.withRuling.netMonthly))
    .replace('{boost}', formatEur(res.annualBoost))
    .replace('{boostMo}', formatEur(res.monthlyBoost))
    .replace('{allowance}', formatEur(res.allowance))
    .replace('{effPct}', (res.effectiveRulingRate * 100).toFixed(1));

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: t.appTitle, text: summary });
      return;
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
  }
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(summary);
      showToast(t.copied);
    } else {
      showToast(t.copyFallback);
    }
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
