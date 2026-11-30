"use strict";
const SPEC={
  "slug": "commerce-profit-lite",
  "title": [
    "这单实际留下多少钱？",
    "What did this order earn?"
  ],
  "fields": [
    [
      "currency",
      "币种",
      "Currency",
      "choice"
    ],
    [
      "quantity",
      "件数",
      "Units",
      "count"
    ],
    [
      "unitPrice",
      "折后单价",
      "Discounted unit price",
      "money"
    ],
    [
      "refund",
      "已退货款总额",
      "Merchandise refunded",
      "money"
    ],
    [
      "restocked",
      "已恢复可售库存的件数",
      "Units returned to sellable stock",
      "count"
    ],
    [
      "unitCost",
      "单件商品成本",
      "Cost per unit",
      "money"
    ],
    [
      "buyerFreight",
      "向买家实收净运费",
      "Net shipping collected",
      "money"
    ],
    [
      "sellerFreight",
      "卖家实际承担运费",
      "Shipping paid by seller",
      "money"
    ],
    [
      "channelFee",
      "实际净渠道费",
      "Net channel fees",
      "money"
    ],
    [
      "sellerTax",
      "卖家承担的其他税费",
      "Other seller-borne taxes",
      "money"
    ]
  ],
  "results": [
    [
      "contribution",
      "贡献利润",
      "Contribution profit"
    ],
    [
      "netReceipts",
      "净收入（含实收运费）",
      "Net receipts incl. shipping"
    ],
    [
      "merchandiseNet",
      "净商品销售额",
      "Net merchandise sales"
    ],
    [
      "recognizedCost",
      "已耗商品成本",
      "Recognized product cost"
    ],
    [
      "otherCosts",
      "运费、渠道费及税费",
      "Shipping, fees and taxes"
    ],
    [
      "marginPct",
      "贡献利润率 %",
      "Contribution margin %"
    ]
  ],
  "hero": "contribution",
  "example": {
    "currency": "CNY",
    "quantity": "3",
    "unitPrice": "40.00",
    "refund": "20.00",
    "restocked": "1",
    "unitCost": "12.50",
    "buyerFreight": "3.00",
    "sellerFreight": "8.50",
    "channelFee": "4.20",
    "sellerTax": "1.30"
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
  const q=quantity("quantity"), price=amount("unitPrice"), refund=amount("refund"), restocked=count("restocked");
  if(refund>q*price)fail("refund","退货款超出商品原额","refund exceeds merchandise charged");
  if(restocked>q)fail("restocked","超过售出件数","restocked units exceed units sold");
  const merchandise=q*price-refund, net=merchandise+amount("buyerFreight"), cost=(q-restocked)*amount("unitCost");
  const other=amount("sellerFreight")+amount("channelFee")+amount("sellerTax"), profit=net-cost-other;
  return {currency,contribution:money(profit),netReceipts:money(net),merchandiseNet:money(merchandise),recognizedCost:money(cost),otherCosts:money(other),marginPct:net?fixed(nearest(profit*10000n,net),2):null};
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
