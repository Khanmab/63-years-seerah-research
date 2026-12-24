# 63 Years — Master Seerah Knowledge Base V1.0

**Research consolidation (23 December 2026), not verified publication copy.** This is the shared data foundation for The Quran Insights, 63 Years, Sīrah Press, future Urdu and voice experiences. It preserves prior research and builds, and does not change production.

## Start here

- [Master timeline — 30 milestones](MASTER-TIMELINE.md): seven eras, two pre-birth context milestones, birth at age zero, and 28 birth-to-passing milestones. Every milestone has nested entries and evidence references.
- [People journeys](PEOPLE-JOURNEYS.md): all 50 original profiles (including relatives who are not classified as companions), plus 28 additional contextual people. 152 relationship-stage entries distinguish family, acceptance, first reported context, migration, service, passing and other contributions.
- [Coverage and editorial status](COVERAGE-AND-REVIEW.md): what is linked to milestones and what remains in undated, thematic, restricted or post-lifetime research shelves.
- [Validation counts](validation-counts.json): reproducible totals.

## Machine-readable files

| File | Role |
|---|---|
| [timeline.json](timeline.json) | Ordered 30 milestone objects, era, approximate age/period labels, place context, layers, nested IDs, people and Qur'an links. |
| [incidents.json](incidents.json) | 106 nested learning entries: 98 candidate contexts, incidents and reflections, 8 expressly research-only entries. Not 106 independently authenticated historical incidents. |
| [people-journeys.json](people-journeys.json) | 78 people, 152 broad relationship-stage records. First meeting fields null unless separately verified; no invented age or date. |
| [layers.json](layers.json) | Exactly eight parallel views: life, family, people, Quran, places, community, conflict/diplomacy, character. |
| [quran-connections.json](quran-connections.json) | 83 typed candidate links: 63 existing V2.1 audit rows + 20 supplemental candidates; overlaps intentional, not 83 verified occasions of revelation. |
| [source-crosswalk.json](source-crosswalk.json) | 667 source-row locators: all 463 original research rows, 104 lecture entries, 32 prior incident audit rows, 63 prior Quran audit rows, and 5 prior expansion candidates. |
| [source-manifest.json](source-manifest.json) | 22 source-file SHA-256 and Git blob hashes at pinned predecessor commit. |

Each milestone includes primary navigation evidence pointers and reciprocal source links. Source IDs resolve to repository-relative file paths and JSON pointers such as `/records/0`, not external timestamps. To access a text claim, open the original record and its cited source; candidate links do not establish authentication. The existing source records remain unchanged.

## Source foundations

- [Project research inventory](../index.json) — 463 overlapping records, not 463 unique events.
- [V2.1 editorial audit](../../reviews/v2.1/README.md) — 32 existing Sīrah Press memories and normalized source-page references where checked.
- [Yasir Qadhi full series](../yasir-qadhi-full-series/README.md) — 104 archive lectures, 250 selected passage locators; source audio not verified. Official [playlist](https://www.youtube.com/playlist?list=PLC89682017B43845D).
- [The Sealed Nectar source PDF](https://www.muslim-library.com/dl/books/English_ArRaheeq_AlMakhtum_THE_SEALED_NECTAR.pdf) (linked, not copied). Previously checked edition-specific PDF page locators carry through V2.1 pointers; other possible references remain candidates, not newly checked page claims.
- [Sahih al-Bukhari 3902](https://sunnah.com/bukhari:3902), [Sahih Muslim 2351b](https://sunnah.com/muslim:2351b) — traditional 40 + 13 + 10 lunar-year framework.

## Data contract for products

Use milestone IDs M01–M30 as the chronological spine, incident IDs I001–I106 for nesting, person IDs P001–P078 for links, and source IDs for evidence. M01/M02 are context with null age; M03 is birth at zero. Preserve broad age overlap and explicit date uncertainty. Timeline sequence is a learning structure, not a precise ordering within overlapping periods. Do not force each year to have an invented incident.

Filter the same data through eight layers (not eight duplicate biographies). Display research-only items only as labelled source-critical leads; exclude unapproved material from narrated or child-facing content. Source shelves such as lifetime themes, undated reports, Quranic metadata, restricted descriptions and post-lifetime history remain discoverable without invented dates. People profiles classify family figures and historical associates separately from companions. Source rows describing disputed events or sensitive history remain research-only, and no physical portrayal or invented dialogue is permitted.

Keep the 14- and 32-memory prototypes archived; future editorial passes can use stable IDs to approve concise English prose before Urdu translation, voice-guide scripts or interactive production. A source-level, claim-by-claim and audio review remains necessary. No protected books, lecture transcript bodies, or source recordings have been rehosted.
