# LAW-SPEC: Netherlands 2026 30% Ruling (30%-Regeling & WNT Balkenendenorm Cap) (`nl-30-ruling`)

## 1. Metadata & Effective Window
- **App Slug**: `nl-30-ruling`
- **Jurisdiction**: Netherlands (NL — Belastingdienst)
- **Statute / Scheme**: Wet op de loonbelasting 1964 (30%-Regeling) — 2026 Taxable Salary Norm €48,013 (€36,497 Under-30 Master's), 30% Tax-Free Allowance (2026 Rate; 27% Effective 2027), & WNT Cap €262,000 (Max €78,600 Tax-Free)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Belastingdienst (Netherlands Tax Administration) | 30%-regeling — 2026 Salarisnormen (€48.013 / €36.497) & WNT-norm (€262.000) | https://www.belastingdienst.nl/wps/wcm/connect/nl/buitenland/content/ik-kom-in-nederland-werken-30-procent-regeling-aanvragen |
| S2 | Rijksoverheid (Government of the Netherlands) | Belastingplan 2025/2026 — Expatregeling (30% in 2026, 27% vanaf 2027, WNT-plafond) | https://www.rijksoverheid.nl/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossAnnualSalaryEur` | number | `>= 0` | `85000` | Total annual gross employment salary (incl. 8% holiday allowance) in EUR. |
| `under30WithMasters` | boolean | `true` \| `false` | `false` | `true` -> 2026 taxable norm `€36,497`; `false` -> `€48,013`. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **2026 Taxable Salary Norm (`norm`)**:
   - Standard (age >= 30 or no qualifying Master's): **`€48,013`** (full 30% requires gross `>= €68,590`).
   - Under 30 with qualifying Master's degree: **`€36,497`** (full 30% requires gross `>= €52,138.57`).
2. **2026 WNT (Balkenendenorm) Salary Cap**: **`€262,000`** -> maximum 30% tax-free allowance = **`€78,600 / year`** (`0.30 × €262,000`).
3. **Partial 30% Rule**: If `gross > norm` but `0.70 × gross < norm`, the tax-free allowance is capped at `gross - norm` so taxable salary stays at `norm`.
4. **Max Duration**: `5 years` (`60 months`).

### 3.3 Exact Calculation Algorithm
```text
norm = under30WithMasters ? 36497 : 48013
if grossAnnualSalaryEur <= norm:
  eligible = false; taxFreeAllowanceEur = 0; taxableSalaryEur = round2(grossAnnualSalaryEur)
else:
  eligible = true
  raw30 = round2(min(grossAnnualSalaryEur, 262000) * 0.30)
  taxFreeAllowanceEur = round2(min(raw30, grossAnnualSalaryEur - norm))
  taxableSalaryEur = round2(grossAnnualSalaryEur - taxFreeAllowanceEur)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Standard €48,000 <= €48,013 norm -> ineligible €0 allowance)**: `grossAnnualSalaryEur=48000, under30WithMasters=false, eligible=false, taxFreeAllowanceEur=0, taxableSalaryEur=48000` (S1).
2. **Case 2 (Standard partial 30% at €60,000 -> capped at €60,000 - €48,013 = €11,987 tax-free, €48,013 taxable)**: `grossAnnualSalaryEur=60000, under30WithMasters=false, eligible=true, taxFreeAllowanceEur=11987, taxableSalaryEur=48013` (S1).
3. **Case 3 (Standard full 30% at €100,000 -> €30,000 tax-free, €70,000 taxable)**: `grossAnnualSalaryEur=100000, under30WithMasters=false, eligible=true, taxFreeAllowanceEur=30000, taxableSalaryEur=70000` (S1).
4. **Case 4 (Under-30 Master's at €55,000 -> full 30% = €16,500 tax-free, €38,500 taxable >= €36,497)**: `grossAnnualSalaryEur=55000, under30WithMasters=true, eligible=true, taxFreeAllowanceEur=16500, taxableSalaryEur=38500` (S1).
5. **Case 5 (Above WNT cap at €300,000 -> capped at 30% × €262,000 = €78,600 tax-free, €221,400 taxable)**: `grossAnnualSalaryEur=300000, under30WithMasters=false, eligible=true, taxFreeAllowanceEur=78600, taxableSalaryEur=221400` (S1, S2).

## 5. Uncertainties & Open Questions
- Runtime discrepancy (`MISMATCH`, `LOW`): `calc.js` (`RULING_REGIMES['2026']`: `30%`, `€48,013` / `€36,497`, `€262,000` WNT cap) matches Cases 1, 3, 4, and 5 exactly, but Case 2 (`€60,000` standard partial 30%) diverges by `€1` (`allowance=11986`, `taxableWithRuling=48014` vs `€11,987` / `€48,013`) because `calc.js:108` sets `minimum = threshold + 1` (`€48,014`).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Netherlands 2026 30%-regeling (€48,013 / €36,497 norms, partial cap, €262,000 WNT cap -> €78,600 max) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T3-B9 DK-NL | `implementation-bug` | MISMATCH (LOW): calc.js matches 2026 norms and Cases 1/3/4/5, but line 108 sets minimum = threshold + 1 (€48,014), causing €1 delta on Case 2 partial 30%. | S1, S2 |
