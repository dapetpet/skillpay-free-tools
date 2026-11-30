"use strict";
const assert=require("node:assert/strict"), fs=require("node:fs"), path=require("node:path");
const {spawnSync}=require("node:child_process"), here=path.resolve(__dirname,"..");
const app=path.join(here,"scripts","calculate.cjs"), {calculate,SPEC}=require(app);
const example=JSON.parse(fs.readFileSync(path.join(here,"examples","input.json"),"utf8"));
const expected=JSON.parse(fs.readFileSync(path.join(here,"examples","output.json"),"utf8"));
let cases=0;
function check(name,fn){try{fn();cases++;}catch(e){throw new Error(name+": "+e.message);}}
function good(extra={}){return calculate({...example,...extra});}
function bad(extra){assert.throws(()=>good(extra));}
function run(args){return spawnSync(process.execPath,[app,...args],{encoding:"utf8",cwd:here});}
check("sample & expected",()=>assert.deepEqual(good(),expected));
check("CLI fixture",()=>{const r=run(["--input","examples/input.json"]);assert.equal(r.status,0);assert.deepEqual(JSON.parse(r.stdout),expected);});
check("CLI flags",()=>{const r=run(Object.entries(example).flatMap(([k,v])=>["--"+k,v]));assert.equal(r.status,0);assert.deepEqual(JSON.parse(r.stdout),expected);});
check("CLI malformed",()=>assert.equal(run(["--currency","USD","--currency","JPY"]).status,2));
check("unknown & reserved currency",()=>{bad({currency:"ABC"});bad({currency:"constructor"});});
check("explicit zero versus missing",()=>{const x={...example};delete x.unitCost;assert.throws(()=>calculate(x));bad({unitCost:""});bad({unitCost:null});});
check("amount syntax",()=>{for(const v of ["1e3","1,250","-1",".30","00.1","1.000",1.2])bad({unitCost:v});});
check("currency tick",()=>{const zero=Object.fromEntries(SPEC.fields.filter(f=>f[3]==="money").map(f=>[f[0],"0"]));
  assert.match(good({...zero,currency:"JPY"})[SPEC.hero],/^-?\d+$/);assert.match(good({...zero,currency:"KWD"})[SPEC.hero],/^-?\d+\.\d{3}$/);bad({currency:"JPY",unitCost:"0.01"});});
check("unknown field, limit",()=>{bad({currencyOverride:"EUR"});bad({unitCost:"99999999999999.99"});});
check("refund and stock separate",()=>{const a=good({restocked:"0"});assert.equal(a.recognizedCost,"37.50");assert.equal(a.contribution,"51.50");});
check("zero denominator",()=>{const a=good({refund:"120.00",buyerFreight:"0",restocked:"3"});assert.equal(a.contribution,"-14.00");assert.equal(a.marginPct,null);});
check("loss and negative margin",()=>{const a=good({channelFee:"110.00"});assert.equal(a.contribution,"-41.80");assert.equal(a.marginPct,"-40.58");});
check("invalid quantity/refund",()=>{bad({quantity:"0"});bad({quantity:"1000001"});bad({quantity:"2.5"});bad({restocked:"4"});bad({refund:"120.01"});});
check("negative half-up ratio",()=>{const a=good({quantity:"1",unitPrice:"32",refund:"0",restocked:"0",unitCost:"32.01",buyerFreight:"0",sellerFreight:"0",channelFee:"0",sellerTax:"0"});assert.equal(a.marginPct,"-0.03");});

console.log(JSON.stringify({slug:SPEC.slug,checks:cases,result:"PASS"}));
