from pathlib import Path
root=Path(__file__).resolve().parent;site=root/'site';base=(root.parent/'v3-1-english-scholar-review'/'site') if (root.parent/'v3-1-english-scholar-review'/'site').exists() else root.parent/'seerah-english-v3-1'/'site'
# Build reproducibly from untouched V3.1 files plus v4-ui.js and v4.css.
a=(base/'app.js').read_text(); h=(base/'index.html').read_text(); m=(base/'master-ui.js').read_text(); css=(base/'styles.css').read_text()
def sub(s,old,new):
 assert s.count(old)==1, (old[:100],s.count(old));return s.replace(old,new,1)
a=sub(a,'  sound: false,','  sound: false,\n  comfort: false,')
a=sub(a,'  rate: .92\n','  rate: .92,\n  threadMode:false, threadTrail:[], threadIndex:0\n')
a=sub(a,'      selectedId: state.selectedId,','      selectedId: state.selectedId,\n      comfort:state.comfort,')
a=sub(a,'rate:boothState.rate,dynamicPath:','rate:boothState.rate,threadMode:boothState.threadMode,threadTrail:boothState.threadTrail,threadIndex:boothState.threadIndex,dynamicPath:')
a=sub(a,'  state.sound = Boolean(saved.sound);','  state.sound = Boolean(saved.sound);\n  state.comfort = Boolean(saved.comfort);')
a=sub(a,'boothState.rate=[.75,.92,1.1].includes(b.rate)?b.rate:.92;}','boothState.rate=[.75,.92,1.1].includes(b.rate)?b.rate:.92;restoreV4Thread(b);}')
a=sub(a,'  onMasterSelected();\n}\n\nfunction isLocked()', '  onMasterSelected();\n  renderV4Guide();\n}\n\nfunction isLocked()')
a=sub(a,'  renderJourneyBar();\n}\n\nfunction refreshControls()', '  renderJourneyBar();\n  renderV4Guide();\n}\n\nfunction refreshControls()')
a=sub(a,"  $('startJourneyBtn').disabled = locked;","  $('v4LensBtn').disabled = locked;\n  $('startJourneyBtn').disabled = locked;")
a=sub(a,'utterance.rate = .94;','utterance.rate = state.comfort ? .78 : .94;')
a=sub(a,'  utterance.rate = boothState.rate;','  utterance.rate = state.comfort ? Math.min(boothState.rate,.78) : boothState.rate;')
a=sub(a,"  boothState.pathId = null;\n  boothState.manual = true;\n  boothState.receiver = true;\n  loadBoothMemory(DATA.incidents[number - 1].id", "  resetV4Thread();\n  boothState.pathId = null;\n  boothState.manual = true;\n  boothState.receiver = true;\n  loadBoothMemory(DATA.incidents[number - 1].id")
a=sub(a,'  if (!path) return;\n  stopBoothSpeech();\n  boothState.pathId = path.id;', '  if (!path) return;\n  resetV4Thread();\n  stopBoothSpeech();\n  boothState.pathId = path.id;')
a=sub(a,"  const incident = boothCurrentIncident();\n  $('boothSelect').value=incident?.id||'';", "  const incident = boothCurrentIncident();\n  $('boothPrompt').classList.remove('v4-thread-prompt');\n  $('v4ThreadTrail').hidden=!boothState.threadMode;\n  $('v4ThreadBtn').setAttribute('aria-pressed',String(boothState.threadMode));\n  $('boothSelect').value=incident?.id||'';")
a=sub(a,'  const path = getBoothPath();\n  if (path) {\n    const last = boothState.index', '  if(renderV4Thread()){updateBoothStatus();return;}\n  const path = getBoothPath();\n  if (path) {\n    const last = boothState.index')
start=a.index('function boothFollowThread()');end=a.index('function boothNext()',start);a=a[:start]+'function boothFollowThread(){startV4Thread();}\n\n'+a[end:]
a=sub(a,'function boothNext() {\n  const incident', 'function boothNext() {\n  if(boothState.threadMode){moveV4Thread(boothState.threadIndex+1);return;}\n  const incident')
a=sub(a,'function boothPrev() {\n  const incident','function boothPrev() {\n  if(boothState.threadMode){moveV4Thread(boothState.threadIndex-1);return;}\n  const incident')
a=sub(a,"  $('boothSaveBtn').disabled = boothState.stops.length === 0;", "  $('boothSaveBtn').disabled = v4TicketIds().length === 0;\n  $('boothClearTicket').hidden=boothState.threadMode;\n  if(boothState.threadMode){$('boothPrevBtn').disabled=boothState.threadIndex===0;$('boothNextBtn').disabled=boothState.threadIndex>=boothState.threadTrail.length-1;}")
a=sub(a,"  $('boothTicketCount').textContent = t('boothTicketStops', { count: boothState.stops.length });\n  if (!boothState.stops.length)","  const ticketIds=v4TicketIds();\n  $('boothTicketCount').textContent = t('boothTicketStops', { count: ticketIds.length });\n  if (!ticketIds.length)")
a=sub(a,'    for (const id of boothState.stops) {','    for (const id of ticketIds) {')
a=sub(a,"function saveBoothTicket() {\n  if (!boothState.stops.length) return;","function saveBoothTicket() {\n  const ticketIds=v4TicketIds();\n  if (!ticketIds.length) return;")
a=sub(a,'560 + boothState.stops.length * 155','560 + ticketIds.length * 155')
a=sub(a,"ctx.fillText(path ? text(path.label) : t('boothManual'), x, 192);", "ctx.fillText(boothState.threadMode?'Follow the Thread':path ? text(path.label) : t('boothManual'), x, 192);")
a=sub(a,'  for (const id of boothState.stops) {','  for (const id of ticketIds) {')
a=sub(a,'initMasterControls();\nsetState', 'initMasterControls();\ninitV4Controls();\nsetState')
a=sub(a,'    collected: [...state.collected],','    collected: [...state.collected],\n    comfort:state.comfort,')
a=sub(a,'  openTimeline,\n  getTimelineState:', '  openTimeline,\n  openCompanionLens:v4OpenLens,\n  startThread:startV4Thread,\n  getTimelineState:')
a=sub(a,'    stops: [...boothState.stops],','    stops: [...boothState.stops],\n    threadMode:boothState.threadMode,threadTrail:boothState.threadTrail.map(e=>({...e})),threadIndex:boothState.threadIndex,')
# A direct story selection must leave the branch, but saved ticket data is untouched.
m=sub(m,'openBooth();boothState.pathId=null;','openBooth();resetV4Thread();boothState.pathId=null;')
# Improve evidence boundary in dynamic listening route.
m=sub(m,'Documented relationship stages; first encounter may be unknown.','Broad candidate relationship stages; first encounter may be unknown. Scholar review required.')
# HTML: additive navigation, controls and dialogs. Existing artwork and all data unchanged.
h=sub(h,'<link rel="stylesheet" href="styles.css">','<link rel="stylesheet" href="styles.css">\n  <link rel="stylesheet" href="v4.css">')
h=sub(h,'<button class="text-btn timeline-entry" id="timelineBtn" type="button" data-i18n="openTimeline">Life Timeline</button>','<button class="text-btn timeline-entry" id="timelineBtn" type="button" data-i18n="openTimeline">Life Timeline</button>\n        <button class="text-btn" id="v4LensBtn" type="button">Companion Lens</button>\n        <button class="text-btn v4-comfort-btn" id="v4ComfortBtn" type="button" aria-pressed="false">Comfort mode</button>')
h=sub(h,'    <nav class="chapter-ribbon"', '''    <nav class="v4-guide" aria-label="Guide through the press">
      <div class="v4-guide-main"><strong>How to explore</strong><p id="v4GuideHint" aria-live="polite">Choose a story, then print it.</p></div>
      <ol class="v4-steps"><li data-v4-step="0"><span>1</span>Choose a story</li><li data-v4-step="1"><span>2</span>Print</li><li data-v4-step="2"><span>3</span>Tear</li><li data-v4-step="3"><span>4</span>Save</li></ol>
      <button class="secondary-btn" id="v4HelpBtn" type="button">Help me</button>
    </nav>
    <nav class="chapter-ribbon"''')
