#!/usr/bin/env python3
"""Make one flat final review ZIP. Refuse incomplete coverage or excess uncertainty."""
import argparse,collections,json,pathlib,re,zipfile
from qa_batch import read_json,write_json,expected_map,sha,tokenize,wav_read
P=pathlib.Path
VOICE={'Gacrux':'Einstein','Fenrir':'Szilard','Leda':'Berkeley secretary','Kore':'White House caller','Charon':'Roosevelt','Orus':'Oppenheimer','Puck':'Von Neumann','Sadachbia':'Feynman','Sulafat':'Naomi Livesay','Achird':'Nand','Alnilam':'Bus','Zubenelgenubi':'Splitter','Umbriel':'Pins','Algenib':'Assembler gnome','Erinome':'Narrator'}
def read_invent(p):
 o=read_json(p)
 if isinstance(o,list) and o and 'sentences' in o[0]:
  return {s['id']+'.wav':dict(s,filename=s['id']+'.wav') for r in o for s in r['sentences']}
 return expected_map(p)
def clean(x):return re.sub(r'[^A-Za-z0-9._-]+','-',str(x)).strip('._-') or 'unknown'
def position(x):
 f=x['filename'];m=re.match(r'(\d{3})_(\d+\.\d+)',f)
 if m:return (0,int(m[1]),f)
 m=re.search(r'(?:ui[_-])?(\d+)\.(\d+)',f)
 if m:return (1,int(m[1])*10000+int(m[2])*100,f)
 m=re.search(r'(?:tasks|hints|solutions|messages|explain)[_-](\d+)',f)
 return (2,int(m[1]) if m else 0,f)
def category(r):
 if r['character']=='Narrator':
  g=r.get('group') or r.get('batch') or r['filename'].split('_')[0]
  return re.sub(r'[-_.]?\d.*$|-supplement$','',g)
 return r.get('batch') or r.get('group') or r['filename'].split('__')[0].split('_',1)[0]
def reps(rows,n):
 seen=set();d=[]
 for r in sorted(rows,key=position):
  if r['text'] not in seen:d.append(r);seen.add(r['text'])
 if len(d)<=n:return d
 lengthsorted=sorted(d,key=lambda x:(len(tokenize(x['text'])),position(x)));possorted=sorted(d,key=position)
 lrank={x['filename']:i/(len(d)-1) for i,x in enumerate(lengthsorted)};prank={x['filename']:i/(len(d)-1) for i,x in enumerate(possorted)}
 targets=[.06,.26,.5,.74,.94] if n==5 else [i/(n-1) for i in range(n)]
 times=[.5,.08,.76,.24,.94] if n==5 else [(i*3%n)/(n-1) for i in range(n)]
 picked=[]
 for t,u in zip(targets,times):
  cats=collections.Counter(category(x) for x in picked)
  def score(x):
   f=x['filename'];near=min((abs(prank[f]-prank[y['filename']]) for y in picked),default=1)
   return (1.3 if x['character']=='Narrator' else .65)*bool(cats[category(x)])+.6*any(f.split('__')[0]==y['filename'].split('__')[0] for y in picked)+.75*abs(lrank[f]-t)+.65*abs(prank[f]-u)-.15*near
  v=min(d,key=lambda x:(score(x),position(x)));d.remove(v);picked.append(v)
 return sorted(picked,key=lambda x:(len(tokenize(x['text'])),position(x)))
