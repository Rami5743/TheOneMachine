const fs=require("fs"),vm=require("vm"),path=require("path");const JS="/home/user/TheOneMachine/js";
const ctx={document:{documentElement:{setAttribute(){},getAttribute(){return null},lang:""},title:""},location:{search:"?lang=en",hash:"",href:"http://x/?lang=en",pathname:"/"},history:{replaceState(){}},localStorage:{getItem(){return null}},URLSearchParams,Map,Set,console};
ctx.window=ctx;vm.createContext(ctx);
for(const f of ["i18n.js","i18n-en.js","feminine-text.js"]) vm.runInContext(fs.readFileSync(path.join(JS,f),"utf8"),ctx);
if(!ctx.I18N.isEn()) ctx.I18N.set("en");
const T=JSON.parse(fs.readFileSync("/tmp/claude-0/s/096303998897/scratchpad/voice/extra_he.json","utf8"));
console.log(JSON.stringify(T.map(t=>[ctx.feminizeHebrew(t),ctx.I18N.tr(t)])));