h=sub(h,'        <span id="timelineCount" aria-live="polite">30 milestones</span>','        <button class="secondary-btn" id="v4TimelineLensBtn" type="button">Compare with a person</button><span id="timelineCount" aria-live="polite">30 milestones</span>')
h=sub(h,'<span data-i18n="choosePath">Choose a guided path</span><small','<span data-i18n="choosePath">Choose a guided path</span><button class="secondary-btn" id="v4ThreadBtn" type="button" aria-pressed="false">Follow the Thread</button><small')
h=sub(h,'          <div class="booth-now">','          <div class="v4-thread-trail" id="v4ThreadTrail" hidden aria-label="Your chosen route"></div>\n          <div class="booth-now">')
h=sub(h,'  <dialog id="helpDialog"', '''  <dialog id="v4HelpDialog" class="v4-help-dialog" aria-labelledby="v4HelpTitle">
    <div class="dialog-head"><div><h2 id="v4HelpTitle">How can I help?</h2><p>Follow the press step by step, or choose a guided journey.</p></div><button class="close-btn" type="button" data-close="v4HelpDialog" aria-label="Close guide">×</button></div>
    <div class="dialog-body"><div class="v4-help-actions"><button class="primary-btn" id="v4ShowNext" type="button">Show me the next step</button><button class="secondary-btn" id="v4GlossaryBtn" type="button">Explain a word</button><button class="secondary-btn" id="v4StartJourney" type="button">Start a guided journey</button></div><h3>Words used in this experience</h3><div id="v4Glossary" class="v4-glossary" tabindex="-1"></div></div>
  </dialog>
  <dialog id="v4LensDialog" class="v4-lens-dialog" aria-labelledby="v4LensTitle">
    <div class="dialog-head"><div><h2 id="v4LensTitle">Companion Lens</h2><p>Compare the life timeline with a companion, family member or other historical person.</p></div><button class="close-btn" data-close="v4LensDialog" type="button" aria-label="Close Companion Lens">×</button></div>
    <div class="v4-lens-body">
      <label class="v4-person-select">Choose a person<select id="v4PersonSelect" aria-label="Choose a person" ></select></label>
      <div class="v4-person-summary"><div><span id="v4LensCategory" class="v4-category"></span><h3 id="v4LensName"></h3><p id="v4LensBoundary"></p><strong id="v4LensCount" aria-live="polite"></strong></div><div class="v4-lens-actions"><button id="v4LensListen" class="primary-btn" type="button">Listen to linked milestones</button><button id="v4LensProfile" class="secondary-btn" type="button">Full research profile</button><button id="v4LensTimeline" class="secondary-btn" type="button">Show on Life Timeline</button></div></div>
      <p class="v4-lens-note">The ages refer to the Prophet ﷺ in the traditional lunar-age framework. Dates are approximate or qualified. A linked stage is not necessarily a first encounter or an independently verified claim. No linked record does not mean the person was absent.</p>
      <div class="v4-lens-filter" role="group" aria-label="Select timeline density"><button class="secondary-btn" id="v4LensLinked" type="button" aria-pressed="true">Linked milestones</button><button class="secondary-btn" id="v4LensAll" type="button" aria-pressed="false">All 30 milestones</button></div>
      <div class="v4-lens-headings"><span>Age / period</span><span>Life of the Prophet ﷺ</span><span>Selected person</span></div>
      <div id="v4LensRows" class="v4-lens-rows"></div>
      <p class="v4-lens-note">Source-linked editorial preview. Contact a qualified scholar for review.</p>
    </div>
  </dialog>
  <dialog id="helpDialog"''')
h=sub(h,'  <script src="app.js"></script>','  <script src="v4-ui.js"></script>\n  <script src="app.js"></script>')
(site/'app.js').write_text(a);(site/'index.html').write_text(h);(site/'master-ui.js').write_text(m)
(site/'data.js').write_bytes((base/'data.js').read_bytes());(site/'styles.css').write_text(css)
