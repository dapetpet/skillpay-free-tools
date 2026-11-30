#!/usr/bin/env node
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { analyze, csv } = require("./mapping.cjs");
function main(argv) {
  if (argv.length !== 2) throw Error("用法 / Usage: node scripts/check.cjs input.csv new-output-directory");
  const [input, out] = argv;
  const stat = fs.lstatSync(input);
  if (!stat.isFile() || stat.size > 1024 * 1024) throw Error("请输入不超过 1 MiB 的普通 UTF-8 CSV/TSV。");
  const report = analyze(new TextDecoder("utf-8", {fatal:true}).decode(fs.readFileSync(input)));
  const parent = path.dirname(path.resolve(out));
  if (fs.existsSync(out)) throw Error("输出目录已存在，请选择新目录。");
  fs.mkdirSync(parent,{recursive:true});
  const temp = fs.mkdtempSync(path.join(parent,".mapping-"));
  try {
    fs.writeFileSync(path.join(temp,"mapping-report.json"),JSON.stringify(report,null,2)+"\n");
    fs.writeFileSync(path.join(temp,"mapping-review.csv"),csv(report));
    if (fs.existsSync(out)) throw Error("输出目录已存在。");
    fs.renameSync(temp,out);
  } finally {
    if (fs.existsSync(temp)) fs.rmSync(temp,{recursive:true,force:true});
  }
  console.log(JSON.stringify(report.counts));
}
try { main(process.argv.slice(2)); } catch (e) { console.error(e.message);process.exitCode=1; }

