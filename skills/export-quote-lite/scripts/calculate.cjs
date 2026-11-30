"use strict";
const SPEC={
  "slug": "export-quote-lite",
  "title": [
    "这批货，单件该报多少？",
    "What unit price covers this shipment?"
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
      "unitCost",
      "单件商品成本",
      "Cost per unit",
      "money"
    ],
    [
      "markupPct",
      "商品成本加价率 %",
      "Markup on goods cost %",
      "rate"
    ],
    [
      "packing",
      "整批包装费",
      "Shipment packing",
      "money"
    ],
    [
      "freight",
      "整批卖家承担运费",
      "Seller freight for shipment",
      "money"
    ],
    [
      "insurance",
      "整批卖家承担保险",
      "Seller insurance for shipment",
      "money"
    ],
    [
      "otherCharges",
      "整批其他报价费用",
      "Other shipment charges",
      "money"
    ],
    [
      "sellerTax",
      "整批卖家承担税费",
      "Seller-borne taxes for shipment",
      "money"
    ]
  ],
  "results": [
    [
      "quotedUnitPrice",
      "单件报价（向上进位）",
      "Quoted unit price (ceiling)"
    ],
    [
      "quotedTotal",
      "按单件价乘数量的总价",
      "Quoted total at unit price"
    ],
    [
      "targetTotal",
      "进位前目标总价",
      "Target shipment total"
    ],
    [
      "goodsCost",
      "整批商品成本",
      "Goods cost"
    ],
    [
      "markup",
      "商品加价额",
      "Markup amount"
    ],
    [
      "shipmentCharges",
      "整批附加费用",
      "Shipment charges"
    ],
    [
      "roundingUplift",
      "单价进位产生的总差额",
      "Rounding uplift on shipment"
    ]
  ],
  "hero": "quotedUnitPrice",
  "example": {
    "currency": "USD",
    "quantity": "24",
    "unitCost": "8.40",
    "markupPct": "25.00",
    "packing": "14.00",
    "freight": "36.00",
    "insurance": "3.00",
    "otherCharges": "4.00",
    "sellerTax": "1.00"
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
  const q=quantity("quantity"), goods=q*amount("unitCost"), r=rate("markupPct");
  if(r>100000n)fail("markupPct","加价率范围 0 至 1000%","markup range is 0 through 1000%");
  const markup=nearest(goods*r,10000n), charges=amount("packing")+amount("freight")+amount("insurance")+amount("otherCharges")+amount("sellerTax");
  const target=goods+markup+charges, unit=(target+q-1n)/q, actual=unit*q;
  return {currency,quotedUnitPrice:money(unit),quotedTotal:money(actual),targetTotal:money(target),goodsCost:money(goods),markup:money(markup),shipmentCharges:money(charges),roundingUplift:money(actual-target)};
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
