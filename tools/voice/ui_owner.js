// For every Hebrew string literal in js/*.js: the enclosing named function / top-level const.
const fs=require("fs"),path=require("path");
const need=(n)=>{try{return require(n)}catch(e){return require(path.join("/opt/node-tools/node_modules",n))}};
const acorn=need("acorn"),walk=need("acorn-walk");
const JS="/home/user/TheOneMachine/js";
const out=[];
for(const file of fs.readdirSync(JS).filter(f=>f.endsWith(".js")&&!["i18n.js","i18n-en.js","feminine-text.js"].includes(f))){
  const src=fs.readFileSync(path.join(JS,file),"utf8");
  const ast=acorn.parse(src,{ecmaVersion:"latest",sourceType:"script",allowHashBang:true,locations:true});
  walk.ancestor(ast,{
    Literal(n,anc){ if(typeof n.value==="string"&&/[א-ת]/.test(n.value)) rec(n.value,anc,n); },
    TemplateLiteral(n,anc){ const s=n.quasis.map(q=>q.value.cooked).join("{}"); if(/[א-ת]/.test(s)) rec(s,anc,n); }
  });
  function rec(v,anc,n){
    let owner="";
    for(let i=anc.length-1;i>=0;i--){const a=anc[i];
      if((a.type==="FunctionDeclaration"||a.type==="FunctionExpression")&&a.id){owner=a.id.name;break;}
      if(a.type==="VariableDeclarator"&&a.id&&a.id.name&&/^[A-Z][A-Z0-9_]+$/.test(a.id.name)){owner=a.id.name;break;}
      if(a.type==="Property"&&a.key&&(a.key.name||a.key.value)&&i>0&&anc[i-1].type==="ObjectExpression"&&!owner){/* keep looking */}
    }
    out.push({file,line:n.loc.start.line,owner,v});
  }
}
fs.writeFileSync(process.argv[2],JSON.stringify(out));
const c={};out.forEach(o=>{const k=o.file+":"+o.owner;c[k]=(c[k]||0)+1});
console.log(out.length);
console.log(Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,70).map(e=>e.join(" ")).join("\n"));
