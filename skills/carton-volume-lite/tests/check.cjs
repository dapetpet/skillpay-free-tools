"use strict";
const assert=require("node:assert/strict");
const {calculate}=require("../scripts/calculate.cjs");
const input=require("../examples/input.json");
const expected=require("../examples/output.json");
const single=(changes={},divisor)=>({cartons:[{label:"x",length:"1",width:"1",height:"1",unit:"m",count:1,...changes}],divisorCm3PerKg:divisor});
let n=0;
function test(name,fn){fn();n++;}
function reject(name,value,code,row){test(name,()=>assert.throws(()=>calculate(value),e=>e.code===code&&e.row===row));}
test("whole mixed fixture",()=>assert.deepEqual(calculate(input),expected));
test("one cubic metre",()=>assert.equal(calculate(single()).totalM3,"1"));
test("no divisor is unknown",()=>assert.equal(calculate(single()).volumetricKg,null));
test("inch exact",()=>assert.equal(calculate(single({unit:"in"})).totalM3,"0.000016387064"));
test("foot exact",()=>assert.equal(calculate(single({unit:"ft"})).totalM3,"0.028316846592"));
test("sub-mm exact",()=>assert.equal(calculate(single({unit:"mm",length:"0.001",width:"0.001",height:"0.001"})).totalM3,"0.000000000000000001"));
test("half up kg",()=>assert.equal(calculate(single({unit:"cm",length:"2.5"},5000)).volumetricKg,"0.001"));
test("consolidate before rounding",()=>assert.equal(calculate({cartons:[...single({unit:"cm"}).cartons,...single({unit:"cm"}).cartons,...single({unit:"cm"}).cartons],divisorCm3PerKg:5000}).volumetricKg,"0.001"));
test("optional blank",()=>assert.equal(calculate(single({}," ")).volumetricKg,null));
test("max count",()=>assert.equal(calculate(single({count:1000000})).cartonCount,1000000));
for(const v of [0,-1,"0.0001","1e3","Infinity","",null,"1,000"])reject("invalid dimension",single({width:v}),"DIMENSION",1);
for(const v of [0,-1,1.5,1000001,"02"])reject("invalid count",single({count:v}),"COUNT",1);
reject("wrong unit",single({unit:"yd"}),"UNIT",1);
reject("mixed unknown unit",single({unit:"__proto__"}),"UNIT",1);
reject("oversize metre",single({length:1001}),"DIMENSION",1);
reject("missing rows",{},"ROWS",null);
reject("zero rows",{cartons:[]},"ROWS",null);
reject("over row limit",{cartons:Array(201).fill(null)},"ROWS",null);
reject("zero divisor",single({},0),"DIVISOR",null);
reject("label breaks a line",single({label:"x\nz"}),"LABEL",1);
console.log(JSON.stringify({status:"PASS",checks:n}));

