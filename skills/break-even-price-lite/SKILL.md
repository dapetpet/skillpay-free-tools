---
name: break-even-price-lite
description: Break-even listing price calculator for one synthetic or user-supplied scenario. Find the smallest listing price that covers one unit’s costs after a percentage selling fee. 电商单件保本标价计算器，适用于“佣金按单四舍五入，我最低能标多少？”。
---

# 电商单件保本标价计算器 / Break-even listing price calculator

仅一件、无退款、无折扣、买家不另付运费。佣金只按标价收一次，四舍五入到币种最小单位。按件分摊的固定费与税额需自己确认。

1. 确认用户要算的是本说明的场景和币种。按 GUIDE.md 中的字段取数，金额保留为十进制文本。缺失或含义不清时，先一次性询问所缺项目。已确认为零的项目填 0。
2. 在本技能目录用 Node.js 18 或更高版本运行本地命令，先读 `node scripts/calculate.cjs --help` 的完整字段。使用 `--input <本地单条 JSON>` 或 `--字段 值`，标准输出即计算结果。
3. 用用户语言回复金额、币种、关键假设及例外。计算报错时展示字段名。禁止根据缺失信息自行选币种、补税率或估计费用。

## English workflow

Model one retained unit, no discounts or refunds, with no separate buyer shipping charge. The channel charges one percentage fee on the listed price and rounds it once. Enter known per-unit taxes and fixed charges.

Collect every field in [GUIDE.md](GUIDE.md), including explicit zeros. Ask the user about missing values, refund or freight bases, and the common currency. Run `node scripts/calculate.cjs --input examples/input.json` for the example or use named flags. Report the requested result in their currency along with the basis and any undefined ratio. Never make a payment, fetch a rate or modify a listing.

[中文网页版](https://dapetpet.github.io/skillpay-free-tools/break-even-price/) · [English browser tool](https://dapetpet.github.io/skillpay-free-tools/en/break-even-price/) · [License](LICENSE)
