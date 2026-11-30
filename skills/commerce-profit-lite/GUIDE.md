# 电商单笔贡献利润计算器 / Order contribution profit calculator

这单实际留下多少钱？ 填入一单同款商品的实收、退款、进货与履约成本，查看贡献利润和利润率。 [打开计算器](https://dapetpet.github.io/skillpay-free-tools/commerce-profit/)

What did this order earn? Check what one order line contributes after refunds, stock costs, channel fees and fulfillment. [Open calculator](https://dapetpet.github.io/skillpay-free-tools/en/commerce-profit/)

## 场景与算法 / Scope and method

同款、同币种，一次算一条订单。单价不含代收税，退款只填货款。净运费另扣已退运费，渠道费扣除已退手续费。仅可再次出售的退货才减少商品成本。

Use one SKU and one currency. Exclude pass-through taxes. Enter merchandise refunds separately from net shipping collected. Use channel fees after credits. Restore cost only for units actually returned to sellable stock.

商品净额＝折后单价 × 件数 − 已退货款。净收入＝商品净额＋实收净运费。耗用成本＝（件数 − 已恢复库存件数）× 单件成本。贡献利润＝净收入 − 耗用成本 − 卖家运费 − 渠道费 − 卖家税费。

Net merchandise equals units × discounted price less merchandise refunds. Add net customer freight; subtract recognized stock cost, seller freight, net channel fees and other seller-borne taxes. Recognized cost uses only units not returned to sellable inventory.

## 从示例开始 / Worked example

3 件各 40.00，退货款 20.00。1 件恢复库存，单件成本 12.50。加净运费 3.00 后收入 103.00；扣耗用成本 25.00、其他成本 14.00，留下 64.00，利润率 62.14%。

Three units at 40.00, with 20.00 refunded and one unit restocked at 12.50 cost. Net shipping adds 3.00. Net receipts are 103.00. Subtract 25.00 in stock costs and 14.00 in other costs to get 64.00 contribution, or 62.14%.

在浏览器中选择“试算示例”，改一个费用并重新计算。编辑后旧结果会清空。输入在打开的页面内计算，刷新后清空。手机下载页面后也可离线打开。

Select **Run example**, change one cost and recalculate. Editing clears the previous result. Values are processed in the page and disappear on reload. The downloaded HTML also works offline.

## 输入 / Inputs

| 字段 / Flag | 用途 / Meaning | 合成输入 / Example |
|---|---|---:|
| `currency` | 币种 / Currency | CNY |
| `quantity` | 件数 / Units | 3 |
| `unitPrice` | 折后单价 / Discounted unit price | 40.00 |
| `refund` | 已退货款总额 / Merchandise refunded | 20.00 |
| `restocked` | 已恢复可售库存的件数 / Units returned to sellable stock | 1 |
| `unitCost` | 单件商品成本 / Cost per unit | 12.50 |
| `buyerFreight` | 向买家实收净运费 / Net shipping collected | 3.00 |
| `sellerFreight` | 卖家实际承担运费 / Shipping paid by seller | 8.50 |
| `channelFee` | 实际净渠道费 / Net channel fees | 4.20 |
| `sellerTax` | 卖家承担的其他税费 / Other seller-borne taxes | 1.30 |

币种 USD/CNY/EUR/GBP/HKD/CAD/AUD 保留两位，JPY/KRW 为整数，KWD 保留三位。输入金额须非负、不得有分组逗号或科学计数法，最多 99,999,999,999,999 个最小币值且整数部分最多十二位。所有金额使用一个币种，未知项保留待查。确认为零才填 0。

Use one currency for all entries. USD/CNY/EUR/GBP/HKD/CAD/AUD use two decimal places, JPY/KRW zero, KWD three. Enter nonnegative decimal amounts without separators or exponents; each amount permits up to 99,999,999,999,999 minor units and twelve digits before the point. Leave unknowns unresolved and enter zero only when confirmed.

件数 1–1,000,000，恢复库存件数 0 至售出件数，退款额不超过折后商品原额。结果利润率按四舍五入到百分数小数点后两位，负数按绝对值舍入后恢复符号。
Quantity is 1–1,000,000. Restocked units cannot exceed units sold; refunds cannot exceed merchandise charged. Margin is rounded to two decimal percentage points, with ties away from zero.

## 结果 / Results

| 字段 / Output | 含义 / Meaning | 合成结果 / Example |
|---|---|---:|
| `contribution` | 贡献利润 / Contribution profit | 64.00 |
| `netReceipts` | 净收入（含实收运费） / Net receipts incl. shipping | 103.00 |
| `merchandiseNet` | 净商品销售额 / Net merchandise sales | 100.00 |
| `recognizedCost` | 已耗商品成本 / Recognized product cost | 25.00 |
| `otherCosts` | 运费、渠道费及税费 / Shipping, fees and taxes | 14.00 |
| `marginPct` | 贡献利润率 % / Contribution margin % | 62.14 |

全退且净收入为零时利润率无分母，显示空值；亏损按负数显示。代收的销项税不计收入。未计广告、固定房租和跨期调整。某项未知时请先查订单或发票。

Zero net receipts leave the margin undefined. Losses remain negative. Pass-through sales tax, advertising, overhead and cross-period adjustments are outside this one-line scenario. Look up missing inputs before calculating.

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

Shopify 的利润报告将缺失成本、折扣与退款视为影响利润口径的项目。网页试算额外列入实际卖家费用。
Shopify documents how recorded costs, discounts and refunds affect profit reports. This calculator also exposes seller-entered fees. [官方资料 / Official background](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports)

[使用许可 / License](LICENSE)
