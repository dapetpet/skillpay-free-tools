# 纸箱体积计算器 · Carton volume calculator

填外箱长、宽、高，选同一行三边的单位，再填该规格的箱数。多种尺寸用多行。长为 0.6 米的箱子也可记为 60 厘米，整行统一单位即可。网页打开即可运行，不需要注册或上传。Native 版本需要 Node.js 18+，运行 `node scripts/calculate.cjs examples/input.json`。

| 合成装箱规格 | 每箱 m³ | 小计 m³ |
| --- | ---: | ---: |
| 60 × 40 × 30 cm，10 箱 | 0.072 | 0.72 |
| 500 × 400 × 250 mm，4 箱 | 0.05 | 0.20 |

14 箱共 0.92 m³。若用户给出的示例系数为 5000 cm³/kg，体积重为 184.000 kg。清空系数仅计算箱数与体积。实际运输合同另行确定如何逐箱进位和取计费重量。原尺寸缺失或单位未知时请先补资料。网页修改输入后需重新计算。

Enter **outer** length, width and height, their common unit and the box count for each packing size. Combine separate rows to use different units. The example combines ten 60 × 40 × 30 cm boxes (0.72 m³) and four 500 × 400 × 250 mm boxes (0.20 m³). Together they total 14 boxes and 0.92 m³. Supplying the example divisor of 5,000 cm³/kg produces 184.000 volumetric kg. Leave the divisor empty to get volume only. Carrier chargeable weight, billable per-package rounding, actual freight, packing efficiency and load fit require other information.

Both presentations use the same unit conversion and exact arithmetic. The output JSON is recorded under `examples/output.json`. Run the included regression checks with `node tests/check.cjs`. All example numbers are synthetic.

