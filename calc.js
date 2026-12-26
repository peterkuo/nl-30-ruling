'use strict';

// Netherlands 30% (transitioning to 27% in 2027) Ruling & Box 1 Net Calculator.
// Official Belastingdienst & WNT (Balkenende norm) parameters for 2025, 2026, and 2027 preview.
const RULING_REGIMES = Object.freeze({
  '2025': Object.freeze({
    year: 2025,
    rate: 0.30,
    wntCap: 246000,
    thresholds: Object.freeze({ standard: 46660, under30: 35468, exempt: 0 }),
    brackets: Object.freeze([
      [38441, 0.3582],
      [76817, 0.3748],
      [Infinity, 0.4950]
    ]),
    ahk: Object.freeze({ max: 3068, start: 28406, end: 76817, slope: 0.06337 }),
    ak: Object.freeze([
      { upTo: 12169, base: 0, prev: 0, rate: 0.08053 },
      { upTo: 26288, base: 980, prev: 12169, rate: 0.30030 },
      { upTo: 43071, base: 5220, prev: 26288, rate: 0.02258 },
      { upTo: 129078, base: 5599, prev: 43071, rate: -0.06510 },
      { upTo: Infinity, base: 0, prev: 129078, rate: 0 }
    ])
  }),
  '2026': Object.freeze({
    year: 2026,
    rate: 0.30,
    wntCap: 262000,
    thresholds: Object.freeze({ standard: 48013, under30: 36497, exempt: 0 }),
    brackets: Object.freeze([
      [38883, 0.3575],
      [78426, 0.3756],
      [Infinity, 0.4950]
    ]),
    ahk: Object.freeze({ max: 3115, start: 29736, end: 78426, slope: 0.06398 }),
    ak: Object.freeze([
      { upTo: 11965, base: 0, prev: 0, rate: 0.08324 },
      { upTo: 25845, base: 996, prev: 11965, rate: 0.31009 },
      { upTo: 45592, base: 5300, prev: 25845, rate: 0.01950 },
      { upTo: 132920, base: 5685, prev: 45592, rate: -0.06510 },
      { upTo: Infinity, base: 0, prev: 132920, rate: 0 }
    ])
  }),
  // 2027 transition: 27% statutory ruling rate modeled on 2026 indexed brackets/WNT baseline.
  '2027': Object.freeze({
    year: 2027,
    rate: 0.27,
    wntCap: 262000,
    thresholds: Object.freeze({ standard: 48013, under30: 36497, exempt: 0 }),
    brackets: Object.freeze([
      [38883, 0.3575],
      [78426, 0.3756],
      [Infinity, 0.4950]
    ]),
    ahk: Object.freeze({ max: 3115, start: 29736, end: 78426, slope: 0.06398 }),
    ak: Object.freeze([
      { upTo: 11965, base: 0, prev: 0, rate: 0.08324 },
      { upTo: 25845, base: 996, prev: 11965, rate: 0.31009 },
      { upTo: 45592, base: 5300, prev: 25845, rate: 0.01950 },
      { upTo: 132920, base: 5685, prev: 45592, rate: -0.06510 },
      { upTo: Infinity, base: 0, prev: 132920, rate: 0 }
    ])
  })
});

const CHART_MIN = 30000;
const CHART_MAX = 300000;
const CHART_STEP = 5000;

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(input = {}) {
  const regime = Object.hasOwn(RULING_REGIMES, String(input.regime)) ? String(input.regime) : '2026';
  const tier = ['standard', 'under30', 'exempt'].includes(input.tier) ? input.tier : 'standard';
  const grossAnnual = Math.round(clampNumber(input.grossAnnual, 20000, 600000, 85000));
  return { regime, tier, grossAnnual };
}

function box1GrossTax(taxable, brackets) {
  let prev = 0;
  let tax = 0;
  for (const [limit, rate] of brackets) {
    if (taxable <= prev) break;
    const slice = Math.min(taxable, limit) - prev;
    tax += slice * rate;
    prev = limit;
  }
  return tax;
}

function computeAlgemeneHeffingskorting(taxable, ahk) {
  if (taxable <= ahk.start) return ahk.max;
  if (taxable >= ahk.end) return 0;
  return Math.max(0, ahk.max - ahk.slope * (taxable - ahk.start));
}

