"""Run from anywhere inside a cloned repository; validates structure, not scholarship."""
from pathlib import Path
from collections import Counter
import json, hashlib
P=Path(__file__).resolve().parent
ROOT=P.parent.parent
def read(n):return json.loads((P/n).read_text())
t=read('timeline.json');m=t['milestones'];i=read('incidents.json')['records'];p=read('people-journeys.json')['records'];l=read('layers.json')['records'];q=read('quran-connections.json')['records'];s=read('source-crosswalk.json')['records']
def index(rows):
 d={x['id']:x for x in rows}
 assert len(d)==len(rows)
 return d
mi,ii,pi,li,qi,si=map(index,(m,i,p,l,q,s))
assert [x['id'] for x in m]==[f'M{n:02}' for n in range(1,31)]
assert len(t['eras'])==7 and len(l)==8 and len(i)==106 and len(p)==78 and len(q)==83 and len(s)==667
assert all(x['age_min_traditional'] is None and x['age_max_traditional'] is None for x in m[:2])
assert m[2]['age_min_traditional']==0 and m[-1]['age_max_traditional']==63
assert Counter(x['origin'] for x in s)=={'original_research':463,'v2.1_editorial_review':32,'yasir_qadhi_full_series':104,'v2.1_expansion_candidates':5,'v2.1_quran_audit':63}
assert sum(len(x['journey']) for x in p)==152
assert sum(x['source_profile_id'] is not None for x in p)==50
assert all(x['first_meeting_date'] is None and x['first_meeting_age'] is None for x in p)
assert all(x['source_ids'] and set(x['source_ids'])<=si.keys() for x in m+i+q)
assert all(set(x['layer_ids'])<=li.keys() for x in m+i+s)
for x in m:
 assert set(x['incident_ids'])=={a['id'] for a in i if a['parent_milestone_id']==x['id']}
 assert len(x["incident_ids"])>=1
 assert set(x['person_ids'])<=pi.keys() and set(x['quran_connection_ids'])<=qi.keys()
 assert set(x['research_navigation_source_ids'])=={a['id'] for a in s if x['id'] in a['milestone_ids']}
for x in i:
 assert x['parent_milestone_id'] in mi and set(x['person_ids'])<=pi.keys()
 assert x['approval_status']!='approved'
for x in p:
 for j in x['journey']:
  assert j['milestone_id'] in mi and set(j['source_ids'])<=si.keys()
  assert all(z in ii and x['id'] in ii[z]['person_ids'] for z in j['associated_incident_ids'])
for x in l:
 assert set(x['milestone_ids'])=={a['id'] for a in m if x['id'] in a['layer_ids']}
 assert set(x['incident_ids'])=={a['id'] for a in i if x['id'] in a['layer_ids']}
 assert set(x['source_ids'])=={a['id'] for a in s if x['id'] in a['layer_ids']}
for x in s:
 assert x['milestone_ids'] or x['shelf']
 assert set(x['milestone_ids'])<=mi.keys()
 assert not (x['status']=='outside_lifetime_annex' and x['milestone_ids'])
assert all(not si[f'YQ{n:03}']['milestone_ids'] for n in [102,103,104])
assert sum(x.get('canonical_reference_placeholder',False) for x in s)==4
assert all(not x.get('audio_verified',False) for x in s)
# File integrity and exact pointers against pinned data (requires repository checkout).
source_files={}
for f in read('source-manifest.json')['files']:
 path=ROOT/f['path']
 if not path.exists():
  raise SystemExit(f'Run from a full repository checkout; missing {f["path"]}')
 b=path.read_bytes()
 assert hashlib.sha256(b).hexdigest()==f['sha256']
 source_files[f['path']]=json.loads(b)['records']
 assert len(source_files[f['path']])==f['records']
for x in s:
 loc=x['source_locator'];j=int(loc['json_pointer'].rsplit('/',1)[1])
 assert 0<=j<len(source_files[loc['path']])
print('PASS: 30 milestones, 7 eras, 8 layers, 106 entries, 78 people, 152 relationship stages, 83 Quran connections, 667 source locators; 22 input files validated.')
