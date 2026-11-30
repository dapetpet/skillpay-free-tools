---
name: carton-volume-lite
description: Calculate total m³ and carton count for mixed packaging sizes from outer dimensions. Estimate volumetric kg only when the user supplies their own divisor in cm³/kg. Suitable for carton CBM, 纸箱体积 and 体积重试算.
---

# Carton volume and dimensional weight

When the user gives a packing list, take the three **external** dimensions, one unit and a carton count from each packing size. Ask for missing dimensions, ambiguous units or an unspecified count. A quantity of items inside a carton cannot establish a count of cartons. Keep each size on its own row.

Use JSON shaped like `examples/input.json`. Units are `mm`, `cm`, `m`, `in` or `ft`. Dimensions use up to three decimal places and must be positive, at most 1,000 metres per edge. Each row accepts 1–1,000,000 cartons. Up to 200 rows and 1 MiB are accepted. Arithmetic uses exact decimal volume. Do not send files or data externally.

Run `node scripts/calculate.cjs INPUT.json` with Node.js 18 or newer. Return total cartons and total m³. Show row number, size label, quantity, each m³ and line m³ so the user can reconcile the source. Optional `divisorCm3PerKg` must be provided by the user from their own shipping terms in cm³/kg. Absent divisor yields null. The optional total in kg uses the exact consolidated volume and rounds half-up to three decimals. A carrier’s rounding, service surcharges, actual scale weight, chargeable weight, freight rate and cost require separate inputs and rules.

中文：请按规格记录外箱长、宽、高、单位和箱数。混合单位须分行。保留用户给出的体积系数及其单位 cm³/kg，未知时留空。程序输出每箱及每行 CBM、总箱数、总立方米和可选体积重。结果用于复核装箱资料。完整合成用例与边界见 GUIDE.md。

