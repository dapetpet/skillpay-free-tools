# Five small tools for spreadsheet handoff, onboarding and price checks

[简体中文](p14-worked-examples.zh-CN.md) · [Open the English tools directory](https://dapetpet.github.io/skillpay-free-tools/en/)

## Check the inputs before merging sheets

In Excel, copy the top row from each tab. In the [Excel header comparison](https://dapetpet.github.io/skillpay-free-tools/en/excel-header-compare/), load the synthetic example. SKU matches SKU after normalization. Product and Description need human mapping. The second sheet has Unit price in both columns 3 and 4. Export the CSV for the person who owns the data and resolve that duplicate before merging.

## Assign dates without requesting employee information

The [new-hire checklist](https://dapetpet.github.io/skillpay-free-tools/en/onboarding-checklist/) accepts a start date and rows containing a task, a role and a calendar-day offset. The sample starts on December 7, 2026, so equipment due two days before lands on December 5. Four example rows produce dates December 5, 7, 9 and 14. Download a CSV for tracking or a checklist you can tick off later.

## Separate order contribution profit, break-even price and a quote

- [Order contribution profit](https://dapetpet.github.io/skillpay-free-tools/en/commerce-profit/) reconciles known order income and costs. The built-in sample has net revenue CNY 103.00 and contribution profit CNY 64.00. Its denominator is net revenue, so the example contribution margin is 62.14%.
- [Break-even price](https://dapetpet.github.io/skillpay-free-tools/en/break-even-price/) backs out the lowest listing price for known per-item cost and fee assumptions. With CNY 60.00 cost and 5% commission, CNY 63.16 breaks even. CNY 63.15 loses CNY 0.01 after the example rounding rules.
- [Export quote calculator](https://dapetpet.github.io/skillpay-free-tools/en/export-quote/) prepares a single-batch quote from approved known inputs. If 24 units need to cover USD 310.00, round the unit quote up to USD 12.92. The actual quoted total is USD 310.08. Confirm currency, shipping basis, inclusions and validity with the buyer before sending any commercial document.

All example amounts are synthetic and calculated in the browser. Use the documented scope and confirm terms or cost basis before using a result in your workflow. [Public-use license](../LICENSE)
