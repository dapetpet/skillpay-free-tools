"use strict";
const SPEC={
  "slug": "break-even-price-lite",
  "title": [
    "卖多少才不亏这一件？",
    "What price covers this item?"
  ],
  "fields": [
    [
      "currency",
      "币种",
      "Currency",
      "choice"
    ],
    [
      "unitCost",
      "单件商品成本",
      "Cost per unit",
      "money"
    ],
    [
      "sellerFreight",
      "卖家单件运费",
      "Seller freight per unit",
      "money"
    ],
    [
      "fixedFee",
      "每件固定费用",
      "Fixed fee per unit",
      "money"
    ],
    [
      "sellerTax",
      "每件卖家承担税费",
      "Seller-borne tax per unit",
      "money"
    ],
    [
      "feePct",
      "标价抽佣费率 %",
      "Fee on listing price %",
      "rate"
    ]
  ],
  "results": [
    [
      "breakEvenPrice",
      "最低保本标价",
      "Minimum break-even price"
    ],
    [
      "costToCover",
      "单件合计成本",
      "Unit costs to cover"
    ],
    [
      "roundedFee",
      "此标价的渠道费",
      "Rounded selling fee"
    ],
    [
      "contribution",
      "此标价的贡献利润",
      "Contribution at this price"
    ],
    [
      "previousPrice",
      "再低一个最小单位",
      "Previous price tick"
    ],
    [
      "previousContribution",
      "低一档时的贡献利润",
      "Contribution one tick lower"
    ]
  ],
  "hero": "breakEvenPrice",
  "example": {
    "currency": "CNY",
    "unitCost": "50.00",
    "sellerFreight": "6.00",
    "fixedFee": "2.00",
    "sellerTax": "2.00",
    "feePct": "5.00"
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
  const cost=amount("unitCost")+amount("sellerFreight")+amount("fixedFee")+amount("sellerTax"), r=rate("feePct");
  if(r>=10000n)fail("feePct","费率须低于 100%","fee rate must be below 100%");
  // Half-up fee gives the strict bound P * (10000-r) > 10000*cost-5000.
  const price=cost===0n?0n:(10000n*cost-5000n)/(10000n-r)+1n;
  const fee=p=>nearest(p*r,10000n), contribution=p=>p-fee(p)-cost;
  return {currency,breakEvenPrice:money(price),costToCover:money(cost),roundedFee:money(fee(price)),contribution:money(contribution(price)),previousPrice:price===0n?null:money(price-1n),previousContribution:price===0n?null:money(contribution(price-1n))};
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
