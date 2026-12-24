'use strict';

const DATA = window.SEERAH_DATA;
const $ = (id) => document.getElementById(id);
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const state = {
  selectedId: DATA.incidents[0].id,
  phase: 'all',
  scope: 'milestone',
  layer: 'all',
  trait: 'all',
  thread: 'all',
  person: 'all',
  quran: 'all',
  depth: 'story',
  collected: [],
  sound: false,
  comfort: false,
  journeyMode: false,
  autoAdvance: true,
  locale: DATA.defaultLocale,
  printSnapshot: null
};

let printTimer = null;
let printPrimeTimer = null;
let toastTimer = null;
let audioCtx = null;
let tearStart = null;
let tearProgress = 0;
let lastTearDebrisProgress = 0;
let paperDrag = null;
let homeRect = null;
let archiveAnimation = null;
let currentStoryId = null;
let resizeTimer = null;
let speaking = false;
let voiceGuideHandler = null;
let boothDialTimer = null;
let boothUtterance = null;
const boothState = {
  open: false,
  pathId: null,
  index: 0,
  manual: true,
  digits: '',
  receiver: false,
  currentId: null,
  stops: [],
  speaking: false,
  paused: false,
  rate: .92,
  threadMode:false, threadTrail:[], threadIndex:0
};
const timelineState = { filter: 'all', person: 'all', layer: 'all', query: '' };
let boothAutoTimer=null;

const paperAnchor = $('paperAnchor');
const paperFeed = $('paperFeed');
const paperRoll = $('paperRoll');
const tearStrip = $('tearStrip');
const tearGrip = $('tearGrip');
const proofPaper = $('proofPaper');
const folioTarget = $('folioTarget');
const tearDebris = $('tearDebris');
const machineZone = document.querySelector('.machine-zone');
const machine = $('machine');
const boothDialog = $('boothDialog');
const timelineDialog = $('timelineDialog');

function text(value) {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return '';
  return value[state.locale] || value[DATA.defaultLocale] || value.en || '';
}

function t(key, vars = {}) {
  const dict = DATA.ui[state.locale] || DATA.ui[DATA.defaultLocale] || {};
  const fallback = DATA.ui[DATA.defaultLocale] || {};
  let out = dict[key] || fallback[key] || key;
  for (const [name, value] of Object.entries(vars)) out = out.replaceAll(`{${name}}`, String(value));
  return out;
}

function getIncident(id = state.selectedId) {
  return DATA.incidents.find((incident) => incident.id === id) || DATA.incidents[0];
}

function getPhase(id) {
  return DATA.phases.find((phase) => phase.id === id) || DATA.phases[0];
}

function getTrait(id) {
  return DATA.traits[id] || null;
}

function getThread(id) {
  return DATA.threads.find((thread) => thread.id === id) || null;
}

function getPerson(id) {
  return DATA.people[id] || null;
}

function incidentTraits(incident) {
  return incident.traits.map((id) => getTrait(id)).filter(Boolean);
}

function incidentPeople(incident) {
  return incident.people.map((id) => getPerson(id)).filter(Boolean);
}

function filteredIncidents() {
  return DATA.incidents.filter((incident) => {
    const phaseMatch = state.phase === 'all' || incident.phase === state.phase;
    const traitMatch = state.trait === 'all' || incident.traits.includes(state.trait);
    const threadMatch = state.thread === 'all' || incident.threads.includes(state.thread);
    const personMatch = state.person === 'all' || incident.people.includes(state.person);
    const quranMatch = state.quran === 'all' || incident.quran.some((item) => String(item.surahNumber) === String(state.quran));
    return phaseMatch && traitMatch && threadMatch && personMatch && quranMatch && (state.scope==='all'||incident.kind===state.scope) && (state.layer==='all'||incident.layerIds.includes(state.layer));
  });
}

function relatedIncidents(incident, limit = 6) {
  return DATA.incidents
    .filter((item) => item.id !== incident.id)
    .map((item) => {
      let score = 0;
      score += item.people.filter((id) => incident.people.includes(id)).length * 5;
      score += item.traits.filter((id) => incident.traits.includes(id)).length * 2;
      score += item.quran.filter((q) => incident.quran.some((other) => other.surahNumber === q.surahNumber)).length * 3;
      if (item.phase === incident.phase) score += 1;
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.number - b.item.number)
    .slice(0, limit)
    .map((entry) => entry.item);
}

function readStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function persist() {
  try {
    localStorage.setItem(DATA.storageKey, JSON.stringify({
      selectedId: state.selectedId,
      comfort:state.comfort,
      phase: state.phase,
      scope: state.scope,
      layer: state.layer,
      booth: {currentId:boothState.currentId,pathId:boothState.pathId,index:boothState.index,stops:boothState.stops,rate:boothState.rate,threadMode:boothState.threadMode,threadTrail:boothState.threadTrail,threadIndex:boothState.threadIndex,dynamicPath:getBoothPath()?.id?.startsWith('person-')?getBoothPath():null},
      trait: state.trait,
      thread: state.thread,
      person: state.person,
      quran: state.quran,
      depth: state.depth,
      collected: state.collected,
      sound: state.sound,
      autoAdvance: state.autoAdvance,
      locale: state.locale
    }));
    return true;
  } catch (_) {
    return false;
  }
}

function restore() {
  let saved = readStorage(DATA.storageKey);
  if (!saved && Array.isArray(DATA.legacyStorageKeys)) {
    for (const key of DATA.legacyStorageKeys) {
      saved = readStorage(key);
      if (saved) break;
    }
  }
  if (!saved || typeof saved !== 'object') return;
  if (DATA.incidents.some((incident) => incident.id === saved.selectedId)) state.selectedId = saved.selectedId;
  if (saved.phase === 'all' || DATA.phases.some((phase) => phase.id === saved.phase)) state.phase = saved.phase;
  if (saved.trait === 'all' || DATA.traits[saved.trait]) state.trait = saved.trait;
  if (saved.thread === 'all' || DATA.threads.some((thread) => thread.id === saved.thread)) state.thread = saved.thread;
  if (saved.person === 'all' || DATA.people[saved.person]) state.person = saved.person;
  if (saved.quran === 'all' || DATA.incidents.some((incident) => incident.quran.some((q) => String(q.surahNumber) === String(saved.quran)))) state.quran = saved.quran;
  if (DATA.depths[saved.depth]) state.depth = saved.depth;
  if (Array.isArray(saved.collected)) {
    state.collected = [...new Set(saved.collected.filter((id) => DATA.incidents.some((incident) => incident.id === id)))];
  }
  state.sound = Boolean(saved.sound);
  state.comfort = Boolean(saved.comfort);
  state.autoAdvance = saved.autoAdvance !== false;
  if (Array.isArray(DATA.availableLocales) && DATA.availableLocales.includes(saved.locale)) state.locale = saved.locale;
  if(['all','milestone','detail','nested'].includes(saved.scope))state.scope=saved.scope;else state.scope=getIncident().kind;
  if(saved.layer==='all'||MASTER.layers.records.some(l=>l.id===saved.layer))state.layer=saved.layer;
  const b=saved.booth;
  if(b){if(b.dynamicPath&&b.dynamicPath.incidentIds.every(id=>DATA.incidents.some(c=>c.id===id)))DATA.booth.paths.push(b.dynamicPath);boothState.currentId=DATA.incidents.some(c=>c.id===b.currentId)?b.currentId:null;boothState.pathId=DATA.booth.paths.some(p=>p.id===b.pathId)?b.pathId:null;boothState.index=Number.isInteger(b.index)?Math.max(0,Math.min(b.index,(getBoothPath()?.incidentIds.length||1)-1)):0;boothState.stops=Array.isArray(b.stops)?[...new Set(b.stops.filter(id=>DATA.incidents.some(c=>c.id===id)))]:[];boothState.rate=[.75,.92,1.1].includes(b.rate)?b.rate:.92;restoreV4Thread(b);}
  const list = filteredIncidents();
  if (list.length && !list.some((incident) => incident.id === state.selectedId)) state.selectedId = list[0].id;
}

function applyLocale() {
  const locale = DATA.locales[state.locale] || DATA.locales[DATA.defaultLocale];
  document.documentElement.lang = state.locale;
  document.documentElement.dir = locale.dir;
  document.title = '63 Years · Sīrah Press — English Pilot';
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  $('brandSub').textContent = t('brandSub');
  $('progressTotal').textContent = `of ${MASTER_TOTAL}`;
  $('journeyAutoAdvance').checked = state.autoAdvance;
  updateSoundUI();
  if (boothState.open) {
    renderBoothPaths();
    renderBoothDial();
    renderBoothTicket();
    renderBoothMemory();
    updateBoothStatus();
  }
  if (timelineDialog.open) renderTimeline();
}

function makeElement(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content !== undefined) element.textContent = text(content);
  return element;
}

function makeChip(label, onClick, options = {}) {
  const button = makeElement('button', `connection-chip${options.className ? ` ${options.className}` : ''}`, label);
  button.type = 'button';
  if (options.ariaLabel) button.setAttribute('aria-label', options.ariaLabel);
  button.addEventListener('click', onClick);
  return button;
}

function renderChapterRibbon() {
  const ribbon = $('chapterRibbon');
  ribbon.innerHTML = '';
  for (const phase of DATA.phases) {
    const incidents = DATA.incidents.filter((incident) => incident.phase === phase.id && incident.kind==='milestone');
    const kept = incidents.filter((incident) => state.collected.includes(incident.id)).length;
    const complete = kept === incidents.length;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chapter-btn' + (complete ? ' is-complete' : '');
    button.dataset.phase = phase.id;
    button.setAttribute('aria-pressed', String(state.phase === phase.id));
    button.setAttribute('aria-label', `${text(phase.label)}, ${text(phase.range)}. ${kept} of ${incidents.length} memories kept.`);

    const node = makeElement('span', 'chapter-node', phase.number);
    node.style.setProperty('--phase-color', phase.color);
    const copy = makeElement('span', 'chapter-copy');
    copy.append(makeElement('strong', '', text(phase.label)), makeElement('small', '', `${text(phase.range)} · ${kept}/${incidents.length}`));
    button.append(node, copy);
    button.addEventListener('click', () => setFilter({ phase: phase.id }));
    ribbon.appendChild(button);
  }
}

function renderTraitFilters() {
  const container = $('traitFilters');
  container.innerHTML = '';
  const all = makeElement('button', 'trait-btn', t('all'));
  all.type = 'button';
  all.dataset.trait = 'all';
  all.style.setProperty('--trait', '#263F36');
  all.setAttribute('aria-pressed', String(state.trait === 'all'));
  all.addEventListener('click', () => setFilter({ trait: 'all' }));
  container.appendChild(all);

  for (const [id, trait] of Object.entries(DATA.traits)) {
    const button = makeElement('button', 'trait-btn', text(trait.label));
    button.type = 'button';
    button.dataset.trait = id;
    button.style.setProperty('--trait', trait.color);
    button.setAttribute('aria-pressed', String(state.trait === id));
    button.addEventListener('click', () => setFilter({ trait: id }));
    container.appendChild(button);
  }

  $('traitNote').textContent = state.trait === 'all'
    ? t('wholeJourney')
    : `${getTrait(state.trait).arabic} · ${getTrait(state.trait).translit} — ${text(getTrait(state.trait).note)}`;
}

