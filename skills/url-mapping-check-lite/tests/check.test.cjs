/* Run from the Skill directory: node --test tests/check.test.cjs. All inputs are synthetic. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { analyze, csv } = require("../scripts/mapping.cjs");
const old = "https://old.example.invalid/a", one = "https://new.example.invalid/one", two = "https://new.example.invalid/two";
const run = lines => analyze("Old URL,New URL\n" + lines.join("\n"));
test("bundled seven-record example matches the committed JSON", () => {
  const dir = join(__dirname, "../examples");
  assert.deepEqual(analyze(readFileSync(join(dir,"mapping.csv"),"utf8")), JSON.parse(readFileSync(join(dir,"expected-report.json"),"utf8")));
});
test("default ports, hostname case and root slash compare equally", () => {
  assert.deepEqual(run(["HTTPS://SHOP.EXAMPLE.INVALID:443,https://shop.example.invalid/"]).records[0].issues,["SELF_MAP"]);
});
test("relative URLs, unsupported schemes and missing fields need correction", ()=>{
  for(const [src,issue] of [["","MISSING_OLD"],["/local","INVALID_OLD"],["file:///local","INVALID_OLD"]])
    assert.deepEqual(run([src+","+one]).records[0].issues,[issue]);
});
test("path case, trailing slash, query order and fragment stay significant", ()=>{
  for(const [a,b] of [[old,old+"/"],[old,old.slice(0,-1)+"A"],[old+"?a=1&b=2",old+"?b=2&a=1"],[old+"#a",old+"#b"]])
    assert.equal(run([a+","+b]).counts.clear,1);
});
test("same source and identical destination flags both records", ()=>{
  assert.deepEqual(run([old+","+one,old+","+one]).records.map(r=>r.issues),[["DUPLICATE_OLD"],["DUPLICATE_OLD"]]);
});
test("conflicting destinations flag every affected source record", ()=>{
  assert.deepEqual(run([old+","+one,old+","+two]).records.map(r=>r.issues),[["CONFLICTING_TARGET"],["CONFLICTING_TARGET"]]);
});
test("intentional merges remain human review; a stronger fix takes priority", ()=>{
  assert.equal(run([old+","+one,old+"2,"+one]).counts.review,2);
  assert.equal(run([old+","+old,one+","+old]).counts.fix,1);
});
test("user information and common private URL parameters are masked", ()=>{
  for(const val of ["https://fixture-marker@old.example.invalid/","https://old.example.invalid/?session=fixture-marker","https://old.example.invalid/#session=fixture-marker"]){
    const report=run([val+","+one]);
    assert.equal(report.records[0].old_url,"（已隐藏）");
    assert(!JSON.stringify(report).includes("fixture-marker"));
    assert(!csv(report).includes("fixture-marker"));
  }
});
test("Chinese BOM, English aliases and different delimiters are supported", ()=>{
  for(const raw of ["\ufeff旧网址,新网址\r\n"+old+","+one,"From\tTo\n"+old+"\t"+one,"Source URL;Target URL\n"+old+";"+one])
    assert.equal(analyze(raw).counts.clear,1);
});
test("optional notes stay private and CSV records retain logical numbering", ()=>{
  const out=analyze('Old URL,New URL,Note\n'+old+','+one+',"fixture note, line 1\nline 2"\n'+one+','+two+',another');
  assert.deepEqual(out.records.map(r=>r.record),[2,3]);
  assert(!csv(out).includes("fixture note"));
});
test("incomplete headers, malformed rows and oversized input are rejected", ()=>{
  for(const raw of ["Name,Id\na,b","Old URL,新网址\na,b,c","Old URL,New URL\n\"x", "X".repeat(1048577)])
    assert.throws(()=>analyze(raw));
});
test("CSV is a standalone UTF-8 BOM and CRLF result", ()=>{
  const text=csv(run([old+","+one]));assert(text.startsWith("\ufeff"));assert(text.endsWith("\r\n"));assert(text.includes("CLEAR"));
});

