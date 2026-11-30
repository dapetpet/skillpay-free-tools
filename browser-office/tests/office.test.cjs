const assert = require("node:assert/strict");
const { test } = require("node:test");
const { oneRow, compareHeaders, checklist, csv } = require("../source/core.cjs");

test("Excel TSV preserves trailing blank columns", () => assert.deepEqual(oneRow("SKU\tPrice\t"), ["SKU", "Price", ""]));
test("Quoted commas and doubled quotes", () => assert.deepEqual(oneRow('SKU,"Product, long","a""b"'), ["SKU","Product, long",'a"b']));
test("Only the header line is processed", () => assert.throws(() => oneRow("SKU\nprivate-body"), /row/));
test("Malformed quotes are rejected", () => assert.throws(() => oneRow('"unclosed,SKU'), /quote/));
test("Column count is capped", () => assert.throws(() => oneRow(Array(129).fill("SKU").join(",")), /limit/));
test("Compare the bilingual public sample without guessing names", () => {
  const out = compareHeaders("SKU,Product,Unit price", "sku,Description,Unit price,Unit price");
  assert.deepEqual(out.map(r => r.status), ["matched","left","duplicate","right"]);
  assert.deepEqual(out[2].right.map(x => x.position), [3,4]);
});
test("NFKC format differences do not hide duplicates", () => {
  const out = compareHeaders(" Ａ, a ", "a");
  assert.equal(out[0].status, "duplicate");
  assert.deepEqual(out[0].left.map(x => x.position), [1,2]);
});
test("Blank cell is flagged", () => assert.equal(compareHeaders("SKU,", "sku")[1].status,"blank"));
test("CSV emits UTF-8 BOM and guards sheet-formula cells", () => {
  assert.equal(csv([["=1+0", "normal"]]), '\uFEFF"\'=1+0","normal"\r\n');
});
test("Onboarding synthetic case yields correct dates and statuses", () => {
  const out = checklist("2026-12-07","2026-12-07","Equipment,Office,-2\nHello,Team,0\nAccess,IT,2\nCheck-in,Mentor,7");
  assert.deepEqual(out.map(x => x.deadline), ["2026-12-05","2026-12-07","2026-12-09","2026-12-14"]);
  assert.deepEqual(out.map(x => x.timing), ["earlier","today","later","later"]);
});
test("Calendar days cross a leap day correctly", () => {
  assert.equal(checklist("2028-03-01","2028-03-01","Prepare,IT,-1")[0].deadline,"2028-02-29");
});
test("Invalid dates fail without a partial report", () => assert.throws(() => checklist("2026-02-30","2026-03-01","Prepare,IT,0"), /date/));
test("Malformed task row and offsets preserve fail-closed behavior", () => {
  assert.throws(() => checklist("2026-12-07","2026-12-07","Prepare,IT"), /taskRow/);
  assert.throws(() => checklist("2026-12-07","2026-12-07","Prepare,IT,-31"), /offset/);
});