function renderConnectionControls() {
  const threadSelect = $('threadFilter');
  threadSelect.innerHTML = '';
  const allThreads = makeElement('option', '', t('allThreads'));
  allThreads.value = 'all';
  threadSelect.appendChild(allThreads);
  for (const thread of DATA.threads) {
    const option = makeElement('option', '', text(thread.label));
    option.value = thread.id;
    threadSelect.appendChild(option);
  }
  threadSelect.value = state.thread;

  const peopleSelect = $('peopleFilter');
  peopleSelect.innerHTML = '';
  const allPeople = makeElement('option', '', t('allPeople'));
  allPeople.value = 'all';
  peopleSelect.appendChild(allPeople);
  for (const [id, person] of Object.entries(DATA.people).sort((a, b) => text(a[1].name).localeCompare(text(b[1].name)))) {
    const option = makeElement('option', '', text(person.name));
    option.value = id;
    peopleSelect.appendChild(option);
  }
  peopleSelect.value = state.person;

  const quranSelect = $('quranFilter');
  quranSelect.innerHTML = '';
  const allQuran = makeElement('option', '', t('allQuran'));
  allQuran.value = 'all';
  quranSelect.appendChild(allQuran);
  const surahs = new Map();
  for (const incident of DATA.incidents) {
    for (const q of incident.quran) {
      if (!surahs.has(q.surahNumber)) surahs.set(q.surahNumber, { surah: q.surah, count: 0 });
      surahs.get(q.surahNumber).count += 1;
    }
  }
  for (const [number, info] of [...surahs.entries()].sort((a, b) => a[0] - b[0])) {
    const option = makeElement('option', '', `${info.surah} · ${info.count}`);
    option.value = String(number);
    quranSelect.appendChild(option);
  }
  quranSelect.value = state.quran;
}

function renderActiveFilters() {
  const container = $('activeFilters');
  container.innerHTML = '';
  const chips = [];
  if(state.layer!=='all')chips.push({key:'layer',label:MASTER.layers.records.find(l=>l.id===state.layer).label});
  if (state.phase !== 'all') chips.push({ key: 'phase', label: text(getPhase(state.phase).label) });
  if (state.trait !== 'all') chips.push({ key: 'trait', label: text(getTrait(state.trait).label) });
  if (state.thread !== 'all') chips.push({ key: 'thread', label: text(getThread(state.thread).label) });
  if (state.person !== 'all') chips.push({ key: 'person', label: text(getPerson(state.person).name) });
  if (state.quran !== 'all') {
    const q = DATA.incidents.flatMap((incident) => incident.quran).find((item) => String(item.surahNumber) === String(state.quran));
    chips.push({ key: 'quran', label: q ? q.surah : state.quran });
  }
  if (!chips.length) return;
  const label = makeElement('span', 'active-filters-label', t('activeFilters'));
  container.appendChild(label);
  for (const chip of chips) {
    const button = makeChip(`${chip.label} ×`, () => setFilter({ [chip.key]: 'all' }), { className: 'filter-chip' });
    container.appendChild(button);
  }
  const clear = makeChip(t('clearFilters'), clearFilters, { className: 'clear-filters-chip' });
  clear.id = 'clearFiltersBtn';
  container.appendChild(clear);
}

function renderMemoryList() {
  const list = $('memoryList');
  list.innerHTML = '';
  const incidents = filteredIncidents();
  $('memoryCount').textContent = `${incidents.length} ${incidents.length === 1 ? t('memory') : t('memories')}`;

  if (!incidents.length) {
    const empty = makeElement('div', 'memory-empty');
    empty.append(makeElement('strong', '', t('noResults')), makeElement('span', '', t('noResultsHint')));
    const clear = makeElement('button', 'secondary-btn', t('clearFilters'));
    clear.type = 'button';
    clear.addEventListener('click', clearFilters);
    empty.appendChild(clear);
    list.appendChild(empty);
    return;
  }

  for (const incident of incidents) {
    const kept = state.collected.includes(incident.id);
    const button = makeElement('button', 'memory-item' + (kept ? ' is-kept' : ''));
    button.type = 'button';
    button.dataset.incident = incident.id;
    button.setAttribute('aria-pressed', String(incident.id === state.selectedId));
    button.setAttribute('aria-label', `${text(incident.title)}, ${text(incident.date)}${kept ? `, ${t('kept')}` : ''}`);

    const number = makeElement('span', 'memory-number', String(incident.number).padStart(3, '0'));
    const copy = makeElement('span', 'memory-copy');
    copy.append(makeElement('strong', '', text(incident.shortTitle)), makeElement('small', '', text(incident.date)+(incident.reviewLabel?' · Scholar review required':'')));
    const mark = makeElement('span', 'memory-mark', '✓');
    mark.setAttribute('aria-hidden', 'true');
    button.append(number, copy, mark);
    button.addEventListener('click', () => selectIncident(incident.id));
    list.appendChild(button);
  }
}

function renderMachine() {
  const incident = getIncident();
  const phase = getPhase(incident.phase);
  const traits = incidentTraits(incident);
  $('displayMemory').textContent = `MEMORY ${String(incident.number).padStart(3, '0')} / ${DATA.incidents.length}`;
  $('displayEra').textContent = `${text(phase.label)} · ${text(phase.range)}`;
  $('displayTitle').textContent = text(incident.title);
  $('displayPlace').textContent = `${text(incident.place)} · ${text(incident.date)}`;
  $('displayTrait').textContent = traits.map((trait) => text(trait.label)).join(' · ');
  $('displayArabic').textContent = incident.arabic;
  document.querySelectorAll('.depth-options button').forEach((button) => {
    button.textContent = text(DATA.depths[button.dataset.depth].label);
    button.setAttribute('aria-pressed', String(button.dataset.depth === state.depth));
  });
}

function addReceiptSection(parent, label, content, extraClass = '') {
  if (!content) return;
  const section = makeElement('section', `receipt-section ${extraClass}`.trim());
  section.append(makeElement('h3', '', label), makeElement('p', '', text(content)));
  parent.appendChild(section);
}

function renderReceipt() {
  const incident = getIncident();
  const phase = getPhase(incident.phase);
  const depth = DATA.depths[state.depth];
  proofPaper.innerHTML = '';
  proofPaper.dataset.depth = state.depth;
  proofPaper.setAttribute('aria-label', `${t('printThisMemory')}: ${text(incident.title)}`);

  for (const position of ['tl', 'tr', 'bl', 'br']) {
    const mark = makeElement('i', `receipt-reg reg-${position}`);
    mark.setAttribute('aria-hidden', 'true');
    proofPaper.appendChild(mark);
  }

  const top = makeElement('div', 'receipt-top');
  top.append(makeElement('span', '', 'SĪRAH PRESS · MEMORY RECEIPT'), makeElement('span', '', `NO. ${String(incident.number).padStart(3, '0')}`));
  proofPaper.appendChild(top);
  proofPaper.appendChild(makeElement('div', 'receipt-era', `${text(phase.label)} · ${text(phase.range)}`));
  proofPaper.appendChild(makeElement('h2', '', text(incident.title)));
  if(incident.reviewLabel)proofPaper.appendChild(makeElement('div','scholar-review-label',text(incident.reviewLabel)));
  proofPaper.appendChild(makeElement('div', 'receipt-place', `${text(incident.place)} · ${text(incident.date)}`));
  proofPaper.appendChild(makeElement('div', 'receipt-arabic', incident.arabic));
  proofPaper.appendChild(makeElement('div', 'receipt-translit', incident.translit));
  proofPaper.appendChild(makeElement('div', 'receipt-rule'));

  addReceiptSection(proofPaper, incident.kind==='nested'?'Research preview':t('theMoment'), incident.spark, 'is-spark');
  if (depth.sections.includes('story')) addReceiptSection(proofPaper, incident.kind==='nested'?'Reported context / inquiry':t('whatHappened'), incident.story);
  if (depth.sections.includes('context')) addReceiptSection(proofPaper, t('whyItMatters'), incident.context);
  if (depth.sections.includes('lesson')) addReceiptSection(proofPaper, t('theLesson'), incident.lesson);
  if (depth.sections.includes('trait')) {
    const trait = makeElement('div', 'receipt-trait');
    trait.append(makeElement('span', '', t('characterThread')), makeElement('strong', '', text(incident.traitText)));
    proofPaper.appendChild(trait);
  }

  const quran = makeElement('div', 'receipt-quran');
  const primaryQuran = incident.quran[0];
  if(primaryQuran){
  const quranHead = makeElement('div', 'receipt-quran-head');
  quranHead.append(makeElement('span', '', t('quranicEcho')), makeElement('span', 'relationship-badge', t(primaryQuran.relationship)));
  quran.append(quranHead, makeElement('strong', '', `${primaryQuran.surah} · ${primaryQuran.ref}`), makeElement('p', '', text(primaryQuran.theme)));
  proofPaper.appendChild(quran);
  }

  if (incident.kind==='nested'||depth.sections.includes('question')) proofPaper.appendChild(makeElement('div', 'receipt-question', text(incident.question)));

  const connections = makeElement('div', 'receipt-connections');
  connections.appendChild(makeElement('span', 'receipt-connections-label', t('connectedThreads')));
  const chipWrap = makeElement('div', 'receipt-connection-chips');
  for (const trait of incidentTraits(incident).slice(0, 3)) {
    chipWrap.appendChild(makeChip(text(trait.label), () => setFilter({ trait: incident.traits.find((id) => getTrait(id) === trait) }), { className: 'receipt-chip' }));
  }
  for (const person of incidentPeople(incident).slice(0, 2)) {
    chipWrap.appendChild(makeChip(text(person.name), () => setFilter({ person: incident.people.find((id) => getPerson(id) === person) }), { className: 'receipt-chip' }));
  }
  if(primaryQuran)chipWrap.appendChild(makeChip(primaryQuran.surah, () => setFilter({ quran: String(primaryQuran.surahNumber) }), { className: 'receipt-chip' }));
  connections.appendChild(chipWrap);
  proofPaper.appendChild(connections);

  const storyButton = makeElement('button', 'receipt-story-btn', `${t('openFullStory')} ↗`);
  storyButton.type = 'button';
  storyButton.addEventListener('click', () => openStory(incident.id));
  proofPaper.appendChild(storyButton);

  const footer = makeElement('div', 'receipt-footer');
  footer.append(makeElement('span', '', text(incident.source)), makeElement('span', 'receipt-barcode'), makeElement('span', '', `${String(incident.number).padStart(3, '0')} / ${DATA.incidents.length}`));
  proofPaper.appendChild(footer);
  proofPaper.appendChild(makeElement('small','master-meta','English editorial preview · '+incident.masterId+' · linked research not publication approved'));
  syncPaperGeometry();
}

function syncPaperGeometry() {
  const receiptHeight = Math.max(410, proofPaper.offsetHeight);
  paperRoll.style.height = `${receiptHeight}px`;
  paperAnchor.style.height = `${receiptHeight + 38}px`;
  const minimum = mobileLayout() ? 530 : 1010;
  const needed = paperAnchor.offsetTop + paperAnchor.offsetHeight + 74;
  machineZone.style.height = `${mobileLayout() && ['ready','collected'].includes(document.body.dataset.state) ? Math.max(minimum, machine.offsetHeight + 28) : Math.max(minimum, needed)}px`;
}

