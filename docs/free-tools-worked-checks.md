# Three spreadsheet and website checks you can run before handoff

[简体中文](free-tools-worked-checks.zh-CN.md) · [Open all three browser tools](https://dapetpet.github.io/skillpay-free-tools/)

Use the built-in synthetic inputs on the page. The browser editions process locally. Use only column names for the two tabular checks and an approved, non-sensitive address list for the website check.

## Store reconciliation before importing sales and commission CSVs

Copy one header row from each of your sales/refund, rate-rule and statement exports. Try the example first. Nine event fields match. The rate table is missing a commission rate, and statement columns 7 and 8 both look like posted commission. Check the export's definitions before choosing a column. This stage checks whether the tables are ready to compare.

[Browser check](https://dapetpet.github.io/skillpay-free-tools/store-settlement/) · [Local run and sample result](../skills/ecommerce-settlement-header-check/GUIDE.md) · [Full commission reconciliation](https://skillpay.alipay.com/shelf/product?productId=P0806000215848578&merchantCode=office-trade-tools)

## Compare supplier quote headers before working through an MOQ or price tier

Paste only the quotation header. The example shows a missing expiry field and two possible supplier columns, numbered 1 and 15. Confirm which column your supplier intended. Include currency, tax basis, shipping basis, trade term and named place before comparing prices.

[Browser check](https://dapetpet.github.io/skillpay-free-tools/supplier-quote/) · [Local run and sample result](../skills/supplier-quote-header-check/GUIDE.md) · [Full quantity-tier comparison](https://skillpay.alipay.com/shelf/product?productId=P0806000215843489&merchantCode=office-trade-tools)

## Check an old-to-new URL table before launching a redesign

Paste two columns of old and new addresses. The seven-row example marks four as needing correction, two requiring review, and one with no flag. Fix rows with competing targets and blank destinations before deployment. Ask whether converging old URLs should share one new page. Download the CSV handoff. The mapping checker does not visit sites.

[Browser check](https://dapetpet.github.io/skillpay-free-tools/url-mapping/) · [Worked run and CSV instructions](url-mapping-check-lite.md) · [Review recorded redirects in a professional workbook](https://skillpay.alipay.com/shelf/product?productId=P0806000215848573&merchantCode=office-trade-tools)

The five repository tools and associated materials follow the [public-use license](../LICENSE).
