// Builds the list of voiced units: story reads and UI text nodes, each with he_m, he_f, en.
const fs=require("fs"),vm=require("vm"),path=require("path");
const ROOT="/home/user/TheOneMachine", JS=path.join(ROOT,"js");
const ctx={document:{documentElement:{setAttribute(){},getAttribute(){return null},lang:""},title:""},
 location:{search:"?lang=en",hash:"",href:"http://x/?lang=en",pathname:"/"},history:{replaceState(){}},
 localStorage:{getItem(){return null}},URLSearchParams,Map,Set,console};
ctx.window=ctx;vm.createContext(ctx);
for(const f of ["i18n.js","i18n-en.js","feminine-text.js"]) vm.runInContext(fs.readFileSync(path.join(JS,f),"utf8"),ctx);
const I=ctx.I18N; if(!I.isEn()) I.set("en");
vm.runInContext(fs.readFileSync(path.join(JS,"data.js"),"utf8")+";globalThis.__S=SCENES;globalThis.__C=CHAPTERS;",ctx);
const fem=(t)=>ctx.feminizeHebrew?ctx.feminizeHebrew(t):t;
const strip=(t)=>String(t).replace(/^(?:איינשטיין|סילארד|מזכירה|מהצד השני|אופנהיימר|רוזוולט|פון נוימן|נאנד|פיינמן|לייבסיי|Von Neumann|Oppenheimer|Einstein|Szilard|Secretary|Nand|Feynman|Caller|Roosevelt|Livesay)\s*[:：]\s*/,"");
const NAMES={"איינשטיין":"einstein","סילארד":"szilard","מזכירה":"secretary","מהצד השני":"caller","אופנהיימר":"oppenheimer","רוזוולט":"roosevelt","פון נוימן":"vonneumann","נאנד":"nand","פיינמן":"feynman","לייבסיי":"livesay"};
const GENERIC_STEMS=["018_","019_","052_","064_","321_","322_"];
const units=[];
for(const ch of ctx.__C){const sc=ctx.__S[ch.sceneId];if(!sc)continue;sc.panels.forEach((p,i)=>{
  const vars=[["read","image"],["youngRead","youngImage"],["babyRead","babyImage"],["olderRead","olderImage"]];
  for(const [rk,ik] of vars){ if(!p[rk]) continue;
    const img=p[ik]||p.image, stem=path.basename(String(img)).replace(/\.svg$/,"");
    const m=String(p[rk]).match(/^([^:：]{1,40})[:：]/);
    let speaker=m&&NAMES[m[1].trim()]?NAMES[m[1].trim()]:"vonneumann";
    if(GENERIC_STEMS.some(s=>stem.startsWith(s))) speaker="narrator";
    const enRead=I.read(I.asset(img));
    const u={kind:"story",chapter:ch.id,stem,speaker,he_m:strip(p[rk]),en:enRead!=null?strip(enRead):null};
    if(rk==="read"&&p.femaleRead) u.he_f=strip(p.femaleRead); else u.he_f=u.he_m;
    if(rk==="read"&&p.femaleImage){const fs2=I.read(I.asset(p.femaleImage)); if(fs2!=null&&strip(fs2)!==u.en) u.en_f=strip(fs2);}
    units.push(u);
  }
});}
fs.writeFileSync(process.argv[2],JSON.stringify(units,null,1));
const chars=(k)=>units.reduce((a,u)=>a+(u[k]?u[k].length:0),0);
console.log("story units",units.length,"he_m chars",chars("he_m"),"he_f differing",units.filter(u=>u.he_f!==u.he_m).length,"en chars",chars("en"),"missing en",units.filter(u=>!u.en).length);
const sp={};units.forEach(u=>sp[u.speaker]=(sp[u.speaker]||0)+1);console.log(sp);
