"use strict";
const SPEC={
  "slug": "export-margin-lite",
  "title": [
    "成本或运费变了，这张报价还剩多少毛利？",
    "How much margin survives a cost change?"
  ],
  "fields": [
    [
      "currency",
      "整批统一币种",
      "Shipment currency",
      "choice"
    ],
    [
      "quantity",
      "件数",
      "Units quoted",
      "count"
    ],
    [
      "unitPrice",
      "给客户的折后单价",
      "Quoted price per unit after discounts",
      "money"
    ],
    [
      "buyerFreight",
      "向客户另收的整批运费",
      "Separate freight charged to buyer",
      "money"
    ],
    [
      "unitCost",
      "当前单件货物成本",
      "Current goods cost per unit",
      "money"
    ],
    [
      "sellerFreight",
      "当前整批卖家承担的运费",
      "Current freight paid by seller",
      "money"
    ],
    [
      "otherCosts",
      "整批其他直接成本合计",
      "Other direct shipment costs",
      "money"
    ],
    [
      "goodsChangePct",
      "货物成本变化 %（下降填负）",
      "Goods cost change % (negative for savings)",
      "rate"
    ],
    [
      "freightChangePct",
      "卖家运费变化 %（下降填负）",
      "Seller freight change % (negative for savings)",
      "rate"
    ]
  ],
  "results": [
    [
      "stressedProfit",
      "两项同时变化后的整批毛利",
      "Gross profit after both changes"
    ],
    [
      "stressedMarginPct",
      "两项同时变化后的毛利率",
      "Margin after both changes"
    ],
    [
      "baseProfit",
      "当前整批毛利",
      "Current shipment gross profit"
    ],
    [
      "baseMarginPct",
      "当前毛利率",
      "Current gross margin"
    ],
    [
      "goodsOnlyProfit",
      "只变货物成本时的毛利",
      "Profit with goods change only"
    ],
    [
      "goodsOnlyMarginPct",
      "只变货物成本时的毛利率",
      "Margin with goods change only"
    ],
    [
      "freightOnlyProfit",
      "只变运费时的毛利",
      "Profit with freight change only"
    ],
    [
      "freightOnlyMarginPct",
      "只变运费时的毛利率",
      "Margin with freight change only"
    ],
    [
      "revenue",
      "固定整批报价收入",
      "Fixed quoted revenue"
    ],
    [
      "goodsCostDelta",
      "整批货物成本变动额",
      "Change in shipment goods cost"
    ],
    [
      "freightCostDelta",
      "整批卖家运费变动额",
      "Change in seller freight"
    ]
  ],
  "hero": "stressedProfit",
  "example": {
    "currency": "USD",
    "quantity": "24",
    "unitPrice": "12.92",
    "buyerFreight": "0.00",
    "unitCost": "8.40",
    "sellerFreight": "36.00",
    "otherCosts": "22.00",
    "goodsChangePct": "10.00",
    "freightChangePct": "25.00"
  }
};
"use strict";
const digitsByCurrency = Object.freeze({CNY:2,USD:2,EUR:2,GBP:2,HKD:2,CAD:2,AUD:2,JPY:0,KRW:0,KWD:3});
function fail(field,zh,en){throw new Error(field+" · "+zh+" / "+en);}
function decimal(field,value,places,max){
  if(typeof value!=="string" && !(typeof value==="number" && Number.isSafeInteger(value))) fail(field,"请传精确十进制文本","use a decimal string");
  const s=String(value).trim(), match=/^(0|[1-9]\d{0,11})(?:\.(\d+))?$/.exec(s);
  if(!match || (match[2]||"").length>places) fail(field,"检查非负数和小数位","check sign and precision");
  const n=BigInt(match[1])*10n**BigInt(places)+BigInt(((match[2]||"").padEnd(places,"0"))||"0");
  if(n>max) fail(field,"数值超出范围","value exceeds limit");
  return n;
}
function fixed(n,places){
  const sign=n<0n?"-":"", abs=n<0n?-n:n, s=abs.toString().padStart(places+1,"0");
  return sign+(places?s.slice(0,-places)+"."+s.slice(-places):s);
}
function nearest(n,d){if(n<0n)return -nearest(-n,d);return (2n*n+d)/(2n*d);}
function calculate(input){
  if(!input || typeof input!=="object" || Array.isArray(input)) fail("input","需要一个对象","expected one record");
  for(const key of Object.keys(input)) if(!SPEC.fields.some(f=>f[0]===key))fail(key,"不认识此字段","unrecognized field");
  for(const f of SPEC.fields)if(!Object.hasOwn(input,f[0])||input[f[0]]===""||input[f[0]]===null)fail(f[0],"请填写，确认为零时填 0","required; use zero only if confirmed");
  const currency=input.currency;
  if(typeof currency!=="string" || !Object.hasOwn(digitsByCurrency,currency))fail("currency","不支持该币种","unsupported currency");
  const places=digitsByCurrency[currency], amount=k=>decimal(k,input[k],places,99999999999999n);
  const count=k=>decimal(k,input[k],0,1000000n), rate=k=>decimal(k,input[k],2,999999n);
  const money=n=>fixed(n,places);
  const quantity=k=>{const n=count(k);if(n<1n)fail(k,"数量至少为 1","quantity must be positive");return n;};
  const q=quantity("quantity"), revenue=q*amount("unitPrice")+amount("buyerFreight");
  const goods=q*amount("unitCost"), freight=amount("sellerFreight"), other=amount("otherCosts");
  function changeRate(field){
    const value=input[field];
    if(typeof value!=="string" && !(typeof value==="number" && Number.isSafeInteger(value)))fail(field,"请填变化率","enter a decimal rate");
    const raw=String(value).trim(), sign=raw.startsWith("-")?-1n:1n;
    const mag=decimal(field,raw.replace(/^[+-]/,""),2,100000n), result=sign*mag;
    if(result < -10000n)fail(field,"降幅不能超过 100%","reduction cannot exceed 100%");
    return result;
  }
  const changed=(original,field)=>nearest(original*(10000n+changeRate(field)),10000n);
  const goodsDelta=changed(goods,"goodsChangePct")-goods, freightDelta=changed(freight,"freightChangePct")-freight;
  const base=revenue-goods-freight-other, stressed=base-goodsDelta-freightDelta;
  const pct=p=>revenue===0n?null:fixed(nearest(p*10000n,revenue),2);
  return {currency,stressedProfit:money(stressed),stressedMarginPct:pct(stressed),baseProfit:money(base),baseMarginPct:pct(base),goodsOnlyProfit:money(base-goodsDelta),goodsOnlyMarginPct:pct(base-goodsDelta),freightOnlyProfit:money(base-freightDelta),freightOnlyMarginPct:pct(base-freightDelta),revenue:money(revenue),goodsCostDelta:money(goodsDelta),freightCostDelta:money(freightDelta)};
}
if(typeof module!=="undefined" && module.exports) module.exports={calculate,SPEC};

