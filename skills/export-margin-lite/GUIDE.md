# 出口报价毛利敏感性计算器 / Export quote gross margin sensitivity calculator

成本或运费变了，这张报价还剩多少毛利？ 固定客户报价，分别试算货物成本变化、运费变化和两者同时变化时的整批毛利。 [打开计算器](https://dapetpet.github.io/skillpay-free-tools/export-margin/)

How much margin survives a cost change? Keep the customer quote fixed. Compare the shipment’s gross margin when goods costs change, freight changes, or both change together. [Open calculator](https://dapetpet.github.io/skillpay-free-tools/en/export-margin/)

## 场景与算法 / Scope and method

使用一份已知报价、同款货物和同一币种。客户另付的运费才列到收入；若已含在货价里，请填 0。运费成本填卖家实际承担的整批金额。其他直接成本一次列入包装、保险、已知服务费及卖家负担税费，排除代收税。

Use one fixed quote, one item and one currency. Enter separate buyer freight only if it is billed on top of the unit price. Enter the seller’s full shipment freight cost. Include packing, insurance, agreed fees and seller-borne taxes once in other direct costs. Exclude pass-through tax.

收入＝件数 × 客户单价＋另收运费。基准毛利＝收入 − 整批货物成本 − 卖家运费 − 其他直接成本。把货物与运费各自乘以“1＋变化率”，分别按币种四舍五入，再计算三种情形。毛利率分母始终为同一个报价收入。

Revenue equals units times quoted unit price plus separately billed freight. Subtract goods, seller freight and other direct costs for the baseline. Apply each change to its original shipment cost and round each changed amount once. Recompute profit with goods only, freight only and both changes. Divide all margins by the same quoted revenue.

## 从示例开始 / Worked example

24 件 × USD 12.92，单件成本 8.40，卖家运费 36.00，其他成本 22.00。当前毛利 50.48，毛利率 16.28%。货物成本涨 10% 后毛利 30.32；仅运费涨 25% 时毛利 41.48；同时上涨后剩 21.32，毛利率 6.88%。

24 units at USD 12.92 with unit cost 8.40, freight 36.00 and other costs 22.00 yield 50.48 current gross profit (16.28%). A 10% goods-cost increase alone leaves 30.32. A 25% freight increase alone leaves 41.48. Together they leave 21.32 (6.88%).

在浏览器中选择“试算示例”，改一个费用并重新计算。编辑后旧结果会清空。输入在打开的页面内计算，刷新后清空。手机下载页面后也可离线打开。

Select **Run example**, change one cost and recalculate. Editing clears the previous result. Values are processed in the page and disappear on reload. The downloaded HTML also works offline.

## 输入 / Inputs

| 字段 / Flag | 用途 / Meaning | 合成输入 / Example |
|---|---|---:|
| `currency` | 整批统一币种 / Shipment currency | USD |
| `quantity` | 件数 / Units quoted | 24 |
| `unitPrice` | 给客户的折后单价 / Quoted price per unit after discounts | 12.92 |
| `buyerFreight` | 向客户另收的整批运费 / Separate freight charged to buyer | 0.00 |
| `unitCost` | 当前单件货物成本 / Current goods cost per unit | 8.40 |
| `sellerFreight` | 当前整批卖家承担的运费 / Current freight paid by seller | 36.00 |
| `otherCosts` | 整批其他直接成本合计 / Other direct shipment costs | 22.00 |
| `goodsChangePct` | 货物成本变化 %（下降填负） / Goods cost change % (negative for savings) | 10.00 |
| `freightChangePct` | 卖家运费变化 %（下降填负） / Seller freight change % (negative for savings) | 25.00 |

币种 USD/CNY/EUR/GBP/HKD/CAD/AUD 保留两位，JPY/KRW 为整数，KWD 保留三位。输入金额须非负、不得有分组逗号或科学计数法，最多 99,999,999,999,999 个最小币值且整数部分最多十二位。所有金额使用一个币种，未知项保留待查。确认为零才填 0。

Use one currency for all entries. USD/CNY/EUR/GBP/HKD/CAD/AUD use two decimal places, JPY/KRW zero, KWD three. Enter nonnegative decimal amounts without separators or exponents; each amount permits up to 99,999,999,999,999 minor units and twelve digits before the point. Leave unknowns unresolved and enter zero only when confirmed.

件数 1 至 1,000,000。货物、运费变化率各可从 −100% 至 +1000%，最多两位小数。变化后成本按整批各分项四舍五入，恰好半个币值取上。利润可为负数，比例显示到百分数小数点后两位。

Quantity is 1–1,000,000. Cost changes range from −100% to +1000%, with up to two decimals. Each changed shipment cost rounds separately to the nearest currency unit of precision, half up. Profits may be negative. Percentages display to two decimal places.

## 结果 / Results

| 字段 / Output | 含义 / Meaning | 合成结果 / Example |
|---|---|---:|
| `stressedProfit` | 两项同时变化后的整批毛利 / Gross profit after both changes | 21.32 |
| `stressedMarginPct` | 两项同时变化后的毛利率 / Margin after both changes | 6.88 |
| `baseProfit` | 当前整批毛利 / Current shipment gross profit | 50.48 |
| `baseMarginPct` | 当前毛利率 / Current gross margin | 16.28 |
| `goodsOnlyProfit` | 只变货物成本时的毛利 / Profit with goods change only | 30.32 |
| `goodsOnlyMarginPct` | 只变货物成本时的毛利率 / Margin with goods change only | 9.78 |
| `freightOnlyProfit` | 只变运费时的毛利 / Profit with freight change only | 41.48 |
| `freightOnlyMarginPct` | 只变运费时的毛利率 / Margin with freight change only | 13.38 |
| `revenue` | 固定整批报价收入 / Fixed quoted revenue | 310.08 |
| `goodsCostDelta` | 整批货物成本变动额 / Change in shipment goods cost | 20.16 |
| `freightCostDelta` | 整批卖家运费变动额 / Change in seller freight | 9.00 |

变化率可正可负；同一笔费用只纳入一个项目。零收入时仍列示毛利额，毛利率显示无定义。该报价情景不预测汇率、退货、账期、公司固定开销或买方清关成本。成交后的退款与折让须另行核对。

Changes can be increases or savings. Allocate each charge once. A zero-revenue quote still shows monetary results; percentage margins are undefined. This quote scenario does not forecast exchange rates, returns, credit terms, overhead or the buyer’s clearance costs. Reconcile later refunds and allowances separately.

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

美国国际贸易管理局列出运输、税费和保险等出口定价考虑因素。本试算使用操作者已确定的数字，不查询运价、税则或汇率。

The International Trade Administration identifies transport, tax and insurance as export-pricing considerations. This scenario uses supplied amounts and does not retrieve freight rates, tariffs or exchange rates. [官方资料 / Official background](https://www.trade.gov/pricing-strategy)

[使用许可 / License](LICENSE)
