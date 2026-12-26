# NL 30% Ruling Net Calc (`nl-30-ruling`)

**Live App**: https://peterkuo.github.io/nl-30-ruling/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable net salary & tax-boost calculator for the Netherlands **30% ruling** (`NL` region only), including the **2027 transition to 27%**, **WNT (Balkenende-norm) cap**, and **partial ruling floor** at Belastingdienst minimum taxable salary thresholds.

> **Disclaimer**: For local estimation reference only — not official tax, payroll, or legal advice. Calculations model Belastingdienst 2025–2026 Box 1 brackets, *Algemene heffingskorting*, *Arbeidskorting*, salary norms (standard vs. under-30 Master's vs. exempt researcher/MD), and WNT ceilings (€246,000 in 2025; €262,000 in 2026).

## Features

- **2025 / 2026 (30%) & 2027 (27% Step-Down) Regimes**: Instantly compare annual and monthly net take-home pay and your net tax boost vs. standard Dutch Box 1 taxation.
- **Salary Threshold & Partial Ruling Logic**: Automatically handles standard (`> €48,013` in 2026 / `€46,660` in 2025), under-30 Master's (`> €36,497` / `€35,468`), and exempt categories — including partial ruling capping when gross pay sits just above the statutory floor.
- **WNT (Balkenende-Norm) Cap**: Caps the tax-free allowance above €262,000 (2026) / €246,000 (2025).
- **Interactive SVG Curve & Shareable Summary**: Compare With Ruling vs. No Ruling net take-home across €30k–€300k and share or copy a clean breakdown.
- **100% Local & Offline**: All inputs stay in browser `localStorage`. Zero runtime CDN dependencies.
- **Languages**: Supports Dutch (`nl`) and English (`en`) UI per `(A)`-class NL-specific Beta configuration.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/nl-30-ruling/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
