#!/usr/bin/env python3
"""Create English review build from pinned master; no source transcript bodies."""
import json,csv,copy,pathlib,re,sys
here=pathlib.Path(__file__).resolve().parent
master=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else here.parent/'seerah-master-v1/public'
lecture_file=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else here.parent/'yq-full-series/public/lecture-evidence-register.json'
audit_file=pathlib.Path(sys.argv[3]) if len(sys.argv)>3 else here.parent/'seerah-expanded-review/public-review/incident-audit.json'
def load(p):return json.loads(p.read_text())
def L(x):return {'en':x}
def tsv(f):return list(csv.reader((here/'source'/f).open(),delimiter='\t'))
d=load(here/'source/stepfun-data.json')
old=copy.deepcopy(d['incidents'])
audit={x['id']:x for x in load(audit_file)['records']}
master_data={n:load(master/(n+'.json')) for n in ['timeline','incidents','people-journeys','layers','quran-connections','source-crosswalk','source-manifest','validation-counts']}
master_data['lectures']=load(lecture_file)
milestones=master_data['timeline']['milestones']; ms={x['id']:x for x in milestones}
person_records=master_data['people-journeys']['records']
qrs=master_data['quran-connections']['records']
sources={x['id']:x for x in master_data['source-crosswalk']['records']}
copies={r[0]:r[1:] for r in tsv('milestone-copy.tsv')}
detail_copies={r[0]:r[1:] for r in tsv('detail-copy.tsv')}
surah_names={q['surahNumber']:q['surah'] for i in old for q in i['quran']}
# Original ten character filters stay; master suggestions retain richer exact wording in dossier.
trait_alias={'trustworthiness':'trust','truthfulness':'trust','integrity':'trust','resilience':'patience','solidarity':'mercy','care':'mercy','family_care':'mercy','kindness':'mercy','compassion':'mercy','fairness':'justice','generosity':'mercy','consultation':'wisdom','knowledge':'wisdom','education':'wisdom','responsible_speech':'wisdom','restraint':'patience','responsibility':'trust','commitment':'trust','hospitality':'mercy','stewardship':'trust','refuge':'hope','repentance':'hope','remembrance':'gratitude','awe':'humility','devotion':'tawakkul','grief':'patience','effort':'courage','communication':'wisdom','love':'mercy','support':'mercy','brotherhood':'mercy','service':'humility','dignity':'justice','unity':'wisdom','companionship':'trust'}
def traits(m):return list(dict.fromkeys(y for x in m['suggested_character_lenses'] if (y:=trait_alias.get(x,x)) in d['traits']))
def quran(m):
 out=[]
 for q in qrs:
  if q['milestone_id']!=m['id']:continue
  ref=q['reference_as_reviewed']; match=re.match(r'(\d+)(?::|$)',ref)
  if not match: raise ValueError(ref)
  n=int(match[1]); typ=q.get('relationship_candidate','under review').replace('_',' ')
  out.append({'ref':ref,'surahNumber':n,'surah':surah_names.get(n,'Surah '+str(n)),'relationship':'review','theme':L('Candidate '+typ+' — '+(q.get('theme_candidate') or 'Source review needed.')),'url':q['first_ayah_url'],'masterId':q['id'],'candidateType':typ})
 return out
