# How to check a URL migration map before launch

Use this free mapping-table check when a site owner or editor hands you old and new URLs. It identifies conflicting requirements before anyone changes a redirect configuration.

1. Export or paste a UTF-8 CSV with **Old URL** and **New URL** headers. Source URL / Target URL, From / To and common Chinese headers also work. Comma, tab and semicolon delimiters are supported. Extra columns stay out of the report. Supply only authorized, non-sensitive data.
2. In the browser, paste the CSV and select **Check mapping**. Start with **Load synthetic example** to try it without preparing any files. The CLI uses Node.js 18+ built-ins: `node scripts/check.cjs examples/mapping.csv out-review`. Select a fresh output directory.
3. In the seven-row example, record 3 points to itself, records 6 and 7 share a source but disagree on its destination, and record 8 has no destination. These four rows need a fix. Records 4 and 5 converge on one guide; ask the editor whether this is an intentional merge. Record 2 is unflagged.
4. Download the complete CSV or use the CLI JSON for a handoff. Correction takes priority over review when a single record has several issues. Re-run on a corrected copy.

The check normalizes scheme and hostname case, default ports and the empty root path. Path case, trailing slash, query order and fragment remain significant. Unsupported addresses, credentials in the authority and common sensitive query parameters are masked in results. This filter cannot recognize every private value. Record numbers refer to logical CSV records, including the header.

Limits are 2,000 mappings, 1 MiB and 32 columns. The tool neither opens URLs nor evaluates HTTP response codes, redirect chains, indexing or traffic. An unflagged mapping is not evidence of a working redirect.

If you have a separate authorized HTTP response export, the published paid migration tool can review the observed destinations and produce a launch handoff. [Website migration redirect review](https://skillpay.alipay.com/shelf/product?productId=P0806000215848573&merchantCode=office-trade-tools)