function renderFolio() {
  const list = $('folioList');
  list.innerHTML = '';
  $('folioCount').textContent = String(state.collected.length);
  $('folioEmpty').hidden = state.collected.length > 0;
  $('folioProgressText').textContent = t('progress', { count: state.collected.length, total: DATA.incidents.length });

  for (const id of state.collected) {
    const incident = getIncident(id);
    const traits = incidentTraits(incident);
    const button = makeElement('button', 'folio-slip');
    button.type = 'button';
    button.setAttribute('aria-label', `${t('openFullStory')}: ${text(incident.title)}`);
    const top = makeElement('span', 'slip-top');
    top.append(makeElement('span', '', `MEMORY ${String(incident.number).padStart(3, '0')}`), makeElement('span', '', t('kept')));
    const title = makeElement('span', 'slip-title', text(incident.title));
    const meta = makeElement('span', 'slip-meta', `${text(incident.place)} · ${text(incident.date)}`);
    const trait = makeElement('span', 'slip-trait', traits.map((item) => text(item.label)).join(' · '));
    button.append(top, title, meta, trait);
    button.addEventListener('click', () => openStory(incident.id));
    list.appendChild(button);
  }
}

function renderTraitStamps() {
  const container = $('traitStamps');
  container.innerHTML = '';
  for (const [id, trait] of Object.entries(DATA.traits)) {
    const count = DATA.incidents.filter((incident) => state.collected.includes(incident.id) && incident.traits.includes(id)).length;
    const button = makeElement('button', 'trait-stamp' + (count ? ' is-marked' : ''));
    button.type = 'button';
    button.style.setProperty('--trait', trait.color);
    button.setAttribute('aria-label', `${text(trait.label)}: ${count} ${count === 1 ? t('memory') : t('memories')}.`);
    button.append(makeElement('span', 'stamp-arabic', trait.arabic), makeElement('span', 'stamp-label', text(trait.label)), makeElement('span', 'stamp-count', String(count)));
    button.addEventListener('click', () => openQualityExplorer(id));
    container.appendChild(button);
  }
}

function updateProgress() {
  const count = state.collected.filter(id=>M_BY_ID.has(id)).length;
  const total = MASTER_TOTAL;
  $('progressCount').textContent = String(count);
  $('journeyProgress').style.setProperty('--progress', `${(count / total) * 360}deg`);
  $('journeyProgress').setAttribute('aria-label', t('progress', { count, total }));
  $('startJourneyBtn').querySelector('span').textContent = count ? 'Continue the guided journey' : 'Begin the guided journey';
  $('tileSavedCount').textContent = `${state.collected.length} ${state.collected.length===1?'story':'stories'} saved`;
}

function renderJourneyBar() {
  const bar = $('journeyBar');
  bar.hidden = !state.journeyMode;
  if (!state.journeyMode) return;
  const incident = getIncident();
  const phase = getPhase(incident.phase);
  $('journeyPosition').textContent = `Milestone ${M_BY_ID.get(incident.masterId).sequence} of ${MASTER_TOTAL}`;
  $('journeyPhase').textContent = `${text(phase.label)} · ${text(phase.range)}`;
  $('journeyProgressBar').style.width = `${(M_BY_ID.get(incident.masterId).sequence / MASTER_TOTAL) * 100}%`;
  $('journeyPrevBtn').disabled = incident.number === 1 || isLocked();
  $('journeyNextBtn').disabled = isLocked();
  $('journeyNextBtn').textContent = incident.number === MASTER_TOTAL ? t('finishJourney') : t('next');
  $('journeyAutoAdvance').checked = state.autoAdvance;
}

function renderAll() {
  renderChapterRibbon();
  renderTraitFilters();
  renderConnectionControls();
  renderActiveFilters();
  renderMemoryList();
  renderMachine();
  renderReceipt();
  renderFolio();
  renderTraitStamps();
  updateProgress();
  renderJourneyBar();
  updateSoundUI();
  onMasterSelected();
  renderV4Guide();
}

function isLocked() {
  return ['printing', 'torn', 'dragging'].includes(document.body.dataset.state);
}

function canEdit() {
  return ['ready', 'waiting', 'collected'].includes(document.body.dataset.state) && !tearStart && !paperDrag;
}

function setFilter(patch) {
  if (isLocked()) return;
  state.journeyMode = false;
  Object.assign(state, patch);
  const list = filteredIncidents();
  if (list.length && !list.some((incident) => incident.id === state.selectedId)) state.selectedId = list[0].id;
  resetPaperRoll();
  setState('ready');
  renderAll();
  persist();
  playSound('click');
  showToast(t('filterResults', { count: list.length }));
}

function clearFilters() {
  setFilter({ phase: 'all', trait: 'all', thread: 'all', person: 'all', quran: 'all', layer:'all',scope:'milestone' });
}

function selectIncident(id) {
  if (isLocked() || !DATA.incidents.some((incident) => incident.id === id)) return;
  stopSpeech();
  state.selectedId = id;
  if(state.scope!=='all' && state.scope!==getIncident().kind)state.scope=getIncident().kind;
  resetPaperRoll();
  setState('ready');
  renderMemoryList();
  renderMachine();
  renderReceipt();
  renderJourneyBar();
  onMasterSelected();
  persist();
  playSound('click');
  notifyVoiceGuide();
}

function setDepth(depth) {
  if (!canEdit() || !DATA.depths[depth] || state.depth === depth) return;
  state.depth = depth;
  if (state.printSnapshot && document.body.dataset.state === 'waiting') state.printSnapshot.depth = depth;
  renderMachine();
  renderReceipt();
  persist();
  playSound('click');
}

function nextMemory() {
  if (isLocked()) return;
  if (state.journeyMode) {
    journeyNext();
    return;
  }
  const list = filteredIncidents();
  if (!list.length) return;
  const currentIndex = list.findIndex((incident) => incident.id === state.selectedId);
  const next = list[(currentIndex + 1) % list.length];
  selectIncident(next.id);
  const active = document.querySelector(`.memory-item[data-incident="${next.id}"]`);
  if (active) active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
}

function startJourney() {
  if (isLocked()) return;
  state.journeyMode = true;
  state.phase = 'all';
  state.trait = 'all';
  state.thread = 'all';
  state.person = 'all';
  state.quran = 'all';
  state.scope='milestone';state.layer='all';
  const firstUnkept = DATA.incidents.find((incident) => incident.kind==='milestone' && !state.collected.includes(incident.id));
  state.selectedId = (firstUnkept || DATA.incidents[0]).id;
  resetPaperRoll();
  setState('ready');
  renderAll();
  persist();
  playSound('click');
  document.querySelector('.workbench').scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
  showToast(t('journeyStarted'));
  notifyVoiceGuide();
}

function exitJourney() {
  state.journeyMode = false;
  renderJourneyBar();
  persist();
}

function journeyNext() {
  if (isLocked()) return;
  const current = getIncident();
  if (current.number >= MASTER_TOTAL) {
    $('journeyCompleteDialog').showModal();
    return;
  }
  selectIncident(DATA.incidents[current.number].id);
  const active = document.querySelector(`.memory-item[data-incident="${state.selectedId}"]`);
  if (active) active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
}

function journeyPrev() {
  if (isLocked()) return;
  const current = getIncident();
  if (current.number <= 1) return;
  selectIncident(DATA.incidents[current.number - 2].id);
  const active = document.querySelector(`.memory-item[data-incident="${state.selectedId}"]`);
  if (active) active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
}

function setState(next) {
  document.body.dataset.state = next;
  const labels = {
    ready: t('ready'), printing: t('printing'), waiting: t('waiting'), torn: t('torn'), dragging: t('dragging'), collected: t('collected')
  };
  const buttonLabels = {
    ready: t('printMemory'), printing: t('cancelPrint'), waiting: t('tearReceipt'), torn: t('placeInFolio'), dragging: t('dropIntoFolio'), collected: t('printAgain')
  };
  const buttonHints = {
    ready: t('turnPress'), printing: t('printing'), waiting: t('tearPaper'), torn: t('keepMemory'), dragging: t('almostHome'), collected: t('printAgain')
  };
  const hints = {
    ready: t('chooseDepth'), printing: t('pressWorking'), waiting: t('dragPerforation'), torn: t('placeReceipt'), dragging: t('releaseOverFolio'), collected: t('lessonSafe')
  };
  $('displayState').textContent = labels[next] || labels.ready;
  $('printBtnText').textContent = buttonLabels[next] || buttonLabels.ready;
  $('printBtnHint').textContent = buttonHints[next] || buttonHints.ready;
  $('actionHint').textContent = hints[next] || hints.ready;
  refreshControls();
  renderJourneyBar();
  renderV4Guide();
  if(mobileLayout())syncPaperGeometry();
}

function refreshControls() {
  const locked = isLocked() || Boolean(tearStart) || Boolean(paperDrag);
  document.querySelectorAll('.chapter-btn, .trait-btn, .memory-item, .depth-options button, .next-memory, .trait-stamp, .connection-chip, .filter-chip, .clear-filters-chip').forEach((element) => {
    element.disabled = locked;
  });
  ['threadFilter', 'peopleFilter', 'quranFilter', 'clearFolioBtn', 'journeyPrevBtn', 'journeyNextBtn', 'journeyExitBtn', 'journeyVoiceBtn', 'storyListenBtn', 'boothBtn', 'footerBoothBtn', 'timelineBtn', 'timelineHeroBtn', 'footerTimelineBtn'].forEach((id) => {
    if ($(id)) $(id).disabled = locked || (id === 'clearFolioBtn' && state.collected.length === 0);
  });
  $('v4LensBtn').disabled = locked;
  $('startJourneyBtn').disabled = locked;
  $('exploreFreelyBtn').disabled = locked;
  syncMobileControls();
}

function clearPaperPosition() {
  for (const property of ['left', 'top', 'width', 'transform', 'opacity', 'transition', 'visibility']) paperRoll.style.removeProperty(property);
  paperRoll.classList.remove('is-torn', 'floating-paper', 'is-dragging');
  paperRoll.removeAttribute('tabindex');
}

function resetPaperRoll() {
  if (archiveAnimation) {
    archiveAnimation.cancel();
    archiveAnimation = null;
  }
  paperFeed.getAnimations().forEach((animation) => animation.cancel());
  paperRoll.getAnimations().forEach((animation) => animation.cancel());
  tearStrip.getAnimations().forEach((animation) => animation.cancel());
  clearPaperPosition();
  tearStrip.classList.remove('is-detached', 'floating-strip');
  tearStrip.removeAttribute('style');
  tearGrip.style.pointerEvents = '';
  if (tearStrip.parentNode !== paperFeed) paperFeed.insertBefore(tearStrip, paperFeed.firstChild);
  if (paperRoll.parentNode !== paperFeed) paperFeed.appendChild(paperRoll);
  paperAnchor.classList.remove('is-tearing', 'is-feeding');
  machine.classList.remove('is-priming', 'is-feeding');
  tearStart = null;
  paperDrag = null;
  homeRect = null;
  lastTearDebrisProgress = 0;
  setTearProgress(0);
  paperFeed.style.transition = 'none';
  paperFeed.style.transform = 'translate3d(0,-100%,0)';
  void paperFeed.offsetWidth;
  requestAnimationFrame(() => { paperFeed.style.transition = ''; });
  $('tearGripText').textContent = t('tearHint');
  syncPaperGeometry();
  refreshControls();
}

