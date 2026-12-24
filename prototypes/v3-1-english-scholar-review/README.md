# Sīrah Press — English V3.1 scholar-review edition

Three experiences (Life Timeline, Story Booth, Memory Press) now share the pinned Master Seerah Knowledge Base V1.0 at commit `782bdb36acf1aedca27ad0fd0acf91c76dbda002`. This is a **working English editorial-review prototype**, not a certified biography or production deployment.

## Open the edition

- [Standalone offline HTML](Seerah-Press-English-V3.1.html) — download raw, then open locally in your browser.
- [Static site ZIP](Seerah-Press-English-V3.1-Site.zip) — extract all five files, then open index.html or serve the folder.
- [Editable site source](site/) — index, CSS, data, shared research UI and original press/booth application extended.
- [Original StepFun Story Booth + Timeline archive](../stepfun-story-booth-timeline/README.md) — exact supplied HTML and ZIP, preserved byte for byte.
- [Previous English V3 edition](../v3-english-master/README.md) — unchanged.
- [Master research](../../research/master-timeline-v1/README.md).

## What changed

| Experience | V3.1 integration |
|---|---|
| Timeline | 30 stable M01–M30 milestones, seven research eras, eight layer filters, person and text search, clear epoch/age labels, linked memory, listening, printing and evidence actions. Two pre-birth milestones have no lifetime age. Era jump buttons replace overlapping age dots. |
| Memory Press | 30 milestone receipts, 32 revised detailed memories and 106 scholar-review entries; choose any group or all 168; three reading depths, print/tear/keep and old saved-folio ID migration. Layer and character filters; all cards open the parent research dossier. |
| Story Booth | 19 guided routes (chronological, ten character, seven research-layer paths and the new all-106 research journey), 168 title/dial targets, voice speed, repeat, resume, saved ticket, on-demand people routes, transcript, evidence and printer links. Browser speech synthesis is an existing client feature; there is no natural-language conversation, recorded narration, or AI microphone service in this edition. |
| Shared research | 106 nested entries (98 candidates and 8 research-only), 78 people profiles, 152 broad relationship stages, 83 typed Quran candidates, all 667 research source locators (including 210 shelf-only rows), 104 Yasir Qadhi lecture records with attributed observations, exact text anchor counts and review boundaries. |

The 30 milestone scripts and 32 detailed scripts are concise new English editorial drafts. Existing memory IDs and number values remain unchanged: master milestones 001–030, detailed memories 031–062, new nested cards 063–168. Previous folios migrate by stable ID; the old localStorage record is not deleted. Their reviewed Sealed Nectar edition-page locators, earlier audit findings and lecture IDs are linked. Quran cards use milestone-level candidate associations, not definitive occasions of revelation for individual memories. First-meeting ages/dates are unknown unless independently verified; typed relationship stages are not encounter dates. No human portraits, sacred depictions, invented historical dialogue or tactical reenactments are added. All 106 nested cards are now readable, narrated and printable, each with an explicit “Contact a scholar for review” label, entry-specific source IDs, a parent-period qualification and a review question. The 98 candidates are cautious draft accounts; the 8 research-only records are separately labelled source-critical inquiries, not asserted disputed narratives. No claim that they have been authenticated. Parent-level Quran candidates are explicitly marked as such and are not additional incident-specific links.

**Research integration is not scholarly approval.** The complete master register is discoverable via sources, people, entries and Quran views. The source register contains metadata/attributed notes rather than raw copyrighted book or full lecture transcripts. A lecture record does not prove authenticity of its claims. Exact traditional and CE dates remain qualified. The 104 lectures were previously text-reviewed/indexed; source audio verification remains zero. Additional primary-source/qualified editor review is required before production. Urdu is intentionally disabled.

## Build and review

Run from this folder (Python 3, Node; lxml for validation/harness):

```sh
python build_data.py ../../research/master-timeline-v1 ../../research/yasir-qadhi-full-series/lecture-evidence-register.json ../../reviews/v2.1/incident-audit.json
python tests/validate.py
node --check site/app.js
node --check site/master-ui.js
node tests/dom-smoke.cjs
python pack.py
```

The generated data uses the pin and the three English copy TSVs. The archived StepFun data JSON in source/ is only a template/input and contains the previous draft localization fields. The active edition exposes English only. The included data file is the exact generated output. To use a newer master revision, resolve provenance and rerun the tests; do not silently update the pin.

## Validation record

See [test log](tests/dom-smoke.log) and [data validator](tests/validate.py). Twelve script/state smoke groups cover all cards, 30 milestones and eight filters, all 78 profiles, ledger counts/search, guide playback state with mocked speech, all dial targets, receipt printing/tearing/storage, master journey and saved-state reload. Package parity checked. JavaScript syntax checks pass. **No real Chromium visual/mobile inspection, native audible voice-quality test or independent accessibility certification was possible in the current isolated runtime.** The test harness uses a lightweight in-memory DOM and mocked speech interface; actual desktop/mobile visual layout, browser speech voices, drag gesture/animation and accessibility still require acceptance testing. No production site or existing repository research source was altered.
