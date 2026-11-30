# 外贸单批报价计算器 / Export quotation calculator

这批货，单件该报多少？ 从商品成本和一批货的费用推到单件报价，核对单位进位后的实际总价。 [打开计算器](https://dapetpet.github.io/skillpay-free-tools/export-quote/)

What unit price covers this shipment? Build a unit quote from goods costs and shipment expenses, then check the exact quoted total. [Open calculator](https://dapetpet.github.io/skillpay-free-tools/en/export-quote/)

## 场景与算法 / Scope and method

同一产品、同一币种、一个批次。加价只以商品成本为基数。按双方约定填卖家实际承担的整批费用，买家自付项目填 0。运费、税率和汇率均由使用者确认。这是售前报价，成交后的退款不参与计算。已知卖家服务费计入其他费用一次。

Use one item, one shipment and one currency. Apply markup to goods cost alone. Enter shipment charges the seller has agreed to cover. Enter zero for buyer-paid items; confirm all freight, tax and currency inputs separately. This pre-sale quote excludes later refunds. Include any agreed seller service fee once in other charges.

整批商品成本＝件数 × 单件成本。整批商品加价额＝商品成本 × 加价率，按币种四舍五入。目标总价＝商品成本＋加价额＋整批包装、运费、保险、其他费和税费。单件报价＝目标总价 ÷ 件数向上取到最小币值。

Multiply units by cost per unit. Apply markup to goods cost once and round it half-up. Add agreed shipment charges. Divide the target total by units, rounding the quoted unit price upward to the next currency tick. Multiply that price by quantity for the actual quoted total.

## 从示例开始 / Worked example

24 件，单件成本 USD 8.40，加价 25%。商品成本 201.60、加价额 50.40、整批费用 58.00，目标 310.00。单价进位到 12.92，实际乘回为 310.08。

For 24 units costing USD 8.40 each with 25% markup, goods cost is 201.60, markup 50.40 and shipment charges 58.00. The target is 310.00. Rounding the unit quote up to 12.92 yields a quoted total of 310.08.

在浏览器中选择“试算示例”，改一个费用并重新计算。编辑后旧结果会清空。输入在打开的页面内计算，刷新后清空。手机下载页面后也可离线打开。

Select **Run example**, change one cost and recalculate. Editing clears the previous result. Values are processed in the page and disappear on reload. The downloaded HTML also works offline.

## 输入 / Inputs

| 字段 / Flag | 用途 / Meaning | 合成输入 / Example |
|---|---|---:|
| `currency` | 币种 / Currency | USD |
| `quantity` | 件数 / Units | 24 |
| `unitCost` | 单件商品成本 / Cost per unit | 8.40 |
| `markupPct` | 商品成本加价率 % / Markup on goods cost % | 25.00 |
| `packing` | 整批包装费 / Shipment packing | 14.00 |
| `freight` | 整批卖家承担运费 / Seller freight for shipment | 36.00 |
| `insurance` | 整批卖家承担保险 / Seller insurance for shipment | 3.00 |
| `otherCharges` | 整批其他报价费用 / Other shipment charges | 4.00 |
| `sellerTax` | 整批卖家承担税费 / Seller-borne taxes for shipment | 1.00 |

币种 USD/CNY/EUR/GBP/HKD/CAD/AUD 保留两位，JPY/KRW 为整数，KWD 保留三位。输入金额须非负、不得有分组逗号或科学计数法，最多 99,999,999,999,999 个最小币值且整数部分最多十二位。所有金额使用一个币种，未知项保留待查。确认为零才填 0。

Use one currency for all entries. USD/CNY/EUR/GBP/HKD/CAD/AUD use two decimal places, JPY/KRW zero, KWD three. Enter nonnegative decimal amounts without separators or exponents; each amount permits up to 99,999,999,999,999 minor units and twelve digits before the point. Leave unknowns unresolved and enter zero only when confirmed.

件数 1–1,000,000，加价率 0%–1000%，最多两位小数。报价按币种最小单位向上取整，产生的整批差额小于件数个最小币值。分别以同一汇率转换好成本后再输入。
Quantity is 1–1,000,000. Markup is 0%–1000% with up to two decimals. Unit price rounds upward; the shipment uplift is less than one tick times quantity. Convert costs separately using a consistent exchange-rate basis before entry.

## 结果 / Results

| 字段 / Output | 含义 / Meaning | 合成结果 / Example |
|---|---|---:|
| `quotedUnitPrice` | 单件报价（向上进位） / Quoted unit price (ceiling) | 12.92 |
| `quotedTotal` | 按单件价乘数量的总价 / Quoted total at unit price | 310.08 |
| `targetTotal` | 进位前目标总价 / Target shipment total | 310.00 |
| `goodsCost` | 整批商品成本 / Goods cost | 201.60 |
| `markup` | 商品加价额 / Markup amount | 50.40 |
| `shipmentCharges` | 整批附加费用 / Shipment charges | 58.00 |
| `roundingUplift` | 单价进位产生的总差额 / Rounding uplift on shipment | 0.08 |

加价率和销售毛利率口径不同。报价仅作内部试算，不分配国际贸易术语责任、不计算汇兑、进口税则、买方落地成本、账期、返利或正式单证。

Markup is measured on cost. This internal estimate does not assign Incoterms responsibilities, convert currencies, determine duties, calculate a buyer’s landed cost, model credit terms or rebates, or issue a formal pro forma invoice.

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

美国国际贸易管理局列举包装运输、保险、税费等出口定价因素。请按实际交易条件确定卖家承担的费用，再输入报价工具。
The U.S. International Trade Administration identifies transport, insurance, taxes and other costs as export-pricing considerations. Decide which agreed costs the seller bears before entering them. [官方资料 / Official background](https://www.trade.gov/pricing-strategy)

[使用许可 / License](LICENSE)
