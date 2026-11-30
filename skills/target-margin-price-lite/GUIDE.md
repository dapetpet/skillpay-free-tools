# 目标贡献率定价计算器 / Target contribution margin pricing calculator

每卖一件想留下 20%，该标多少钱？ 输入单件成本、渠道费率和目标贡献率，找出达到目标的最低标价，并核对低一档的结果。 [打开计算器](https://dapetpet.github.io/skillpay-free-tools/target-margin-price/)

What price leaves your target margin? Find the first listing price that meets a positive contribution-margin target after item costs, seller expenses and a rounded selling fee. [Open calculator](https://dapetpet.github.io/skillpay-free-tools/en/target-margin-price/)

## 场景与算法 / Scope and method

适用于一件售出并保留的商品。标价为未含代收税的实际成交价，买家不另付运费。费用以同一币种按件填写，渠道费只按标价收一次。目标贡献率的分母是成交价。

Model one retained unit at the actual listing price, excluding pass-through taxes. The buyer pays no separate freight. Use costs in one currency and a single percentage fee on the listing price. The contribution-margin denominator is the selling price.

先加总商品、卖家运费、固定费和卖家税费。每个可报价的币值按“标价 − 成本 − 四舍五入后的渠道费”计算单件贡献。用未舍入的贡献率判断是否达标，显示值保留两位小数。

Add goods, freight, fixed fees and seller tax. At each candidate price tick, subtract those costs and the half-up rounded selling fee. Compare contribution divided by selling price to the target exactly; round percentages only for display.

## 从示例开始 / Worked example

成本 50.00、运费 6.00、固定费与卖家税费各 2.00，共 60.00。渠道抽 5%，目标 20% 时，标价 80.00 可留下 16.00。降到 79.99 会留下 15.99，贡献率约 19.99%。

Goods cost 50.00, freight 6.00, fixed fee 2.00 and seller tax 2.00 total 60.00. With a 5% fee and a 20% target, 80.00 leaves 16.00. At 79.99, contribution falls to 15.99 and the margin is about 19.99%.

在浏览器中选择“试算示例”，改一个费用并重新计算。编辑后旧结果会清空。输入在打开的页面内计算，刷新后清空。手机下载页面后也可离线打开。

Select **Run example**, change one cost and recalculate. Editing clears the previous result. Values are processed in the page and disappear on reload. The downloaded HTML also works offline.

## 输入 / Inputs

| 字段 / Flag | 用途 / Meaning | 合成输入 / Example |
|---|---|---:|
| `currency` | 币种 / Currency | CNY |
| `unitCost` | 单件商品成本 / Goods cost per unit | 50.00 |
| `sellerFreight` | 卖家单件运费 / Seller freight per unit | 6.00 |
| `fixedFee` | 每件固定费用 / Fixed fee per unit | 2.00 |
| `sellerTax` | 每件卖家承担税费 / Seller-borne tax per unit | 2.00 |
| `feePct` | 按标价收取的渠道费率 % / Selling fee on listing price % | 5.00 |
| `targetMarginPct` | 目标贡献率 % / Target contribution margin % | 20.00 |

币种 USD/CNY/EUR/GBP/HKD/CAD/AUD 保留两位，JPY/KRW 为整数，KWD 保留三位。输入金额须非负、不得有分组逗号或科学计数法，最多 99,999,999,999,999 个最小币值且整数部分最多十二位。所有金额使用一个币种，未知项保留待查。确认为零才填 0。

Use one currency for all entries. USD/CNY/EUR/GBP/HKD/CAD/AUD use two decimal places, JPY/KRW zero, KWD three. Enter nonnegative decimal amounts without separators or exponents; each amount permits up to 99,999,999,999,999 minor units and twelve digits before the point. Leave unknowns unresolved and enter zero only when confirmed.

目标贡献率范围 0.01% 至 100%，渠道费率 0% 至 100%，均最多两位小数。同一分档内手续费按最近币值舍入，正好半个币值时向上。

The target range is 0.01%–100%. The selling fee rate is 0%–100%. Rates have up to two decimals. Selling fees round to the nearest currency tick, with half ticks rounded upward.

## 结果 / Results

| 字段 / Output | 含义 / Meaning | 合成结果 / Example |
|---|---|---:|
| `minimumPrice` | 达到目标的最低标价 / Minimum qualifying price | 80.00 |
| `contribution` | 该标价的单件贡献 / Contribution at this price | 16.00 |
| `actualMarginPct` | 实际贡献率 / Actual contribution margin | 20.00 |
| `roundedFee` | 四舍五入后的渠道费 / Rounded selling fee | 4.00 |
| `costToCover` | 合计固定金额成本 / Total entered unit costs | 60.00 |
| `previousPrice` | 比最低标价再低一档 / One price tick lower | 79.99 |
| `previousContribution` | 低一档的单件贡献 / Contribution one tick lower | 15.99 |
| `previousMarginPct` | 低一档的贡献率 / Margin one tick lower | 19.99 |

已知退款、促销券、跨商品组合、平台最低售价或阶梯佣金须另行建模。最小标价至少是一个币值刻度。手续费跳档时贡献率可能暂时下降，改成其他标价需要重算；当前条件无可行标价时会说明原因。

Refunds, promotions, mixed-item baskets, storefront minimums and tiered commissions require another model. Prices start at one currency tick. A fee rounding jump can temporarily reduce margin as the price rises. An infeasible target returns a clear error.

## 在本机运行 / Run locally

从本 Skill 目录运行，Node.js 18+，无需第三方软件包。英文参数的示例值可由代理按上表整理。

Use Node.js 18 or later in this skill directory; no third-party packages are required. Money and percentage values in JSON should be decimal strings.

```sh
node scripts/calculate.cjs --example
node scripts/calculate.cjs --input examples/input.json
node scripts/calculate.cjs --help
node tests/check.cjs
```

## 口径参考 / Background

Shopify 提供商品成本和利润率的报告口径。此试算加入卖家费用，按单件实际成交价求目标贡献率。

Shopify documents cost and margin reporting. This tool uses seller-entered fees to solve the price for a target unit contribution margin. [官方资料 / Official background](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports)

[使用许可 / License](LICENSE)
