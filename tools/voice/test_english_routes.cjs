const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const source=fs.readFileSync(process.argv[2] || require('node:path').resolve(__dirname,'../../js/app.js'),'utf8');
const extract=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));
let lang='en', spoken=[], paragraphKey="The value of every digit except the ones digit is even, so if the number is even the ones digit is @[0], and if it is odd it is @[1].";
const norm=x=>String(x??'').replace(/\s+/g,' ').trim();
const ctx={window:{I18N:{isEn:()=>lang==='en',tr:x=>x==='office'?"Hi, you're Professor von Neumann's guy. You can go back to your station — I'll come over to you in a few minutes.":x},VoiceAudio:{norm,lookup:(l,k)=>new Set([paragraphKey,"Good luck","@story:177_3.5_program-memory-good-luck","@story:281_5.2_good-luck","One text."]).has(k)?'asset.mp3':null,speak:(...args)=>spoken.push(args)}},state:{soundOn:true,screen:'story',dialog:null,hintSlides:null},stopSpeech:()=>{},narrationText:x=>x,adaptGender:x=>x,isFemalePlayer:()=>true,LIVESAY_OFFICE_TEXT:'office',voiceLang:()=>lang,VOICED_SELECTOR:'voiced',VOICE_SKIP:'skip',NodeFilter:{SHOW_TEXT:4}};
let panel={image:'assets/panels/177_3.5_program-memory-good-luck.svg',read:'Good luck'};
Object.assign(ctx,{currentPanel:()=>panel,panelReadText:p=>p.read,panelImageName:p=>p.image.split('/').pop(),imageFileStem:p=>p.replace(/\.svg$/,''),document:{createTreeWalker:el=>({nextNode:()=>{return null}})}});
vm.createContext(ctx);
vm.runInContext(extract('  function speak(text, tag = "story",','  function setState(')+extract('  function speakCurrent(force','  function navIcon(')+extract('  function speakLivesayOffice()','  // חזור on a visit slide:')+extract('  function voicedTexts(el)','  function autoVoice()'),ctx);
ctx.speakCurrent();assert.equal(spoken.at(-1)[1],'@story:177_3.5_program-memory-good-luck');
panel={image:'assets/panels/281_5.2_good-luck.svg',read:'Good luck'};ctx.speakCurrent();assert.equal(spoken.at(-1)[1],'@story:281_5.2_good-luck');
lang='he';ctx.speakCurrent();assert.equal(spoken.at(-1)[1],'Good luck');lang='en';
ctx.speakLivesayOffice();assert.match(spoken.at(-1)[1],/Neumann's girl/);
function element(key,text){return {matches:()=>false,hasAttribute:()=>key!=null,getAttribute:()=>key,textContent:text,querySelector:()=>null,closest:()=>null};}
assert.deepEqual(Array.from(ctx.voicedTexts(element(paragraphKey,'Fragments'))),[paragraphKey]);
assert.deepEqual(Array.from(ctx.voicedTexts(element(null,'One text.'))),['One text.']);
lang='he';assert.deepEqual(Array.from(ctx.voicedTexts(element(paragraphKey,'Fragments'))),[]);
console.log('Mocked runtime: duplicate story routes, female office, markup, Hebrew unchanged.');