era_colors=[x['color'] for x in d['phases']]
era_threads={'ERA1':'formation','ERA2':'formation','ERA3':'formation','ERA4':'pressure','ERA5':'journey','ERA6':'community','ERA7':'mercy'}
d['phases']=[{'id':e['id'],'number':str(i+1),'label':L(e['title']),'range':L(['Before birth','Birth to youth','Marriage and family','Revelation and Makkan mission','Before Hijrah to 1 AH','1 AH to late Madinan period','Later Madinan years to 11 AH'][i]),'color':era_colors[i],'theme':L(e['title'])} for i,e in enumerate(master_data['timeline']['eras'])]
d['people']={p['id']:{'name':L(p['name']),'arabic':'','role':L(p['category'].replace('_',' ')+' · '+p['biographical_boundary']),'traits':[],'category':p['category']} for p in person_records}
# Legacy person IDs are migrated separately; current selection uses stable P IDs.
d['version']='3.1-en-scholar-review'; d['storageKey']='seerah-press-v3-en'; d['legacyStorageKeys']=['seerah-press-v2','seerah-press-v1'];d['availableLocales']=['en']
d['master']=master_data
d['master']['sourceCommit']='782bdb36acf1aedca27ad0fd0acf91c76dbda002'
d['master']['repository']='https://github.com/Khanmab/63-years-seerah-research'
d['master']['editorialBoundary']='English review preview: milestone and revised memory scripts are editorial drafts; all 106 nested records are readable, listenable and printable in a separately labelled scholar-review layer. Eight research-only records remain source-critical inquiries, not asserted event narratives; contact a scholar for review.'
cards=[]
for m in milestones:
 mid=m['id']; story,lesson,question=copies[mid]
 related_q=quran(m)
 raw_ids=m['research_navigation_source_ids']
 v=[sources[x] for x in raw_ids if x in sources and sources[x]['origin']=='v2.1_editorial_review']
 sn='; '.join(dict.fromkeys(x['sealed_nectar_pdf_locator_reviewed_as_recorded'] for x in v if x.get('sealed_nectar_pdf_locator_reviewed_as_recorded')))
 yq=[s for s in raw_ids if s.startswith('YQ')]
 # The source label is compact; exact reviewed page locators and lecture records appear in dossier.
 trait=traits(m)
 date=m['age_label']+' · '+m['period_label']
 source='Master '+mid+' · research review'
 if sn:source+=' · Sealed Nectar locator(s) in dossier'
 if yq:source+=' · '+', '.join(yq[:4])+('…' if len(yq)>4 else '')
 cards.append({'id':mid,'number':m['sequence'],'kind':'milestone','masterId':mid,'phase':m['era_id'],'title':L(m['title']),'shortTitle':L(m['title']),'date':L(date),'place':L(m['place_context']),'arabic':'','translit':'','traits':trait,'people':m['person_ids'],'threads':list(dict.fromkeys([era_threads[m['era_id']]]+(['strategy'] if 'diplomacy' in m['layer_ids'] else [])+(['community'] if 'community' in m['layer_ids'] else [])+(['mercy'] if 'mercy' in trait else []))),'spark':L(story.split('. ')[0]+'.' if '. ' in story else story),'story':L(story),'context':L(lesson),'lesson':L(lesson),'traitText':L(' · '.join(x.replace('_',' ').capitalize() for x in m['suggested_character_lenses']) or 'Historical context'),'question':L(question),'narration':L(story+' '+lesson+' '+question),'quran':related_q,'source':L(source),'sourcePages':sn or 'See source register; page locator not yet verified','researchIds':raw_ids,'chronologyNote':L('Traditional lunar-age framework; CE/AH period labels are independent. '+m['age_confidence'].replace('_',' ')+'. English review draft.'),'sortYear':m['sequence'],'dateConfidence':m['age_confidence'],'layerIds':m['layer_ids'],'reviewStatus':'editorial_review_required'})
for i,x in enumerate(old):
 mid,story=detail_copies[x['id']];m=ms[mid]; base=cards[m['sequence']-1]
 au=audit[x['id']]
 # Use only reviewed summary, not the original unrevised narrative, and keep old ID for saved folios.
 source_ids=list(dict.fromkeys(['V'+str(i+1).zfill(2)]+[f'YQ{n:03d}' for n in au['related_lecture_numbers']]+m['research_navigation_source_ids']))
 # Detail view uses the same master passage set, explicitly marked as milestone-level candidates.
 cards.append({**base,'id':x['id'],'number':31+i,'kind':'detail','masterId':mid,'title':L(x['shortTitle']['en']),'shortTitle':L(x['shortTitle']['en']),'spark':L(story.split('. ')[0]+'.' if '. ' in story else story),'story':L(story),'context':base['context'],'lesson':base['lesson'],'question':base['question'],'narration':L(story+' '+base['lesson']['en']+' '+base['question']['en']),'arabic':x['arabic'],'translit':x['translit'],'source':L('The Sealed Nectar · '+au['sealed_nectar_locator_checked']+' · V'+str(i+1).zfill(2)),'sourcePages':au['sealed_nectar_locator_checked'],'researchIds':source_ids,'chronologyNote':L('Within '+mid+' broad period; individual date not asserted. '+au['review_finding']),'reviewStatus':'revised_pending_scholar_review','editorialReview':{'status':au['status'],'finding':au['review_finding'],'locator':au['sealed_nectar_locator_checked'],'relatedLectures':au['related_lecture_numbers']}})
# New individually accessible research cards; exact master IDs and source locators.
nested_copies={r[0]:r[1:] for r in tsv('nested-copy.tsv')}
nested=master_data['incidents']['records']
assert len(nested_copies)==106 and set(nested_copies)=={i['id'] for i in nested}
for i,r in enumerate(nested):
 mid=r['parent_milestone_id'];m=ms[mid];base=cards[m['sequence']-1];story,question=nested_copies[r['id']]
 held=r['approval_status']=='research_only'
 status='Research inquiry · Contact a scholar for review' if held else 'Draft account · Contact a scholar for review'
 source_ids=list(dict.fromkeys(r['source_ids']))
 assert all(s in sources for s in source_ids),r['id']
 # Individual Qur'an connections aren't established: retain only parent links labelled as such, not as an event-specific claim.
 related_q=[{**q,'theme':L('Parent milestone candidate only — '+q['theme']['en']),'scope':'parent_milestone'} for q in base['quran']]
 lenses=r['suggested_character_lenses_from_parent']
 cards.append({**base,'id':r['id'],'number':63+i,'kind':'nested','masterId':mid,'title':L(r['title']),'shortTitle':L(r['title']),'spark':L(story.split('. ')[0]+'.' if '. ' in story else story),'story':L(story),'context':L('This is a source-critical inquiry; the underlying disputed event is not asserted.' if held else 'This is a research-linked draft. Its broad period is inherited from the parent milestone; individual particulars remain subject to review.'),'lesson':L('Compare the original reports and seek a qualified scholar’s assessment before drawing conclusions.' if held else 'Treat the account and its possible ethical lesson separately. Ask a qualified scholar to check the original sources.'),'question':L(question),'narration':L(status+'. '+story+' '+question),'reviewLabel':L(status),'researchOnly':held,'reviewStatus':'research_only_scholar_inquiry' if held else 'nested_pending_scholar_review','date':L(r['parent_age_label']+' · '+r['parent_period_label']+' (parent period only)'),'people':r['person_ids'],'traits':list(dict.fromkeys(y for x in lenses if (y:=trait_alias.get(x,x)) in d['traits'])),'layerIds':r['layer_ids'],'quran':related_q,'source':L(r['id']+' · '+', '.join(source_ids)),'sourcePages':'Source register: '+', '.join(source_ids),'researchIds':source_ids,'chronologyNote':L(r['period_ref']+'. '+status+'. No new authenticity assessment.'),'traitText':L(' · '.join(x.replace('_',' ').capitalize() for x in lenses) or 'Historical context'),'trackType':r['track_type']})
