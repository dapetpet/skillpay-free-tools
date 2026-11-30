# Find repeated page titles and descriptions in a CSV export

[Open the English checker](https://dapetpet.github.io/skillpay-free-tools/en/page-metadata-check/) · [中文教程](p17-page-metadata-workflow.zh-CN.md)

Copy the URL, title and meta description columns from your authorized CMS or crawl export. Paste comma-separated CSV or tab-separated spreadsheet cells, including the header. Standard crawl-export headers such as `Address,Title 1,Meta Description 1` also work. The browser does all comparisons locally. The page does not open or fetch pasted URLs.

## Try the two exports

Click **Load worked example**. The five synthetic pages produce these findings.

| Source line | Page | Editorial decision |
| --- | --- | --- |
| 2 | /alpha | Shares title group T1 with /beta. Check whether one title should specify outer carton dimensions. |
| 3 | /beta | Shares title T1 and description D1. Check whether the page’s subject is the volumetric divisor. |
| 4 | /gamma | Has no title. Its description duplicates /beta’s description. |
| 5 | /delta | Needs a page-specific description. |
| 6 | /omega | No flags under these rules. |

Choose **Copy checklist**. The editor gets source line numbers, original text, group IDs and tasks. Where clipboard permission is unavailable, the page selects the checklist so you can copy it using the keyboard. Read the pages before making changes. Click **Load revised example** to check the supplied revised export. The second run shows five input records, zero rows to review and zero repeated groups. Your own edited rows can be checked in the same way.

## Interpreting the groups

Title and description comparisons normalize Unicode width, case and runs of whitespace. Identical copy on distinct HTTP(S) page URLs forms a group. The same page repeated in an export triggers a separate duplicate-row or conflict flag. Fragments do not distinguish pages; path case and query strings are preserved. A missing or invalid URL is marked for correction and withheld from the copied checklist. Remove sensitive query parameters from any data shared with an editor. The checker accepts up to 1,000 data records and 1 MiB.

Google advises descriptive page-specific titles and descriptions. It can choose other text for search results and shorten the display to fit the device. This checker cannot measure live rendering, search demand, ranking or indexing. [Google’s title link guidance](https://developers.google.com/search/docs/appearance/title-link) · [Google’s snippet guidance](https://developers.google.com/search/docs/appearance/snippet)
