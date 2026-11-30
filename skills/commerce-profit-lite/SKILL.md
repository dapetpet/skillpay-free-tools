---
name: commerce-profit-lite
description: Order contribution profit calculator for one synthetic or user-supplied scenario. Check what one order line contributes after refunds, stock costs, channel fees and fulfillment. 电商单笔贡献利润计算器，适用于“退款后这单还赚多少？”。
---

# 电商单笔贡献利润计算器 / Order contribution profit calculator

同款、同币种，一次算一条订单。单价不含代收税，退款只填货款。净运费另扣已退运费，渠道费扣除已退手续费。仅可再次出售的退货才减少商品成本。

1. 确认用户要算的是本说明的场景和币种。按 GUIDE.md 中的字段取数，金额保留为十进制文本。缺失或含义不清时，先一次性询问所缺项目。已确认为零的项目填 0。
2. 在本技能目录用 Node.js 18 或更高版本运行本地命令，先读 `node scripts/calculate.cjs --help` 的完整字段。使用 `--input <本地单条 JSON>` 或 `--字段 值`，标准输出即计算结果。
3. 用用户语言回复金额、币种、关键假设及例外。计算报错时展示字段名。禁止根据缺失信息自行选币种、补税率或估计费用。

## English workflow

Use one SKU and one currency. Exclude pass-through taxes. Enter merchandise refunds separately from net shipping collected. Use channel fees after credits. Restore cost only for units actually returned to sellable stock.

Collect every field in [GUIDE.md](GUIDE.md), including explicit zeros. Ask the user about missing values, refund or freight bases, and the common currency. Run `node scripts/calculate.cjs --input examples/input.json` for the example or use named flags. Report the requested result in their currency along with the basis and any undefined ratio. Never make a payment, fetch a rate or modify a listing.

[中文网页版](https://dapetpet.github.io/skillpay-free-tools/commerce-profit/) · [English browser tool](https://dapetpet.github.io/skillpay-free-tools/en/commerce-profit/) · [License](LICENSE)
