'use strict';
// Shared master research explorer. All display strings are inserted as text.
const MASTER=window.SEERAH_DATA.master;
const MILESTONES=MASTER.timeline.milestones;
const M_BY_ID=new Map(MILESTONES.map(m=>[m.id,m]));
const I_BY_ID=new Map(MASTER.incidents.records.map(i=>[i.id,i]));
const P_BY_ID=new Map(MASTER['people-journeys'].records.map(p=>[p.id,p]));
const S_BY_ID=new Map(MASTER['source-crosswalk'].records.map(s=>[s.id,s]));
const Q_BY_ID=new Map(MASTER['quran-connections'].records.map(q=>[q.id,q]));
const L_BY_ID=new Map(MASTER.lectures.records.map(l=>['YQ'+String(l.lecture).padStart(3,'0'),l]));
const MASTER_TOTAL=30;
const researchView={mode:'sources',query:'',scope:'all',page:0};
const nice=s=>String(s??'').replaceAll('_',' ').replaceAll('-',' ');
function masterButton(label,fn,cls='secondary-btn'){
 const b=makeElement('button',cls,label);b.type='button';b.addEventListener('click',fn);return b;
}
function masterLink(label,href){
 const a=makeElement('a','master-link',label);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function addOption(select,value,label){const o=makeElement('option','',label);o.value=value;select.append(o);}
function masterSourcesFor(mid){return MASTER['source-crosswalk'].records.filter(s=>s.milestone_ids.includes(mid));}
function sourceURL(s){return MASTER.repository+'/blob/'+MASTER.sourceCommit+'/'+s.source_locator.path.split('/').map(encodeURIComponent).join('/');}
function openMasterLedger(mode='sources',scope='all',query=''){
 Object.assign(researchView,{mode,scope,query,page:0});$('ledgerQuery').value=query;$('ledgerMode').value=mode;$('ledgerScope').value=scope;
 renderMasterLedger();if(!$('masterLedgerDialog').open)$('masterLedgerDialog').showModal();
}
function openPersonJourney(id){
 openMasterLedger('people','all',id);
}
function masterCard(title,body,meta=''){
 const card=makeElement('article','master-record');card.append(makeElement('h4','',title));if(meta)card.append(makeElement('small','master-meta',meta));if(body)card.append(makeElement('p','',body));return card;
}
function renderSourceRecord(s){
 const lecture=L_BY_ID.get(s.id);
 const c=masterCard(s.id+' · '+(lecture?.title||nice(s.origin)),lecture ? 'Attributed observation: '+lecture.attributed_observations : s.sealed_nectar_pdf_locator_reviewed_as_recorded||'',nice(s.status));
 c.append(makeElement('small','master-meta','Locator: '+s.source_locator.path+' '+s.source_locator.json_pointer));
 if(lecture)c.append(makeElement('p','',lecture.editorial_boundary),makeElement('small','master-meta',lecture.passage_locators.length+' archived text anchors · source audio not checked'),masterLink('Official lecture playlist','https://www.youtube.com/playlist?list=PLC89682017B43845D'));
 if(s.shelf)c.append(makeElement('small','master-meta','Shelf: '+nice(s.shelf)+' · no dated anchor assigned'));
 c.append(masterLink('Open pinned source record',sourceURL(s)));
 for(const mid of s.milestone_ids)c.append(masterButton(mid+' · '+M_BY_ID.get(mid).title,()=>{ $('masterLedgerDialog').close();closeForStory();openStory(mid); },'master-tag'));
 return c;
}
function closeForStory(){for(const id of ['timelineDialog','boothDialog','sourcesDialog']){const d=$(id);if(d?.open)d.close();}if($('storyDialog').open)$('storyDialog').close();}
function renderPersonRecord(p){
 const c=masterCard(p.name,p.biographical_boundary,p.id+' · '+nice(p.category));
 c.append(makeElement('p','','First encounter: '+p.first_meeting_status));
 for(const stage of p.journey){
  const m=M_BY_ID.get(stage.milestone_id);
  const r=makeElement('div','master-stage');
  r.append(makeElement('strong','',nice(stage.relationship_event_type)),makeElement('small','master-meta',stage.prophet_age_label+' · '+stage.period_label+' · broad candidate stage'),makeElement('div','',m.title));
  if(stage.associated_incident_ids.length)r.append(makeElement('small','master-meta','Related entries: '+stage.associated_incident_ids.map(id=>I_BY_ID.get(id)?.title||id).join(' · ')));
  r.append(masterButton('Open milestone',()=>{$('masterLedgerDialog').close();closeForStory();openStory(m.id)},'master-tag'),makeElement('small','master-meta','Sources: '+stage.source_ids.join(' · ')));
  c.append(r);
 }
 if(p.journey.length)c.append(masterButton('Listen through these stages',()=>{ $('masterLedgerDialog').close();if($('storyDialog').open)$('storyDialog').close();if(timelineDialog.open)timelineDialog.close();if($('sourcesDialog').open)$('sourcesDialog').close();startPersonPath(p); }));
 return c;
}
function renderIncidentRecord(i){
 const held=i.approval_status==='research_only';
 const card=getIncident(i.id);
 const c=masterCard(i.id+' · '+i.title,card.story.en,held?'Research inquiry · Contact a scholar for review':'Draft account · Contact a scholar for review');
 c.append(makeElement('p','master-note',card.question.en));
 const actions=makeElement('div','master-actions');
 actions.append(masterButton('Read entry',()=>{$('masterLedgerDialog').close();closeForStory();openStory(i.id)},'master-tag'),masterButton('Listen',()=>{$('masterLedgerDialog').close();closeForStory();openBoothMemory(i.id)},'master-tag'),masterButton('Print',()=>{if(isLocked()){showToast('Finish the current receipt first.');return;}$('masterLedgerDialog').close();closeForStory();openStory(i.id);closeStoryAndPrint()},'master-tag'));
 c.append(actions);
 c.append(makeElement('small','master-meta',i.parent_age_label+' · '+i.parent_period_label),makeElement('small','master-meta','Sources: '+i.source_ids.join(' · ')),masterButton('Open parent milestone',()=>{$('masterLedgerDialog').close();closeForStory();openStory(i.parent_milestone_id)},'master-tag'));
 return c;
}
function renderQuranRecord(q){
 const c=masterCard(q.id+' · '+q.reference_as_reviewed,q.theme_candidate||'Source review needed.','Candidate '+nice(q.relationship_candidate||'connection')+' · not authenticated as an occasion of revelation');
 c.append(masterLink('Open referenced ayah',q.first_ayah_url),makeElement('small','master-meta','Sources: '+q.source_ids.join(' · ')),masterButton('Open milestone',()=>{$('masterLedgerDialog').close();closeForStory();openStory(q.milestone_id)},'master-tag'));return c;
}
function renderMasterLedger(){
 const {mode,scope,query,page}=researchView;let rows=[],render;
 if(mode==='people'){rows=[...P_BY_ID.values()];if(scope!=='all')rows=rows.filter(p=>p.journey.some(j=>j.milestone_id===scope));render=renderPersonRecord;}
 else if(mode==='entries'){rows=[...I_BY_ID.values()];if(scope!=='all')rows=rows.filter(r=>r.parent_milestone_id===scope);render=renderIncidentRecord;}
 else if(mode==='quran'){rows=[...Q_BY_ID.values()];if(scope!=='all')rows=rows.filter(r=>r.milestone_id===scope);render=renderQuranRecord;}
 else{rows=[...S_BY_ID.values()];if(mode==='lectures')rows=rows.filter(r=>r.origin==='yasir_qadhi_full_series');if(scope==='shelves')rows=rows.filter(r=>!!r.shelf&&!r.milestone_ids.length);else if(scope!=='all')rows=rows.filter(r=>r.milestone_ids.includes(scope));render=renderSourceRecord;}
 const needle=query.trim().toLowerCase();if(needle)rows=rows.filter(r=>(JSON.stringify(r)+' '+(L_BY_ID.get(r.id)?.title||'')+' '+(L_BY_ID.get(r.id)?.themes||[]).join(' ')).toLowerCase().includes(needle));
 const pageSize=mode==='people'?12:40, pages=Math.max(1,Math.ceil(rows.length/pageSize));researchView.page=Math.min(page,pages-1);
 $('ledgerCount').textContent=rows.length+' records · Page '+(researchView.page+1)+' of '+pages;
 $('ledgerPrev').disabled=researchView.page===0;$('ledgerNext').disabled=researchView.page>=pages-1;
 const list=$('ledgerResults');list.replaceChildren(...rows.slice(researchView.page*pageSize,(researchView.page+1)*pageSize).map(render));
 if(!rows.length)list.append(makeElement('p','','No matching records. Change the filter or search.'));
}
function masterActionsFor(m,container,cardId=m.id){
 const actions=makeElement('div','master-actions');
 actions.append(masterButton('Read memory',()=>{closeForStory();openStory(cardId)}),masterButton('Listen in booth',()=>{if($('storyDialog').open)$('storyDialog').close();if(timelineDialog.open)timelineDialog.close();openBoothMemory(cardId)}),masterButton('Print memory',()=>{if(isLocked()){showToast('Finish the current receipt first.');return}closeForStory();openStory(cardId);closeStoryAndPrint()}));
 container.append(actions);
}
function addMasterDossier(incident,body){
 const m=M_BY_ID.get(incident.masterId);
 const panel=makeElement('section','master-dossier');
 panel.append(makeElement('h3','','Research and connections'),makeElement('p','master-note','English editorial preview · Not a publication-approved biography. '+m.age_label+' is the Prophet’s traditional age; '+m.period_label+' is an independent period label.'));
 const layerNames=MASTER.layers.records.filter(l=>m.layer_ids.includes(l.id)).map(l=>l.label);
 panel.append(makeElement('small','master-meta',m.id+' · '+layerNames.join(' · ')));
 const actions=makeElement('div','master-actions');
 actions.append(masterButton('Listen in Story Booth',()=>{$('storyDialog').close();openBoothMemory(incident.id)}),masterButton('See timeline milestone',()=>{$('storyDialog').close();openTimeline();resetTimelineFilters();requestAnimationFrame(()=>$('timeline-'+m.id)?.scrollIntoView({block:'center'}));}));
 panel.append(actions);
 if(incident.kind!=='milestone')panel.append(masterButton('Back to '+m.id+' · '+m.title,()=>openStory(m.id)));
 const subs=makeElement('details','master-details');subs.append(makeElement('summary','',m.incident_ids.length+' nested learning entries'));
 for(const id of m.incident_ids){const i=I_BY_ID.get(id);subs.append(renderIncidentRecord(i));}
 panel.append(subs);
 const details=makeElement('details','master-details');const dc=DATA.incidents.filter(c=>c.masterId===m.id&&c.kind==='detail');
 details.append(makeElement('summary','',dc.length+(dc.length===1?' detailed memory':' detailed memories')));
 for(const c of dc)details.append(masterButton(c.shortTitle.en,()=>openStory(c.id),'master-tag'));
 panel.append(details);
 const peers=makeElement('details','master-details');peers.append(makeElement('summary','',m.person_ids.length+' people linked to this milestone'));
 for(const id of m.person_ids){const p=P_BY_ID.get(id);peers.append(masterButton(p.name+' · '+nice(p.category),()=>openPersonJourney(id),'master-tag'));}
 panel.append(peers);
 if(incident.kind==='nested'){const direct=makeElement('details','master-details');direct.append(makeElement('summary','',incident.researchIds.length+' entry-specific source locators'));for(const id of incident.researchIds){const s=S_BY_ID.get(id);if(s)direct.append(renderSourceRecord(s));}panel.append(direct);}
 const sourceRows=masterSourcesFor(m.id),yq=sourceRows.filter(s=>s.origin==='yasir_qadhi_full_series');
 const evidence=makeElement('details','master-details');
 evidence.append(makeElement('summary','',sourceRows.length+' source locators · '+yq.length+' Yasir Qadhi lectures'));
 evidence.append(makeElement('p','master-note','Source locators are research evidence trails, not certification. Lecture passages are text-based; audio timestamps have not been verified.'));
 for(const s of sourceRows.filter(s=>s.origin==='v2.1_editorial_review'||s.origin==='yasir_qadhi_full_series'))evidence.append(renderSourceRecord(s));
 evidence.append(masterButton('All milestone source records',()=>openMasterLedger('sources',m.id)),masterButton('All Quran candidates for this milestone',()=>openMasterLedger('quran',m.id)),masterButton('All related lectures',()=>openMasterLedger('lectures',m.id)));
 panel.append(evidence);body.append(panel);
}
function openBoothMemory(id){
 if(!DATA.incidents.some(i=>i.id===id))return;
 openBooth();resetV4Thread();boothState.pathId=null;boothState.manual=true;boothState.receiver=true;loadBoothMemory(id,{autoplay:false,autoAdd:false});persist();
}
function startPersonPath(p){
 const ids=[...new Set(p.journey.map(j=>j.milestone_id))].sort((a,b)=>M_BY_ID.get(a).sequence-M_BY_ID.get(b).sequence);
 if(!ids.length)return;
 const path={id:'person-'+p.id,label:{en:p.name},description:{en:'Broad candidate relationship stages; first encounter may be unknown. Scholar review required.'},color:'#547361',incidentIds:ids,closing:{en:'Review the linked profile and sources.'}};
 DATA.booth.paths=DATA.booth.paths.filter(p=>p.id!==path.id);DATA.booth.paths.push(path);
 openBooth();startBoothPath(path.id);
}
function resetTimelineFilters(){timelineState.filter='all';timelineState.person='all';timelineState.layer='all';timelineState.query='';$('timelineLayer').value='all';$('timelinePersonSelect').value='all';$('timelineSearch').value='';renderTimeline();}
function onMasterSelected(){
 const card=getIncident();const m=M_BY_ID.get(card.masterId);
 $('masterSelection').textContent=m.id+' · '+m.title+' · '+m.incident_ids.length+' nested entries'+(filteredIncidents().length?'':' · No matching results; current memory retained');
 $('masterSelectedStory').onclick=()=>openStory(card.id);$('masterSelectedBooth').onclick=()=>openBoothMemory(card.id);
 $('masterScope').value=state.scope;$('masterLayer').value=state.layer;
 renderMobilePicker();
}
function initMasterControls(){
 const scope=$('masterScope'),layer=$('masterLayer'),tl=$('timelineLayer'),people=$('timelinePersonSelect');
 for(const l of MASTER.layers.records){addOption(layer,l.id,l.label);addOption(tl,l.id,l.label)}
 for(const p of [...P_BY_ID.values()].sort((a,b)=>a.name.localeCompare(b.name)))addOption(people,p.id,p.name);
 for(const m of MILESTONES)addOption($('ledgerScope'),m.id,m.id+' · '+m.title);
 scope.addEventListener('change',()=>setFilter({scope:scope.value}));layer.addEventListener('change',()=>setFilter({layer:layer.value}));
 tl.addEventListener('change',()=>{timelineState.layer=tl.value;renderTimeline()});people.addEventListener('change',()=>{timelineState.person=people.value;renderTimeline()});$('timelineSearch').addEventListener('input',()=>{timelineState.query=$('timelineSearch').value;renderTimeline()});
 $('timelineReset').onclick=resetTimelineFilters;
 $('masterLedgerBtn').onclick=()=>openMasterLedger();
 $('masterPeopleBtn').onclick=()=>openMasterLedger('people');
 $('masterResearchBtn').onclick=()=>openMasterLedger('entries');
 $('ledgerMode').onchange=()=>{researchView.mode=$('ledgerMode').value;if(researchView.scope==='shelves'&&!['sources','lectures'].includes(researchView.mode)){researchView.scope='all';$('ledgerScope').value='all'}researchView.page=0;renderMasterLedger()};
 $('ledgerScope').onchange=()=>{researchView.scope=$('ledgerScope').value;if(researchView.scope==='shelves'&&!['sources','lectures'].includes(researchView.mode)){researchView.mode='sources';$('ledgerMode').value='sources'}researchView.page=0;renderMasterLedger()};
 $('ledgerQuery').oninput=()=>{researchView.query=$('ledgerQuery').value;researchView.page=0;renderMasterLedger()};
 $('ledgerPrev').onclick=()=>{researchView.page--;renderMasterLedger();$('ledgerResults').scrollIntoView({block:'start'})};
 $('ledgerNext').onclick=()=>{researchView.page++;renderMasterLedger();$('ledgerResults').scrollIntoView({block:'start'})};
 for(const c of DATA.incidents)addOption($('boothSelect'),c.id,String(c.number).padStart(3,'0')+' · '+c.title.en);
 $('boothSelect').onchange=()=>{if($('boothSelect').value)openBoothMemory($('boothSelect').value)};
 $('boothStart').onclick=()=>startBoothPath('chronological');
 $('boothContinue').onclick=()=>{if(boothCurrentIncident()){boothState.receiver=true;speakBoothCurrent()}else startBoothPath('chronological')};
 $('boothRepeat').onclick=()=>{stopBoothSpeech();boothState.receiver=true;speakBoothCurrent()};
 $('boothSource').onclick=()=>{const c=boothCurrentIncident();if(c)openMasterLedger('sources',c.masterId)};
 $('boothPeople').onclick=()=>{const c=boothCurrentIncident();if(c)openMasterLedger('people',c.masterId)};
 $('boothStory').onclick=()=>{const c=boothCurrentIncident();if(c){closeBooth();openStory(c.id)}};
 $('boothRate').onchange=()=>{boothState.rate=Number($('boothRate').value);persist()};
 $('boothClearTicket').onclick=()=>{boothState.stops=[];renderBoothTicket();persist()};
 $('boothRate').value=String(boothState.rate||.92);
 onMasterSelected();
}
