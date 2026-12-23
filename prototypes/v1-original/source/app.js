'use strict';

const DATA = window.SEERAH_DATA;
const $ = (id) => document.getElementById(id);
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const state = {
  selectedId: DATA.incidents[0].id,
  chapter: DATA.incidents[0].chapter,
  trait: 'all',
  depth: 'story',
  collected: [],
  sound: false,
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

function getIncident(id = state.selectedId) {
  return DATA.incidents.find((incident) => incident.id === id) || DATA.incidents[0];
}

function getChapter(id) {
  return DATA.chapters.find((chapter) => chapter.id === id) || DATA.chapters[0];
}

function getTrait(id) {
  return DATA.traits[id] || null;
}

function incidentTraits(incident) {
  return incident.traits.map((id) => getTrait(id)).filter(Boolean);
}

function filteredIncidents() {
  return DATA.incidents.filter((incident) => {
    const chapterMatch = state.chapter === 'all' || incident.chapter === state.chapter;
    const traitMatch = state.trait === 'all' || incident.traits.includes(state.trait);
    return chapterMatch && traitMatch;
  });
}

function readStorage() {
  try {
    const raw = localStorage.getItem(DATA.storageKey);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function persist() {
  try {
    localStorage.setItem(DATA.storageKey, JSON.stringify({
      selectedId: state.selectedId,
      chapter: state.chapter,
      trait: state.trait,
      depth: state.depth,
      collected: state.collected,
      sound: state.sound
    }));
    return true;
  } catch (_) {
    return false;
  }
}

function restore() {
  const saved = readStorage();
  if (!saved || typeof saved !== 'object') return;
  if (DATA.incidents.some((incident) => incident.id === saved.selectedId)) state.selectedId = saved.selectedId;
  if (saved.chapter === 'all' || DATA.chapters.some((chapter) => chapter.id === saved.chapter)) state.chapter = saved.chapter;
  if (saved.trait === 'all' || DATA.traits[saved.trait]) state.trait = saved.trait;
  if (DATA.depths[saved.depth]) state.depth = saved.depth;
  if (Array.isArray(saved.collected)) {
    state.collected = [...new Set(saved.collected.filter((id) => DATA.incidents.some((incident) => incident.id === id)))];
  }
  state.sound = Boolean(saved.sound);
  const list = filteredIncidents();
  if (list.length && !list.some((incident) => incident.id === state.selectedId)) state.selectedId = list[0].id;
}

function renderChapterRibbon() {
  const ribbon = $('chapterRibbon');
  ribbon.innerHTML = '';
  for (const chapter of DATA.chapters) {
    const incidents = DATA.incidents.filter((incident) => incident.chapter === chapter.id);
    const kept = incidents.filter((incident) => state.collected.includes(incident.id)).length;
    const complete = kept === incidents.length;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chapter-btn' + (complete ? ' is-complete' : '');
    button.dataset.chapter = chapter.id;
    button.setAttribute('aria-pressed', String(state.chapter === chapter.id));
    button.setAttribute('aria-label', `${chapter.label}, ${chapter.range}. ${kept} of ${incidents.length} memories kept.`);

    const node = document.createElement('span');
    node.className = 'chapter-node';
    node.textContent = chapter.number;
    const copy = document.createElement('span');
    copy.className = 'chapter-copy';
    const strong = document.createElement('strong');
    strong.textContent = chapter.label;
    const small = document.createElement('small');
    small.textContent = `${chapter.range} · ${kept}/${incidents.length}`;
    copy.append(strong, small);
    button.append(node, copy);
    button.addEventListener('click', () => selectChapter(chapter.id));
    ribbon.appendChild(button);
  }
}

function renderTraitFilters() {
  const container = $('traitFilters');
  container.innerHTML = '';
  const all = document.createElement('button');
  all.type = 'button';
  all.className = 'trait-btn';
  all.dataset.trait = 'all';
  all.style.setProperty('--trait', '#263F36');
  all.textContent = 'All';
  all.setAttribute('aria-pressed', String(state.trait === 'all'));
  all.addEventListener('click', () => selectTrait('all'));
  container.appendChild(all);

  for (const [id, trait] of Object.entries(DATA.traits)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'trait-btn';
    button.dataset.trait = id;
    button.style.setProperty('--trait', trait.color);
    button.textContent = trait.label;
    button.setAttribute('aria-pressed', String(state.trait === id));
    button.addEventListener('click', () => selectTrait(id));
    container.appendChild(button);
  }

  const note = $('traitNote');
  if (state.trait === 'all') {
    note.textContent = 'The whole journey, in chronological order.';
  } else {
    const trait = getTrait(state.trait);
    note.textContent = `${trait.arabic} · ${trait.translit} — ${trait.note}`;
  }
}

function renderMemoryList() {
  const list = $('memoryList');
  list.innerHTML = '';
  const incidents = filteredIncidents();
  $('memoryCount').textContent = `${incidents.length} ${incidents.length === 1 ? 'memory' : 'memories'}`;

  if (!incidents.length) {
    const empty = document.createElement('div');
    empty.className = 'memory-empty';
    empty.innerHTML = '<strong>No memory in this chapter.</strong><span>Choose another chapter or return to the whole journey.</span>';
    list.appendChild(empty);
    return;
  }

  for (const incident of incidents) {
    const kept = state.collected.includes(incident.id);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'memory-item' + (kept ? ' is-kept' : '');
    button.dataset.incident = incident.id;
    button.setAttribute('aria-pressed', String(incident.id === state.selectedId));
    button.setAttribute('aria-label', `${incident.title}, ${incident.date}${kept ? ', kept in folio' : ''}`);

    const number = document.createElement('span');
    number.className = 'memory-number';
    number.textContent = String(incident.number).padStart(2, '0');
    const copy = document.createElement('span');
    copy.className = 'memory-copy';
    const strong = document.createElement('strong');
    strong.textContent = incident.shortTitle;
    const small = document.createElement('small');
    small.textContent = incident.date;
    copy.append(strong, small);
    const mark = document.createElement('span');
    mark.className = 'memory-mark';
    mark.textContent = '✓';
    mark.setAttribute('aria-hidden', 'true');
    button.append(number, copy, mark);
    button.addEventListener('click', () => selectIncident(incident.id));
    list.appendChild(button);
  }
}

function renderMachine() {
  const incident = getIncident();
  const chapter = getChapter(incident.chapter);
  const traits = incidentTraits(incident);
  $('displayMemory').textContent = `MEMORY ${String(incident.number).padStart(2, '0')} / ${DATA.incidents.length}`;
  $('displayEra').textContent = `${chapter.label} · ${chapter.range}`;
  $('displayTitle').textContent = incident.title;
  $('displayPlace').textContent = `${incident.place} · ${incident.date}`;
  $('displayTrait').textContent = traits.map((trait) => trait.label).join(' · ');
  $('displayArabic').textContent = incident.arabic;
  document.querySelectorAll('.depth-options button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.depth === state.depth));
  });
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function addReceiptSection(parent, label, text, extraClass = '') {
  if (!text) return;
  const section = makeElement('section', `receipt-section ${extraClass}`.trim());
  section.append(makeElement('h3', '', label), makeElement('p', '', text));
  parent.appendChild(section);
}

function renderReceipt() {
  const incident = getIncident();
  const chapter = getChapter(incident.chapter);
  const depth = DATA.depths[state.depth];
  proofPaper.innerHTML = '';
  proofPaper.dataset.depth = state.depth;
  proofPaper.setAttribute('aria-label', `Printed memory: ${incident.title}`);

  for (const position of ['tl', 'tr', 'bl', 'br']) {
    const mark = makeElement('i', `receipt-reg reg-${position}`);
    mark.setAttribute('aria-hidden', 'true');
    proofPaper.appendChild(mark);
  }

  const top = makeElement('div', 'receipt-top');
  top.append(makeElement('span', '', 'SĪRAH PRESS · MEMORY RECEIPT'), makeElement('span', '', `NO. ${String(incident.number).padStart(3, '0')}`));
  proofPaper.appendChild(top);
  proofPaper.appendChild(makeElement('div', 'receipt-era', `${chapter.label} · ${chapter.range}`));
  proofPaper.appendChild(makeElement('h2', '', incident.title));
  proofPaper.appendChild(makeElement('div', 'receipt-place', `${incident.place} · ${incident.date}`));
  proofPaper.appendChild(makeElement('div', 'receipt-arabic', incident.arabic));
  proofPaper.appendChild(makeElement('div', 'receipt-translit', incident.translit));
  proofPaper.appendChild(makeElement('div', 'receipt-rule'));

  addReceiptSection(proofPaper, 'The moment', incident.spark, 'is-spark');
  if (depth.sections.includes('story')) addReceiptSection(proofPaper, 'What happened', incident.story);
  if (depth.sections.includes('context')) addReceiptSection(proofPaper, 'Why it matters', incident.context);
  if (depth.sections.includes('lesson')) addReceiptSection(proofPaper, 'The lesson', incident.lesson);

  if (depth.sections.includes('trait')) {
    const trait = makeElement('div', 'receipt-trait');
    trait.append(makeElement('span', '', 'Character thread'), makeElement('strong', '', incident.traitText));
    proofPaper.appendChild(trait);
  }

  const quran = makeElement('div', 'receipt-quran');
  quran.append(makeElement('span', '', 'Qur’anic echo'), makeElement('strong', '', incident.quran.ref), makeElement('p', '', incident.quran.theme));
  proofPaper.appendChild(quran);

  if (depth.sections.includes('question')) {
    proofPaper.appendChild(makeElement('div', 'receipt-question', incident.question));
  }

  const storyButton = makeElement('button', 'receipt-story-btn', 'Open the full story ↗');
  storyButton.type = 'button';
  storyButton.addEventListener('click', () => openStory(incident.id));
  proofPaper.appendChild(storyButton);

  const footer = makeElement('div', 'receipt-footer');
  footer.append(makeElement('span', '', incident.source), makeElement('span', 'receipt-barcode'), makeElement('span', '', `${String(incident.number).padStart(2, '0')} / ${DATA.incidents.length}`));
  proofPaper.appendChild(footer);

  syncPaperGeometry();
}

function syncPaperGeometry() {
  const receiptHeight = Math.max(410, proofPaper.offsetHeight);
  paperRoll.style.height = `${receiptHeight}px`;
  paperAnchor.style.height = `${receiptHeight + 38}px`;
  const minimum = window.innerWidth <= 620 ? 1030 : 970;
  const needed = paperAnchor.offsetTop + paperAnchor.offsetHeight + 74;
  machineZone.style.height = `${Math.max(minimum, needed)}px`;
}

function renderFolio() {
  const list = $('folioList');
  list.innerHTML = '';
  $('folioCount').textContent = String(state.collected.length);
  $('folioEmpty').hidden = state.collected.length > 0;
  $('folioProgressText').textContent = `${state.collected.length} of ${DATA.incidents.length} memories`;

  for (const id of state.collected) {
    const incident = getIncident(id);
    const traits = incidentTraits(incident);
    const button = makeElement('button', 'folio-slip');
    button.type = 'button';
    button.setAttribute('aria-label', `Open kept memory: ${incident.title}`);
    const top = makeElement('span', 'slip-top');
    top.append(makeElement('span', '', `MEMORY ${String(incident.number).padStart(2, '0')}`), makeElement('span', '', 'KEPT'));
    const title = makeElement('span', 'slip-title', incident.title);
    const meta = makeElement('span', 'slip-meta', `${incident.place} · ${incident.date}`);
    const trait = makeElement('span', 'slip-trait', traits.map((item) => item.label).join(' · '));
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
    button.setAttribute('aria-label', `${trait.label}: ${count} kept ${count === 1 ? 'memory' : 'memories'}. Filter journey by this trait.`);
    button.append(makeElement('span', 'stamp-arabic', trait.arabic), makeElement('span', 'stamp-label', trait.label), makeElement('span', 'stamp-count', String(count)));
    button.addEventListener('click', () => selectTrait(id));
    container.appendChild(button);
  }
}

function updateProgress() {
  const count = state.collected.length;
  const total = DATA.incidents.length;
  $('progressCount').textContent = String(count);
  $('journeyProgress').style.setProperty('--progress', `${(count / total) * 360}deg`);
  $('journeyProgress').setAttribute('aria-label', `${count} of ${total} memories kept`);
}

function renderAll() {
  renderChapterRibbon();
  renderTraitFilters();
  renderMemoryList();
  renderMachine();
  renderReceipt();
  renderFolio();
  renderTraitStamps();
  updateProgress();
}

function isLocked() {
  return ['printing', 'torn', 'dragging'].includes(document.body.dataset.state);
}

function canEdit() {
  return ['ready', 'waiting', 'collected'].includes(document.body.dataset.state) && !tearStart && !paperDrag;
}

function selectChapter(id) {
  if (isLocked()) return;
  state.chapter = id;
  let list = filteredIncidents();
  if (!list.length && state.trait !== 'all') {
    state.trait = 'all';
    list = filteredIncidents();
    showToast('No matching character memory in this chapter. Showing the full chapter.');
  }
  if (list.length && !list.some((incident) => incident.id === state.selectedId)) state.selectedId = list[0].id;
  resetPaperRoll();
  setState('ready');
  renderAll();
  persist();
}

function selectTrait(id) {
  if (isLocked()) return;
  state.trait = id;
  state.chapter = 'all';
  const list = filteredIncidents();
  if (list.length && !list.some((incident) => incident.id === state.selectedId)) state.selectedId = list[0].id;
  resetPaperRoll();
  setState('ready');
  renderAll();
  persist();
  if (id !== 'all') {
    const trait = getTrait(id);
    showToast(`${trait.label} lens · ${list.length} ${list.length === 1 ? 'memory' : 'memories'} found.`);
  }
}

function selectIncident(id) {
  if (isLocked() || !DATA.incidents.some((incident) => incident.id === id)) return;
  state.selectedId = id;
  resetPaperRoll();
  setState('ready');
  renderMemoryList();
  renderMachine();
  renderReceipt();
  persist();
  playSound('click');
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
  const list = filteredIncidents();
  if (!list.length) return;
  const currentIndex = list.findIndex((incident) => incident.id === state.selectedId);
  const next = list[(currentIndex + 1) % list.length];
  selectIncident(next.id);
  const active = document.querySelector(`.memory-item[data-incident="${next.id}"]`);
  if (active) active.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
}

function setState(next) {
  document.body.dataset.state = next;
  const labels = {
    ready: 'Ready',
    printing: 'Printing',
    waiting: 'Memory ready',
    torn: 'Receipt torn',
    dragging: 'Release to keep',
    collected: 'Memory kept'
  };
  const buttonLabels = {
    ready: 'Print this memory',
    printing: 'Cancel print',
    waiting: 'Tear the receipt',
    torn: 'Place in folio',
    dragging: 'Drop into folio',
    collected: 'Print again'
  };
  const buttonHints = {
    ready: 'TURN THE PRESS',
    printing: 'PRINTING',
    waiting: 'TEAR THE PAPER',
    torn: 'KEEP THE MEMORY',
    dragging: 'ALMOST HOME',
    collected: 'PRINT AGAIN'
  };
  const hints = {
    ready: 'Choose a depth, then print the story.',
    printing: 'The press is working. You can cancel at any time.',
    waiting: 'Drag the perforation right—or use the button—to tear.',
    torn: 'Place the receipt in your keepsake folio.',
    dragging: 'Release over the folio to keep this memory.',
    collected: 'The lesson is safe in your folio.'
  };
  $('displayState').textContent = labels[next] || labels.ready;
  $('printBtnText').textContent = buttonLabels[next] || buttonLabels.ready;
  $('printBtnHint').textContent = buttonHints[next] || buttonHints.ready;
  $('actionHint').textContent = hints[next] || hints.ready;
  refreshControls();
}

function refreshControls() {
  const locked = isLocked() || Boolean(tearStart) || Boolean(paperDrag);
  document.querySelectorAll('.chapter-btn, .trait-btn, .memory-item, .depth-options button, .next-memory, .trait-stamp').forEach((element) => {
    element.disabled = locked;
  });
  $('clearFolioBtn').disabled = locked || state.collected.length === 0;
}

function clearPaperPosition() {
  for (const property of ['left', 'top', 'width', 'transform', 'opacity', 'transition', 'visibility']) {
    paperRoll.style.removeProperty(property);
  }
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
  requestAnimationFrame(() => {
    paperFeed.style.transition = '';
  });
  $('tearGripText').textContent = 'Hold the perforation · drag right to tear';
  syncPaperGeometry();
  refreshControls();
}

function startPrint() {
  const current = document.body.dataset.state;
  if (current === 'printing') {
    cancelPrint();
    return;
  }
  if (current === 'waiting') {
    completeTear();
    return;
  }
  if (current === 'torn' || current === 'dragging') {
    archivePaper(true);
    return;
  }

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
      $('tearGripText').textContent = 'Ready · drag right to tear';
      if (window.innerWidth <= 900) {
        machineZone.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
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
  showToast('Print cancelled. This memory was not added to your folio.');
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
  Object.assign(tearStrip.style, {
    left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`,
    transform: 'none', visibility: 'visible'
  });
  document.body.appendChild(tearStrip);
  if (reducedMotion) {
    tearStrip.style.opacity = '0';
    return;
  }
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
  paperRoll.style.transition = 'none';
  paperRoll.style.transform = 'none';
  paperRoll.classList.add('is-torn', 'floating-paper');
  paperRoll.tabIndex = 0;
  Object.assign(paperRoll.style, {
    left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, transform: 'none'
  });
  document.body.appendChild(paperRoll);
  detachStrip();
  spawnTearFibers(12, true);
  paperAnchor.classList.remove('is-tearing');
  setState('torn');
  $('tearGripText').textContent = 'Place in folio';
  showToast('Receipt torn. Place it in your keepsake folio.');
  if (window.innerWidth <= 900) {
    setTimeout(() => folioTarget.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' }), 180);
  }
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
  if (ensureVisible) {
    const rect = folioTarget.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) {
      folioTarget.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
      setTimeout(() => archivePaper(false), reducedMotion ? 0 : 320);
      return;
    }
  }
  if (state.collected.length >= DATA.incidents.length) {
    springPaperHome();
    showToast('Every memory is already in your folio.');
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
    if (alreadyKept) showToast('This memory is already safe in your folio.');
    else showToast(`Memory kept. ${state.collected.length} of ${DATA.incidents.length} carried.`);
    haptic(18);
  };

  if (reducedMotion) {
    finish();
    return;
  }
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
    if (completed) {
      completeTear();
      return;
    }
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
    if (document.body.dataset.state !== 'torn' || event.target.closest('button')) return;
    const rect = paperRoll.getBoundingClientRect();
    paperRoll.getAnimations().forEach((animation) => animation.cancel());
    paperDrag = {
      x: event.clientX, y: event.clientY, left: rect.left, top: rect.top,
      lastX: event.clientX, lastY: event.clientY, lastTime: performance.now(), velocityX: 0, tilt: 0
    };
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
      showToast('Not yet in the folio. Try dragging it again.');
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
  $('soundBtn').setAttribute('aria-label', state.sound ? 'Turn sound off' : 'Turn sound on');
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

function showToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

function addStorySection(parent, label, text, extraClass = '') {
  if (!text) return;
  const section = makeElement('section', `story-section ${extraClass}`.trim());
  section.append(makeElement('h3', '', label), makeElement('p', '', text));
  parent.appendChild(section);
}

function openStory(id) {
  const incident = getIncident(id);
  currentStoryId = incident.id;
  const chapter = getChapter(incident.chapter);
  $('storyKicker').textContent = `MEMORY ${String(incident.number).padStart(2, '0')} · ${chapter.label}`;
  $('storyTitle').textContent = incident.title;
  $('storyMeta').textContent = `${incident.place} · ${incident.date}`;
  const body = $('storyBody');
  body.innerHTML = '';
  const arabic = makeElement('div', 'story-arabic');
  arabic.append(makeElement('strong', '', incident.arabic), makeElement('span', '', incident.translit));
  body.appendChild(arabic);
  addStorySection(body, 'The moment', incident.spark, 'is-spark');
  addStorySection(body, 'What happened', incident.story);
  addStorySection(body, 'Why it matters', incident.context);
  addStorySection(body, 'The lesson', incident.lesson);
  addStorySection(body, 'Character thread', incident.traitText);
  const quran = makeElement('section', 'story-section story-quran');
  quran.append(makeElement('h3', '', 'Qur’anic echo'), makeElement('strong', '', incident.quran.ref), makeElement('p', '', incident.quran.theme));
  body.appendChild(quran);
  addStorySection(body, 'A question to carry', incident.question, 'story-question');
  body.appendChild(makeElement('div', 'story-source', incident.source));
  $('storyRemoveBtn').hidden = !state.collected.includes(incident.id);
  $('storyDialog').showModal();
}

function closeStoryAndPrint() {
  if (!currentStoryId) return;
  const id = currentStoryId;
  $('storyDialog').close();
  if (isLocked()) return;
  state.selectedId = id;
  state.chapter = 'all';
  state.trait = 'all';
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
  showToast('Memory removed from your folio.');
}

function clearFolio() {
  if (!state.collected.length || isLocked()) return;
  if (!window.confirm('Clear every kept memory from this browser?')) return;
  state.collected = [];
  persist();
  renderFolio();
  renderMemoryList();
  renderChapterRibbon();
  renderTraitStamps();
  updateProgress();
  showToast('Your folio has been reset.');
}

function renderSourceIndex() {
  const container = $('sourceIndex');
  container.innerHTML = '';
  for (const incident of DATA.incidents) {
    const row = makeElement('div', 'source-index-row');
    row.append(makeElement('span', '', String(incident.number).padStart(2, '0')), makeElement('strong', '', incident.shortTitle), makeElement('span', '', incident.source.replace('The Sealed Nectar · ', '')));
    container.appendChild(row);
  }
}

function bindEvents() {
  $('printBtn').addEventListener('click', startPrint);
  $('nextMemoryBtn').addEventListener('click', nextMemory);
  $('soundBtn').addEventListener('click', toggleSound);
  $('helpBtn').addEventListener('click', () => $('helpDialog').showModal());
  $('sourcesBtn').addEventListener('click', () => $('sourcesDialog').showModal());
  $('footerSourcesBtn').addEventListener('click', () => $('sourcesDialog').showModal());
  $('clearFolioBtn').addEventListener('click', clearFolio);
  $('storyPrintBtn').addEventListener('click', closeStoryAndPrint);
  $('storyRemoveBtn').addEventListener('click', removeCurrentStory);
  document.querySelectorAll('.depth-options button').forEach((button) => {
    button.addEventListener('click', () => setDepth(button.dataset.depth));
  });
  document.querySelectorAll('[data-close]').forEach((button) => {
    button.addEventListener('click', () => $(button.dataset.close).close());
  });
  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });
  folioTarget.addEventListener('click', () => {
    if (document.body.dataset.state === 'torn') archivePaper(true);
  });
  bindTearDrag();
  bindPaperDrag();
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (canEdit()) syncPaperGeometry();
    }, 140);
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
renderAll();
updateSoundUI();
bindEvents();
setState('ready');
resetPaperRoll();
renderSourceIndex();
requestAnimationFrame(() => {
  syncPaperGeometry();
  setTimeout(finishLoading, reducedMotion ? 80 : 720);
});
setTimeout(finishLoading, 2800);
