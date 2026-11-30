# Compare monthly CSV headers before plotting a trend

A monthly chart can show a false drop when a missing observation becomes zero, or the same measure appears under different column names. Start with the headers, then verify the meaning and completeness of the rows.

## Try the free header comparison

Save these two synthetic lines as separate UTF-8 CSV files. Each file has one row.

```csv
Month,Channel,Cases closed
```

```csv
Month,Channel,Completed cases
```

From a copy of the [CSV Header Comparison skill](../skills/sheet-intake-lite/SKILL.md), run `python scripts/headers.py january.csv february.csv --out mapping.csv`. The shared headings are **Month** and **Channel**. The two measure headings appear as unmatched. Ask the data owner whether both count the same status, period, and unit before filling the mapping column. The compare step works on headings alone, which helps keep business records out of a shared workspace.

## Plot a gap only when there is a gap

In a synthetic two-channel case, the direct shop has 42 cases in June and 62 in November. The partner shop has no September observation. Preserve that cell as missing and leave a gap in its line. When a confirmed observation is exactly zero, retain the zero. Write the period, unit, and filter in the chart caption. Keep the column map and chart data so someone else can retrace the result.

The free tool compares headings. The separate professional chart workflow exports PNG, SVG, chart data and captions for approved Excel or CSV inputs. [See the chart workflow](https://skillpay.alipay.com/shelf/product?productId=P0806000215847767&merchantCode=office-trade-tools)
