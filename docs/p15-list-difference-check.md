# Compare picking lists and find repeated order lines

Open the [free browser tool](https://dapetpet.github.io/skillpay-free-tools/en/text-compare/). You can use it with two Excel columns or the contents of a comma-separated CSV.

1. Copy the same identifier column from the old picking list and the new list. Put one identifier on each line. Choose **Compare lists**.
2. Load the synthetic example. The old list shows A-20 twice. The new list has A-20 once and adds A-30. The result reports −1 and +1 respectively.
3. Paste your CSV with its headers. Choose **Find duplicates** using both `order_id` and `sku`. In the example, SO-01 / A-10 repeats on original lines 2 and 3. Line 5 is flagged separately because the SKU is blank.
4. Download the CSV report and review the source before changing any records. A repeated key can be legitimate when an order is packed in separate boxes.

This page keeps the text in the current tab and sends no input to a server. Preserve leading zeroes in identifiers when importing a CSV into Excel by selecting Text for those columns. For running a broader workflow across multiple Excel files, start with the [existing tool guide](excel-csv-handoff.md).
