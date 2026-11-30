/* Original SkillPay carton-volume arithmetic. No third-party runtime dependencies. */
"use strict";
const CartonVolume = (() => {
  const nm = {mm: 1000000n, cm: 10000000n, m: 1000000000n, in: 25400000n, ft: 304800000n};
  const cubicMetre = 10n ** 27n;
  function fail(code, row = null) {
    const err = new Error(code);
    err.code = code;
    err.row = row;
    throw err;
  }
  function milli(v, code, row) {
    const val = String(v ?? "").trim();
    if (!/^\d{1,10}(?:\.\d{1,3})?$/.test(val)) fail(code,row);
    const [whole, frac=""] = val.split(".");
    const value=1000n*BigInt(whole)+BigInt(frac.padEnd(3,"0"));
    if (value <= 0n) fail(code,row);
    return value;
  }
  function showVolume(value) {
    const tail=(value%cubicMetre).toString().padStart(27,"0").replace(/0+$/,"");
    return (value/cubicMetre).toString()+(tail ? "."+tail : "");
  }
  function kg(value, divisor) {
    if (divisor===null) return null;
    // m³ × 1,000,000 cm³/m³, then account for divisor scale and displayed kg scale.
    const numerator=value*1000000000000n, denominator=cubicMetre*divisor;
    const rounded=(2n*numerator+denominator)/(2n*denominator);
    return (rounded/1000n).toString()+"."+(rounded%1000n).toString().padStart(3,"0");
  }
  function calculate(input) {
    if (!input || typeof input!=="object" || !Array.isArray(input.cartons) || input.cartons.length<1 || input.cartons.length>200) fail("ROWS");
    const rawDiv=input.divisorCm3PerKg;
    const div=rawDiv===null || rawDiv===undefined || typeof rawDiv==="string" && rawDiv.trim()==="" ? null : milli(rawDiv,"DIVISOR",null);
    let total=0n, boxes=0;
    const rows=input.cartons.map((c,i)=>{
      const row=i+1;
      if (!c || typeof c!=="object" || Array.isArray(c)) fail("ROW",row);
      const label=c.label??"";
      if(typeof label!=="string" || label.length>80 || /[\u0000-\u001f\u007f]/u.test(label))fail("LABEL",row);
      if (typeof c.unit!=="string" || !Object.prototype.hasOwnProperty.call(nm,c.unit))fail("UNIT",row);
      const value=String(c.count??"").trim();
      if (!/^[1-9]\d{0,6}$/.test(value) || Number(value)>1000000)fail("COUNT",row);
      const edges=["length","width","height"].map(k=>{
        const n=milli(c[k],"DIMENSION",row)*nm[c.unit]/1000n;
        if(n>1000n*nm.m)fail("DIMENSION",row);
        return n;
      });
      const each=edges.reduce((a,b)=>a*b,1n);
      const line=each*BigInt(value);
      total+=line;boxes+=Number(value);
      return {row,label,count:Number(value),unit:c.unit,eachM3:showVolume(each),lineM3:showVolume(line)};
    });
    return {cartonCount:boxes,totalM3:showVolume(total),volumetricKg:kg(total,div),rows};
  }
  return {calculate};
})();
if(typeof module!=="undefined" && module.exports) module.exports=CartonVolume;
if(typeof require!=="undefined" && typeof module!=="undefined" && require.main===module){
  try {
    if(process.argv.length!==3)throw new Error("Usage: node scripts/calculate.cjs INPUT.json");
    const fs=require("node:fs"),name=process.argv[2];
    if(!fs.statSync(name).isFile() || fs.statSync(name).size>1024*1024)throw new Error("Input must be a JSON file of at most 1 MiB");
    const input=JSON.parse(fs.readFileSync(name,"utf8").replace(/^\uFEFF/,""));
    console.log(JSON.stringify(CartonVolume.calculate(input),null,2));
  } catch(err) {console.error((err.row ? "Row "+err.row+": " : "")+(err.code||err.message));process.exitCode=2;}
}

