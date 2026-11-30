# 电商单件保本标价计算器 / Break-even listing price calculator

卖多少才不亏这一件？ 将商品、履约和单件费用加总，按整笔费率舍入，找到刚好覆盖成本的最低标价。 [打开计算器](https://dapetpet.github.io/skillpay-free-tools/break-even-price/)

What price covers this item? Find the smallest listing price that covers one unit’s costs after a percentage selling fee. [Open calculator](https://dapetpet.github.io/skillpay-free-tools/en/break-even-price/)

## 场景与算法 / Scope and method

仅一件、无退款、无折扣、买家不另付运费。佣金只按标价收一次，四舍五入到币种最小单位。按件分摊的固定费与税额需自己确认。

Model one retained unit, no discounts or refunds, with no separate buyer shipping charge. The channel charges one percentage fee on the listed price and rounds it once. Enter known per-unit taxes and fixed charges.

单件合计成本＝商品成本＋卖家运费＋固定费＋卖家税费。逐个币种最小刻度求满足“标价 − 四舍五入后的佣金 ≥ 合计成本”的首个标价，另列低一档结果作对照。

Total costs include the item, freight, fixed fees and seller tax. Find the first currency tick for which listing price less the rounded selling fee covers that total. The previous tick shows what happens immediately below break-even.

## 从示例开始 / Worked example

合计成本 60.00，费率 5%。标价 63.16 时佣金 3.16，贡献为零。低一分卖 63.15 时佣金仍为 3.16，因此亏 0.01。

With total cost 60.00 and a 5% selling fee, the fee at 63.16 rounds to 3.16 and leaves zero. At 63.15 the fee still rounds to 3.16, leaving a loss of 0.01.

在浏览器中选择“试算示例”，改一个费用并重新计算。编辑后旧结果会清空。输入在打开的页面内计算，刷新后清空。手机下载页面后也可离线打开。

Select **Run example**, change one cost and recalculate. Editing clears the previous result. Values are processed in the page and disappear on reload. The downloaded HTML also works offline.

## 输入 / Inputs

| 字段 / Flag | 用途 / Meaning | 合成输入 / Example |
|---|---|---:|
| `currency` | 币种 / Currency | CNY |
| `unitCost` | 单件商品成本 / Cost per unit | 50.00 |
| `sellerFreight` | 卖家单件运费 / Seller freight per unit | 6.00 |
| `fixedFee` | 每件固定费用 / Fixed fee per unit | 2.00 |
| `sellerTax` | 每件卖家承担税费 / Seller-borne tax per unit | 2.00 |
| `feePct` | 标价抽佣费率 % / Fee on listing price % | 5.00 |

币种 USD/CNY/EUR/GBP/HKD/CAD/AUD 保留两位，JPY/KRW 为整数，KWD 保留三位。输入金额须非负、不得有分组逗号或科学计数法，最多 99,999,999,999,999 个最小币值且整数部分最多十二位。所有金额使用一个币种，未知项保留待查。确认为零才填 0。

Use one currency for all entries. USD/CNY/EUR/GBP/HKD/CAD/AUD use two decimal places, JPY/KRW zero, KWD three. Enter nonnegative decimal amounts without separators or exponents; each amount permits up to 99,999,999,999,999 minor units and twelve digits before the point. Leave unknowns unresolved and enter zero only when confirmed.

费率 0%–99.99%，最多两位小数。手续费按单件标价四舍五入一次。价格计算假设可用每个最小币值，不包含尾数定价规则。
Fee rate is 0%–99.99% with at most two decimals. The fee rounds once to the currency tick. All currency ticks are assumed available as listing prices.

## 结果 / Results

| 字段 / Output | 含义 / Meaning | 合成结果 / Example |
|---|---|---:|
| `breakEvenPrice` | 最低保本标价 / Minimum break-even price | 63.16 |
| `costToCover` | 单件合计成本 / Unit costs to cover | 60.00 |
| `roundedFee` | 此标价的渠道费 / Rounded selling fee | 3.16 |
| `contribution` | 此标价的贡献利润 / Contribution at this price | 0.00 |
| `previousPrice` | 再低一个最小单位 / Previous price tick | 63.15 |
| `previousContribution` | 低一档时的贡献利润 / Contribution one tick lower | -0.01 |

费率须低于 100%。成本为零时，数学最低标价为零，低一档没有定义；店铺最低售价以平台为准。阶梯佣金、促销券、按税后价收费、整单合并舍入及退货准备金均需另算。

Rates must be below 100%. With zero costs, the mathematical minimum is zero and there is no previous tick. Storefront price floors may differ. Tiered fees, coupons, tax-inclusive fee bases, multi-item fee rounding and return reserves require different inputs or models.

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

Shopify 解释单次销售的贡献可用于覆盖成本。这里解的是一件商品的标价下限，未估算固定开支需要多少销量才能摊平。
Shopify explains how contribution per sale helps cover costs. This tool solves a listing-price floor for one item; monthly break-even sales volume requires a different calculation. [官方资料 / Official background](https://www.shopify.com/blog/break-even-analysis)

[使用许可 / License](LICENSE)
