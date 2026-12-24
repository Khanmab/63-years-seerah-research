from pathlib import Path
import json,re,collections,hashlib
from lxml import html
root=Path(__file__).resolve().parents[1]
base=root.parent/('v3-1-english-scholar-review' if (root.parent/'v3-1-english-scholar-review').exists() else 'seerah-english-v3-1')
s=(root/'site/data.js').read_text()
d=json.loads(s[s.index('window.SEERAH_DATA = ')+len('window.SEERAH_DATA = '):].strip().rstrip(';'))
m=d['master']; ms=m['timeline']['milestones']; cards=d['incidents']; ids={c['id'] for c in cards}
assert len(cards)==168 and len(ids)==168
assert [c['number'] for c in cards]==list(range(1,169))
assert [c['id'] for c in cards[:30]]==[r['id'] for r in ms]
assert all(c['masterId'] in {r['id'] for r in ms} for c in cards)
assert len(d['timeline']['milestones'])==30 and len(d['phases'])==7
assert len(m['layers']['records'])==8
assert len(m['incidents']['records'])==106
assert sum(i['approval_status']=='research_only' for i in m['incidents']['records'])==8
assert {c['id'] for c in cards[62:]}=={i['id'] for i in m['incidents']['records']}
assert sum(c['researchOnly'] for c in cards[62:])==8
assert all(c['kind']=='nested' and 'Contact a scholar for review' in c['reviewLabel']['en'] and c['narration']['en'].startswith(c['reviewLabel']['en']) for c in cards[62:])
assert all(c['researchIds']==r['source_ids'] for c,r in zip(cards[62:],m['incidents']['records']))
assert all(q['scope']=='parent_milestone' for c in cards[62:] for q in c['quran'])
assert len(m['people-journeys']['records'])==78==len(d['people'])
assert sum(len(p['journey']) for p in m['people-journeys']['records'])==152
assert len(m['quran-connections']['records'])==83
assert len(m['source-crosswalk']['records'])==667
assert len(m['lectures']['records'])==104
assert len({s['id'] for s in m['source-crosswalk']['records']})==667
assert sum(bool(s['shelf']) and not s['milestone_ids'] for s in m['source-crosswalk']['records'])==210
assert len({q['masterId'] for c in cards[:30] for q in c['quran']})==83
assert all(q['relationship']=='review' and q['url'].startswith('https://quran.com/') for c in cards for q in c['quran'])
assert all(c['reviewStatus'] in ('editorial_review_required','revised_pending_scholar_review','nested_pending_scholar_review','research_only_scholar_inquiry') for c in cards)
assert all(c['story']['en'] and c['narration']['en'] and c['question']['en'] for c in cards)
assert d['availableLocales']==['en']
assert all(p['incidentIds'] and set(p['incidentIds'])<=ids for p in d['booth']['paths'])
assert d['booth']['paths'][0]['incidentIds']==[r['id'] for r in ms]
assert all(p['first_meeting_date'] is None and p['first_meeting_age'] is None for p in m['people-journeys']['records'])
assert all(not l['audio_verified'] for l in m['lectures']['records'])
old=json.loads((base/'source/stepfun-data.json').read_text())
assert {x['id'] for x in old['incidents']}=={x['id'] for x in cards[30:62]}
assert 'seerah-press-v2' in d['legacyStorageKeys']
doc=html.parse(str(root/'site/index.html'))
domids=doc.xpath('//*[@id]/@id')
assert len(domids)==len(set(domids)),collections.Counter(domids)
for js in ['app.js','master-ui.js','v4-ui.js']:
 text=(root/'site'/js).read_text()
 literal=set(re.findall(r"\$\('([^']+)'\)",text))
 dynamic={'clearFiltersBtn'} # created in renderActiveFilters
 assert not literal-set(domids)-dynamic, literal-set(domids)-dynamic
for item in doc.xpath('//script[@src]/@src|//link[@rel="stylesheet"]/@href'):
 assert (root/'site'/item).exists(),item
assert (root/'site/data.js').read_bytes()==(base/'site/data.js').read_bytes()
print('PASS — 168 cards, 30 milestones, 8 layers, 106 entries, 78 people, 152 stages, 83 Quran candidates, 667 locators, 104 lecture records, 210 undated shelves, 19 guided paths, stable legacy IDs, valid static DOM IDs, all 106 nested cards carry scholar review status; 8 research inquiries distinguished.')
