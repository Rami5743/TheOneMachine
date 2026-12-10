const fs=require("fs"),vm=require("vm"),path=require("path");
const JS="/home/user/TheOneMachine/js";
const ctx={document:{documentElement:{setAttribute(){},getAttribute(){return null},lang:""},title:""},location:{search:"?lang=en",hash:"",href:"http://x/?lang=en",pathname:"/"},history:{replaceState(){}},localStorage:{getItem(){return null}},URLSearchParams,Map,Set,console};
ctx.window=ctx;vm.createContext(ctx);
for(const f of ["i18n.js","i18n-en.js","feminine-text.js"]) vm.runInContext(fs.readFileSync(path.join(JS,f),"utf8"),ctx);
const src=fs.readFileSync(path.join(JS,"i18n-en.js"),"utf8");
// exact table = the object assigned under "exact"
const exact=ctx.I18N_EN?ctx.I18N_EN.exact:null;
const tbl = exact || (ctx.I18N.__tables && ctx.I18N.__tables.exact);
console.log(Object.keys(ctx).filter(k=>/I18N/.test(k)), tbl?Object.keys(tbl).length:"no table");
const E=ctx.I18N_EN.exact;
const files=fs.readdirSync(JS).filter(f=>f.endsWith(".js")&&!["i18n.js","i18n-en.js","feminine-text.js"].includes(f));
const texts={};for(const f of files) texts[f]=fs.readFileSync(path.join(JS,f),"utf8");
const lineOf=(s,i)=>s.slice(0,i).split("\n").length;
const out=[];let miss=0;
for(const k of Object.keys(E)){
  const words=k.trim().split(/\s+/).length; if(words<3) continue;
  let where=null;
  const probe=k.slice(0,Math.min(40,k.length));
  for(const f of files){const i=texts[f].indexOf(probe); if(i>=0){where=f+":"+lineOf(texts[f],i);break;}}
  if(!where){ // try a shorter probe
    const p2=k.slice(0,15); for(const f of files){const i=texts[f].indexOf(p2); if(i>=0){where=f+":"+lineOf(texts[f],i)+"?";break;}}
  }
  if(!where) miss++;
  out.push({he_m:k,he_f:ctx.feminizeHebrew(k),en:E[k],where});
}
fs.writeFileSync(process.argv[2],JSON.stringify(out,null,1));
const byFile={};out.forEach(o=>{const f=(o.where||"?").split(":")[0];byFile[f]=byFile[f]||{n:0,c:0};byFile[f].n++;byFile[f].c+=o.he_m.length});
console.log(out.length,"miss",miss,"chars",out.reduce((a,o)=>a+o.he_m.length,0),"fem differ",out.filter(o=>o.he_f!==o.he_m).length,"en chars",out.reduce((a,o)=>a+o.en.length,0));
console.log(byFile);
