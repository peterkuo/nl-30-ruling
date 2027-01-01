'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "nl-30-ruling",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D",
    "F"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "NL",
    "jurisdiction": "Netherlands",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Belastingdienst (Netherlands Tax Administration) & Rijksoverheid — Wet op de loonbelasting 1964 (30%-Regeling, 2026 Salary Norms €48,013 / €36,497, WNT Balkenendenorm €262,000, 2026 Box 1 Brackets & Tax Credits)",
    "officialUrl": "https://www.belastingdienst.nl/wps/wcm/connect/nl/buitenland/content/ik-kom-in-nederland-werken-30-procent-regeling-aanvragen",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Amsterdam",
    "sources": [
      "Belastingdienst — 30%-regeling 2026 Salarisnormen (€48,013 standard / €36,497 under-30 qualifying Master's) & WNT-norm (€262,000 cap, max €78,600 tax-free).",
      "Rijksoverheid — Belastingplan 2025/2026 Expatregeling (30% in 2026, 27% effective 2027-01-01, 5-year max duration) & 2026 Box 1 brackets, Algemene heffingskorting, and Arbeidskorting."
    ],
    "exclusions": [
      "Excludes employee pension contributions (pensioenpremie), Dutch health insurance (Zvw), municipal levies, Box 2/3 wealth taxation, and pre-2024 transitional grandfathering elections."
    ],
    "assumptions": [
      "All monetary arithmetic uses exact BigInt EUR cents (€1.00 = 100 cents; zero IEEE-754 floats) with HALF_UP rounding to nearest cent (€0.01).",
      "Partial 30% ruling caps the tax-free allowance at grossAnnualSalaryEur - salaryNormEur so taxable salary remains at exactly the statutory norm (€48,013.00 or €36,497.00).",
      "The 2027 27% option previews the statutory 27% ruling rate against 2026 indexed salary norms, WNT cap, and Box 1 brackets."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "nl-30-ruling-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "nl2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "grossAnnualSalaryEur",
      "type": "money",
      "min": "0",
      "max": "200000000",
      "default": "85000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "under30WithMasters",
      "type": "enum",
      "options": [
        "false",
        "true"
      ],
      "default": "false",
      "privacy": "private",
      "required": true
    },
    {
      "id": "rulingRatePct",
      "type": "enum",
      "options": [
        "30",
        "27"
      ],
      "default": "30",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "nl2026": {
      "zero": "0",
      "one": "1",
      "five": "5",
      "twelve": "12",
      "hundred": "100",
      "tenThousand": "10000",
      "hundredThousand": "100000",
      "normStandardCents": "4801300",
      "normUnder30Cents": "3649700",
      "wntCapCents": "26200000",
      "b1LimitCents": "3888300",
      "b2LimitCents": "7842600",
      "b1RateBps": "3575",
      "b2RateBps": "3756",
      "b3RateBps": "4950",
      "ahkMaxCents": "311500",
      "ahkStartCents": "2973600",
      "ahkEndCents": "7842600",
      "ahkSlopePer100k": "6398",
      "akT1Cents": "1196500",
      "akT2Cents": "2584500",
      "akT3Cents": "4559200",
      "akT4Cents": "13292000",
      "akR1Per100k": "8324",
      "akB2Cents": "99600",
      "akR2Per100k": "31009",
      "akB3Cents": "530000",
      "akR3Per100k": "1950",
      "akB4Cents": "568500",
      "akR4Per100k": "6510",
      "validBoolTable": {
        "false": "1",
        "true": "1"
      },
      "isTrueTable": {
        "false": "0",
        "true": "1"
      },
      "ratePctTable": {
        "27": "27",
        "30": "30"
      }
    }
  },
  "nodes": [
    {
      "id": "guardGross",
      "op": "round.clamp",
      "args": [
        "$in.grossAnnualSalaryEur"
      ],
      "hardMin": "0",
      "hardMax": "200000000",
      "errorField": "grossAnnualSalaryEur"
    },
    {
      "id": "under30ValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBoolTable",
        "$in.under30WithMasters"
      ]
    },
    {
      "id": "guardUnder30",
      "op": "round.clamp",
      "args": [
        "$n.under30ValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "under30WithMasters"
    },
    {
      "id": "ratePctNum",
      "op": "lookup.exact",
      "args": [
        "$p.ratePctTable",
        "$in.rulingRatePct"
      ]
    },
    {
      "id": "guardRatePct",
      "op": "round.clamp",
      "args": [
        "$n.ratePctNum"
      ],
      "hardMin": "27",
      "hardMax": "30",
      "errorField": "rulingRatePct"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "under30Flag",
      "op": "lookup.exact",
      "args": [
        "$p.isTrueTable",
        "$in.under30WithMasters"
      ],
      "requires": [
        "$n.guardUnder30"
      ]
    },
    {
      "id": "isUnder30",
      "op": "logic.eq",
      "args": [
        "$n.under30Flag",
        "$p.one"
      ]
    },
    {
      "id": "normStdVal",
      "op": "math.add",
      "args": [
        "$p.normStandardCents",
        "$p.zero"
      ]
    },
    {
      "id": "normUnder30Val",
      "op": "math.add",
      "args": [
        "$p.normUnder30Cents",
        "$p.zero"
      ]
    },
    {
      "id": "salaryNormEur",
      "op": "logic.if",
      "args": [
        "$n.isUnder30",
        "$n.normUnder30Val",
        "$n.normStdVal"
      ],
      "requires": [
        "$n.guardGross",
        "$n.guardUnder30",
        "$n.guardRatePct"
      ]
    },
    {
      "id": "wntCapEur",
      "op": "math.add",
      "args": [
        "$p.wntCapCents",
        "$p.zero"
      ]
    },
    {
      "id": "eligible",
      "op": "logic.gt",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$n.salaryNormEur"
      ]
    },
    {
      "id": "cappedGross",
      "op": "math.min",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$n.wntCapEur"
      ]
    },
    {
      "id": "rawAllowance",
      "op": "math.mulDivRound",
      "args": [
        "$n.cappedGross",
        "$n.ratePctNum",
        "$p.hundred"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "grossMinusNorm",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$n.salaryNormEur"
      ]
    },
    {
      "id": "excessOverNorm",
      "op": "math.max",
      "args": [
        "$n.grossMinusNorm",
        "$n.zeroVal"
      ]
    },
    {
      "id": "eligibleAllowance",
      "op": "math.min",
      "args": [
        "$n.rawAllowance",
        "$n.excessOverNorm"
      ]
    },
    {
      "id": "taxFreeAllowanceEur",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.eligibleAllowance",
        "$n.zeroVal"
      ]
    },
    {
      "id": "taxableSalaryEur",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$n.taxFreeAllowanceEur"
      ]
    },
    {
      "id": "grossAboveWnt",
      "op": "logic.gt",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$n.wntCapEur"
      ]
    },
    {
      "id": "isWntCapped",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.grossAboveWnt"
      ]
    },
    {
      "id": "notWntCapped",
      "op": "logic.not",
      "args": [
        "$n.isWntCapped"
      ]
    },
    {
      "id": "allowanceBelowRaw",
      "op": "logic.lt",
      "args": [
        "$n.taxFreeAllowanceEur",
        "$n.rawAllowance"
      ]
    },
    {
      "id": "eligibleAndNotWnt",
      "op": "logic.and",
      "args": [
        "$n.eligible",
        "$n.notWntCapped"
      ]
    },
    {
      "id": "isPartialRuling",
      "op": "logic.and",
      "args": [
        "$n.eligibleAndNotWnt",
        "$n.allowanceBelowRaw"
      ]
    },
    {
      "id": "grossPositive",
      "op": "logic.gt",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$n.zeroVal"
      ]
    },
    {
      "id": "safeGrossDivisor",
      "op": "logic.if",
      "args": [
        "$n.grossPositive",
        "$in.grossAnnualSalaryEur",
        "$p.one"
      ]
    },
    {
      "id": "rawEffRateBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxFreeAllowanceEur",
        "$p.tenThousand",
        "$n.safeGrossDivisor"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveRulingRateBps",
      "op": "logic.if",
      "args": [
        "$n.grossPositive",
        "$n.rawEffRateBps",
        "$n.zeroVal"
      ]
    },
    {
      "id": "monthlyGrossEur",
      "op": "math.mulDivRound",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.one",
        "$p.twelve"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "monthlyTaxFreeEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxFreeAllowanceEur",
        "$p.one",
        "$p.twelve"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "monthlyTaxableEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxableSalaryEur",
        "$p.one",
        "$p.twelve"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "max5YearTaxFreeEur",
      "op": "math.mul",
      "args": [
        "$n.taxFreeAllowanceEur",
        "$p.five"
      ]
    },
    {
      "id": "wB1Slice",
      "op": "math.min",
      "args": [
        "$n.taxableSalaryEur",
        "$p.b1LimitCents"
      ]
    },
    {
      "id": "wCapB2",
      "op": "math.min",
      "args": [
        "$n.taxableSalaryEur",
        "$p.b2LimitCents"
      ]
    },
    {
      "id": "wB2Raw",
      "op": "math.sub",
      "args": [
        "$n.wCapB2",
        "$p.b1LimitCents"
      ]
    },
    {
      "id": "wB2Slice",
      "op": "math.max",
      "args": [
        "$n.wB2Raw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "wB3Raw",
      "op": "math.sub",
      "args": [
        "$n.taxableSalaryEur",
        "$p.b2LimitCents"
      ]
    },
    {
      "id": "wB3Slice",
      "op": "math.max",
      "args": [
        "$n.wB3Raw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "wB1Num",
      "op": "math.mul",
      "args": [
        "$n.wB1Slice",
        "$p.b1RateBps"
      ]
    },
    {
      "id": "wB2Num",
      "op": "math.mul",
      "args": [
        "$n.wB2Slice",
        "$p.b2RateBps"
      ]
    },
    {
      "id": "wB3Num",
      "op": "math.mul",
      "args": [
        "$n.wB3Slice",
        "$p.b3RateBps"
      ]
    },
    {
      "id": "wB12Num",
      "op": "math.add",
      "args": [
        "$n.wB1Num",
        "$n.wB2Num"
      ]
    },
    {
      "id": "wB123Num",
      "op": "math.add",
      "args": [
        "$n.wB12Num",
        "$n.wB3Num"
      ]
    },
    {
      "id": "wGrossTax",
      "op": "math.mulDivRound",
      "args": [
        "$n.wB123Num",
        "$p.one",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "wAhkExcessRaw",
      "op": "math.sub",
      "args": [
        "$n.taxableSalaryEur",
        "$p.ahkStartCents"
      ]
    },
    {
      "id": "wAhkExcess",
      "op": "math.max",
      "args": [
        "$n.wAhkExcessRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "wAhkPhaseout",
      "op": "math.mulDivRound",
      "args": [
        "$n.wAhkExcess",
        "$p.ahkSlopePer100k",
        "$p.hundredThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "wAhkRem",
      "op": "math.sub",
      "args": [
        "$p.ahkMaxCents",
        "$n.wAhkPhaseout"
      ]
    },
    {
      "id": "wAhkClamped",
      "op": "math.max",
      "args": [
        "$n.wAhkRem",
        "$n.zeroVal"
      ]
    },
    {
      "id": "wAhkAtOrAboveEnd",
      "op": "logic.gte",
      "args": [
        "$n.taxableSalaryEur",
        "$p.ahkEndCents"
      ]
    },
    {
      "id": "wAhk",
      "op": "logic.if",
      "args": [
        "$n.wAhkAtOrAboveEnd",
        "$n.zeroVal",
        "$n.wAhkClamped"
      ]
    },
    {
      "id": "wAkLte1",
      "op": "logic.lte",
      "args": [
        "$n.taxableSalaryEur",
        "$p.akT1Cents"
      ]
    },
    {
      "id": "wAkLte2",
      "op": "logic.lte",
      "args": [
        "$n.taxableSalaryEur",
        "$p.akT2Cents"
      ]
    },
    {
      "id": "wAkLte3",
      "op": "logic.lte",
      "args": [
        "$n.taxableSalaryEur",
        "$p.akT3Cents"
      ]
    },
    {
      "id": "wAkLte4",
      "op": "logic.lte",
      "args": [
        "$n.taxableSalaryEur",
        "$p.akT4Cents"
      ]
    },
    {
      "id": "wAkSeg1",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxableSalaryEur",
        "$p.akR1Per100k",
        "$p.hundredThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "wAkDiff2",
      "op": "math.sub",
      "args": [
        "$n.taxableSalaryEur",
        "$p.akT1Cents"
      ]
    },
    {
      "id": "wAkInc2",
      "op": "math.mulDivRound",
      "args": [
        "$n.wAkDiff2",
        "$p.akR2Per100k",
        "$p.hundredThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "wAkSeg2",
      "op": "math.add",
      "args": [
        "$p.akB2Cents",
        "$n.wAkInc2"
      ]
    },
    {
      "id": "wAkDiff3",
      "op": "math.sub",
      "args": [
        "$n.taxableSalaryEur",
        "$p.akT2Cents"
      ]
    },
    {
      "id": "wAkInc3",
      "op": "math.mulDivRound",
      "args": [
        "$n.wAkDiff3",
        "$p.akR3Per100k",
        "$p.hundredThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "wAkSeg3",
      "op": "math.add",
      "args": [
        "$p.akB3Cents",
        "$n.wAkInc3"
      ]
    },
    {
      "id": "wAkDiff4",
      "op": "math.sub",
      "args": [
        "$n.taxableSalaryEur",
        "$p.akT3Cents"
      ]
    },
    {
      "id": "wAkDec4",
      "op": "math.mulDivRound",
      "args": [
        "$n.wAkDiff4",
        "$p.akR4Per100k",
        "$p.hundredThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "wAkRem4",
      "op": "math.sub",
      "args": [
        "$p.akB4Cents",
        "$n.wAkDec4"
      ]
    },
    {
      "id": "wAkSeg4",
      "op": "math.max",
      "args": [
        "$n.wAkRem4",
        "$n.zeroVal"
      ]
    },
    {
      "id": "wAkStep4",
      "op": "logic.if",
      "args": [
        "$n.wAkLte4",
        "$n.wAkSeg4",
        "$n.zeroVal"
      ]
    },
    {
      "id": "wAkStep3",
      "op": "logic.if",
      "args": [
        "$n.wAkLte3",
        "$n.wAkSeg3",
        "$n.wAkStep4"
      ]
    },
    {
      "id": "wAkStep2",
      "op": "logic.if",
      "args": [
        "$n.wAkLte2",
        "$n.wAkSeg2",
        "$n.wAkStep3"
      ]
    },
    {
      "id": "wAk",
      "op": "logic.if",
      "args": [
        "$n.wAkLte1",
        "$n.wAkSeg1",
        "$n.wAkStep2"
      ]
    },
    {
      "id": "wCredits",
      "op": "math.add",
      "args": [
        "$n.wAhk",
        "$n.wAk"
      ]
    },
    {
      "id": "wNetTaxRaw",
      "op": "math.sub",
      "args": [
        "$n.wGrossTax",
        "$n.wCredits"
      ]
    },
    {
      "id": "box1TaxWithRulingEur",
      "op": "math.max",
      "args": [
        "$n.wNetTaxRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "nB1Slice",
      "op": "math.min",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.b1LimitCents"
      ]
    },
    {
      "id": "nCapB2",
      "op": "math.min",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.b2LimitCents"
      ]
    },
    {
      "id": "nB2Raw",
      "op": "math.sub",
      "args": [
        "$n.nCapB2",
        "$p.b1LimitCents"
      ]
    },
    {
      "id": "nB2Slice",
      "op": "math.max",
      "args": [
        "$n.nB2Raw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "nB3Raw",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.b2LimitCents"
      ]
    },
    {
      "id": "nB3Slice",
      "op": "math.max",
      "args": [
        "$n.nB3Raw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "nB1Num",
      "op": "math.mul",
      "args": [
        "$n.nB1Slice",
        "$p.b1RateBps"
      ]
    },
    {
      "id": "nB2Num",
      "op": "math.mul",
      "args": [
        "$n.nB2Slice",
        "$p.b2RateBps"
      ]
    },
    {
      "id": "nB3Num",
      "op": "math.mul",
      "args": [
        "$n.nB3Slice",
        "$p.b3RateBps"
      ]
    },
    {
      "id": "nB12Num",
      "op": "math.add",
      "args": [
        "$n.nB1Num",
        "$n.nB2Num"
      ]
    },
    {
      "id": "nB123Num",
      "op": "math.add",
      "args": [
        "$n.nB12Num",
        "$n.nB3Num"
      ]
    },
    {
      "id": "nGrossTax",
      "op": "math.mulDivRound",
      "args": [
        "$n.nB123Num",
        "$p.one",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "nAhkExcessRaw",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.ahkStartCents"
      ]
    },
    {
      "id": "nAhkExcess",
      "op": "math.max",
      "args": [
        "$n.nAhkExcessRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "nAhkPhaseout",
      "op": "math.mulDivRound",
      "args": [
        "$n.nAhkExcess",
        "$p.ahkSlopePer100k",
        "$p.hundredThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "nAhkRem",
      "op": "math.sub",
      "args": [
        "$p.ahkMaxCents",
        "$n.nAhkPhaseout"
      ]
    },
    {
      "id": "nAhkClamped",
      "op": "math.max",
      "args": [
        "$n.nAhkRem",
        "$n.zeroVal"
      ]
    },
    {
      "id": "nAhkAtOrAboveEnd",
      "op": "logic.gte",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.ahkEndCents"
      ]
    },
    {
      "id": "nAhk",
      "op": "logic.if",
      "args": [
        "$n.nAhkAtOrAboveEnd",
        "$n.zeroVal",
        "$n.nAhkClamped"
      ]
    },
    {
      "id": "nAkLte1",
      "op": "logic.lte",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.akT1Cents"
      ]
    },
    {
      "id": "nAkLte2",
      "op": "logic.lte",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.akT2Cents"
      ]
    },
    {
      "id": "nAkLte3",
      "op": "logic.lte",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.akT3Cents"
      ]
    },
    {
      "id": "nAkLte4",
      "op": "logic.lte",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.akT4Cents"
      ]
    },
    {
      "id": "nAkSeg1",
      "op": "math.mulDivRound",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.akR1Per100k",
        "$p.hundredThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "nAkDiff2",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.akT1Cents"
      ]
    },
    {
      "id": "nAkInc2",
      "op": "math.mulDivRound",
      "args": [
        "$n.nAkDiff2",
        "$p.akR2Per100k",
        "$p.hundredThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "nAkSeg2",
      "op": "math.add",
      "args": [
        "$p.akB2Cents",
        "$n.nAkInc2"
      ]
    },
    {
      "id": "nAkDiff3",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.akT2Cents"
      ]
    },
    {
      "id": "nAkInc3",
      "op": "math.mulDivRound",
      "args": [
        "$n.nAkDiff3",
        "$p.akR3Per100k",
        "$p.hundredThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "nAkSeg3",
      "op": "math.add",
      "args": [
        "$p.akB3Cents",
        "$n.nAkInc3"
      ]
    },
    {
      "id": "nAkDiff4",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$p.akT3Cents"
      ]
    },
    {
      "id": "nAkDec4",
      "op": "math.mulDivRound",
      "args": [
        "$n.nAkDiff4",
        "$p.akR4Per100k",
        "$p.hundredThousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "nAkRem4",
      "op": "math.sub",
      "args": [
        "$p.akB4Cents",
        "$n.nAkDec4"
      ]
    },
    {
      "id": "nAkSeg4",
      "op": "math.max",
      "args": [
        "$n.nAkRem4",
        "$n.zeroVal"
      ]
    },
    {
      "id": "nAkStep4",
      "op": "logic.if",
      "args": [
        "$n.nAkLte4",
        "$n.nAkSeg4",
        "$n.zeroVal"
      ]
    },
    {
      "id": "nAkStep3",
      "op": "logic.if",
      "args": [
        "$n.nAkLte3",
        "$n.nAkSeg3",
        "$n.nAkStep4"
      ]
    },
    {
      "id": "nAkStep2",
      "op": "logic.if",
      "args": [
        "$n.nAkLte2",
        "$n.nAkSeg2",
        "$n.nAkStep3"
      ]
    },
    {
      "id": "nAk",
      "op": "logic.if",
      "args": [
        "$n.nAkLte1",
        "$n.nAkSeg1",
        "$n.nAkStep2"
      ]
    },
    {
      "id": "nCredits",
      "op": "math.add",
      "args": [
        "$n.nAhk",
        "$n.nAk"
      ]
    },
    {
      "id": "nNetTaxRaw",
      "op": "math.sub",
      "args": [
        "$n.nGrossTax",
        "$n.nCredits"
      ]
    },
    {
      "id": "box1TaxWithoutRulingEur",
      "op": "math.max",
      "args": [
        "$n.nNetTaxRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "annualNetWithRulingEur",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$n.box1TaxWithRulingEur"
      ]
    },
    {
      "id": "annualNetWithoutRulingEur",
      "op": "math.sub",
      "args": [
        "$in.grossAnnualSalaryEur",
        "$n.box1TaxWithoutRulingEur"
      ]
    },
    {
      "id": "monthlyNetWithRulingEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualNetWithRulingEur",
        "$p.one",
        "$p.twelve"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "annualTaxBoostEur",
      "op": "math.sub",
      "args": [
        "$n.annualNetWithRulingEur",
        "$n.annualNetWithoutRulingEur"
      ]
    },
    {
      "id": "monthlyTaxBoostEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.annualTaxBoostEur",
        "$p.one",
        "$p.twelve"
      ],
      "rounding": "HALF_UP"
    }
  ],
  "outputs": [
    {
      "id": "eligible",
      "ref": "$n.eligible",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "salaryNormEur",
      "ref": "$n.salaryNormEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "wntCapEur",
      "ref": "$n.wntCapEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "taxFreeAllowanceEur",
      "ref": "$n.taxFreeAllowanceEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "taxableSalaryEur",
      "ref": "$n.taxableSalaryEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "isPartialRuling",
      "ref": "$n.isPartialRuling",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "isWntCapped",
      "ref": "$n.isWntCapped",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "effectiveRulingRateBps",
      "ref": "$n.effectiveRulingRateBps",
      "type": "int",
      "primary": false
    },
    {
      "id": "monthlyGrossEur",
      "ref": "$n.monthlyGrossEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "monthlyTaxFreeEur",
      "ref": "$n.monthlyTaxFreeEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "monthlyTaxableEur",
      "ref": "$n.monthlyTaxableEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "max5YearTaxFreeEur",
      "ref": "$n.max5YearTaxFreeEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "box1TaxWithRulingEur",
      "ref": "$n.box1TaxWithRulingEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "box1TaxWithoutRulingEur",
      "ref": "$n.box1TaxWithoutRulingEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualNetWithRulingEur",
      "ref": "$n.annualNetWithRulingEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualNetWithoutRulingEur",
      "ref": "$n.annualNetWithoutRulingEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "monthlyNetWithRulingEur",
      "ref": "$n.monthlyNetWithRulingEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualTaxBoostEur",
      "ref": "$n.annualTaxBoostEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "monthlyTaxBoostEur",
      "ref": "$n.monthlyTaxBoostEur",
      "type": "money",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
