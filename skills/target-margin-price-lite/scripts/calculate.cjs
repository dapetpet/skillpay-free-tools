"use strict";
const SPEC={
  "slug": "target-margin-price-lite",
  "title": [
    "每卖一件想留下 20%，该标多少钱？",
    "What price leaves your target margin?"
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
      "Goods cost per unit",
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
      "按标价收取的渠道费率 %",
      "Selling fee on listing price %",
      "rate"
    ],
    [
      "targetMarginPct",
      "目标贡献率 %",
      "Target contribution margin %",
      "rate"
    ]
  ],
  "results": [
    [
      "minimumPrice",
      "达到目标的最低标价",
      "Minimum qualifying price"
    ],
    [
      "contribution",
      "该标价的单件贡献",
      "Contribution at this price"
    ],
    [
      "actualMarginPct",
      "实际贡献率",
      "Actual contribution margin"
    ],
    [
      "roundedFee",
      "四舍五入后的渠道费",
      "Rounded selling fee"
    ],
    [
      "costToCover",
      "合计固定金额成本",
      "Total entered unit costs"
    ],
    [
      "previousPrice",
      "比最低标价再低一档",
      "One price tick lower"
    ],
    [
      "previousContribution",
      "低一档的单件贡献",
      "Contribution one tick lower"
    ],
    [
      "previousMarginPct",
      "低一档的贡献率",
      "Margin one tick lower"
    ]
  ],
  "hero": "minimumPrice",
  "example": {
    "currency": "CNY",
    "unitCost": "50.00",
    "sellerFreight": "6.00",
    "fixedFee": "2.00",
    "sellerTax": "2.00",
    "feePct": "5.00",
    "targetMarginPct": "20.00"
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
  const cost=amount("unitCost")+amount("sellerFreight")+amount("fixedFee")+amount("sellerTax");
  const feeRate=rate("feePct"), target=rate("targetMarginPct"), scale=10000n;
  if(feeRate>scale)fail("feePct","费率不能超过 100%","selling fee cannot exceed 100%");
  if(target===0n || target>scale)fail("targetMarginPct","目标须在 0.01% 至 100%","target must be 0.01% to 100%");
  const fee=p=>nearest(p*feeRate,scale), profit=p=>p-cost-fee(p);
  const percent=p=>fixed(nearest(profit(p)*scale,p),2);
  const gap=scale-feeRate-target;
  // Fee rounding shifts the unrounded cost test by no more than half a currency tick.
  let low=1n, high;
  if(gap>0n){
    const start=(cost*scale-5000n)/gap;
    low=start>1n?start:1n;
    high=(cost*scale+5000n+gap-1n)/gap;
  }else if(cost===0n){
    // Equal slopes repeat every 10000 ticks. With negative slope only the first half-tick band can qualify.
    high=gap===0n?scale:5000n/(-gap);
  }else high=0n;
  for(let p=low;p<=high;p++){
    if(profit(p)*scale<target*p)continue;
    const prev=p-1n;
    return {currency,minimumPrice:money(p),contribution:money(profit(p)),actualMarginPct:percent(p),roundedFee:money(fee(p)),costToCover:money(cost),previousPrice:prev?money(prev):null,previousContribution:prev?money(profit(prev)):null,previousMarginPct:prev?percent(prev):null};
  }
  fail("targetMarginPct","当前成本、费率和目标下没有可行正标价","no positive price meets these costs, fee and target");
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