function computeArbeidskorting(taxable, tiers) {
  if (taxable <= 0) return 0;
  for (const seg of tiers) {
    if (taxable <= seg.upTo) {
      return Math.max(0, seg.base + seg.rate * (taxable - seg.prev));
    }
  }
  return 0;
}

function computeDutchBox1Tax(taxableIncome, spec) {
  const inc = Math.max(0, Number(taxableIncome) || 0);
  const grossTax = box1GrossTax(inc, spec.brackets);
  const ahk = computeAlgemeneHeffingskorting(inc, spec.ahk);
  const ak = computeArbeidskorting(inc, spec.ak);
  const totalCredits = ahk + ak;
  const netTax = Math.max(0, Math.round(grossTax - totalCredits));
  return {
    taxable: inc,
    grossTax: Math.round(grossTax),
    ahk: Math.round(ahk),
    ak: Math.round(ak),
    tax: netTax
  };
}

function evaluateSalary(grossAnnual, options = {}) {
  const cfg = normalizeConfig({ ...options, grossAnnual });
  const spec = RULING_REGIMES[cfg.regime];
  const gross = cfg.grossAnnual;
  const threshold = spec.thresholds[cfg.tier];
  const fullMinGross = threshold > 0 ? Math.ceil(threshold / (1 - spec.rate)) : 0;

  let allowance = 0;
  let status = 'full';

  if (threshold > 0 && gross <= threshold) {
    allowance = 0;
    status = 'below';
  } else if (gross > spec.wntCap) {
    const uncapped = spec.wntCap * spec.rate;
    allowance = Math.max(0, Math.min(uncapped, gross - threshold));
    status = allowance < gross - threshold && threshold > 0 && gross < fullMinGross ? 'partial' : 'capped';
  } else {
    const maxAllowance = gross * spec.rate;
    if (threshold > 0 && gross - maxAllowance < threshold) {
      // Partial ruling: tax-free allowance cannot reduce taxable pay below the statutory norm.
      allowance = Math.max(0, gross - threshold);
      status = 'partial';
    } else {
      allowance = maxAllowance;
      status = 'full';
    }
  }

  allowance = Math.round(allowance);
  const taxableWithRuling = Math.max(0, gross - allowance);
  const effectiveRulingRate = gross > 0 ? allowance / gross : 0;

  const withTax = computeDutchBox1Tax(taxableWithRuling, spec);
  const noRulingTax = computeDutchBox1Tax(gross, spec);

  const netWithRuling = gross - withTax.tax;
  const netNoRuling = gross - noRulingTax.tax;
  const annualBoost = netWithRuling - netNoRuling;

  return {
    config: cfg,
    spec,
    gross,
    threshold,
    fullMinGross,
    wntCap: spec.wntCap,
    nominalRate: spec.rate,
    effectiveRulingRate,
    allowance,
    taxableWithRuling,
    status,
    withRuling: {
      ...withTax,
      netAnnual: netWithRuling,
      netMonthly: Math.round(netWithRuling / 12),
      effectiveTaxRate: gross > 0 ? withTax.tax / gross : 0
    },
    withoutRuling: {
      ...noRulingTax,
      netAnnual: netNoRuling,
      netMonthly: Math.round(netNoRuling / 12),
      effectiveTaxRate: gross > 0 ? noRulingTax.tax / gross : 0
    },
    annualBoost,
    monthlyBoost: Math.round(annualBoost / 12)
  };
}

function computeComparisonCurve(options = {}) {
  const cfg = normalizeConfig(options);
  const points = [];
  for (let g = CHART_MIN; g <= CHART_MAX; g += CHART_STEP) {
    const res = evaluateSalary(g, cfg);
    points.push({
      gross: g,
      netWith: res.withRuling.netAnnual,
      netWithout: res.withoutRuling.netAnnual,
      boost: res.annualBoost
    });
  }
  const spec = RULING_REGIMES[cfg.regime];
  const threshold = spec.thresholds[cfg.tier];
  const fullMinGross = threshold > 0 ? Math.ceil(threshold / (1 - spec.rate)) : 0;
  return {
    points,
    threshold,
    fullMinGross,
    wntCap: spec.wntCap
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    RULING_REGIMES,
    CHART_MIN,
    CHART_MAX,
    normalizeConfig,
    computeDutchBox1Tax,
    evaluateSalary,
    computeComparisonCurve
  };
}
