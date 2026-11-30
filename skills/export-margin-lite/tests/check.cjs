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
check("zero revenue still has losses",()=>{const a=good({unitPrice:"0",buyerFreight:"0"});assert.equal(a.revenue,"0.00");assert.equal(a.baseProfit,"-259.60");assert.equal(a.stressedProfit,"-288.76");for(const k of Object.keys(a).filter(k=>k.endsWith("Pct")))assert.equal(a[k],null);});
check("zero and negative rates",()=>{const a=good({goodsChangePct:"-100",freightChangePct:"-100"});assert.equal(a.goodsCostDelta,"-201.60");assert.equal(a.freightCostDelta,"-36.00");assert.equal(a.stressedProfit,"288.08");
  const flat=good({goodsChangePct:"0",freightChangePct:"0"});assert.equal(flat.stressedProfit,flat.baseProfit);assert.equal(flat.stressedMarginPct,flat.baseMarginPct);});
check("one item currencies and half-up reduction",()=>{const a=good({currency:"JPY",quantity:"1",unitPrice:"8",buyerFreight:"2",unitCost:"1",sellerFreight:"3",otherCosts:"2",goodsChangePct:"-50",freightChangePct:"+50"});assert.equal(a.revenue,"10");assert.equal(a.goodsCostDelta,"0");assert.equal(a.freightCostDelta,"2");assert.equal(a.stressedProfit,"2");assert.equal(a.stressedMarginPct,"20.00");});
check("bounded changes and counts",()=>{for(const r of ["-100.01","1000.01","-1.001","+-30","100%"])bad({goodsChangePct:r});bad({freightChangePct:"-101.00"});bad({quantity:"0"});bad({quantity:"1000001"});assert.equal(good({goodsChangePct:"1000"}).goodsCostDelta,"2016.00");});
check("separate buyer freight increases revenue once",()=>{const a=good({buyerFreight:"8.00"});assert.equal(a.revenue,"318.08");assert.equal(a.baseProfit,"58.48");assert.equal(a.stressedProfit,"29.32");});
check("signed profit and ties to two percentage points",()=>{const a=good({quantity:"1",unitPrice:"32",buyerFreight:"0",unitCost:"33",sellerFreight:"0",otherCosts:"0",goodsChangePct:"0",freightChangePct:"0"});assert.equal(a.baseMarginPct,"-3.13");assert.equal(a.stressedMarginPct,"-3.13");});
check("integer scenario grid oracle",()=>{let cases=0;
  for(const q of [1,2,3,8,17])for(const u of [0,1,3,7,29])for(const g of [-100,-75,0,2.5,25,100])for(const f of [-100,-50,0,7.5,50,100]){
    const a=good({currency:"JPY",quantity:String(q),unitPrice:"17",buyerFreight:"2",unitCost:String(u),sellerFreight:"13",otherCosts:"9",goodsChangePct:String(g),freightChangePct:String(f)});
    const revenue=17*q+2, goods=Math.floor((q*u*(1000+10*g)+500)/1000), freight=Math.floor((13*(1000+10*f)+500)/1000);
    assert.equal(a.baseProfit,String(revenue-q*u-13-9));assert.equal(a.stressedProfit,String(revenue-goods-freight-9));assert.equal(a.goodsOnlyProfit,String(revenue-goods-13-9));assert.equal(a.freightOnlyProfit,String(revenue-q*u-freight-9));cases++;
  }assert.equal(cases,900);});

console.log(JSON.stringify({slug:SPEC.slug,checks:cases,result:"PASS"}));
