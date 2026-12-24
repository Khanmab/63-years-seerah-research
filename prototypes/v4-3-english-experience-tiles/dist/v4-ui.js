'use strict';
// V4 interface layer. The pinned V3.1 research bytes are unchanged.
(() => {
  const d=window.SEERAH_DATA;
  d.version='4.3-en-experience-tiles';
  d.legacyStorageKeys=[d.storageKey,...d.legacyStorageKeys];
  d.storageKey='seerah-press-v4-en';
  Object.assign(d.ui.en,{
    brandSub:'ENGLISH · PUBLIC PILOT',characterMarks:'Qualities in your saved stories',stampsIntro:'Tap any quality to explore its stories. Numbers show your saved stories.',memoriesCarried:'Memories',quranicEcho:'Qur’anic connection',characterLens:'Choose a quality',lensIntro:'Explore stories that reflect this quality.',threadFinder:'Follow a theme',memoryRibbon:'Choose a story',readingDepth:'How much detail?',printMemory:'Print this story',printThisMemory:'Print this story',tearReceipt:'Tear the story slip',folio:'My saved stories',folioSub:'Stories you have saved',journeyMode:'Guided journey',help:'Help me explore',helpTitle:'How to use Sīrah Press',helpIntro:'Choose a story, print it, tear the slip and save it. You can also just read or listen.',boothVoiceNote:'Uses your device’s English browser voice. Voice quality and pronunciation vary. The transcript is always available.',boothPrintHint:'A record of selected or saved stops, not proof that you listened to them.',boothFollowThread:'Choose a related five-story journey',quran:'Qur’an',helpFilters:'Explore by historical period, theme, person, quality or Qur’anic connection.'
  });
})();

