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
check("zero markup, zero charges",()=>{const z={markupPct:"0",packing:"0",freight:"0",insurance:"0",otherCharges:"0",sellerTax:"0"};const a=good(z);assert.equal(a.quotedUnitPrice,"8.40");assert.equal(a.roundingUplift,"0.00");});
check("markup half tick",()=>{const a=good({currency:"JPY",quantity:"1",unitCost:"1",markupPct:"50",packing:"0",freight:"0",insurance:"0",otherCharges:"0",sellerTax:"0"});assert.equal(a.markup,"1");assert.equal(a.quotedTotal,"2");});
check("markup bounds & quantity",()=>{bad({markupPct:"1000.01"});bad({markupPct:"1.234"});bad({quantity:"0"});bad({quantity:"1000001"});assert.equal(good({markupPct:"1000"}).markup,"2016.00");});
check("unit-ceiling oracle",()=>{for(let q=1;q<=30;q++)for(let packing=0;packing<35;packing++){const a=good({currency:"JPY",quantity:String(q),unitCost:"0",markupPct:"0",packing:String(packing),freight:"0",insurance:"0",otherCharges:"0",sellerTax:"0"});
  assert.equal(a.quotedUnitPrice,String(Math.ceil(packing/q)));assert.ok(Number(a.roundingUplift)>=0 && Number(a.roundingUplift)<q);}});

console.log(JSON.stringify({slug:SPEC.slug,checks:cases,result:"PASS"}));
