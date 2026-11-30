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
check("rate endpoints",()=>{for(const r of ["100","100.01","-1","9.999"])bad({feePct:r});assert.equal(good({feePct:"0"}).breakEvenPrice,"60.00");assert.equal(good({feePct:"99.99"}).previousContribution,"-0.01");});
check("zero cost",()=>{const a=good({unitCost:"0",sellerFreight:"0",fixedFee:"0",sellerTax:"0"});assert.equal(a.breakEvenPrice,"0.00");assert.equal(a.previousPrice,null);});
check("oracle over 900 discrete grids",()=>{for(let cost=0;cost<100;cost++)for(const bps of [0,1,999,2500,3333,5000,6999,7500,9000]){
  const actual=good({currency:"JPY",unitCost:String(cost),sellerFreight:"0",fixedFee:"0",sellerTax:"0",feePct:(bps/100).toFixed(2)});
  let p=0;while(p-Math.floor((p*bps+5000)/10000)<cost)p++;assert.equal(actual.breakEvenPrice,String(p));
}});

console.log(JSON.stringify({slug:SPEC.slug,checks:cases,result:"PASS"}));