const V4_GLOSSARY=[['Seerah','The biography and life journey of Prophet Muhammad ﷺ.'],['Companion','A person traditionally recognised as a companion. Our wider people register also includes family and historical figures.'],['Quality','A character trait, such as patience or mercy, used to explore related stories.'],['Theme','A topic connecting several stories.'],['Milestone','One of the 30 broad chronological stages of the research.'],['Story slip','The digital paper that comes out of the press. It can be saved without printing on paper.'],['Research entry','A source-linked candidate account or inquiry, marked for scholar review.']];
function renderV4Guide(){
  const mode=document.body.dataset.state||'ready';
  const ready=filteredIncidents().length>0;
  const idx={ready:ready?1:0,printing:1,waiting:2,torn:3,dragging:3,collected:3}[mode]??0;
  const hint={ready:ready?'Choose how much detail you want, then press Print this story.':'No stories match the current filters. Clear or change a filter.',printing:'Your story is printing. Wait for the paper to emerge.',waiting:'Press Tear the story slip, or drag the perforation.',torn:'Press Save or place the slip into My saved stories.',dragging:'Place the slip in My saved stories.',collected:'Saved. Choose another story or continue your journey.'}[mode]||'Choose a story.';
  $('v4GuideHint').textContent=mobileLayout()&&mode==='waiting'?'Tap Tear story to detach the paper.':mobileLayout()&&mode==='torn'?'Tap Save story to keep the slip.':hint;
  document.querySelectorAll('[data-v4-step]').forEach((el)=>{const n=Number(el.dataset.v4Step);el.classList.toggle('is-current',n===idx);el.classList.toggle('is-complete',n<idx||mode==='collected');if(n===idx)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
}
function v4GuideNext(){
  if($('v4HelpDialog').open)$('v4HelpDialog').close();
  const mode=document.body.dataset.state||'ready';
  const target=mobileLayout()?(mode==='collected'?$('mobileStoryPicker'):mode==='ready'&&!filteredIncidents().length?$('mobileFiltersToggle'):['printing','waiting','torn','dragging'].includes(mode)?$('mobilePressAction'):$('printBtn')):mode==='ready'?(filteredIncidents().length?$('printBtn'):$('masterScope')):mode==='waiting'?$('printBtn'):mode==='torn'?$('printBtn'):mode==='collected'?$('nextMemoryBtn'):$('machine');
  target.scrollIntoView({block:'center',behavior:reducedMotion?'auto':'smooth'});target.focus({preventScroll:true});
  target.classList.add('v4-guide-highlight');setTimeout(()=>target.classList.remove('v4-guide-highlight'),2200);
  showToast($('v4GuideHint').textContent);
}
function applyV4Comfort(){document.body.classList.toggle('v4-comfort',state.comfort);$('v4ComfortBtn').setAttribute('aria-pressed',String(state.comfort));$('v4ComfortBtn').textContent=state.comfort?'Comfort mode: On':'Comfort mode';}
function toggleV4Comfort(){state.comfort=!state.comfort;applyV4Comfort();stopSpeech();stopBoothSpeech();persist();showToast(state.comfort?'Larger text, clearer contrast and slower narration.':'Comfort mode off.');}

// The guided mode intentionally draws on the 62 main narrative cards only.
// All 106 nested draft accounts/inquiries remain independently reachable by title or dial.
function v4ThreadEligible(c){return !!c && (c.kind==='milestone'||c.kind==='detail');}
function v4ThreadCards(){return DATA.incidents.filter(v4ThreadEligible);}
function resetV4Thread(){boothState.threadMode=false;boothState.threadTrail=[];boothState.threadIndex=0;}
function v4TrailIds(){return boothState.threadTrail.map(e=>e.id);}
function v4TicketIds(){return boothState.threadMode?v4TrailIds():boothState.stops;}
function startV4Thread(){
  if(!boothState.open)openBooth();
  const c=boothCurrentIncident()||getIncident(),first=v4ThreadEligible(c)?c:getIncident(c.masterId);
  stopBoothSpeech();boothState.pathId=null;boothState.manual=true;boothState.receiver=true;boothState.digits='';
  boothState.threadMode=true;boothState.threadTrail=[{id:first.id,reason:'Starting story'}];boothState.threadIndex=0;
  loadBoothMemory(first.id,{autoplay:false});
}
function v4ThreadCandidates(){
  const current=boothCurrentIncident();if(!current)return [];
  const visited=new Set(boothState.threadTrail.slice(0,boothState.threadIndex+1).map(e=>e.id));
  const all=v4ThreadCards().filter(c=>!visited.has(c.id));
  const score=c=>c.people.filter(p=>current.people.includes(p)).length*8+c.traits.filter(t=>current.traits.includes(t)).length*3+c.threads.filter(t=>current.threads.includes(t)).length*2+(c.phase===current.phase?2:0)+(c.masterId===current.masterId?1:0);
  all.sort((a,b)=>score(b)-score(a)||Math.abs(M_BY_ID.get(a.masterId).sequence-M_BY_ID.get(current.masterId).sequence)-Math.abs(M_BY_ID.get(b.masterId).sequence-M_BY_ID.get(current.masterId).sequence)||a.number-b.number);
  return all;
}
function v4ThreadOptions(){
  const current=boothCurrentIncident(),candidates=v4ThreadCandidates();if(!current)return [];
  const used=new Set(),out=[];
  function offer(label,reason,test){const card=candidates.find(c=>!used.has(c.id)&&test(c));if(!card)return;used.add(card.id);out.push({id:card.id,label,reason});}
  offer('Mercy','Character lens: mercy',c=>c.traits.includes('mercy'));
  offer('Courage','Character lens: courage',c=>c.traits.includes('courage'));
  const personCard=candidates.find(c=>!used.has(c.id)&&c.people.some(p=>current.people.includes(p)))||candidates.find(c=>!used.has(c.id)&&c.people.length);
  if(personCard){const personId=personCard.people.find(p=>current.people.includes(p))||personCard.people[0];const p=P_BY_ID.get(personId);if(p){used.add(personCard.id);out.push({id:personCard.id,label:'Explore a person',reason:p.name+(current.people.includes(personId)?' · shared person':' · person linked to next story')});}}
  offer('Patience','Character lens: patience',c=>c.traits.includes('patience'));
  offer('Next related story','Related topic or chronological stage',c=>c.masterId!==current.masterId||c.id!==current.id);
  return out;
}
function chooseV4Thread(id,reason){
  if(!boothState.threadMode||boothState.threadIndex>=4||!v4ThreadOptions().some(o=>o.id===id&&o.reason===reason))return;
  boothState.threadTrail=boothState.threadTrail.slice(0,boothState.threadIndex+1);boothState.threadTrail.push({id,reason});boothState.threadIndex=boothState.threadTrail.length-1;
  loadBoothMemory(id,{autoplay:boothState.receiver});
}
function renderV4Thread(){
  const current=boothCurrentIncident(),prompt=$('boothPrompt'),trail=$('v4ThreadTrail');
  trail.hidden=!boothState.threadMode;trail.innerHTML='';
  $('v4ThreadBtn').setAttribute('aria-pressed',String(boothState.threadMode));
  if(!boothState.threadMode||!current)return false;
  const index=boothState.threadIndex;boothState.threadTrail.forEach((e,i)=>{
    const b=masterButton(`${i+1} · ${text(getIncident(e.id).shortTitle)}`,()=>moveV4Thread(i),'v4-trail-chip');b.setAttribute('aria-pressed',String(i===index));b.title=e.reason;trail.append(b);
  });
  $('boothProgress').textContent=`Stop ${index+1} of 5`;
  prompt.innerHTML='';prompt.classList.add('v4-thread-prompt');
  if(index===4){prompt.append(makeElement('strong','','Your five-story journey is complete.'),makeElement('span','','Save your Journey Ticket to remember this path, or start another journey.'),masterButton('Start another thread',startV4Thread,'booth-prompt-btn'));return true;}
  prompt.append(makeElement('strong','','Where would you like to go next?'));
  const choices=makeElement('div','v4-thread-choices');
  for(const o of v4ThreadOptions()){const b=masterButton(o.label,()=>chooseV4Thread(o.id,o.reason),'v4-choice');b.append(makeElement('small','',text(getIncident(o.id).title)),makeElement('small','v4-choice-reason',o.reason));choices.append(b);}
  prompt.append(choices);return true;
}
function moveV4Thread(index){if(!boothState.threadMode||index<0||index>=boothState.threadTrail.length)return;boothState.threadIndex=index;loadBoothMemory(boothState.threadTrail[index].id,{autoplay:boothState.receiver});}
function restoreV4Thread(saved){
  if(!saved?.threadMode||!Array.isArray(saved.threadTrail))return;
  const seen=new Set(),valid=[];for(const e of saved.threadTrail.slice(0,5)){const c=DATA.incidents.find(i=>i.id===e.id);if(!v4ThreadEligible(c)||seen.has(e.id))break;seen.add(e.id);valid.push({id:e.id,reason:String(e.reason||'Related story').slice(0,180)});}
  if(!valid.length)return;
  boothState.threadMode=true;boothState.threadTrail=valid;boothState.threadIndex=Math.max(0,Math.min(Number.isInteger(saved.threadIndex)?saved.threadIndex:valid.length-1,valid.length-1));boothState.pathId=null;boothState.currentId=valid[boothState.threadIndex].id;
}

// Synchronized, evidence-bounded relationship lanes, not reconstructed companion biographies.
const v4Lens={person:'P011',linkedOnly:true};
function v4LensRecord(){return P_BY_ID.get(v4Lens.person)||[...P_BY_ID.values()][0];}
function v4OpenLens(personId){
  if(P_BY_ID.has(personId))v4Lens.person=personId;
  if(isLocked()){showToast('Finish the current story slip first.');return;}
  stopSpeech();stopBoothSpeech();if(boothDialog.open)closeBooth();if(timelineDialog.open)timelineDialog.close();if($('masterLedgerDialog').open)$('masterLedgerDialog').close();if($('storyDialog').open)$('storyDialog').close();
  $('v4PersonSelect').value=v4Lens.person;renderV4Lens();if(!$('v4LensDialog').open)$('v4LensDialog').showModal();
}
function v4LensStory(id){$('v4LensDialog').close();closeForStory();openStory(id);}
function v4LensSources(mid){$('v4LensDialog').close();openMasterLedger('sources',mid);}
function renderV4Lens(){
  const p=v4LensRecord();$('v4LensName').textContent=p.name;$('v4LensCategory').textContent=nice(p.category);
  $('v4LensBoundary').textContent=p.biographical_boundary+' '+p.first_meeting_status+'.';
  $('v4LensCount').textContent=`${p.journey.length} linked relationship stages · ${new Set(p.journey.map(j=>j.milestone_id)).size} of 30 milestones`;
  $('v4LensAll').setAttribute('aria-pressed',String(!v4Lens.linkedOnly));$('v4LensLinked').setAttribute('aria-pressed',String(v4Lens.linkedOnly));
  $('v4LensListen').disabled=!p.journey.length;
  const list=$('v4LensRows');list.innerHTML='';
  const rows=v4Lens.linkedOnly?MILESTONES.filter(m=>p.journey.some(j=>j.milestone_id===m.id)):MILESTONES;
  if(!rows.length){list.append(makeElement('p','v4-no-stage','No dated relationship stage in the current register. This does not imply that this person was absent.'));return;}
  for(const m of rows){
    const row=makeElement('article','v4-lens-row');row.dataset.milestone=m.id;
    const age=makeElement('div','v4-lens-age');age.append(makeElement('strong','',m.age_label),makeElement('small','',m.period_label));
    const prophet=makeElement('div','v4-lane v4-prophet-lane');prophet.append(makeElement('small','v4-lane-label','Life milestone'),makeElement('h3','',m.title),makeElement('p','',m.overview),masterButton('Read milestone',()=>v4LensStory(m.id),'master-tag'));
    const person=makeElement('div','v4-lane v4-person-lane');person.append(makeElement('small','v4-lane-label',p.name));
    const stages=p.journey.filter(j=>j.milestone_id===m.id);
    if(!stages.length)person.append(makeElement('p','v4-no-stage','No linked stage in the current research.'));
    for(const j of stages){const block=makeElement('section','v4-stage');block.dataset.stage=j.relationship_event_type;block.append(makeElement('h4','',nice(j.relationship_event_type)),makeElement('p','v4-confidence','Broad candidate stage · scholar review needed'),makeElement('small','',j.prophet_age_label+' · '+j.period_label));
      const links=makeElement('div','master-actions');for(const id of j.associated_incident_ids){const c=DATA.incidents.find(x=>x.id===id);if(c)links.append(masterButton(text(c.shortTitle),()=>v4LensStory(id),'master-tag'));}block.append(links);
      const details=makeElement('details','v4-stage-sources');details.append(makeElement('summary','',`${j.source_ids.length} source locators`));for(const id of j.source_ids){const s=S_BY_ID.get(id);if(s)details.append(masterLink(id,sourceURL(s)));else details.append(makeElement('span','master-meta',id+' · see ledger'));}block.append(details,masterButton('Milestone evidence',()=>v4LensSources(m.id),'master-tag'));person.append(block);}
    row.append(age,prophet,person);list.append(row);
  }
}
function initV4Controls(){
  applyV4Comfort();renderV4Guide();
  $('v4ComfortBtn').addEventListener('click',toggleV4Comfort);$('v4HelpBtn').addEventListener('click',()=>{$('v4HelpDialog').showModal()});$('v4ShowNext').addEventListener('click',v4GuideNext);
  $('v4StartJourney').addEventListener('click',()=>{$('v4HelpDialog').close();startJourney()});
  $('v4GlossaryBtn').addEventListener('click',()=>{$('v4Glossary').scrollIntoView({block:'start'});$('v4Glossary').focus();});
  for(const [term,definition] of V4_GLOSSARY){const el=makeElement('article','v4-term');el.append(makeElement('strong','',term),makeElement('p','',definition));$('v4Glossary').append(el);}
  $('v4ThreadBtn').addEventListener('click',startV4Thread);
  for(const p of [...P_BY_ID.values()].sort((a,b)=>a.name.localeCompare(b.name)))addOption($('v4PersonSelect'),p.id,p.name+' · '+nice(p.category));
  $('v4PersonSelect').value=v4Lens.person;$('v4PersonSelect').addEventListener('change',()=>{v4Lens.person=$('v4PersonSelect').value;renderV4Lens()});
  $('v4LensBtn').addEventListener('click',()=>v4OpenLens());$('v4TimelineLensBtn').addEventListener('click',()=>v4OpenLens(timelineState.person));
  $('v4LensAll').addEventListener('click',()=>{v4Lens.linkedOnly=false;renderV4Lens()});$('v4LensLinked').addEventListener('click',()=>{v4Lens.linkedOnly=true;renderV4Lens()});
  $('v4LensListen').addEventListener('click',()=>{$('v4LensDialog').close();startPersonPath(v4LensRecord())});
  $('v4LensProfile').addEventListener('click',()=>{$('v4LensDialog').close();openPersonJourney(v4LensRecord().id)});
  $('v4LensTimeline').addEventListener('click',()=>{$('v4LensDialog').close();timelineState.person=v4LensRecord().id;timelineState.filter='all';timelineState.layer='all';timelineState.query='';openTimeline()});
}

/* Small-screen navigation and an explicit, touch-first paper workflow. */
function mobileLayout(){return window.innerWidth<=900;}
function mobileMove(delta){
  if(!canEdit())return;
  if(state.journeyMode){delta<0?journeyPrev():journeyNext();return;}
  const cards=filteredIncidents(),i=cards.findIndex(c=>c.id===state.selectedId);
  const next=cards[i+delta];if(next)selectIncident(next.id);
}
function renderMobilePicker(){
  const select=$('mobileStorySelect');if(!select)return;
  const cards=filteredIncidents();select.innerHTML='';
  if(!cards.length)addOption(select,'','No matching stories');
  for(const c of cards)addOption(select,c.id,`${c.number}. ${text(c.title)}`);
  select.value=cards.some(c=>c.id===state.selectedId)?state.selectedId:'';
  $('mobilePhaseSelect').value=state.phase;
  $('mobileStoryCount').textContent=`${cards.length} ${cards.length===1?'story':'stories'}`;
  syncMobileControls();
}
function syncMobileControls(){
  if(!$('mobilePressAction'))return;
  const mode=document.body.dataset.state,locked=isLocked()||Boolean(tearStart)||Boolean(paperDrag);
  const cards=filteredIncidents(),idx=cards.findIndex(c=>c.id===state.selectedId);
  $('mobileStorySelect').disabled=locked||!cards.length;
  $('mobilePhaseSelect').disabled=locked;
  $('mobilePrevStory').disabled=locked||idx<=0;
  $('mobileNextStory').disabled=locked||idx<0||idx>=cards.length-1;
  for(const id of ['mobileTimelineBtn','mobileListenBtn','mobilePeopleBtn','mobileQualityBtn','tileBooth','tileTimeline','tilePeople','tileQuality'])$(id).disabled=locked;
  const action=$('mobilePressAction');
  action.hidden=!['printing','waiting','torn','dragging'].includes(mode);
  action.textContent=({printing:'Cancel printing',waiting:'Tear story',torn:'Save story',dragging:'Save story'})[mode]||'Print story';
}
function mobileScroll(id){$(id).scrollIntoView({block:'start',behavior:reducedMotion?'auto':'smooth'});}
function mobileToggle(btn,container,cls,openText,closedText){
  const open=btn.getAttribute('aria-expanded')!=='true';container.classList.toggle(cls,open);btn.setAttribute('aria-expanded',String(open));if(openText)btn.textContent=open?openText:closedText;
}
function renderMobileBoothPaths(){
  const select=$('mobileBoothPathSelect');if(!select)return;
  select.innerHTML='';addOption(select,'','Choose a path');
  for(const p of DATA.booth.paths)addOption(select,p.id,text(p.label));
  select.value=boothState.pathId||'';
}
function initMobileControls(){
  const menu=$('mobileMenuBtn'),bar=document.querySelector('.topbar'),rail=document.querySelector('.memory-rail');
  menu.onclick=()=>mobileToggle(menu,bar,'mobile-menu-open','Close menu','Menu');
  for(const b of $('topActions').querySelectorAll('button'))b.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true')mobileToggle(menu,bar,'mobile-menu-open','Close menu','Menu')});
  $('mobileStoriesBtn').onclick=()=>mobileScroll(isLocked()?'machine':'mobileStoryPicker');
  $('mobileTimelineBtn').onclick=()=>openTimeline();
  $('mobileListenBtn').onclick=()=>openBooth();
  $('mobilePeopleBtn').onclick=()=>v4OpenLens();
  $('mobileQualityBtn').onclick=()=>openQualityExplorer();
  $('mobileSavedBtn').onclick=()=>mobileScroll('folioTarget');
  $('mobilePressAction').onclick=()=>startPrint();
  $('mobileStorySelect').onchange=()=>selectIncident($('mobileStorySelect').value);
  $('mobilePrevStory').onclick=()=>mobileMove(-1);
  $('mobileNextStory').onclick=()=>mobileMove(1);
  $('mobileFiltersToggle').onclick=()=>mobileToggle($('mobileFiltersToggle'),rail,'mobile-filters-open','Hide filters','Filters');
  for(const p of DATA.phases)addOption($('mobilePhaseSelect'),p.id,text(p.label));
  $('mobilePhaseSelect').onchange=()=>setFilter({phase:$('mobilePhaseSelect').value});
  $('mobileTimelineFilterToggle').onclick=()=>mobileToggle($('mobileTimelineFilterToggle'),$('timelineDialog'),'mobile-filters-open','Hide filters','Filters & age map');
  $('mobileBoothPathSelect').onchange=()=>{if($('mobileBoothPathSelect').value)startBoothPath($('mobileBoothPathSelect').value)};
  $('mobileThreadBtn').onclick=startV4Thread;
  renderMobilePicker();
}

/* Main experience tiles and a dedicated character-to-stories explorer. */
const qualityExplorer={trait:'mercy',scope:'narrative'};
function qualityCards(id,scope='all'){
  return DATA.incidents.filter(c=>c.traits.includes(id)&&(scope==='all'||(scope==='review'?c.kind==='nested':c.kind!=='nested')));
}
function selectQuality(id){
  if(!DATA.traits[id])return;
  qualityExplorer.trait=id;qualityExplorer.scope='narrative';
  renderQualityExplorer();
}
function renderQualityExplorer(){
  const id=qualityExplorer.trait,trait=DATA.traits[id];
  if(!trait)return;
  const buttons=$('qualityButtons');buttons.innerHTML='';
  for(const [key,entry] of Object.entries(DATA.traits)){
    const b=makeElement('button','quality-choice');b.type='button';b.dataset.quality=key;
    b.style.setProperty('--quality-color',entry.color);
    b.setAttribute('aria-pressed',String(key===id));
    b.append(makeElement('span','quality-dot'),makeElement('strong','',text(entry.label)),makeElement('span','quality-choice-count',String(qualityCards(key,'narrative').length)));
    b.addEventListener('click',()=>selectQuality(key));buttons.appendChild(b);
  }
  $('qualitySelect').value=id;
  $('qualityName').textContent=text(trait.label);$('qualityArabic').textContent=trait.arabic+' · '+trait.translit;
  $('qualityNote').textContent=text(trait.note);
  const n=qualityCards(id,'narrative').length,r=qualityCards(id,'review').length;
  $('qualityNarrative').textContent=`Milestones & stories (${n})`;$('qualityReview').textContent=`Research for review (${r})`;
  $('qualityNarrative').setAttribute('aria-pressed',String(qualityExplorer.scope==='narrative'));
  $('qualityReview').setAttribute('aria-pressed',String(qualityExplorer.scope==='review'));
  const cards=qualityCards(id,qualityExplorer.scope),list=$('qualityResults');list.innerHTML='';
  $('qualityCount').textContent=qualityExplorer.scope==='review'?`${cards.length} linked research entries · Scholar review required; an inquiry is not an established fact.`:`${cards.length} linked milestones and stories · Source-linked editorial preview.`;
  if(!cards.length){list.appendChild(makeElement('p','quality-empty','No matching entries in this category. Try another quality or category.'));return;}
  for(const c of cards){
    const b=makeElement('button','quality-story');b.type='button';b.dataset.qualityStory=c.id;
    b.append(makeElement('span','quality-story-kind',c.kind==='milestone'?'Life milestone':c.kind==='detail'?'Detailed story':c.researchOnly?'Research inquiry · review required':'Research entry · review required'),makeElement('strong','',text(c.title)),makeElement('span','quality-story-date',text(c.date)),makeElement('span','quality-story-open',c.researchOnly?'Open inquiry':c.kind==='nested'?'View research':'Read story'));
    b.addEventListener('click',()=>{$('qualityDialog').close();openStory(c.id)});
    list.appendChild(b);
  }
}
function openQualityExplorer(id){
  if(isLocked())return;
  if(id&&DATA.traits[id]){qualityExplorer.trait=id;qualityExplorer.scope='narrative';}
  renderQualityExplorer();
  if(!$('qualityDialog').open)$('qualityDialog').showModal();
}
function focusPrinter(){
  if(mobileLayout()){mobileScroll(isLocked()?'machine':'mobileStoryPicker');return;}
  document.querySelector('.workbench').scrollIntoView({block:'start',behavior:reducedMotion?'auto':'smooth'});
}
function initExperienceTiles(){
  $('tilePress').onclick=focusPrinter;
  $('tileBooth').onclick=openBooth;
  $('tileTimeline').onclick=openTimeline;
  $('tilePeople').onclick=()=>v4OpenLens();
  $('tileQuality').onclick=()=>openQualityExplorer();
  $('tileSaved').onclick=()=>mobileScroll('folioTarget');
  for(const [id,trait] of Object.entries(DATA.traits))addOption($('qualitySelect'),id,`${text(trait.label)} · ${qualityCards(id,'narrative').length} stories`);
  $('qualitySelect').onchange=()=>selectQuality($('qualitySelect').value);
  $('qualityNarrative').onclick=()=>{qualityExplorer.scope='narrative';renderQualityExplorer()};
  $('qualityReview').onclick=()=>{qualityExplorer.scope='review';renderQualityExplorer()};
  $('qualityToPress').onclick=()=>{
    if(isLocked())return;
    $('qualityDialog').close();
    setFilter({trait:qualityExplorer.trait,scope:'all',layer:'all',phase:'all',thread:'all',person:'all',quran:'all'});
    focusPrinter();
  };
  renderQualityExplorer();
}
