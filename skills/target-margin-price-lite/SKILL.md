---
name: target-margin-price-lite
description: Target contribution margin pricing calculator for one synthetic or user-supplied scenario. Find the first listing price that meets a positive contribution-margin target after item costs, seller expenses and a rounded selling fee. 目标贡献率定价计算器，适用于“每单要留 20%，最低标多少钱？”。
---

# 目标贡献率定价计算器 / Target contribution margin pricing calculator

适用于一件售出并保留的商品。标价为未含代收税的实际成交价，买家不另付运费。费用以同一币种按件填写，渠道费只按标价收一次。目标贡献率的分母是成交价。

1. 确认用户要算的是本说明的场景和币种。按 GUIDE.md 中的字段取数，金额保留为十进制文本。缺失或含义不清时，先一次性询问所缺项目。已确认为零的项目填 0。
2. 在本技能目录用 Node.js 18 或更高版本运行本地命令，先读 `node scripts/calculate.cjs --help` 的完整字段。使用 `--input <本地单条 JSON>` 或 `--字段 值`，标准输出即计算结果。
3. 用用户语言回复金额、币种、关键假设及例外。计算报错时展示字段名。禁止根据缺失信息自行选币种、补税率或估计费用。

## English workflow

Model one retained unit at the actual listing price, excluding pass-through taxes. The buyer pays no separate freight. Use costs in one currency and a single percentage fee on the listing price. The contribution-margin denominator is the selling price.

Collect every field in [GUIDE.md](GUIDE.md), including explicit zeros. Ask the user about missing values, fee, tax and freight bases, and the common currency. Run `node scripts/calculate.cjs --input examples/input.json` for the example or use named flags. Report the requested result in their currency along with the basis and any undefined ratio. Never make a payment, fetch a rate or modify a listing.

[中文网页版](https://dapetpet.github.io/skillpay-free-tools/target-margin-price/) · [English browser tool](https://dapetpet.github.io/skillpay-free-tools/en/target-margin-price/) · [License](LICENSE)
