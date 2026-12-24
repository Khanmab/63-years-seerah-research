# 63 Years · Sīrah Press — English public pilot (V4.2 responsive)
 
Source baseline: Khanmab/63-years-seerah-research, V4 English integration commit 17188d34b12b0ee005c367cfd655b1b8e3861979.
 
This hosted static pilot keeps the Press, life timeline, Story Booth, Companion Lens and source ledger. It is an English-only educational experience, not a scholar-approved biography. All research qualifications and source locators are retained. Research inquiries are not established historical facts. It uses the device's English browser voice, not custom audio. Urdu and other languages are deferred. Saved progress is local to the browser; an offline file or another origin has separate storage.

V4.1 release changes: public-pilot framing, explicit statement on uncertainty, noindex while review continues, clearer English labels, narration failure feedback, and the selected-story toolbar moved above the printer to prevent overlap. No underlying research data changes. No payment, user database, audio API keys or custom narrator. No changes to the existing KhanKaGyan production website.

Run `python tests/validate.py` and `node tests/dom-smoke.cjs`; the static build output is dist/. The validator uses the pinned byte hash of the V4 research data. The mock DOM tests are separate from real-browser checks.

Desktop real-browser QA: life timeline rendered 30 milestones, Companion Lens showed linked stages, Story Booth advanced from stop 1 to 2, printing/tearing/collecting succeeded and the saved memory remained after reload. The obstructed selected-story control was corrected and opened its dossier successfully. Actual audio output, mobile devices and full assistive-technology QA are not verified. Scholarly editorial review remains open.

V4.2 responsive changes: sticky five-item navigation and expandable menu, native story selection and collapsible filters, compact review notice, responsive printer height, in-place touch-friendly tear/save action, mobile timeline filters and console-first Story Booth. Desktop design and drag workflow retained; saved-progress storage key and research data hash unchanged. Browser checks: 320/390/768px iframe viewports with no horizontal document overflow, 390px printed/tore/saved a story and opened timeline, booth and people; desktop 1348px content viewport without horizontal overflow. Browser voice quality and actual iOS Safari device behavior remain unverified.
