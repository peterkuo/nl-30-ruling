'use strict';

const messages = {
  en: {
    title: 'NL 30% Ruling Net Calc (2026)',
    appName: 'NL 30% Ruling Net Calc',
    appSub: 'Belastingdienst 2026 · €48,013 / €36,497 Norm · WNT Cap €262,000',
    skipToMain: 'Skip to calculator',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'NL 2026 30%-Regeling: Norm €48,013 (€36,497 Under-30 MSc) · WNT Cap €262,000 (Max €78,600) · 27% from 2027',
    msTaxFree: 'Tax-Free / yr',
    msAnnualNet: 'Net Pay / yr',
    msBoost: 'Tax Boost / yr',
    inputsHeading: 'Salary, Eligibility & Rate (2026)',
    resetBtn: 'Reset',
    presetPartial60k: '€60k Partial',
    presetStandard100k: '€100k Full 30%',
    presetUnder3055k: '€55k Under-30 MSc',
    presetWnt300k: '€300k WNT Cap',
    lblGross: 'Gross Annual Salary (EUR, incl. 8% holiday pay)',
    hintGross: 'Total annual gross employment salary in EUR (0.00–2,000,000.00, ungrouped). Full 30% starts at €68,590.00 (standard) or €52,138.57 (Under-30 MSc).',
    lblUnder30: '2026 Salary Norm Category',
    optStandard: 'Standard (age ≥ 30 or no qualifying Master\'s) — €48,013 norm',
    optUnder30: 'Under 30 with qualifying Master\'s degree — €36,497 norm',
    hintUnder30: 'Taxable salary after the ruling cannot drop below the Belastingdienst statutory norm (partial ruling applies in between).',
    lblRate: 'Ruling Percentage',
    optRate30: '30% — 2026 Statutory Rate (in force)',
    optRate27: '27% — 2027 Step-Down Preview',
    hintRate: 'Under Belastingplan 2025/2026, the rate remains 30% through 2026 and steps down to 27% from 1 Jan 2027 (max 5 years).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: '30% Ruling & Box 1 Net Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiTaxFree: 'Annual Tax-Free Allowance',
    kpiAnnualNet: 'Annual Net Take-Home',
    kpiBoost: 'Annual Tax Boost vs. No Ruling',
    kpiMax5Yr: 'Max 5-Year Tax-Free Total',
    breakdownHeading: 'Statutory 30%-Regeling & 2026 Box 1 Breakdown',
    rowEligibility: 'Ruling Eligibility Status',
    rowNorm: '2026 Taxable Salary Norm',
    rowWntCap: '2026 WNT Balkenendenorm Cap',
    rowTaxFree: 'Annual Tax-Free Allowance',
    rowTaxable: 'Annual Taxable Salary (Box 1)',
    rowEffRate: 'Effective Tax-Free Rate',
    rowMonthlyGross: 'Monthly Gross Salary',
    rowMonthlyTaxFree: 'Monthly Tax-Free Allowance',
    rowMonthlyTaxable: 'Monthly Taxable Salary',
    rowBox1With: '2026 Box 1 Tax (With Ruling)',
    rowBox1Without: '2026 Box 1 Tax (No Ruling)',
    rowNetWith: 'Annual Net Take-Home (With Ruling)',
    rowNetWithout: 'Annual Net Take-Home (No Ruling)',
    rowMonthlyNet: 'Monthly Net Take-Home (With Ruling)',
    rowMonthlyBoost: 'Monthly Tax Boost vs. No Ruling',
    valFull: 'Eligible — Full ruling rate',
    valPartial: 'Eligible — Partial ruling (capped at norm)',
    valWntCapped: 'Eligible — WNT Balkenendenorm cap active',
    valIneligible: 'Ineligible — Salary ≤ statutory norm (€0 allowance)',
    stFull: 'Full ruling applied — taxable salary meets the 2026 Belastingdienst norm.',
    stPartial: 'Partial ruling applied — tax-free allowance is capped so taxable salary stays at the exact 2026 norm.',
    stWntCapped: 'WNT Balkenendenorm cap active — tax-free ruling is capped on €262,000.00 gross (max €78,600.00 at 30%).',
    stIneligible: 'Below or equal to the 2026 taxable salary norm — €0.00 tax-free allowance.',
    errInvalidInput: 'Invalid input — please check the highlighted field',
    sourcesHeading: 'Legal Basis (2026) & Scope Limits',
    caveatText: 'Local estimation tool based on Netherlands Wet op de loonbelasting 1964 (30%-regeling), 2026 Belastingdienst salary norms (€48,013 standard / €36,497 under-30 Master\'s), WNT Balkenendenorm cap (€262,000), and 2026 Box 1 brackets with Algemene heffingskorting & Arbeidskorting. Excludes employee pension contributions (pensioenpremie), health insurance (Zvw), municipal levies, and Box 2/3 wealth tax. Not official tax or legal advice.',
    aboutBody: 'NL 30% Ruling Net Calc runs 100% locally in your browser with exact integer-cent (HALF_UP) arithmetic and zero server uploads. Verify final payroll figures with your employer or the Belastingdienst.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Already up to date.',
    updated: 'Update ready — reload to apply.',
    updateFailed: 'Update check failed.',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied.',
    copyFailed: 'Clipboard unavailable — use the manual copy box below.',
    csvDone: 'CSV exported.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs changed.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was updated in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved',
    corruptNotice: 'Saved browser data could not be read.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear saved data',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Unable to clear browser storage.',
    retryClear: 'Retry clear'
  },
  nl: {
    title: 'NL 30%-regeling Netto Calc (2026)',
    appName: 'NL 30%-regeling Netto Calc',
    appSub: 'Belastingdienst 2026 · €48.013 / €36.497 norm · WNT-norm €262.000',
    skipToMain: 'Naar de calculator',
    langLabel: 'Taal',
    offlineSave: 'Offline versie',
    offlineTitle: 'Download zelfstandige offline HTML',
    about: 'Over',
    close: 'Sluiten',
    lawBadge: 'NL 2026 30%-regeling: Norm €48.013 (€36.497 <30 master) · WNT-plafond €262.000 (max. €78.600) · 27% vanaf 2027',
    msTaxFree: 'Onbelast / jr',
    msAnnualNet: 'Netto / jr',
    msBoost: 'Voordeel / jr',
    inputsHeading: 'Loon, normcategorie & tarief (2026)',
    resetBtn: 'Herstel',
    presetPartial60k: '€60k Gedeeltelijk',
    presetStandard100k: '€100k Vol 30%',
    presetUnder3055k: '€55k <30 Master',
    presetWnt300k: '€300k WNT-cap',
    lblGross: 'Bruto jaarloon (EUR, incl. 8% vakantiegeld)',
    hintGross: 'Totaal bruto jaarloon in EUR (0.00–2000000.00, zonder scheidingstekens). Volledig 30% vanaf €68.590,00 (standaard) of €52.138,57 (<30 master).',
    lblUnder30: 'Salarisnormcategorie 2026',
    optStandard: 'Standaard (≥ 30 jaar of geen master) — norm €48.013',
    optUnder30: 'Jonger dan 30 met kwalificerende master — norm €36.497',
    hintUnder30: 'Het belastbaar loon mag door de regeling niet onder de wettelijke Belastingdienst-norm zakken (gedeeltelijke regeling).',
    lblRate: 'Vrijstellingspercentage',
    optRate30: '30% — Wettelijk tarief 2026 (van kracht)',
    optRate27: '27% — Vooruitblik vanaf 2027',
    hintRate: 'Volgens Belastingplan 2025/2026 blijft het tarief 30% in 2026 en daalt het per 1 januari 2027 naar 27% (max. 5 jaar).',
    saveToggle: 'Opslaan in deze browser',
    clearSaved: 'Opgeslagen gegevens wissen',
    confirmClear: 'Wissen bevestigen?',
    cancelBtn: 'Annuleren',
    resultsHeading: '30%-regeling & box 1 netto-indicatie',
    copyBtn: 'Kopieer',
    csvBtn: 'Exporteer CSV',
    shareBtn: 'Deel',
    printBtn: 'Print A4',
    kpiTaxFree: 'Jaarlijkse onbelaste vergoeding',
    kpiAnnualNet: 'Geschat netto jaarloon',
    kpiBoost: 'Jaarlijks nettovoordeel',
    kpiMax5Yr: 'Max. 5-jaars onbelast totaal',
    breakdownHeading: 'Wettelijke 30%-regeling & box 1 specificatie (2026)',
    rowEligibility: 'Toepassingsstatus',
    rowNorm: 'Belastbare salarisnorm 2026',
    rowWntCap: 'WNT-balkenendenorm 2026',
    rowTaxFree: 'Onbelaste vergoeding / jaar',
    rowTaxable: 'Belastbaar loon box 1 / jaar',
    rowEffRate: 'Effectief onbelast percentage',
    rowMonthlyGross: 'Bruto maandloon',
    rowMonthlyTaxFree: 'Onbelaste vergoeding / maand',
    rowMonthlyTaxable: 'Belastbaar loon / maand',
    rowBox1With: 'Box 1 belasting 2026 (met regeling)',
    rowBox1Without: 'Box 1 belasting 2026 (zonder regeling)',
    rowNetWith: 'Netto jaarloon (met regeling)',
    rowNetWithout: 'Netto jaarloon (zonder regeling)',
    rowMonthlyNet: 'Netto maandloon (met regeling)',
    rowMonthlyBoost: 'Maandelijks nettovoordeel',
    valFull: 'Toepasbaar — Volledig tarief',
    valPartial: 'Toepasbaar — Gedeeltelijke regeling (op norm)',
    valWntCapped: 'Toepasbaar — WNT-balkenendenorm actief',
    valIneligible: 'Niet toepasbaar — Loon ≤ salarisnorm (€0)',
    stFull: 'Volledige regeling van toepassing — belastbaar loon voldoet aan de 2026-norm.',
    stPartial: 'Gedeeltelijke regeling — vergoeding begrensd zodat belastbaar loon exact op de 2026-norm blijft.',
    stWntCapped: 'WNT-balkenendenorm actief — vrijstelling begrensd op €262.000,00 bruto (max. €78.600,00 bij 30%).',
    stIneligible: 'Loon is gelijk aan of lager dan de 2026-salarisnorm — €0,00 onbelaste vergoeding.',
    errInvalidInput: 'Ongeldige invoer — controleer het gemarkeerde veld',
    sourcesHeading: 'Wettelijke basis (2026) & reikwijdte',
    caveatText: 'Lokale indicatie op basis van Wet op de loonbelasting 1964 (30%-regeling), Belastingdienst salarisnormen 2026 (€48.013 standaard / €36.497 <30 master), WNT-norm (€262.000) en box 1-schijven 2026 met algemene heffingskorting en arbeidskorting. Exclusief pensioenpremie, Zvw, gemeentelijke heffingen en box 2/3. Geen officieel fiscaal advies.',
    aboutBody: 'NL 30%-regeling Netto Calc draait 100% lokaal in uw browser met exacte centberekening (HALF_UP) zonder gegevens te verzenden. Controleer uw definitieve loonstrook bij uw werkgever of de Belastingdienst.',
    browserUpdates: 'Automatische online updates',
    checkUpdate: 'Controleren op updates',
    checking: 'Controleren…',
    latest: 'Al up-to-date.',
    updated: 'Update gereed — herlaad de pagina.',
    updateFailed: 'Updatecontrole mislukt.',
    copied: 'Samenvatting gekopieerd.',
    shared: 'Schone app-link gekopieerd.',
    copyFailed: 'Klembord geblokkeerd — gebruik het kopieervak hieronder.',
    csvDone: 'CSV geëxporteerd.',
    manualCopyLabel: 'Klembord geblokkeerd — selecteer en kopieer onderstaande tekst:',
    undoNotice: 'Invoer gewijzigd.',
    undoBtn: 'Ongedaan maken',
    conflictNotice: 'Opgeslagen gegevens zijn in een ander tabblad gewijzigd.',
    reloadLatest: 'Laatste laden',
    overwriteSaved: 'Overschrijven',
    corruptNotice: 'Opgeslagen browsergegevens konden niet worden gelezen.',
    recoverDefaults: 'Herstellen',
    clearCorruptOnly: 'Opslag wissen',
    resetInputsToo: 'Wissen & invoer herstellen',
    clearFailedNotice: 'Browseropslag kon niet worden gewist.',
    retryClear: 'Opnieuw proberen'
  },
  'zh-TW': {
    title: '荷蘭 30% 外派減稅試算 (2026)',
    appName: '荷蘭 30% 外派減稅試算',
    appSub: '荷蘭稅務局 2026 · €48,013 / €36,497 門檻 · WNT 上限 €262,000',
    skipToMain: '跳至試算表單',
    langLabel: '語言',
    offlineSave: '離線單檔',
    offlineTitle: '下載獨立離線 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '荷蘭 2026 30%-Regeling：門檻 €48,013（<30 碩士 €36,497）· WNT 上限 €262,000（最高免稅 €78,600）· 2027 起 27%',
    msTaxFree: '年免稅額',
    msAnnualNet: '預估年實領',
    msBoost: '年節稅額',
    inputsHeading: '薪資、門檻分類與費率 (2026)',
    resetBtn: '重設',
    presetPartial60k: '€60k 部分適用',
    presetStandard100k: '€100k 全額 30%',
    presetUnder3055k: '€55k 30歲下碩士',
    presetWnt300k: '€300k WNT 上限',
    lblGross: '年度總薪資（EUR，含 8% 假期津貼）',
    hintGross: '年度稅前總薪資（0.00–2000000.00，不含千分位逗號）。全額 30% 起點為 €68,590.00（標準）或 €52,138.57（30 歲以下碩士）。',
    lblUnder30: '2026 法定薪資門檻分類',
    optStandard: '標準（年滿 30 歲或無指定碩士）— 門檻 €48,013',
    optUnder30: '未滿 30 歲且具認可碩士學位 — 門檻 €36,497',
    hintUnder30: '套用免稅額後之應稅薪資不得低於荷蘭稅務局法定門檻，介於其間將自動採「部分適用」。',
    lblRate: '外派免稅費率',
    optRate30: '30% — 2026 現行法定費率',
    optRate27: '27% — 2027 調降過渡預覽',
    hintRate: '依 Belastingplan 2025/2026，2026 年維持 30%，自 2027 年 1 月 1 日起調降為 27%（最長 5 年）。',
    saveToggle: '在此瀏覽器保存輸入',
    clearSaved: '清除已保存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: '30% 減稅與 Box 1 實領試算結果',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: '列印 A4',
    kpiTaxFree: '年度免稅津貼',
    kpiAnnualNet: '預估年度實領淨薪',
    kpiBoost: '較無減稅年節稅額',
    kpiMax5Yr: '最長 5 年免稅總額',
    breakdownHeading: '2026 法定 30%-Regeling 與 Box 1 明細',
    rowEligibility: '適用資格狀態',
    rowNorm: '2026 應稅薪資門檻',
    rowWntCap: '2026 WNT 薪資上限',
    rowTaxFree: '年度免稅津貼',
    rowTaxable: '年度應稅薪資（Box 1）',
    rowEffRate: '實質免稅比例',
    rowMonthlyGross: '每月稅前總薪資',
    rowMonthlyTaxFree: '每月免稅津貼',
    rowMonthlyTaxable: '每月應稅薪資',
    rowBox1With: '2026 Box 1 所得稅（有減稅）',
    rowBox1Without: '2026 Box 1 所得稅（無減稅）',
    rowNetWith: '年度實領淨薪（有減稅）',
    rowNetWithout: '年度實領淨薪（無減稅）',
    rowMonthlyNet: '每月實領淨薪（有減稅）',
    rowMonthlyBoost: '每月節稅效益',
    valFull: '符合資格 — 全額適用',
    valPartial: '符合資格 — 部分適用（貼齊門檻）',
    valWntCapped: '符合資格 — 觸及 WNT 上限',
    valIneligible: '不符合 — 薪資 ≤ 法定門檻（€0）',
    stFull: '全額適用外派減稅 — 扣除免稅額後之應稅薪資高於 2026 法定門檻。',
    stPartial: '部分適用 — 免稅額受限以維持應稅薪資恰好等於 2026 法定門檻。',
    stWntCapped: '已觸及 WNT Balkenendenorm 上限 — 免稅計算基準上限為 €262,000.00（30% 最高 €78,600.00）。',
    stIneligible: '年薪未超過 2026 法定應稅薪資門檻 — 免稅額為 €0.00。',
    errInvalidInput: '輸入格式或範圍有誤 — 請檢查標示欄位',
    sourcesHeading: '2026 法源依據與適用限制',
    caveatText: '本工具為純本機試算參考，依據荷蘭 Wet op de loonbelasting 1964（30%-regeling）、2026 Belastingdienst 薪資門檻（標準 €48,013／30 歲以下碩士 €36,497）、WNT 上限（€262,000）及 2026 Box 1 稅率與雙稅額抵減（Algemene heffingskorting、Arbeidskorting）。不含雇員退休金提撥、健保（Zvw）、地方稅與 Box 2/3 資產稅，非正式稅務或法律意見。',
    aboutBody: '荷蘭 30% 外派減稅試算完全於瀏覽器本機以整數歐分（HALF_UP）運算，不上傳任何薪資資料。實際發薪請以雇主薪資單與荷蘭稅務局核定為準。',
    browserUpdates: '連線自動更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版本。',
    updated: '更新已就緒，請重新整理套用。',
    updateFailed: '檢查更新失敗。',
    copied: '已複製試算摘要。',
    shared: '已複製乾淨連結。',
    copyFailed: '剪貼簿無法使用 — 請改用下方手動複製框。',
    csvDone: '已匯出 CSV。',
    manualCopyLabel: '剪貼簿受限 — 請選取並複製下方文字：',
    undoNotice: '輸入已變更。',
    undoBtn: '復原',
    conflictNotice: '其他分頁已更新儲存的資料。',
    reloadLatest: '載入最新資料',
    overwriteSaved: '覆蓋已存資料',
    corruptNotice: '無法讀取瀏覽器已存資料。',
    recoverDefaults: '修復',
    clearCorruptOnly: '清除已存資料',
    resetInputsToo: '清除並重設輸入',
    clearFailedNotice: '無法清除瀏覽器儲存資料。',
    retryClear: '重試清除'
  }
};

function matchLanguage(tag) {
  if (!tag) return null;
  const norm = String(tag).toLowerCase().replaceAll('_', '-');
  if (norm.startsWith('zh')) return 'zh-TW';
  if (norm.startsWith('nl')) return 'nl';
  if (norm.startsWith('en')) return 'en';
  return null;
}

function detectLanguage(preferences, language) {
  const list = Array.isArray(preferences) && preferences.length ? preferences : [language];
  for (const item of list) {
    const m = matchLanguage(item);
    if (m) return m;
  }
  return 'en';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
