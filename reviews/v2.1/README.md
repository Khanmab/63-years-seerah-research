# Sīrah Press V2.1 — editorial acceptance review and implementation handoff

Status: **content review completed across the 32 current memories; correction package prepared; not scholarly release clearance**. V1.0 and V2.0 are immutable snapshots. No source prototype was modified, deployed or sent to StepFun.

## Evidence summary

| Scope | Reviewed |
|---|---:|
| Original/expanded assets | 12 files, matching Git blob SHA against exact local bytes |
| English memory record narratives and evidence metadata | 32/32 |
| Sealed Nectar topical page locators | 32/32 checked against the supplied 324-page PDF text; not a claim-by-claim hadith authentication |
| Memories requiring revisions | 22 |
| Memories retained with source qualifications | 10 |
| Quran relationships reviewed | 63/63 |
| Proposed Quran explanatory corrections | 29 |
| Proposed relationship-type changes (subset) | 17 |
| Exact-first-ayah link proposals | 63 |
| Yasir Qadhi archived transcript catalog | 104/104 (all transcript SHA-256 hashes matched) |
| Lecture numbers associated topically with current memories | 78 |
| Distinct lectures with inspected passages for current memories | 39 |
| Precise transcript character locators for current memories | 61 |
| Additional candidate submemories | 5 (passages in 6 lectures, 5 beyond the 39) |

The review reads the current English narratives against source passages and distinguishes historical accounts, interpretive links, and educational reflections. It is not a full audiobook verification, a new complete tafsir extraction or an independent determination of hadith authenticity. Remaining lectures are indexed by title, not read in full. The chapter-specific review is sufficient to prepare a V2.1 editorial revision; every record remains subject to qualified review. No timestamps are invented. Character offsets are zero-based Unicode character offsets in each archived transcript body, tied to the SHA-256. The public repo contains only bibliographic metadata, original editorial notes, links and original paraphrased directions, not third-party transcripts or source books. The underlying transcript contains transcription errors. For example, lecture 101 appears to state a wrong Az-Zumar ayah number; use canonical 39:30.

## Files

- [incident-audit.json](incident-audit.json): all 32 incident records; source page anchor, topic-level related lectures, inspected passage locators, review decision and recommended content direction.
- [quran-connection-audit.json](quran-connection-audit.json): each of 63 existing links; existing/proposed relationship, retained range, exact first-ayah target, and qualification. The links were constructed from the references; not all were tested live. Only focused references were spot-checked against external tafsir/hadith.
- [yasir-qadhi-lecture-index.json](yasir-qadhi-lecture-index.json): 104 lecture title/ID/hash catalog; distinctly flags actual inspected passages vs catalog-only entries.
- [expansion-candidates.json](expansion-candidates.json): five source-linked opportunities to deepen the existing product, not mandatory new items.

## Highest-impact revisions before translation

1. **Formation and childhood.** Use approximate dates for birth, separate early care and losses, and do not compress Hilf al-Fudul with marriage into a single year.
2. **Abyssinia.** First migration and second migration/audience with the ruler must be distinct submoments. Likewise distinguish the first and second Aqabah pledges.
3. **Qiblah.** Correct Phase V's 622–623 CE label to 622–624 CE (or reassign the 624 CE memory). Keep the accurate 2 AH reference.
4. **Dates.** Mark the exact dates of Isra/Miraj, Khandaq and the slander affair as disputed where applicable. Prefer Hijri anchors and qualified approximate CE conversion. The Sealed Nectar's 619 CE reading for Taif is edition-specific.
5. **Diplomatic sequence.** Preserve the learning sequence Hudaybiyyah → beginning/ongoing correspondence → Khaybar. But remove the categorical claim that all letters preceded Khaybar. Qadhi lecture 71 (character offset 1017) describes a correspondence process beginning after Hudaybiyyah, possibly before Khaybar, and continuing thereafter. He discusses competing Khaybar dating in lecture 68 (offset 15472). Use the reported letter to Heraclius for 3:64 (Sahih al-Bukhari 7).
6. **Quran references.** In particular, distinguish the account of the pledge in 48:18 from the interpretation of later gains; separate 59:8 and 59:9, and classify 3:144 as prior revelation associated with Uhud and subsequently recited following the Prophet's passing. 39:30 concerns mortality, not succession. An-Nasr is related to the closing phase; the supplied edition p. 304 links it to the days of Tashriq. Do not claim it was revealed after the pilgrimage without qualification.
7. **Historical confidence.** Treat the Charter's transmission and specific terms with attribution. Avoid absolute claims about conversion accounts, the emotional states of individuals, universal amnesties, and claims of first-ever institutions. Keep military accounts at high-level historical/ethical context.
8. **Urdu.** Do not translate another unchanged draft: many Urdu strings are present in V2 but each of the 63 Quranic thematic fields lacks Urdu translation. There are still mixed-language strings and direct UI copy not subject to localization. Complete Urdu adaptation and editorial review after English corrections.
9. **Evidence UX.** For every memory, show one explicit Sealed Nectar chapter/page and YQ lecture IDs with source link, clearly marking transcript-only evidence. Add audio-verified timestamp when actually checked. Keep source visible at all depths. Retain actual Arabic text only if from verified, approved source. No invented speeches, human faces or depiction of the Prophet ﷺ.
10. **Testing.** V2 source syntax and data structure were previously checked; StepFun reported browser tests. This review is not independent runtime acceptance; local Chromium executable did not work. Retest all interactions and saved-folio migration in a functioning browser before merging with production.

## External source links (spot checks)

- The Sealed Nectar supplied PDF: https://www.muslim-library.com/dl/books/English_ArRaheeq_AlMakhtum_THE_SEALED_NECTAR.pdf
- Yasir Qadhi Seerah playlist (Memphis Islamic Center): https://www.youtube.com/playlist?list=PLC89682017B43845D
- Transcript dataset (discovery aid only): https://huggingface.co/datasets/rwmasood/transcirpt-seerah-dr-yasir-qadhi
- 3:144 historical context: https://quran.com/3%3A144/tafsirs/en-tafisr-ibn-kathir
- 48:18 pledge: https://quran.com/48%3A18/tafsirs/en-tafisr-ibn-kathir
- 59:8–9: https://quran.com/al-hashr/8-9
- 39:30: https://quran.com/az-zumar/30
- An-Nasr tafsir: https://quran.com/en/110%3A1/tafsirs/en-tafisr-ibn-kathir
- Reported 3:64 in letter to Heraclius: https://sunnah.com/bukhari/1/7

## Implementation order

First make the 22 revisions and 29 Quran explanatory corrections (and all exact-ayah links), add Qadhi source trails to all 32 records, then evaluate the five submemory opportunities. Do not replace the archived builds. Build V2.1 under a new folder with stable incident IDs and retain the print/tear/collect interaction. Source-backed English → native Urdu editorial translation → Urdu audio narration → simplified conversational guide → production integration. No publishing or audio-provider commitment until owner approval and reviewer clearance.
