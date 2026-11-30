# Count working days forward or backward

[Open the calculator](https://dapetpet.github.io/skillpay-free-tools/en/workday-deadline/) · [中文教程](p17-workday-deadline-examples.zh-CN.md)

A fictional team usually rests on Saturday and Sunday. It works Saturday **2026-11-28** and takes Monday **2026-11-30** off. It needs three working days starting from **2026-11-27**.

1. Choose **Forward**, skip the anchor date and select Saturday/Sunday as weekly days off. Enter the Monday in “Extra days off” and the Saturday in “Make-up working days.”
2. Calculate. The counted dates are November 28, December 1 and December 2. The deadline is **December 2**. Counting the working anchor instead moves the deadline to **December 1**.
3. To plan backward, enter **December 2**, select **Backward** and skip the anchor. Retaining the same exceptions yields **November 27**.
4. Download the full daily CSV for a colleague to verify individual steps. The weekday field uses Sunday = 0 through Saturday = 6. The page previews up to 12 final entries.

A zero offset returns the anchor unchanged. If every weekday is normally off, provide enough explicit make-up days in the chosen direction. The tool needs no account, spreadsheet, server or downloaded holiday data. Confirm the applicable calendar and counting rules separately for contractual or legal deadlines.

## Spreadsheet references

The linked spreadsheet references document workday-offset scheduling. The tutorial dates, exception calendar and examples are original synthetic materials. [Microsoft Excel](https://support.microsoft.com/en-us/excel/functions/workday-intl-function) · [Google Sheets](https://support.google.com/docs/answer/3093059?hl=en)
