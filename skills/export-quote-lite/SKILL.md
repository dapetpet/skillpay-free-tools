---
name: export-quote-lite
description: Export quotation calculator for one synthetic or user-supplied scenario. Build a unit quote from goods costs and shipment expenses, then check the exact quoted total. 外贸单批报价计算器，适用于“单价进位后，这批货总额是多少？”。
---

# 外贸单批报价计算器 / Export quotation calculator

同一产品、同一币种、一个批次。加价只以商品成本为基数。按双方约定填卖家实际承担的整批费用，买家自付项目填 0。运费、税率和汇率均由使用者确认。这是售前报价，成交后的退款不参与计算。已知卖家服务费计入其他费用一次。

1. 确认用户要算的是本说明的场景和币种。按 GUIDE.md 中的字段取数，金额保留为十进制文本。缺失或含义不清时，先一次性询问所缺项目。已确认为零的项目填 0。
2. 在本技能目录用 Node.js 18 或更高版本运行本地命令，先读 `node scripts/calculate.cjs --help` 的完整字段。使用 `--input <本地单条 JSON>` 或 `--字段 值`，标准输出即计算结果。
3. 用用户语言回复金额、币种、关键假设及例外。计算报错时展示字段名。禁止根据缺失信息自行选币种、补税率或估计费用。

## English workflow

Use one item, one shipment and one currency. Apply markup to goods cost alone. Enter shipment charges the seller has agreed to cover. Enter zero for buyer-paid items; confirm all freight, tax and currency inputs separately. This pre-sale quote excludes later refunds. Include any agreed seller service fee once in other charges.

Collect every field in [GUIDE.md](GUIDE.md), including explicit zeros. Ask the user about missing values, refund or freight bases, and the common currency. Run `node scripts/calculate.cjs --input examples/input.json` for the example or use named flags. Report the requested result in their currency along with the basis and any undefined ratio. Never make a payment, fetch a rate or modify a listing.

[中文网页版](https://dapetpet.github.io/skillpay-free-tools/export-quote/) · [English browser tool](https://dapetpet.github.io/skillpay-free-tools/en/export-quote/) · [License](LICENSE)
