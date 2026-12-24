# Sīrah Press — English V4 integration review

24 December 2026 • Owner-review prototype, not a production publication.

## Open it
- Download **Seerah-Press-English-V4.html** and open it locally in a desktop browser; no server is required.
- Or extract **Seerah-Press-English-V4-Site.zip** and open index.html (the ZIP contains the complete static site).
- The complete editable source is in site/. The original StepFun V2.2 download is preserved separately in ../stepfun-v2-2-navigation/.

## What changed from V3.1
- Existing Press, 30-milestone Life Timeline and Story Booth retained. The new four-step guide responds to print/tear/save states; contextual help and glossary simplify navigation.
- Comfort mode increases text and contrast and lowers browser narration rate. Its preference is stored locally.
- Follow the Thread lets the visitor choose the next related card at each stop, with explicit title and reason, previous/next, local route persistence and a route-specific journey ticket. Branches draw only from the 62 main milestone and detail cards; all 106 nested entries remain independently readable, printable and dialable. Routes are educational selections, not historical sequences or proof of listening.
- Companion Lens synchronizes the Prophet's life milestones with the selected companion, family member or other historical person. Linked-only/all-30 views, candidate relationship stages, source-linked detail and guided listening to linked milestones. First meeting and exact age are not inferred. The 78 profiles are not all companions.
- Separate V4 local-storage key; V3.1 and earlier states are imported without overwriting their saved files or local storage keys.
- No audio provider, paid API, new narrator, Urdu translation or hosting is integrated; existing browser speech is the interim playback.

## Unchanged evidence base
The V3.1 data.js is byte-identical, preserving 168 cards (30 milestones, 32 detailed accounts, 106 nested items: 98 candidate accounts and 8 source-critical inquiries), 8 layers, 78 people, 152 relationship stages, 83 typed Qur'anic candidates, 667 source locator records, 104 Yasir Qadhi lecture-index records and 210 source-only undated shelf records. The underlying master research is pinned at 782bdb36acf1aedca27ad0fd0acf91c76dbda002. All editorial and scholar-review limitations remain; lecture audio is not newly verified. No historical claim has been newly certified.

## Verification
- 16/16 script/state smoke groups passed in a mocked DOM with mocked speech, including all 168 story/dial targets, 30 chronology milestones, all 78 people and 152 stages, source coverage, saved-state migration, print flow, comfort mode and branching navigation.
- Static validation passed for unchanged research bytes, counts, unique DOM IDs and local asset references.
- Standalone files and ZIP assets were checked byte-for-byte, including ZIP CRC.
- Real browser layout, accessibility and actual-speech checks have not been completed on V4; review the preview on desktop and a real phone before production.
- Run python tests/validate.py, node tests/dom-smoke.cjs and python pack.py. The validator and integrate.py require the adjacent original V3.1 source folder. integrate.py uses the V3.1 source plus site/v4-ui.js and site/v4.css to regenerate the core files.

## Next release gates
1. Owner usability review of the four connected experiences, specifically the guided flow and Companion Lens.
2. Scholar review of flagged source material, chronological qualifications and language.
3. Human listening review of an approved English narrator, and separate professionally reviewed Urdu localization/narration. No voice clone or audio keys are included.
4. Test on real desktop/mobile browsers, keyboard and assistive technology; only then consider integration into the live 63 Years section. No payment or StepFun usage is needed for this build.
