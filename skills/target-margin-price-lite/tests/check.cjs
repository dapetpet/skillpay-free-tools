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
check("bounds",()=>{for(const t of ["0","100.01","10.001"])bad({targetMarginPct:t});bad({feePct:"100.01"});bad({feePct:"95",targetMarginPct:"5"});bad({feePct:"96",targetMarginPct:"5"});});
check("free-cost target not break-even",()=>{const z={unitCost:"0",sellerFreight:"0",fixedFee:"0",sellerTax:"0"};
  const a=good({...z,feePct:"60",targetMarginPct:"40"});assert.equal(a.minimumPrice,"0.02");assert.equal(a.actualMarginPct,"50.00");assert.equal(a.previousMarginPct,"0.00");
  assert.equal(good({...z,feePct:"40",targetMarginPct:"100"}).minimumPrice,"0.01");bad({...z,feePct:"60",targetMarginPct:"100"});
  assert.equal(good({...z,feePct:"0",targetMarginPct:"100"}).previousPrice,null);});
check("one-basis-point gap and large values",()=>{const a=good({unitCost:"999999999999.99",sellerFreight:"0",fixedFee:"0",sellerTax:"0",feePct:"49.99",targetMarginPct:"50"});assert.ok(BigInt(a.minimumPrice.replace(".",""))>10n**17n);
  const p=BigInt(a.minimumPrice.replace(".","")), c=99999999999999n, judge=x=>(x-c-(x*4999n+5000n)/10000n)*10000n>=5000n*x;
  assert.ok(judge(p));assert.ok(!judge(p-1n));});
check("full-grid first qualifying tick independent oracle",()=>{let seen=0;
  for(const c of [0,1,2,9,24,60])for(const f of [0,1250,2510,4999,5000,7500,8100])for(const t of [1,1000,2000,2500,3300,5000,7500,10000]){
    if(10000-f-t>0 && 10000-f-t<200)continue;
    const input={currency:"JPY",unitCost:String(c),sellerFreight:"0",fixedFee:"0",sellerTax:"0",feePct:(f/100).toFixed(2),targetMarginPct:(t/100).toFixed(2)};
    let first=0;for(let p=1;p<=10000;p++){const fee=Math.floor((p*f+5000)/10000);if((p-c-fee)*10000>=t*p){first=p;break;}}
    if(first)assert.equal(good(input).minimumPrice,String(first));else bad(input);seen++;
  }assert.ok(seen>=285);});
check("qualifies then may temporarily miss",()=>{const z={currency:"JPY",unitCost:"0",sellerFreight:"0",fixedFee:"0",sellerTax:"0",feePct:"49",targetMarginPct:"85"};assert.equal(good(z).minimumPrice,"1");assert.ok((2-1)/2<.85);});
check("half tick platform fee",()=>{const a=good({currency:"JPY",unitCost:"1",sellerFreight:"0",fixedFee:"0",sellerTax:"0",feePct:"50",targetMarginPct:"25"});assert.equal(a.minimumPrice,"4");assert.equal(a.roundedFee,"2");});

console.log(JSON.stringify({slug:SPEC.slug,checks:cases,result:"PASS"}));