function startPrint() {
  const current = document.body.dataset.state;
  if (current === 'printing') { cancelPrint(); return; }
  if (current === 'waiting') { completeTear(); return; }
  if (current === 'torn' || current === 'dragging') { archivePaper(true); return; }

  state.printSnapshot = { incidentId: state.selectedId, depth: state.depth };
  resetPaperRoll();
  renderReceipt();
  setState('printing');
  haptic(8);
  playSound('prime');
  machine.classList.add('is-priming');

  const beginFeed = () => {
    printPrimeTimer = null;
    if (document.body.dataset.state !== 'printing') return;
    machine.classList.remove('is-priming');
    machine.classList.add('is-feeding');
    paperFeed.style.transform = 'translate3d(0,-100%,0)';
    void paperFeed.offsetWidth;
    paperAnchor.classList.add('is-feeding');
    playSound('print');
    printTimer = setTimeout(() => {
      paperFeed.style.transform = 'translate3d(0,0,0)';
      paperAnchor.classList.remove('is-feeding');
      machine.classList.remove('is-feeding');
      setState('waiting');
      $('tearGripText').textContent = t('tearReady');
      if (window.innerWidth <= 900) {
        machineZone.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
      } else {
        const target = paperAnchor.getBoundingClientRect().top + window.scrollY - 250;
        window.scrollTo({ top: Math.max(0, target), behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    }, reducedMotion ? 80 : 1350);
  };

  if (reducedMotion) beginFeed();
  else printPrimeTimer = setTimeout(beginFeed, 180);
}

function cancelPrint() {
  clearTimeout(printTimer);
  clearTimeout(printPrimeTimer);
  printTimer = null;
  printPrimeTimer = null;
  state.printSnapshot = null;
  resetPaperRoll();
  setState('ready');
  showToast(t('printCancelled'));
}

function setTearProgress(progress) {
  tearProgress = clamp(progress, 0, 1);
  const percent = `${(tearProgress * 100).toFixed(2)}%`;
  paperAnchor.style.setProperty('--tear-progress', percent);
  tearGrip.style.setProperty('--tear-progress', percent);
  if (paperAnchor.classList.contains('is-tearing')) {
    tearStrip.style.clipPath = `polygon(${percent} 0,100% 0,100% 38px,${percent} 38px)`;
  } else if (tearProgress === 0) {
    tearStrip.style.removeProperty('clip-path');
  }
}

function haptic(pattern) {
  try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (_) {}
}

function spawnTearFibers(count = 3, burst = false) {
  if (reducedMotion) return;
  const rect = paperAnchor.getBoundingClientRect();
  const originX = rect.left + rect.width * tearProgress;
  const originY = rect.top + 36;
  for (let index = 0; index < count; index += 1) {
    const fiber = document.createElement('span');
    fiber.style.left = `${originX + (Math.random() - .5) * 8}px`;
    fiber.style.top = `${originY + (Math.random() - .5) * 5}px`;
    fiber.style.width = `${2 + Math.random() * (burst ? 5 : 3)}px`;
    fiber.style.height = Math.random() > .72 ? '2px' : '1px';
    tearDebris.appendChild(fiber);
    const dx = (Math.random() - (burst ? .35 : .58)) * (burst ? 110 : 52);
    const dy = (burst ? 24 : 8) + Math.random() * (burst ? 80 : 34);
    const rotation = (Math.random() - .5) * 260;
    const animation = fiber.animate([
      { transform: 'translate(0,0) rotate(0deg)', opacity: .9 },
      { transform: `translate(${dx}px,${dy}px) rotate(${rotation}deg)`, opacity: 0 }
    ], { duration: (burst ? 420 : 260) + Math.random() * (burst ? 260 : 180), easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
    animation.onfinish = () => fiber.remove();
  }
}

function detachStrip() {
  const rect = tearStrip.getBoundingClientRect();
  tearStrip.classList.add('is-detached', 'floating-strip');
  Object.assign(tearStrip.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, transform: 'none', visibility: 'visible' });
  document.body.appendChild(tearStrip);
  if (reducedMotion) { tearStrip.style.opacity = '0'; return; }
  const animation = tearStrip.animate([
    { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
    { transform: `translate(${Math.max(26, rect.width * .14)}px,96px) rotate(17deg)`, opacity: 0 }
  ], { duration: 560, easing: 'cubic-bezier(.25,.7,.35,1)', fill: 'forwards' });
  animation.onfinish = () => { tearStrip.style.visibility = 'hidden'; };
}

function completeTear() {
  if (document.body.dataset.state !== 'waiting' || !state.printSnapshot) return;
  setTearProgress(1);
  playSound('tear');
  haptic(12);
  const rect = paperRoll.getBoundingClientRect();
  homeRect = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  if (mobileLayout()) {
    detachStrip();
    paperAnchor.classList.remove('is-tearing');
    setState('torn');
    showToast('Story torn. Tap Save story to keep it.');
    return;
  }
  paperRoll.style.transition = 'none';
  paperRoll.style.transform = 'none';
  paperRoll.classList.add('is-torn', 'floating-paper');
  paperRoll.tabIndex = 0;
  Object.assign(paperRoll.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, transform: 'none' });
  document.body.appendChild(paperRoll);
  detachStrip();
  spawnTearFibers(12, true);
  paperAnchor.classList.remove('is-tearing');
  setState('torn');
  $('tearGripText').textContent = t('placeInFolio');
  showToast(t('receiptTorn'));
  setTimeout(() => paperRoll.focus({ preventScroll: true }), 60);
}

function pointOverFolio(x, y) {
  const rect = folioTarget.getBoundingClientRect();
  const pad = 28;
  return x >= rect.left - pad && x <= rect.right + pad && y >= rect.top - pad && y <= rect.bottom + pad;
}

function folioProximity(x, y) {
  const rect = folioTarget.getBoundingClientRect();
  const dx = Math.max(rect.left - x, 0, x - rect.right);
  const dy = Math.max(rect.top - y, 0, y - rect.bottom);
  return clamp(1 - Math.hypot(dx, dy) / 110, 0, 1);
}

function updateFolioMagnet(x, y) {
  const proximity = folioProximity(x, y);
  folioTarget.classList.toggle('is-near', proximity > .16);
  folioTarget.classList.toggle('is-over', pointOverFolio(x, y));
}

function clearFolioMagnet() {
  folioTarget.classList.remove('is-near', 'is-over');
}

function springPaperHome() {
  setState('torn');
  clearFolioMagnet();
  const left = parseFloat(paperRoll.style.left) || homeRect.left;
  const top = parseFloat(paperRoll.style.top) || homeRect.top;
  const transform = paperRoll.style.transform || 'none';
  if (reducedMotion) {
    paperRoll.style.left = `${homeRect.left}px`;
    paperRoll.style.top = `${homeRect.top}px`;
    paperRoll.style.transform = 'rotate(0deg) scale(1)';
    return;
  }
  const animation = paperRoll.animate([
    { left: `${left}px`, top: `${top}px`, transform, offset: 0 },
    { left: `${homeRect.left + 9}px`, top: `${homeRect.top - 7}px`, transform: 'rotate(1.2deg) scale(1.012)', offset: .72 },
    { left: `${homeRect.left}px`, top: `${homeRect.top}px`, transform: 'rotate(0deg) scale(1)', offset: 1 }
  ], { duration: 470, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
  animation.onfinish = () => {
    paperRoll.style.left = `${homeRect.left}px`;
    paperRoll.style.top = `${homeRect.top}px`;
    paperRoll.style.transform = 'rotate(0deg) scale(1)';
    animation.cancel();
  };
}

function archivePaper(ensureVisible = false) {
  if (!['torn', 'dragging'].includes(document.body.dataset.state) || !state.printSnapshot || archiveAnimation) return;
  if (ensureVisible && paperRoll.classList.contains('floating-paper') && !mobileLayout()) {
    const rect = folioTarget.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) {
      folioTarget.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
      setTimeout(() => archivePaper(false), reducedMotion ? 0 : 320);
      return;
    }
  }
  if (state.collected.length >= DATA.incidents.length && !state.collected.includes(state.printSnapshot.incidentId)) {
    springPaperHome();
    showToast(t('allMemoriesKept'));
    return;
  }
  setState('dragging');
  folioTarget.classList.add('is-over');
  paperDrag = null;
  const folioRect = folioTarget.getBoundingClientRect();
  const targetLeft = folioRect.left + folioRect.width / 2 - paperRoll.offsetWidth / 2;
  const targetTop = folioRect.top + 64;
  const startLeft = parseFloat(paperRoll.style.left) || homeRect.left;
  const startTop = parseFloat(paperRoll.style.top) || homeRect.top;
  const startTransform = paperRoll.style.transform || 'none';

  const finish = () => {
    const id = state.printSnapshot.incidentId;
    const alreadyKept = state.collected.includes(id);
    if (!alreadyKept) state.collected.unshift(id);
    state.printSnapshot = null;
    archiveAnimation = null;
    resetPaperRoll();
    setState('collected');
    persist();
    renderFolio();
    renderMemoryList();
    renderChapterRibbon();
    renderTraitStamps();
    updateProgress();
    clearFolioMagnet();
    folioTarget.classList.add('is-pulsing');
    setTimeout(() => folioTarget.classList.remove('is-pulsing'), 560);
    if (alreadyKept) showToast(t('alreadyKept'));
    else showToast(t('memoryKept', { count: state.collected.length, total: DATA.incidents.length }));
    haptic(18);
    if (state.journeyMode && state.autoAdvance) setTimeout(journeyNext, reducedMotion ? 80 : 720);
  };

  if (reducedMotion || mobileLayout() || !paperRoll.classList.contains('floating-paper')) { finish(); return; }
  archiveAnimation = paperRoll.animate([
    { left: `${startLeft}px`, top: `${startTop}px`, transform: startTransform, opacity: 1, offset: 0 },
    { left: `${targetLeft}px`, top: `${targetTop}px`, transform: 'rotate(0deg) scale(.94)', opacity: 1, offset: .44 },
    { left: `${targetLeft + 10}px`, top: `${targetTop + 86}px`, transform: 'rotate(-3deg) scale(.22)', opacity: 0, offset: 1 }
  ], { duration: 640, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
  archiveAnimation.onfinish = finish;
}

function bindTearDrag() {
  tearGrip.addEventListener('pointerdown', (event) => {
    if (document.body.dataset.state !== 'waiting' || tearStart) return;
    const rect = paperAnchor.getBoundingClientRect();
    tearStart = { x: event.clientX, y: event.clientY, moved: false, travel: Math.max(120, rect.right - event.clientX + 24) };
    setTearProgress(0);
    lastTearDebrisProgress = 0;
    refreshControls();
    tearGrip.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  tearGrip.addEventListener('pointermove', (event) => {
    if (!tearStart) return;
    const dx = Math.max(0, event.clientX - tearStart.x);
    if (!tearStart.moved) {
      if (dx < 4) return;
      tearStart.moved = true;
      paperAnchor.classList.add('is-tearing');
    }
    setTearProgress(dx / tearStart.travel);
    tearStrip.style.transform = `translateX(${(dx * .018).toFixed(2)}px)`;
    paperRoll.style.transform = `translateX(${(dx * -.004).toFixed(2)}px) scaleY(.998)`;
    if (tearProgress - lastTearDebrisProgress > .06) {
      spawnTearFibers(2);
      lastTearDebrisProgress = tearProgress;
    }
  });
  const release = () => {
    if (!tearStart) return;
    const completed = tearProgress > .88;
    tearStart = null;
    if (completed) { completeTear(); return; }
    paperAnchor.classList.remove('is-tearing');
    setTearProgress(0);
    lastTearDebrisProgress = 0;
    refreshControls();
    if (reducedMotion) {
      tearStrip.style.transform = 'none';
      paperRoll.style.transform = 'none';
      return;
    }
    tearStrip.animate([{ transform: tearStrip.style.transform }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
    paperRoll.animate([{ transform: paperRoll.style.transform }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
  };
  tearGrip.addEventListener('pointerup', release);
  tearGrip.addEventListener('pointercancel', release);
  tearGrip.addEventListener('keydown', (event) => {
    if (document.body.dataset.state === 'waiting' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      event.stopPropagation();
      completeTear();
    }
  });
}

function bindPaperDrag() {
  paperRoll.addEventListener('pointerdown', (event) => {
    if (mobileLayout() || !paperRoll.classList.contains('floating-paper') || document.body.dataset.state !== 'torn' || event.target.closest('button')) return;
    const rect = paperRoll.getBoundingClientRect();
    paperRoll.getAnimations().forEach((animation) => animation.cancel());
    paperDrag = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, lastX: event.clientX, lastY: event.clientY, lastTime: performance.now(), velocityX: 0, tilt: 0 };
    paperRoll.setPointerCapture(event.pointerId);
    paperRoll.classList.add('is-dragging');
    setState('dragging');
    event.preventDefault();
  });
  paperRoll.addEventListener('pointermove', (event) => {
    if (!paperDrag) return;
    const now = performance.now();
    const dt = Math.max(10, now - paperDrag.lastTime);
    paperDrag.velocityX = (event.clientX - paperDrag.lastX) / dt;
    paperDrag.lastX = event.clientX;
    paperDrag.lastY = event.clientY;
    paperDrag.lastTime = now;
    const dx = event.clientX - paperDrag.x;
    const dy = event.clientY - paperDrag.y;
    const targetTilt = clamp(paperDrag.velocityX * 5.5, -7, 7);
    paperDrag.tilt += (targetTilt - paperDrag.tilt) * .28;
    paperRoll.style.left = `${paperDrag.left + dx}px`;
    paperRoll.style.top = `${paperDrag.top + dy}px`;
    paperRoll.style.transform = `rotate(${paperDrag.tilt.toFixed(2)}deg) scale(1.018)`;
    updateFolioMagnet(event.clientX, event.clientY);
  });
  const release = (event) => {
    if (!paperDrag) return;
    paperDrag = null;
    paperRoll.classList.remove('is-dragging');
    if (pointOverFolio(event.clientX, event.clientY) || folioProximity(event.clientX, event.clientY) > .55) archivePaper();
    else {
      springPaperHome();
      showToast(t('notYetInFolio'));
    }
  };
  paperRoll.addEventListener('pointerup', release);
  paperRoll.addEventListener('pointercancel', () => {
    if (!paperDrag) return;
    paperDrag = null;
    paperRoll.classList.remove('is-dragging');
    springPaperHome();
  });
  paperRoll.addEventListener('keydown', (event) => {
    if (document.body.dataset.state === 'torn' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      archivePaper(true);
    }
  });
}

function playSound(type) {
  if (!state.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    if (type === 'tear') {
      const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate * .28, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const source = audioCtx.createBufferSource();
      const gain = audioCtx.createGain();
      gain.gain.value = .1;
      source.buffer = buffer;
      source.connect(gain).connect(audioCtx.destination);
      source.start(now);
      return;
    }
    const oscillator = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    oscillator.type = type === 'print' ? 'square' : type === 'prime' ? 'triangle' : 'sine';
    oscillator.frequency.setValueAtTime(type === 'print' ? 180 : type === 'prime' ? 132 : 520, now);
    if (type === 'print') oscillator.frequency.exponentialRampToValueAtTime(90, now + .18);
    if (type === 'prime') oscillator.frequency.exponentialRampToValueAtTime(72, now + .12);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(type === 'prime' ? .03 : .045, now + .01);
    gain.gain.exponentialRampToValueAtTime(.0001, now + (type === 'print' ? .22 : type === 'prime' ? .14 : .08));
    oscillator.connect(gain).connect(audioCtx.destination);
    oscillator.start(now);
    oscillator.stop(now + .25);
  } catch (_) {}
}

function updateSoundUI() {
  $('soundBtn').setAttribute('aria-pressed', String(state.sound));
  $('soundBtn').setAttribute('aria-label', state.sound ? t('soundOff') : t('soundOn'));
  $('soundIcon').innerHTML = state.sound
    ? '<path d="M4 9.5h4l5-4v13l-5-4H4v-5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'
    : '<path d="M4 9.5h4l5-4v13l-5-4H4v-5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m17 9 4 6m0-6-4 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';
}

function toggleSound() {
  state.sound = !state.sound;
  updateSoundUI();
  persist();
  if (state.sound) playSound('click');
}

function speakIncident(id) {
  if (!('speechSynthesis' in window)) {
    showToast(t('speechUnsupported'));
    return;
  }
  if (speaking) { stopSpeech(); return; }
  const incident = getIncident(id);
  const narration = text(incident.narration) || `${text(incident.spark)} ${text(incident.lesson)}`;
  const utterance = new SpeechSynthesisUtterance(narration);
  utterance.lang = (DATA.locales[state.locale] || DATA.locales[DATA.defaultLocale]).speechLang;
  utterance.rate = state.comfort ? .78 : .94;
  utterance.pitch = 1;
  utterance.onstart = () => { speaking = true; updateSpeechUI(); };
  utterance.onend = () => { speaking = false; updateSpeechUI(); };
  utterance.onerror = () => { speaking = false; updateSpeechUI(); };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function stopSpeech() {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  speaking = false;
  updateSpeechUI();
}

function updateSpeechUI() {
  if ($('storyListenBtn')) $('storyListenBtn').textContent = speaking ? t('stopListening') : t('listen');
  if ($('journeyVoiceBtn')) {
    $('journeyVoiceBtn').setAttribute('aria-pressed', String(speaking));
    $('journeyVoiceBtn').title = speaking ? t('stopListening') : t('listen');
  }
}

function notifyVoiceGuide() {
  if (typeof voiceGuideHandler !== 'function') return;
  const incident = getIncident();
  voiceGuideHandler({
    step: 'memory',
    locale: state.locale,
    journeyMode: state.journeyMode,
    position: incident.number,
    total: DATA.incidents.length,
    incidentId: incident.id,
    title: text(incident.title),
    narration: text(incident.narration),
    availableSteps: DATA.journey.voiceGuideSteps
  });
}

function setLocale(locale) {
  if (!DATA.locales[locale] || (Array.isArray(DATA.availableLocales) && !DATA.availableLocales.includes(locale))) return false;
  state.locale = locale;
  applyLocale();
  renderAll();
  persist();
  return true;
}

function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function addStorySection(parent, label, content, extraClass = '') {
  if (!content) return;
  const section = makeElement('section', `story-section ${extraClass}`.trim());
  section.append(makeElement('h3', '', label), makeElement('p', '', text(content)));
  parent.appendChild(section);
}

function addConnectionGroup(parent, label, chips) {
  if (!chips.length) return;
  const group = makeElement('div', 'story-connection-group');
  group.appendChild(makeElement('span', '', label));
  const wrap = makeElement('div', 'story-connection-chips');
  for (const chip of chips) wrap.appendChild(chip);
  group.appendChild(wrap);
  parent.appendChild(group);
}

function openStory(id) {
  const incident = getIncident(id);
  currentStoryId = incident.id;
  const phase = getPhase(incident.phase);
  $('storyKicker').textContent = `MEMORY ${String(incident.number).padStart(3, '0')} · ${text(phase.label)}`;
  $('storyTitle').textContent = text(incident.title);
  $('storyMeta').textContent = `${text(incident.place)} · ${text(incident.date)}`;
  const body = $('storyBody');
  body.innerHTML = '';

  const arabic = makeElement('div', 'story-arabic');
  arabic.append(makeElement('strong', '', incident.arabic), makeElement('span', '', incident.translit));
  body.appendChild(arabic);
  if(incident.reviewLabel)body.appendChild(makeElement('div','scholar-review-label',text(incident.reviewLabel)));
  addStorySection(body, incident.kind==='nested'?'Research preview':t('theMoment'), incident.spark, 'is-spark');
  addStorySection(body, incident.kind==='nested'?'Reported context / inquiry':t('whatHappened'), incident.story);
  addStorySection(body, t('whyItMatters'), incident.context);
  addStorySection(body, t('theLesson'), incident.lesson);
  addStorySection(body, t('characterThread'), incident.traitText);

  const quranWrap = makeElement('section', 'story-quran-list');
  quranWrap.appendChild(makeElement('h3', '', t('quranicEcho')));
  for (const q of incident.quran) {
    const card = makeElement('article', 'story-quran-card');
    const head = makeElement('div', 'story-quran-card-head');
    head.append(makeElement('strong', '', `${q.surah} · ${q.ref}`), makeElement('span', 'relationship-badge', t(q.relationship)));
    const link = makeElement('a', 'quran-link', 'Qur’an.com ↗');
    link.href = q.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    card.append(head, makeElement('p', '', text(q.theme)), link);
    quranWrap.appendChild(card);
  }
  if(incident.quran.length)body.appendChild(quranWrap);
  addStorySection(body, t('reflectionQuestion'), incident.question, 'story-question');

  const connections = makeElement('section', 'story-connections');
  connections.appendChild(makeElement('h3', '', t('connectedThreads')));
  addConnectionGroup(connections, t('characterLens'), incidentTraits(incident).map((trait) => makeChip(text(trait.label), () => {
    $('storyDialog').close();
    setFilter({ trait: incident.traits.find((id) => getTrait(id) === trait), phase: 'all' });
  }, { className: 'receipt-chip' })));
  addConnectionGroup(connections, t('people'), incidentPeople(incident).map((person) => makeChip(text(person.name), () => {
    $('storyDialog').close();
    setFilter({ person: incident.people.find((id) => getPerson(id) === person), phase: 'all' });
  }, { className: 'receipt-chip' })));
  addConnectionGroup(connections, t('quran'), incident.quran.map((q) => makeChip(`${q.surah} · ${q.ref}`, () => {
    $('storyDialog').close();
    setFilter({ quran: String(q.surahNumber), phase: 'all' });
  }, { className: 'receipt-chip' })));
  body.appendChild(connections);

  const related = relatedIncidents(incident);
  if (related.length) {
    const relatedWrap = makeElement('section', 'story-related');
    relatedWrap.appendChild(makeElement('h3', '', t('relatedMemories')));
    const list = makeElement('div', 'related-memory-list');
    for (const item of related) {
      const button = makeElement('button', 'related-memory');
      button.type = 'button';
      const number = makeElement('span', '', String(item.number).padStart(3, '0'));
      const copy = makeElement('span', '');
      copy.append(makeElement('strong', '', text(item.shortTitle)), makeElement('small', '', text(item.date)));
      button.append(number, copy);
      button.addEventListener('click', () => openStory(item.id));
      list.appendChild(button);
    }
    relatedWrap.appendChild(list);
    body.appendChild(relatedWrap);
  }

  const source = makeElement('div', 'story-source-trail');
  source.append(makeElement('strong', '', t('sourceTrail')), makeElement('span', '', text(incident.source)));
  if (incident.chronologyNote) source.append(makeElement('span', '', text(incident.chronologyNote)));
  if (incident.researchIds && incident.researchIds.length) source.append(makeElement('small', '', `Research map: ${incident.researchIds.join(' · ')}`));
  body.appendChild(source);
  addMasterDossier(incident,body);

  $('storyRemoveBtn').hidden = !state.collected.includes(incident.id);
  $('storyListenBtn').textContent = t('listen');
  if(!$('storyDialog').open)$('storyDialog').showModal();
}

function closeStoryAndPrint() {
  if (!currentStoryId) return;
  const id = currentStoryId;
  $('storyDialog').close();
  if (isLocked()) return;
  stopSpeech();
  state.selectedId = id;
  state.journeyMode=false;state.scope=getIncident().kind;state.layer='all';
  state.phase = 'all';
  state.trait = 'all';
  state.thread = 'all';
  state.person = 'all';
  state.quran = 'all';
  resetPaperRoll();
  setState('ready');
  renderAll();
  persist();
  machineZone.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
  setTimeout(() => startPrint(), reducedMotion ? 0 : 260);
}

function removeCurrentStory() {
  if (!currentStoryId) return;
  const index = state.collected.indexOf(currentStoryId);
  if (index < 0) return;
  state.collected.splice(index, 1);
  persist();
  renderFolio();
  renderMemoryList();
  renderChapterRibbon();
  renderTraitStamps();
  updateProgress();
  $('storyRemoveBtn').hidden = true;
  showToast(t('memoryRemoved'));
}

function clearFolio() {
  if (!state.collected.length || isLocked()) return;
  if (!window.confirm(t('confirmClearFolio'))) return;
  state.collected = [];
  persist();
  renderFolio();
  renderMemoryList();
  renderChapterRibbon();
  renderTraitStamps();
  updateProgress();
  showToast(t('folioReset'));
}

function renderSourceIndex() {
  const container = $('sourceIndex');
  container.innerHTML = '';
  for (const incident of DATA.incidents) {
    const row = makeElement('button', 'source-index-row');
    row.type = 'button';
    row.append(makeElement('span', '', String(incident.number).padStart(3, '0')), makeElement('strong', '', text(incident.shortTitle)), makeElement('span', '', incident.sourcePages));
    row.setAttribute('aria-label', `${t('openFullStory')}: ${text(incident.title)}`);
    row.addEventListener('click', () => {
      $('sourcesDialog').close();
      openStory(incident.id);
    });
    container.appendChild(row);
  }
}

function filteredTimelineMilestones() {
  return DATA.timeline.milestones.filter((milestone) => {
    const filterMatch = timelineState.filter === 'all'
      || (timelineState.filter === 'incident' && milestone.kind === 'incident')
      || (timelineState.filter === 'companions' && milestone.companions.length > 0);
    const personMatch = timelineState.person === 'all' || milestone.companions.some((companion) => companion.personId === timelineState.person);
    const m=M_BY_ID.get(milestone.id);const q=timelineState.query.trim().toLowerCase();
    const search=[m.title,m.overview,m.place_context,m.age_label,m.period_label,...m.incident_ids.map(id=>I_BY_ID.get(id).title),...m.person_ids.map(id=>P_BY_ID.get(id)?.name||'')].join(' ').toLowerCase();
    return filterMatch && personMatch && (timelineState.layer==='all'||m.layer_ids.includes(timelineState.layer)) && (!q||search.includes(q));
  });
}

function timelineConfidenceLabel(confidence) {
  const keys = { approximate: 'timelineApprox', disputed: 'timelineDisputed', traditional: 'timelineTraditional', conventional: 'timelineConventional', contextual: 'timelineContextual' };
  return t(keys[confidence] || 'timelineApprox');
}

function renderTimelineMap(milestones) {
 const map=$('timelineMap');map.replaceChildren();map.classList.add('master-era-map');
 for(const era of MASTER.timeline.eras){
 const rows=milestones.filter(m=>m.phase===era.id);if(!rows.length)continue;
 const first=M_BY_ID.get(rows[0].id),last=M_BY_ID.get(rows.at(-1).id);
 const b=masterButton(era.title,()=> $('timeline-'+rows[0].id)?.scrollIntoView({block:'start',behavior:reducedMotion?'auto':'smooth'}),'master-era-jump');
 b.append(makeElement('small','',first.age_label+(rows.length>1?' → '+last.age_label:'')+' · '+rows.length+' stops'));map.append(b);
 }
}

function renderTimeline() {
  const milestones = filteredTimelineMilestones();
  $('timelineCount').textContent = t('timelineMilestones', { count: milestones.length });
  $('timelinePersonSelect').value=timelineState.person;
  document.querySelectorAll('[data-timeline-filter]').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.timelineFilter === timelineState.filter);
    button.setAttribute('aria-pressed', String(button.dataset.timelineFilter === timelineState.filter));
  });

  const activePerson = $('timelineActivePerson');
  activePerson.innerHTML = '';
  activePerson.hidden = timelineState.person === 'all';
  if (timelineState.person !== 'all') {
    const person = getPerson(timelineState.person);
    const label = makeElement('span', '', `${t('timelineShowing')}: ${text(person.name)}`);
    const clear = makeElement('button', 'timeline-clear-person', '×');
    clear.type = 'button';
    clear.setAttribute('aria-label', t('timelineClearPerson'));
    clear.addEventListener('click', clearTimelinePerson);
    activePerson.append(label, clear,masterButton('View complete profile',()=>openPersonJourney(timelineState.person),'master-tag'));
  }

  const list = $('timelineList');
  list.innerHTML = '';
  if (!milestones.length) {
    const empty = makeElement('div', 'timeline-empty');
    empty.append(makeElement('strong', '', t('timelineNoResults')));
    const clear = makeElement('button', 'secondary-btn', t('clearFilters'));
    clear.type = 'button';
    clear.addEventListener('click', () => { timelineState.filter = 'all'; timelineState.person = 'all'; renderTimeline(); });
    empty.appendChild(clear);
    list.appendChild(empty);
    renderTimelineMap(milestones);
    return;
  }

  let currentPhase = null;
  for (const milestone of milestones) {
    if (milestone.phase !== currentPhase) {
      currentPhase = milestone.phase;
      const phase = getPhase(currentPhase);
      const heading = makeElement('div', 'timeline-phase-heading');
      heading.append(makeElement('span', '', String(phase.number).padStart(2, '0')), makeElement('strong', '', text(phase.label)), makeElement('small', '', text(phase.range)));
      list.appendChild(heading);
    }
    const item = makeElement('article', `timeline-item kind-${milestone.kind}`);
    item.id = `timeline-${milestone.id}`;
    item.dataset.milestone = milestone.id;

    const age = makeElement('div', 'timeline-age');
    age.append(makeElement('span', 'timeline-age-dot'), makeElement('strong', '', text(milestone.ageLabel)));

    const card = makeElement('div', 'timeline-card');
    const top = makeElement('div', 'timeline-card-top');
    top.append(makeElement('span', 'timeline-kind', milestone.kind === 'context' ? t('timelineContext') : t('timelineIncidents')), makeElement('span', `timeline-confidence confidence-${milestone.confidence}`, timelineConfidenceLabel(milestone.confidence)));
    card.appendChild(top);
    card.appendChild(makeElement('h3', '', text(milestone.title)));
    card.appendChild(makeElement('p', '', text(milestone.summary)));

    if (milestone.companions.length) {
      const companions = makeElement('div', 'timeline-companions');
      companions.appendChild(makeElement('span', 'timeline-companions-label', t('timelineCompanionEncounter')));
      const chips = makeElement('div', 'timeline-companion-chips');
      for (const companion of milestone.companions) {
        const person = getPerson(companion.personId);
        const chip = makeElement('button', 'timeline-companion-chip' + (timelineState.person === companion.personId ? ' is-active' : ''));
        chip.type = 'button';
        const copy = makeElement('span', '');
        copy.append(makeElement('strong', '', text(person.name)), makeElement('small', '', text(companion.note)));
        chip.appendChild(copy);
        chip.addEventListener('click', () => setTimelinePerson(companion.personId));
        chip.title='Show other relationship stages';chips.appendChild(chip);
      }
      companions.appendChild(chips);
      card.appendChild(companions);
    }

    const footer = makeElement('div', 'timeline-card-footer');
    footer.appendChild(makeElement('span', '', `${t('timelineSource')}: ${text(milestone.source)}`));
    if (milestone.incidentId) {
      const open = makeElement('button', 'timeline-open-memory', `${t('timelineOpenMemory')} ↗`);
      open.type = 'button';
      open.addEventListener('click', () => openTimelineMemory(milestone.incidentId));
      footer.appendChild(open);
    }
    card.appendChild(footer);
    const m=M_BY_ID.get(milestone.id);
    const note=makeElement('div','master-meta',m.incident_ids.length+' nested entries · '+m.person_ids.length+' people · '+m.quran_connection_ids.length+' Quran candidates');
    card.append(note);
    const actions=makeElement('div','master-actions');
    actions.append(masterButton('Listen',()=>{timelineDialog.close();openBoothMemory(m.id)}),masterButton('Print',()=>{if(isLocked()){showToast('Finish your current receipt first.');return}timelineDialog.close();openStory(m.id);closeStoryAndPrint()}),masterButton('Learning entries',()=>openMasterLedger('entries',m.id)),masterButton('Sources',()=>openMasterLedger('sources',m.id)));
    card.append(actions);
    item.append(age, card);
    list.appendChild(item);
  }
  renderTimelineMap(milestones);
}

function setTimelineFilter(filter) {
  timelineState.filter = filter;
  renderTimeline();
  playSound('click');
}

function setTimelinePerson(id) {
  timelineState.person = id;
  timelineState.filter = 'all';
  renderTimeline();
  playSound('click');
  const first = document.querySelector('.timeline-companion-chip.is-active');
  if (first) first.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
}

function clearTimelinePerson() {
  timelineState.person = 'all';
  renderTimeline();
}

function openTimelineMemory(id) {
  if (!DATA.incidents.some((incident) => incident.id === id)) return;
  timelineDialog.close();
  openStory(id);
}

function openTimeline() {
  if (timelineDialog.open) return;
  stopSpeech();
  stopBoothSpeech();
  timelineDialog.showModal();
  renderTimeline();
  playSound('prime');
  setTimeout(() => timelineDialog.querySelector('.close-btn')?.focus({ preventScroll: true }), 80);
}

function getBoothPath(id = boothState.pathId) {
  return DATA.booth.paths.find((path) => path.id === id) || null;
}

function boothSequence() {
  const path = getBoothPath();
  return path ? path.incidentIds : DATA.incidents.map((incident) => incident.id);
}

function boothCurrentIncident() {
  return boothState.currentId ? getIncident(boothState.currentId) : null;
}

function renderBoothPaths() {
  renderMobileBoothPaths();
  const container = $('boothPaths');
  container.innerHTML = '';
  for (const [index, path] of DATA.booth.paths.entries()) {
    const button = makeElement('button', 'booth-path' + (boothState.pathId === path.id ? ' is-active' : ''));
    button.type = 'button';
    button.style.setProperty('--path-color', path.color);
    button.setAttribute('aria-pressed', String(boothState.pathId === path.id));
    const number = makeElement('span', 'booth-path-number', String(index + 1).padStart(2, '0'));
    const copy = makeElement('span', 'booth-path-copy');
    copy.append(makeElement('strong', '', text(path.label)), makeElement('small', '', text(path.description)));
    const count = makeElement('span', 'booth-path-count', `${path.incidentIds.length} ${t('memories').toLowerCase()}`);
    button.append(number, copy, count);
    button.addEventListener('click', () => startBoothPath(path.id));
    container.appendChild(button);
  }
}

function renderBoothDial() {
  const dial = $('boothDial');
  dial.innerHTML = '';
  for (const key of ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK']) {
    const button = makeElement('button', key === 'OK' ? 'booth-dial-key is-call' : 'booth-dial-key', key);
    button.type = 'button';
    button.setAttribute('aria-label', key === 'C' ? 'Clear dialed number' : key === 'OK' ? 'Call memory' : `Dial ${key}`);
    button.addEventListener('click', () => boothDialPress(key));
    dial.appendChild(button);
  }
}

function boothDialPress(key) {
  playSound('click');
  if (key === 'C') {
    boothState.digits = '';
  } else if (key === 'OK') {
    boothCommitDial();
    return;
  } else if (boothState.digits.length < 3) {
    boothState.digits += key;
  }
  $('boothDisplay').textContent = boothState.digits || 'READY · 001–168';
  if (boothState.digits.length >= 1) {
    clearTimeout(boothDialTimer);
    $('boothDisplay').textContent=boothState.digits+' · Press OK';
  }
}

function boothCommitDial() {
  clearTimeout(boothDialTimer);
  const raw = boothState.digits;
  boothState.digits = '';
  const number = Number(raw);
  if (!raw || number < 1 || number > DATA.incidents.length) {
    $('boothDisplay').textContent = 'TRY 001–168';
    showToast(t('boothNoMemory'));
    setTimeout(() => { if (!boothState.currentId) $('boothDisplay').textContent = 'READY · 001–168'; }, 1200);
    return;
  }
  resetV4Thread();
  boothState.pathId = null;
  boothState.manual = true;
  boothState.receiver = true;
  loadBoothMemory(DATA.incidents[number - 1].id, { autoplay: true, autoAdd: false });
}

function startBoothPath(id) {
  const path = getBoothPath(id);
  if (!path) return;
  resetV4Thread();
  stopBoothSpeech();
  boothState.pathId = path.id;
  boothState.index = 0;
  boothState.manual = false;
  boothState.digits = '';
  boothState.receiver = true;
  renderBoothPaths();
  loadBoothMemory(path.incidentIds[0], { autoplay: true, autoAdd: true });
  playSound('prime');
}

function loadBoothMemory(id, options = {}) {
  if (!DATA.incidents.some((incident) => incident.id === id)) return;
  stopBoothSpeech();
  boothState.currentId = id;
  // Stops are explicitly collected or added after narration completes.
  renderBoothMemory();
  renderBoothPaths();
  renderBoothTicket();
  updateBoothControls();
  clearTimeout(boothAutoTimer);
  if (options.autoplay && boothState.receiver) boothAutoTimer=setTimeout(()=>{if(boothState.open&&boothState.receiver&&boothState.currentId===id)speakBoothCurrent()},220);
  persist();
  notifyVoiceGuide();
}

function renderBoothMemory() {
  const incident = boothCurrentIncident();
  $('boothPrompt').classList.remove('v4-thread-prompt');
  $('v4ThreadTrail').hidden=!boothState.threadMode;
  $('v4ThreadBtn').setAttribute('aria-pressed',String(boothState.threadMode));
  $('boothSelect').value=incident?.id||'';
  if (!incident) {
    $('boothNowKicker').textContent = t('dialMemory');
    $('boothNowTitle').textContent = t('boothTitle');
    $('boothNowMeta').textContent = '001–168';
    $('boothTranscriptText').textContent = state.locale === 'ur'
      ? 'ریسیور اٹھائیں، رہنمائی کا راستہ منتخب کریں یا کسی یاد کا عدد ڈائل کریں۔'
      : 'Pick up the receiver, choose a guided path, or dial a memory number.';
    $('boothTranscriptMeta').textContent = '';
    $('boothPrompt').innerHTML = '';
    $('boothProgress').textContent = '';
    $('boothDisplay').textContent = 'READY · 001–168';
    updateBoothStatus();
    updateBoothControls();
    return;
  }
  const phase = getPhase(incident.phase);
  $('boothNowKicker').textContent = `MEMORY ${String(incident.number).padStart(3, '0')} · ${text(phase.label)}`;
  $('boothNowTitle').textContent = text(incident.title);
  $('boothNowMeta').textContent = `${text(incident.place)} · ${text(incident.date)}`;
  $('boothTranscriptText').textContent = text(incident.narration) || `${text(incident.spark)} ${text(incident.lesson)}`;
  $('boothTranscriptMeta').textContent = incident.masterId+' · '+(incident.reviewLabel?text(incident.reviewLabel):'English editorial review')+' · '+incident.quran.length+' Quran candidates · '+text(incident.source);
  $('boothDisplay').textContent = `MEMORY ${String(incident.number).padStart(3, '0')}`;

  const prompt = $('boothPrompt');
  prompt.innerHTML = '';
  if(renderV4Thread()){updateBoothStatus();return;}
  const path = getBoothPath();
  if (path) {
    const last = boothState.index >= path.incidentIds.length - 1;
    $('boothProgress').textContent = t('boothStop', { current: boothState.index + 1, total: path.incidentIds.length });
    if (last) {
      prompt.append(makeElement('strong', '', t('pathComplete')), makeElement('span', '', text(path.closing)));
      const restart = makeElement('button', 'booth-prompt-btn', t('restartPath'));
      restart.type = 'button';
      restart.addEventListener('click', () => startBoothPath(path.id));
      prompt.appendChild(restart);
    } else {
      const next = getIncident(path.incidentIds[boothState.index + 1]);
      prompt.append(makeElement('span', '', state.locale === 'ur' ? 'اگلی یاد' : 'Next on this path'), makeElement('strong', '', text(next.title)));
    }
  } else {
    $('boothProgress').textContent = t('boothManual');
    prompt.append(makeElement('span', '', t('boothFollowThread')));
    const follow = makeElement('button', 'booth-prompt-btn', state.locale === 'ur' ? 'دھاگہ اختیار کریں' : 'Follow the thread');
    follow.type = 'button';
    follow.addEventListener('click', boothFollowThread);
    prompt.appendChild(follow);
  }
  updateBoothStatus();
}

function boothFollowThread(){startV4Thread();}

function boothNext() {
  if(boothState.threadMode){moveV4Thread(boothState.threadIndex+1);return;}
  const incident = boothCurrentIncident();
  if (!incident) return;
  const path = getBoothPath();
  if (path) {
    if (boothState.index >= path.incidentIds.length - 1) return;
    boothState.index += 1;
    loadBoothMemory(path.incidentIds[boothState.index], { autoplay: boothState.receiver, autoAdd: true });
    return;
  }
  if (incident.number >= DATA.incidents.length) return;
  loadBoothMemory(DATA.incidents[incident.number].id, { autoplay: boothState.receiver, autoAdd: true });
}

function boothPrev() {
  if(boothState.threadMode){moveV4Thread(boothState.threadIndex-1);return;}
  const incident = boothCurrentIncident();
  if (!incident) return;
  const path = getBoothPath();
  if (path) {
    if (boothState.index <= 0) return;
    boothState.index -= 1;
    loadBoothMemory(path.incidentIds[boothState.index], { autoplay: boothState.receiver, autoAdd: true });
    return;
  }
  if (incident.number <= 1) return;
  loadBoothMemory(DATA.incidents[incident.number - 2].id, { autoplay: boothState.receiver, autoAdd: true });
}

function toggleBoothReceiver() {
  boothState.receiver = !boothState.receiver;
  playSound('click');
  if (!boothState.receiver) stopBoothSpeech();
  else if (boothState.currentId) speakBoothCurrent();
  updateBoothStatus();
}

function speakBoothCurrent() {
  const incident = boothCurrentIncident();
  if (!incident || !boothState.open) return;
  boothState.receiver=true;
  if (!('speechSynthesis' in window)) {
    showToast(t('boothUnsupported'));
    return;
  }
  if (boothState.speaking) {
    if (boothState.paused) {
      window.speechSynthesis.resume();
      boothState.paused = false;
    } else {
      window.speechSynthesis.pause();
      boothState.paused = true;
    }
    updateBoothStatus();
    return;
  }
  stopSpeech();
  const narration = text(incident.narration) || `${text(incident.spark)} ${text(incident.lesson)}`;
  const utterance = new SpeechSynthesisUtterance(narration);
  const locale = DATA.locales[state.locale] || DATA.locales[DATA.defaultLocale];
  utterance.lang = locale.speechLang;
  utterance.rate = state.comfort ? Math.min(boothState.rate,.78) : boothState.rate;
  utterance.pitch = 1;
  const voices = window.speechSynthesis.getVoices();
  const voice = voices.find((item) => item.lang === locale.speechLang) || voices.find((item) => item.lang.startsWith(state.locale));
  if (voice) utterance.voice = voice;
  utterance.onstart = () => { boothState.speaking = true; boothState.paused = false; updateBoothStatus(); };
  utterance.onend = () => { boothState.speaking = false; boothState.paused = false; boothUtterance = null; if(boothState.currentId===incident.id)addBoothStop(incident.id,false);updateBoothStatus(); };
  utterance.onerror = (event) => { boothState.speaking = false; boothState.paused = false; boothUtterance = null; updateBoothStatus(); if(event && !['canceled','interrupted'].includes(event.error)) showToast('Narration could not play on this device. You can read the transcript or try again.'); };
  boothUtterance = utterance;
  boothState.speaking = true;
  boothState.paused = false;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  updateBoothStatus();
}

function stopBoothSpeech() {
  clearTimeout(boothAutoTimer);clearTimeout(boothDialTimer);
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  boothState.speaking = false;
  boothState.paused = false;
  boothUtterance = null;
  if (boothState.open) updateBoothStatus();
}

function updateBoothStatus() {
  const incident = boothCurrentIncident();
  let label = t('boothReady');
  if (boothState.speaking) label = boothState.paused ? t('boothPaused') : t('boothListening');
  else if (!boothState.receiver) label = mobileLayout() ? (incident?'Ready to listen':'Choose a story to listen') : t('boothReceiverDown');
  else if (boothState.receiver && !incident) label = t('boothReceiverUp');
  $('boothStatus').textContent = label;
  $('boothStatusDot').classList.toggle('is-listening', boothState.speaking && !boothState.paused);
  $('boothStatusDot').classList.toggle('is-paused', boothState.paused);
  $('boothReceiver').setAttribute('aria-pressed', String(boothState.receiver));
  $('boothReceiver').setAttribute('aria-label', boothState.receiver ? t('hangUp') : t('pickUp'));
  $('boothReceiver').classList.toggle('is-lifted', boothState.receiver);
  $('boothPlayBtn').textContent = boothState.speaking ? (boothState.paused ? t('playMemory') : t('pauseMemory')) : t('playMemory');
  $('boothScene')?.classList.toggle('is-listening', boothState.speaking && !boothState.paused);
}

function updateBoothControls() {
  const incident = boothCurrentIncident();
  const path = getBoothPath();
  $('boothPrevBtn').disabled = !incident || (path ? boothState.index <= 0 : incident.number <= 1);
  $('boothNextBtn').disabled = !incident || (path ? boothState.index >= path.incidentIds.length - 1 : incident.number >= DATA.incidents.length);
  $('boothPlayBtn').disabled = !incident;
  $('boothPrintBtn').disabled = !incident;
  $('boothAddBtn').disabled = !incident;
  $('boothSaveBtn').disabled = v4TicketIds().length === 0;
  $('boothClearTicket').hidden=boothState.threadMode;
  if(boothState.threadMode){$('boothPrevBtn').disabled=boothState.threadIndex===0;$('boothNextBtn').disabled=boothState.threadIndex>=boothState.threadTrail.length-1;}
  for(const id of ['boothRepeat','boothStory','boothSource','boothPeople'])$(id).disabled=!incident;
}

function addBoothStop(id, announce = true) {
  if (!boothState.stops.includes(id)) boothState.stops.push(id);
  renderBoothTicket();persist();
  if (announce) showToast(t('boothTicketStops', { count: boothState.stops.length }));
}

function renderBoothTicket() {
  const list = $('boothTicketList');
  list.innerHTML = '';
  const ticketIds=v4TicketIds();
  $('boothTicketCount').textContent = t('boothTicketStops', { count: ticketIds.length });
  if (!ticketIds.length) {
    list.appendChild(makeElement('p', '', t('ticketReady')));
  } else {
    for (const id of ticketIds) {
      const incident = getIncident(id);
      const row = makeElement('div', 'booth-ticket-stop');
      row.append(makeElement('span', '', String(incident.number).padStart(3, '0')), makeElement('div', '', text(incident.shortTitle)), makeElement('small', '', text(incident.date)+(incident.reviewLabel?' · Scholar review required':'')));
      list.appendChild(row);
    }
  }
  updateBoothControls();
}

function openBooth() {
  if (boothState.open) return;
  stopSpeech();
  boothState.open = true;
  boothDialog.showModal();
  renderBoothPaths();
  renderBoothDial();
  renderBoothTicket();
  renderBoothMemory();
  updateBoothStatus();
  playSound('prime');
  setTimeout(() => $(mobileLayout() ? 'boothSelect' : 'boothReceiver').focus({ preventScroll: true }), 80);
}

function closeBooth() {
  stopBoothSpeech();
  boothState.open = false;boothState.receiver=false;persist();
  if (boothDialog.open) boothDialog.close();
}

function boothPrintCurrent() {
  const incident = boothCurrentIncident();
  if (!incident || isLocked()) return;
  closeBooth();
  state.selectedId = incident.id;
  state.journeyMode=false;state.scope=incident.kind;state.layer='all';
  state.phase = 'all';
  state.trait = 'all';
  state.thread = 'all';
  state.person = 'all';
  state.quran = 'all';
  resetPaperRoll();
  setState('ready');
  renderAll();
  persist();
  machineZone.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
  setTimeout(() => startPrint(), reducedMotion ? 0 : 260);
}

function wrapCanvasText(ctx, value, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = String(value).split(/\s+/);
  let line = '';
  let lines = 0;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      y += lineHeight;
      line = word;
      lines += 1;
      if (lines >= maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line && lines < maxLines) ctx.fillText(line, x, y);
  return y + lineHeight;
}

function saveBoothTicket() {
  const ticketIds=v4TicketIds();
  if (!ticketIds.length) return;
  const locale = DATA.locales[state.locale] || DATA.locales[DATA.defaultLocale];
  const path = getBoothPath();
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 560 + ticketIds.length * 155;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#F8F3E9';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#C9BDA9';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);
  ctx.fillStyle = '#263F36';
  ctx.textAlign = locale.dir === 'rtl' ? 'right' : 'left';
  ctx.direction = locale.dir;
  const x = locale.dir === 'rtl' ? canvas.width - 70 : 70;
  ctx.font = '600 18px monospace';
  ctx.fillText('SĪRAH PRESS · STORY BOOTH', x, 82);
  ctx.font = '52px Georgia, serif';
  ctx.fillText(t('journeyTicket'), x, 152);
  ctx.font = '20px sans-serif';
  ctx.fillStyle = '#7A7367';
  ctx.fillText(boothState.threadMode?'Follow the Thread':path ? text(path.label) : t('boothManual'), x, 192);
  ctx.fillText(new Date().toLocaleDateString(state.locale === 'ur' ? 'ur-PK' : 'en-GB'), x, 224);
  ctx.strokeStyle = '#D7CEBF';
  ctx.beginPath();
  ctx.moveTo(70, 250);
  ctx.lineTo(canvas.width - 70, 250);
  ctx.stroke();
  let y = 296;
  for (const id of ticketIds) {
    const incident = getIncident(id);
    ctx.fillStyle = '#B8553B';
    ctx.font = '600 18px monospace';
    ctx.fillText(String(incident.number).padStart(3, '0'), x, y);
    ctx.fillStyle = '#263F36';
    ctx.font = '600 25px Georgia, serif';
    y = wrapCanvasText(ctx, text(incident.shortTitle), x + (locale.dir === 'rtl' ? -58 : 58), y, canvas.width - 210, 30, 2);
    ctx.fillStyle = '#7A7367';
    ctx.font = '17px sans-serif';
    ctx.fillText(text(incident.date), x + (locale.dir === 'rtl' ? -58 : 58), y + 2);
    ctx.fillText(incidentTraits(incident).slice(0, 3).map((trait) => text(trait.label)).join(' · '), x + (locale.dir === 'rtl' ? -58 : 58), y + 28);
    y += 86;
    ctx.strokeStyle = '#E0D8CA';
    ctx.beginPath();
    ctx.moveTo(70, y - 24);
    ctx.lineTo(canvas.width - 70, y - 24);
    ctx.stroke();
  }
  ctx.fillStyle = '#7A7367';
  ctx.font = '15px sans-serif';
  ctx.fillText(t('boothPrintHint'), x, canvas.height - 76);
  ctx.font = '13px monospace';
  ctx.fillText('Master Seerah research · Contact a scholar for review', x, canvas.height - 48);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'seerah-journey-ticket.png';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t('ticketPrinted'));
  }, 'image/png');
}

function bindEvents() {
  $('printBtn').addEventListener('click', startPrint);
  $('nextMemoryBtn').addEventListener('click', nextMemory);
  $('soundBtn').addEventListener('click', toggleSound);
  $('helpBtn').addEventListener('click', () => $('helpDialog').showModal());
  $('sourcesBtn').addEventListener('click', () => $('sourcesDialog').showModal());
  $('footerSourcesBtn').addEventListener('click', () => $('sourcesDialog').showModal());
  $('boothBtn').addEventListener('click', openBooth);
  $('footerBoothBtn').addEventListener('click', openBooth);
  $('timelineBtn').addEventListener('click', openTimeline);
  $('timelineHeroBtn').addEventListener('click', openTimeline);
  $('footerTimelineBtn').addEventListener('click', openTimeline);
  document.querySelectorAll('[data-timeline-filter]').forEach((button) => button.addEventListener('click', () => setTimelineFilter(button.dataset.timelineFilter)));
  $('boothReceiver').addEventListener('click', toggleBoothReceiver);
  $('boothPlayBtn').addEventListener('click', speakBoothCurrent);
  $('boothNextBtn').addEventListener('click', boothNext);
  $('boothPrevBtn').addEventListener('click', boothPrev);
  $('boothPrintBtn').addEventListener('click', boothPrintCurrent);
  $('boothAddBtn').addEventListener('click', () => boothState.currentId && addBoothStop(boothState.currentId));
  $('boothSaveBtn').addEventListener('click', saveBoothTicket);
  boothDialog.addEventListener('close', () => { stopBoothSpeech(); boothState.open = false;boothState.receiver=false;persist(); });
  $('clearFolioBtn').addEventListener('click', clearFolio);
  $('storyPrintBtn').addEventListener('click', closeStoryAndPrint);
  $('storyRemoveBtn').addEventListener('click', removeCurrentStory);
  $('storyListenBtn').addEventListener('click', () => speakIncident(currentStoryId));
  $('startJourneyBtn').addEventListener('click', startJourney);
  $('exploreFreelyBtn').addEventListener('click', () => {
    if (isLocked()) return;
    state.journeyMode = false;
    clearFilters();
    document.querySelector('.workbench').scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
  });
  $('journeyPrevBtn').addEventListener('click', journeyPrev);
  $('journeyNextBtn').addEventListener('click', journeyNext);
  $('journeyExitBtn').addEventListener('click', exitJourney);
  $('journeyVoiceBtn').addEventListener('click', () => speakIncident(state.selectedId));
  $('journeyAutoAdvance').addEventListener('change', (event) => {
    state.autoAdvance = event.target.checked;
    persist();
  });
  $('journeyRestartBtn').addEventListener('click', () => {
    $('journeyCompleteDialog').close();
    state.selectedId = DATA.incidents[0].id;state.scope='milestone';state.layer='all';
    state.journeyMode = true;
    resetPaperRoll();
    setState('ready');
    renderAll();
    persist();
  });
  $('journeyViewFolioBtn').addEventListener('click', () => {
    $('journeyCompleteDialog').close();
    folioTarget.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
  });
  $('threadFilter').addEventListener('change', (event) => setFilter({ thread: event.target.value }));
  $('peopleFilter').addEventListener('change', (event) => setFilter({ person: event.target.value }));
  $('quranFilter').addEventListener('change', (event) => setFilter({ quran: event.target.value }));
  document.querySelectorAll('.depth-options button').forEach((button) => button.addEventListener('click', () => setDepth(button.dataset.depth)));
  document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => {
    stopSpeech();
    $(button.dataset.close).close();
  }));
  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
        stopSpeech();
        dialog.close();
      }
    });
  });
  folioTarget.addEventListener('click', () => {
    if (document.body.dataset.state === 'torn') archivePaper(true);
  });
  document.addEventListener('keydown', (event) => {
    if (!state.journeyMode || document.querySelector('dialog[open]') || !canEdit()) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); journeyNext(); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); journeyPrev(); }
  });
  bindTearDrag();
  bindPaperDrag();
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (canEdit()) syncPaperGeometry(); }, 140);
  });
}