d['incidents']=cards
d['timeline']['milestones']=[{'id':m['id'],'age':None if m['age_min_traditional'] is None else (m['age_min_traditional']+m['age_max_traditional'])/2,'ageLabel':L(m['age_label']),'phase':m['era_id'],'title':L(m['title']),'shortTitle':L(m['title']),'summary':L(m['overview']),'kind':'context' if m['sequence']<=2 else 'incident','confidence':'disputed' if 'disput' in m['age_confidence'] else 'contextual' if m['age_min_traditional'] is None else 'approximate','source':L(m['period_label']),'incidentId':m['id'],'companions':[{'personId':p['id'],'note':L(' · '.join(dict.fromkeys(s['relationship_event_type'].replace('_',' ') for s in p['journey'] if s['milestone_id']==m['id'])) or 'Associated research lead')} for p in person_records if any(s['milestone_id']==m['id'] for s in p['journey'])]} for m in milestones]
paths=[{'id':'chronological','label':L('The complete life journey'),'description':L('30 milestones from before birth to the final passing.'),'color':'#486b54','incidentIds':[m['id'] for m in milestones],'welcome':L('Begin with the world before birth.'),'closing':L('Reflect on what you would like to carry forward.')}]
for k in ['mercy','courage','patience','wisdom','justice','trust','tawakkul','humility','gratitude','hope']:
 ids=[c['id'] for c in cards[:30] if k in c['traits']]
 if ids:paths.append({'id':k,'label':d['traits'][k]['label'],'description':L('Follow the character lens across the life journey.'),'color':d['traits'][k]['color'],'incidentIds':ids,'welcome':L('Follow the source-linked milestones.'),'closing':L('Take a moment to reflect on this character lens.')})
for layer in master_data['layers']['records']:
 if layer['id']=='life':continue
 ids=layer['milestone_ids']
 paths.append({'id':'layer-'+layer['id'],'label':L(layer['label']),'description':L('A research-linked journey through this layer.'),'color':'#9a7853','incidentIds':ids,'welcome':L('Explore this theme.'),'closing':L('Explore the sources and related memories whenever you wish.')})
paths.append({'id':'all-research-entries','label':L('Explore all 106 research entries'),'description':L('Chronological parent-linked draft accounts and eight source-critical inquiries. Contact a scholar for review.'),'color':'#9a7853','incidentIds':[r['id'] for r in nested],'welcome':L('These are editorial drafts and research inquiries, not authenticated historical claims.'),'closing':L('Consult the source-linked review questions with a qualified scholar.')})
d['booth']['paths']=paths
ui=d['ui']['en']
ui.update({'journeyCompleteCopy':'You have reached the end of the 30-milestone journey. Revisit linked memories or keep exploring the source register.','boothIntro':'Start the complete life journey, choose a theme, or dial a memory (001–168).','dialHint':'Up to three digits · 001–168','boothNoMemory':'Dial a number from 001 to 168.','timelineIntro':'30 milestones, seven eras and eight layers. Ages are traditional lunar-age ranges; CE and AH labels are separate.','timelineCompanionEncounter':'People and relationship stages','timelineCompanions':'People-linked milestones','boothPrintHint':'Your saved ticket is a personal record of stops added, not a record of scholarly mastery.','sourceIntro':'Master research, reviewed memory locators and open editorial questions.','review':'Candidate · review required','pathComplete':'Final stop on this path','brandSub':'63 YEARS · ENGLISH SCHOLAR REVIEW EDITION'})
# Remove draft Urdu strings in generated master cards only; legacy UI slots remain inactive.
(here/'site/data.js').write_text('// Generated from master timeline and English editorial copy.\nwindow.SEERAH_DATA = '+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n')
print('Cards',len(cards),'milestones',len(milestones),'people',len(person_records),'Quran',len(qrs),'source rows',len(sources),'paths',len(paths))