def main():
 p=argparse.ArgumentParser();p.add_argument('--inventory',action='append',required=True);p.add_argument('--selection',action='append',default=[]);p.add_argument('--approved-selection',action='append',default=[]);p.add_argument('--qa',action='append',default=[]);p.add_argument('--archives',action='append',required=True);p.add_argument('--decisions',action='append',default=[]);p.add_argument('--out',required=True);p.add_argument('--allow-partial',action='store_true');p.add_argument('--plan-only',action='store_true');p.add_argument('--archive-state',help='Optional verified archive state; allows metadata coverage validation for previously byte-verified archives while requiring fresh byte verification for every delivered WAV.');a=p.parse_args()
 inv={};selected={};decisions={};qa={};archive_index=collections.defaultdict(list)
 for x in a.inventory:inv.update(read_invent(x))
 for path,approved in [(x,False) for x in a.selection]+[(x,True) for x in a.approved_selection]:
  for f in ([P(path)] if P(path).is_file() else sorted(P(path).rglob('selection.json'))):
   for k,v in read_json(f).items():
    if k in selected:raise ValueError('Duplicated selection '+k)
    selected[k]=dict(v,approved=approved)
 for x in a.decisions:decisions.update(read_json(x))
 for qdir in a.qa:
  for f in P(qdir).rglob('*-qa.json'):
   q=read_json(f)
   if q.get('schema')=='english-gemini-qa-v1':
    for r in q['entries']:qa[(q['archive'],r['filename'],r['sha256'])]=r
 for pth in a.archives:
  for f in P(pth).rglob('*.zip'):archive_index[f.name].append(f)
 missing=set(inv)-set(selected);extra=set(selected)-set(inv)
 if (missing or extra) and not a.allow_partial:raise ValueError(f'Incomplete inventory: missing {len(missing)} extra {len(extra)}')
 files={};opened={};rows=[];rechecked=0;qa_archive_state=read_json(a.archive_state)['parts'] if a.archive_state else {}
 def data(r):
  name=P(r['archive']).name
  if name not in opened:
   paths=archive_index[name]
   if not paths:raise ValueError('Missing archive '+name)
   if len(paths)>1 and len({sha(x.read_bytes()) for x in paths})>1:raise ValueError('Ambiguous archived file '+name)
   opened[name]=zipfile.ZipFile(paths[0])
  z=opened[name];member=r['member'];assert z.namelist().count(member)==1;b=z.read(member)
  assert sha(b)==r['sha256'];wav_read(b);return b
 for f in sorted(set(selected)&set(inv)):
  s=selected[f];r={**inv[f],**s,"filename":f,"character":VOICE.get(s.get("voice"),inv[f].get("speaker"))}
  if s.get('text')!=inv[f]['text'] or s.get('voice')!=inv[f].get('voice'):raise ValueError('Wrong text or voice mapping '+f)
  if s['approved']:r['review_status']='approved';r['reason']='Previously approved'
  else:
   q=qa.get((P(s['archive']).name,s['member'],s['sha256']));d=decisions.get(f)
   if not q or q.get('status')=='error' or not d or d['sha256']!=s['sha256'] or d['selected_member']!=s['member'] or d['status'] not in ('pass','uncertain'):raise ValueError('Unverified or unresolved selection '+f)
   r['review_status']=d['status'];r['reason']=d['reason']
  if not a.plan_only:
   if archive_index.get(P(r['archive']).name):data(r);rechecked+=1
   elif not (a.archive_state and qa_archive_state.get(P(r['archive']).name,{}).get('archived') and qa_archive_state.get(P(r['archive']).name,{}).get('qa_archived') and not s['approved']):raise ValueError('Missing archive '+P(r['archive']).name)
  rows.append(r)
 doubts=[r for r in rows if r['review_status']=='uncertain']
 if len(doubts)>20 and not a.allow_partial:raise ValueError(f'{len(doubts)} uncertain; resolve more before delivery')
 groups=collections.defaultdict(list)
 for r in rows:groups[r['character']].append(r)
 summary={};contents=[]
 for c,g in groups.items():
  n=10 if c=='Narrator' else 5
  p=reps([r for r in g if r['review_status']!='uncertain'],n)
  if len(p)<min(n,len({r['text'] for r in g})) and not a.allow_partial:raise ValueError('Too few non-doubtful samples '+c)
  summary[c]=dict(representative_count=len(p),available_unique_texts=len({r['text'] for r in g}))
  for i,r in enumerate(p,1):
   label='representative-already-approved' if r['review_status']=='approved' else 'representative'
   contents.append((f"{clean(c)}__{label}__{i:02}__{r['filename']}",r,label))
 for r in doubts:
  short_reason='pronunciation-or-text' if 'transcri' in r['reason'].lower() or 'recogniz' in r['reason'].lower() else 'tone-or-clarity'
  contents.append((f"{clean(r['character'])}__uncertain-{short_reason}__{r['filename']}",r,'uncertain'))
 if a.plan_only:
  result={'coverage':{'inventory':len(inv),'selected':len(rows),'missing':len(missing),'extra':len(extra)},'characters':summary,'required_archives':sorted(set(P(r['archive']).name for _,r,_ in contents)),'missing_review_archives':sorted(set(P(r['archive']).name for _,r,_ in contents if not archive_index.get(P(r['archive']).name))),'samples':[{'file':f,'canonical':r['filename'],'archive':r['archive'],'member':r['member'],'sha256':r['sha256'],'category':tag} for f,r,tag in contents]}
  write_json(P(a.out),result);print(json.dumps({k:v for k,v in result.items() if k!='samples'},indent=2));return
 out=P(a.out);out.parent.mkdir(parents=True,exist_ok=True);review=[]
 with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
  for f,r,tag in sorted(contents,key=lambda v:v[0].casefold()):
   z.writestr(f,data(r));review.append(dict(file=f,source_filename=r['filename'],character=r['character'],voice=r['voice'],text=r['text'],reason=tag,reason_detail=r['reason'],archive=r['archive'],member=r['member'],sha256=r['sha256']))
 with zipfile.ZipFile(out) as z:assert z.testzip() is None and len(z.namelist())==len(contents)
 for z in opened.values():z.close()
 result=dict(coverage=dict(inventory=len(inv),selected=len(rows),missing=sorted(missing),extra=sorted(extra),fresh_byte_checks=rechecked,previously_verified_metadata_only=len(rows)-rechecked),characters=summary,review=review,archive=dict(name=out.name,sha256=sha(out.read_bytes()),wav_count=len(contents),representative_count=len(contents)-len(doubts),uncertain_count=len(doubts)),partial=bool(missing or extra or a.allow_partial))
 write_json(out.with_suffix('.manifest.json'),result);print(json.dumps(dict(archive=result['archive'],characters=summary,partial=result['partial']),indent=2))
if __name__=='__main__':main()