function finishLoading() {
  const loader = $('pageLoader');
  if (!loader || loader.classList.contains('is-hidden')) return;
  loader.classList.add('is-hidden');
  document.body.classList.remove('is-loading');
  $('app').setAttribute('aria-busy', 'false');
  setTimeout(() => loader.remove(), reducedMotion ? 0 : 460);
}

restore();
applyLocale();
renderAll();
bindEvents();
initMasterControls();
initV4Controls();
initMobileControls();
initExperienceTiles();
setState('ready');
resetPaperRoll();
renderSourceIndex();
persist();
requestAnimationFrame(() => {
  syncPaperGeometry();
  setTimeout(finishLoading, reducedMotion ? 80 : 720);
});
setTimeout(finishLoading, 2800);

// A small integration surface for future Urdu voice narration and conversational journey guides.
window.SEERAH_PRESS = {
  version: DATA.version,
  getState: () => ({
    locale: state.locale,
    direction: DATA.locales[state.locale].dir,
    selectedId: state.selectedId,
    phase: state.phase,
    trait: state.trait,
    thread: state.thread,
    person: state.person,
    quran: state.quran,
    depth: state.depth,
    collected: [...state.collected],
    comfort:state.comfort,
    journeyMode: state.journeyMode,
    position: getIncident().number,
    total: DATA.incidents.length
  }),
  startJourney,
  exitJourney,
  next: journeyNext,
  previous: journeyPrev,
  openStory,
  openBooth,
  closeBooth,
  openTimeline,
  openCompanionLens:v4OpenLens,
  startThread:startV4Thread,
  getTimelineState: () => ({ filter: timelineState.filter, person: timelineState.person, count: filteredTimelineMilestones().length }),
  setLocale,
  speakCurrent: () => speakIncident(state.selectedId),
  stopSpeech,
  getBoothState: () => ({
    open: boothState.open,
    pathId: boothState.pathId,
    position: boothState.index + 1,
    currentId: boothState.currentId,
    receiver: boothState.receiver,
    stops: [...boothState.stops],
    threadMode:boothState.threadMode,threadTrail:boothState.threadTrail.map(e=>({...e})),threadIndex:boothState.threadIndex,
    speaking: boothState.speaking,
    paused: boothState.paused
  }),
  setVoiceGuideHandler: (handler) => { voiceGuideHandler = typeof handler === 'function' ? handler : null; },
  data: DATA
};