if(typeof require!=="undefined" && require.main===module){
  const fs=require("node:fs");
  function main(argv){
    if(!argv.length || argv.includes("--help")){console.log(SPEC.title.join(" / ")+"\nnode scripts/calculate.cjs --example\nnode scripts/calculate.cjs --input examples/input.json\nnode scripts/calculate.cjs "+SPEC.fields.map(x=>"--"+x[0]+" "+SPEC.example[x[0]]).join(" "));return;}
    let input;
    if(argv.length===1 && argv[0]==="--example")input=SPEC.example;
    else if(argv.length===2 && argv[0]==="--input"){
      const path=argv[1];if(!fs.statSync(path).isFile()||fs.statSync(path).size>32768)throw Error("One local JSON file, maximum 32 KiB.");
      input=JSON.parse(fs.readFileSync(path,"utf8").replace(/^\uFEFF/,""));
    }else{
      input=Object.create(null);
      if(argv.length%2)throw Error("Supply --field value pairs.");
      for(let i=0;i<argv.length;i+=2){
        if(!/^--[a-zA-Z]+$/.test(argv[i]))throw Error("Invalid field flag.");
        const k=argv[i].slice(2);if(Object.hasOwn(input,k))throw Error("Duplicate field: "+k);
        input[k]=argv[i+1];
      }
    }
    console.log(JSON.stringify(calculate(input),null,2));
  }
  try{main(process.argv.slice(2));}catch(e){console.error(e.message);process.exitCode=2;}
}
