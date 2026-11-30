---
name: export-margin-lite
description: Export quote gross margin sensitivity calculator for one synthetic or user-supplied scenario. Keep the customer quote fixed. Compare the shipment’s gross margin when goods costs change, freight changes, or both change together. 出口报价毛利敏感性计算器，适用于“给客户报过价以后，运费涨价还能赚多少？”。
---

# 出口报价毛利敏感性计算器 / Export quote gross margin sensitivity calculator

使用一份已知报价、同款货物和同一币种。客户另付的运费才列到收入；若已含在货价里，请填 0。运费成本填卖家实际承担的整批金额。其他直接成本一次列入包装、保险、已知服务费及卖家负担税费，排除代收税。

1. 确认用户要算的是本说明的场景和币种。按 GUIDE.md 中的字段取数，金额保留为十进制文本。缺失或含义不清时，先一次性询问所缺项目。已确认为零的项目填 0。
2. 在本技能目录用 Node.js 18 或更高版本运行本地命令，先读 `node scripts/calculate.cjs --help` 的完整字段。使用 `--input <本地单条 JSON>` 或 `--字段 值`，标准输出即计算结果。
3. 用用户语言回复金额、币种、关键假设及例外。计算报错时展示字段名。禁止根据缺失信息自行选币种、补税率或估计费用。

## English workflow

Use one fixed quote, one item and one currency. Enter separate buyer freight only if it is billed on top of the unit price. Enter the seller’s full shipment freight cost. Include packing, insurance, agreed fees and seller-borne taxes once in other direct costs. Exclude pass-through tax.

Collect every field in [GUIDE.md](GUIDE.md), including explicit zeros. Ask the user about missing values, fee, tax and freight bases, and the common currency. Run `node scripts/calculate.cjs --input examples/input.json` for the example or use named flags. Report the requested result in their currency along with the basis and any undefined ratio. Never make a payment, fetch a rate or modify a listing.

[中文网页版](https://dapetpet.github.io/skillpay-free-tools/export-margin/) · [English browser tool](https://dapetpet.github.io/skillpay-free-tools/en/export-margin/) · [License](LICENSE)
