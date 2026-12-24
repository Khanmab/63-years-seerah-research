/** Lightweight script/state smoke test, NOT a browser layout or audio test. */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),cp=require('child_process');
const root=path.resolve(__dirname,'../site');
const html=cp.execFileSync('python',['-c',`from lxml import html
import json,sys
def obj(e):return [e.tag,dict(e.attrib),e.text or '',[obj(x) for x in e if isinstance(x.tag,str)]]
print(json.dumps(obj(html.parse(sys.argv[1]).getroot())))`,path.join(root,'index.html')],{encoding:'utf8'});
const dsKey=s=>s.replace(/-([a-z])/g,(_,x)=>x.toUpperCase());
class E {
 constructor(tag='div',attrs={},content=''){this.tagName=tag.toUpperCase();this.attrs={...attrs};this.dataset={};for(const[k,v] of Object.entries(attrs))if(k.startsWith('data-'))this.dataset[dsKey(k.slice(5))]=v;
 this.id=attrs.id||'';this.className=attrs.class||'';this._txt=content;this.children=[];this.style={setProperty(k,v){this[k]=v},removeProperty(k){delete this[k]}};this.events={};this.value=attrs.value||'';this.offsetHeight=440;this.offsetWidth=300;this.offsetTop=500;this.hidden='hidden'in attrs;this.open=false;this.disabled=false;this.checked='checked'in attrs;
 this.classList={add:(...a)=>{this.className=[...new Set([...this.className.split(/\s+/).filter(Boolean),...a])].join(' ')},remove:(...a)=>{this.className=this.className.split(/\s+/).filter(x=>!a.includes(x)).join(' ')},contains:x=>this.className.split(/\s+/).includes(x),toggle:(x,force)=>{let yes=force===undefined?!this.classList.contains(x):force;yes?this.classList.add(x):this.classList.remove(x);return yes}};
 }
 get firstChild(){return this.children[0]||null} get parentNode(){return this.parentElement}
 get textContent(){return this._txt+this.children.map(c=>c.textContent).join('')} set textContent(v){this._txt=String(v??'');this.children=[]}
 set innerHTML(v){this._txt=v;this.children=[]} get innerHTML(){return this.textContent}
 appendChild(e){if(e.parentElement)e.remove();e.parentElement=this;this.children.push(e);return e}
 append(...a){for(let e of a)this.appendChild(typeof e==='string'?new E('text',{},e):e)}
 replaceChildren(...a){this.children=[];this._txt='';this.append(...a)}
 insertBefore(e,b){if(e.parentElement)e.remove();e.parentElement=this;let n=this.children.indexOf(b);this.children.splice(n<0?this.children.length:n,0,e);return e}
 remove(){if(this.parentElement){let i=this.parentElement.children.indexOf(this);if(i>=0)this.parentElement.children.splice(i,1);delete this.parentElement}}
 setAttribute(k,v){this.attrs[k]=String(v);if(k.startsWith('data-'))this.dataset[dsKey(k.slice(5))]=String(v);if(k==='id')this.id=String(v);if(k==='class')this.className=String(v)}
 getAttribute(k){return this.attrs[k]??null}
 removeAttribute(k){delete this.attrs[k]} addEventListener(k,fn){(this.events[k]??=[]).push(fn)}
 click(){for(const fn of this.events.click||[])fn({target:this,preventDefault(){},stopPropagation(){}});this.onclick?.({target:this})}
 showModal(){this.open=true} close(){this.open=false;for(const fn of this.events.close||[])fn({target:this})}
 scrollIntoView(){} focus(){} setPointerCapture(){} getAnimations(){return[]} getBoundingClientRect(){return {left:20,top:20,right:320,bottom:460,width:300,height:440}}
 animate(){return {cancel(){},set onfinish(f){f?.()}}}
 matches(sel){let m=sel.match(/^([a-z][\w-]*)/i);if(m&&this.tagName!==m[1].toUpperCase())return false; for(const x of sel.matchAll(/#([\w-]+)/g))if(this.id!==x[1])return false;for(const x of sel.matchAll(/\.([\w-]+)/g))if(!this.classList.contains(x[1]))return false;
 for(const x of sel.matchAll(/\[([\w-]+)(?:="([^"]*)")?\]/g)){let v=x[1]==='open'?(this.open?'':undefined):x[1].startsWith('data-')?this.dataset[dsKey(x[1].slice(5))]:this.attrs[x[1]];if(v===undefined||x[2]!==undefined&&v!==x[2])return false;}return true}
 querySelectorAll(sel){let parts=sel.trim().split(/\s+/);let found=[];function walk(e){for(const ch of e.children){if(ch.matches(parts.at(-1))){let a=ch.parentElement,ok=true;for(let k=parts.length-2;k>=0;k--){while(a&&!a.matches(parts[k]))a=a.parentElement;if(!a){ok=false;break}a=a.parentElement}if(ok)found.push(ch)}walk(ch)}}walk(this);return found}
 querySelector(sel){return this.querySelectorAll(sel)[0]||null}
}
function fromTree([tag,attrs,txt,children]){let e=new E(tag,attrs,txt);for(const c of children)e.appendChild(fromTree(c));return e;}
function boot(storage={}){
 const dom=fromTree(JSON.parse(html));const doc={documentElement:dom,body:dom.querySelector('body'),querySelector:s=>dom.querySelector(s),querySelectorAll:s=>dom.querySelectorAll(s),getElementById:id=>dom.querySelector('#'+id),createElement:t=>new E(t),addEventListener(){}};
 let timers=new Map(),i=0;let lastVoice=null;
 const ctx={document:doc,console,localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v},navigator:{},matchMedia:()=>({matches:true}),innerWidth:1440,innerHeight:1000,scrollY:0,scrollTo(){},addEventListener(){},requestAnimationFrame:fn=>fn(),setTimeout:fn=>{timers.set(++i,fn);return i},clearTimeout:id=>timers.delete(id),SpeechSynthesisUtterance:function(t){this.text=t},speechSynthesis:{getVoices:()=>[{lang:'en-US'}],speak:u=>{lastVoice=u;u.onstart?.()},cancel(){},pause(){},resume(){}}};
 ctx.window=ctx;vm.createContext(ctx);for(const name of ['data.js','master-ui.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),ctx,{filename:name});const evaluate=s=>vm.runInContext(s,ctx);
 return {doc,api:ctx.SEERAH_PRESS,evaluate,storage,flush(){let cycle=0;while(timers.size&&++cycle<12){let tasks=[...timers.entries()];timers.clear();for(let[,fn]of tasks)fn()}},finishVoice(){lastVoice?.onend?.()},voice:()=>lastVoice};
}
const checks=[];function check(n,fn){fn();checks.push(n);console.log('PASS',n)}
const b=boot({'seerah-press-v2':JSON.stringify({selectedId:'final-passing',collected:['black-stone','final-passing'],sound:false})});const {doc,api,evaluate}=b;b.flush();
check('old saved folio IDs and selection retained',()=>{assert.equal(api.getState().collected.length,2);assert.equal(api.getState().selectedId,'final-passing')});
check('all 168 cards render in printer and story dialog',()=>{for(const c of api.data.incidents){evaluate(`selectIncident(${JSON.stringify(c.id)})`);api.openStory(c.id);assert(doc.getElementById('storyDialog').open);assert(doc.getElementById('storyBody').textContent.includes('Research and connections'));doc.getElementById('storyDialog').close()}});
check('30 milestone timeline, all eight layers',()=>{api.openTimeline();assert.equal(api.getTimelineState().count,30);for(const l of api.data.master.layers.records){evaluate(`timelineState.layer=${JSON.stringify(l.id)};renderTimeline()`);assert(api.getTimelineState().count>0)}evaluate('resetTimelineFilters()');assert.equal(api.getTimelineState().count,30);doc.getElementById('timelineDialog').close()});
check('all 78 person profiles and 152 stages render',()=>{for(const p of api.data.master['people-journeys'].records){evaluate(`openPersonJourney(${JSON.stringify(p.id)})`);assert(doc.getElementById('ledgerResults').textContent.includes(p.name));doc.getElementById('masterLedgerDialog').close()}});
check('ledger exact coverage with search and pages',()=>{for(const [mode,count] of [['sources',667],['lectures',104],['people',78],['entries',106],['quran',83]]){evaluate(`openMasterLedger(${JSON.stringify(mode)})`);assert(doc.getElementById('ledgerCount').textContent.startsWith(count+' records'));doc.getElementById('masterLedgerDialog').close()}evaluate("openMasterLedger('sources','shelves')");assert(doc.getElementById('ledgerCount').textContent.startsWith('210 records'));doc.getElementById('masterLedgerDialog').close()});
check('chronological guided booth, playback, pause/resume, completion ticket',()=>{api.openBooth();evaluate("startBoothPath('chronological')");b.flush();assert.equal(api.getBoothState().currentId,'M01');assert(b.voice().text.length>100);evaluate('speakBoothCurrent()');assert(api.getBoothState().paused);evaluate('speakBoothCurrent()');assert(!api.getBoothState().paused);b.finishVoice();assert(api.getBoothState().stops.includes('M01'));evaluate('boothNext()');b.flush();assert.equal(api.getBoothState().currentId,'M02');b.finishVoice();assert(api.getBoothState().stops.includes('M02'));api.closeBooth()});
check('all 168 manual dial targets reachable, no autoplay after close',()=>{for(let i=1;i<=168;i++){api.openBooth();evaluate(`boothState.digits='${String(i).padStart(2,'0')}';boothCommitDial()`);assert.equal(api.getBoothState().currentId,api.data.incidents[i-1].id);api.closeBooth();b.flush();assert(!api.getBoothState().speaking)}});
check('printing then tearing then storing selected milestone',()=>{evaluate("selectIncident('M03');startPrint()");b.flush();assert.equal(doc.body.dataset.state,'waiting');evaluate('completeTear()');assert.equal(doc.body.dataset.state,'torn');evaluate('archivePaper(false)');b.flush();assert(api.getState().collected.includes('M03'))});
check('all 106 scholar-review entries and inquiry warnings',()=>{for(const c of api.data.incidents.slice(62)){api.openStory(c.id);assert(doc.getElementById('storyBody').textContent.includes('Contact a scholar for review'));doc.getElementById('storyDialog').close();api.openBooth();evaluate(`loadBoothMemory(${JSON.stringify(c.id)})`);assert(doc.getElementById('boothTranscriptText').textContent.startsWith(c.reviewLabel.en));api.closeBooth()}});
check('nested entry can be dialed, printed and saved with review label',()=>{api.openBooth();evaluate("boothDialPress('1');boothDialPress('6');boothDialPress('8');boothDialPress('OK')");assert.equal(api.getBoothState().currentId,'I106');api.closeBooth();evaluate("selectIncident('I014');startPrint()");b.flush();assert.equal(doc.body.dataset.state,'waiting');assert(evaluate("proofPaper.textContent.includes('Contact a scholar for review')"));evaluate('completeTear()');evaluate('archivePaper(false)');b.flush();assert(api.getState().collected.includes('I014'))});
check('30 milestone chronological printer journey',()=>{api.startJourney();for(let n=1;n<30;n++){let card=api.data.incidents.find(c=>c.id===api.getState().selectedId);assert(card.kind==='milestone');api.next()}assert.equal(api.getState().selectedId,'M30');api.exitJourney()});
check('saved folio and booth ticket reload',()=>{const c=boot(b.storage);assert(c.api.getState().collected.includes('M03'));assert(c.api.getBoothState().stops.includes('M01'));assert(c.api.getBoothState().stops.includes('M02'));assert.equal(c.api.getBoothState().currentId,'I106')});
console.log('Passed '+checks.length+' script/state smoke groups (mock DOM and speech; no browser visual/actual voice verification).');
