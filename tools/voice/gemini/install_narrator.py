#!/usr/bin/env python3
"""Assemble selected and approved Gemini narrator recordings, with checksums and exact lookup keys."""
import argparse, collections, concurrent.futures, hashlib, io, json, os, pathlib, re, subprocess, sys, tempfile, wave, zipfile
R=pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(R/'tools/voice'))
from keys import norm, fname
A=R/'gemini narration archives/remaining-hebrew'
I=R/'instructions for completion of remaining hebrew audio'
M=R/'assets/audio/manifest-he.json'
FINAL=A/'narrator-consistency-final-2026-12-31'
def read(p): return json.loads(p.read_text())
def sha(data): return hashlib.sha256(data).hexdigest()
def dump(p,j): p.write_text(json.dumps(j,ensure_ascii=False,indent=1,sort_keys=True)+'\n')
old=read(M)
rows={}
for f in sorted((I/'gemini-batches').glob('*.json')):
 if f.stem not in ('INDEX','items','chars','chars.dir'):
  for row in read(f): rows[row['id']]=row
# All underlying archive members; duplicate names are resolved by explicit source/checksum.
idx=collections.defaultdict(list)
for p in sorted(A.rglob('*.zip')):
 with zipfile.ZipFile(p) as z:
  for m in z.namelist():
   if m.lower().endswith('.wav'): idx[pathlib.PurePosixPath(m).name].append((p,m))
def data(p,m):
 with zipfile.ZipFile(p) as z:return z.read(m)
def pick(wav,expected=None,location=None,base=False):
 c=idx[wav]
 if location:
  loc=R/location
  c=[(p,m) for p,m in c if p==loc or loc in p.parents]
 if base:
  c=[(p,m) for p,m in c if p.parent==A or p.parent.name.startswith('explain-') and p.parent.parent==A]
 if expected: c=[(p,m) for p,m in c if sha(data(p,m))==expected]
 if not c: raise ValueError(f'No source {wav}: {expected} {location} {base}')
 if len({sha(data(p,m)) for p,m in c})!=1: raise ValueError(f'Ambiguous source {wav}: {c}')
 p,m=c[0]; b=data(p,m)
 with wave.open(io.BytesIO(b)) as w:
  if (w.getnchannels(),w.getsampwidth(),w.getframerate())!=(1,2,24000) or w.getnframes()==0: raise ValueError(f'Bad WAV {p} {m}')
 return {'archive':str(p.relative_to(R)),'member':m,'sha256':sha(b)}
def candidate(o): return pick(o['wav'],o['sha256'],o['archive'])
ret=read(A/'narrator-retakes/final-review-manifest.json')
rm={r['id']:r for r in ret['row_maps']}
sel={}
for f in sorted((A/'completion/selected-for-review').glob('*.json')):
 for x in read(f).get('wav',[]):
  wav=x['wav']; source=pick(wav,x['sha256'],x['selected_archive'])
  if wav in sel and sel[wav]!=source: raise ValueError('Conflicting selection '+wav)
  sel[wav]=source
completion={}
for f in sorted((I/'completion/prompts').glob('*sentence-map.json')):
 for r in read(f):
  rid=r['id']
  if rid in completion: raise ValueError('Duplicate completion row '+rid)
  completion[rid]=r
# Latest owner-approved replacements.
f=read(FINAL/'selected-overrides.json')
latest={name:pick(name,meta['sha256'],str((FINAL/f['archive']).relative_to(R))) for name,meta in f['files'].items()}
for d in ('imperative-ktov','imperative-start'):
 for x in read(FINAL/d/'selected-overrides.json')['overrides']:
  latest[x['replaces']]=pick(x['wav'],x['sha256'],str((FINAL/d/x['archive']).relative_to(R)))
def with_latest(p):return latest.get(pathlib.PurePosixPath(p['member']).name,p)
def selected(wav):return latest.get(wav) or sel[wav]
def existing(wav):return latest.get(wav) or pick(wav,base=True)
def old_row(rid):
 if rid in rm:
  out=[]
  for s in rm[rid]['sentences']:
   if s.get('retake'): p=candidate(ret['retake_files'][s['retake']]['candidate'])
   else: p=candidate(ret['retained_files'][s['reuse']+'__'+str(s['original_sentence']).zfill(2)+'-original.wav'])
   out.append(with_latest(p))
  return out
 return [existing(rid+'.wav')]
# Explanations: preserve independent original sentence takes for changed sentences.
exrepl=collections.defaultdict(dict)
for k,x in ret['register_first_vowel_retakes']['explanation_sentence_replacements'].items():
 for rid in x['affected_rows']:exrepl[rid][x['sentence']]=candidate(x['candidate'])
def explain_row(rid):
 if rid not in exrepl:return old_row(rid)
 p={}
 base=rid.removesuffix('_female')
 for name in idx:
  m=re.fullmatch(re.escape(base)+r'(_female)?_s(\d+)\.wav',name)
  if m:
   if not m[1]:p.setdefault(int(m[2]),name)
   elif rid.endswith('_female'):p[int(m[2])]=name
 if not p:
  if list(exrepl[rid])==[1]:return [exrepl[rid][1]]
  raise ValueError('No explanation components '+rid)
 if sorted(p)!=list(range(1,max(p)+1)):raise ValueError('Missing sentences '+rid+str(p))
 if set(exrepl[rid])-set(p): raise ValueError('Replacement not in sentence list '+rid)
 return [exrepl[rid].get(n) or existing(p[n]) for n in sorted(p)]
plans={}
for rid in sorted(set(rows)|set(completion)|set(rm)):
 if rid in completion:
  r=completion[rid];text=r['source_text'];parts=[selected(w+'.wav') for w in r['sentences']]
 else:
  text=(rows[rid]['text'] if rid in rows else rm[rid]['source'])
  parts=explain_row(rid) if rid.startswith('explain-') else old_row(rid)
 plans[rid]={'id':rid,'text':text,'parts':parts}
# Older separate same-orthography variants.
for rid in ('tasks-2_009','tasks-7_046','tasks-7_049'):
 fid=rid+'_female'
 if fid not in plans: plans[fid]={'id':fid,'text':plans[rid]['text'],'parts':[existing(fid+'.wav')]}
# Latest row-specific overrides (same text / gender, or full row/sentence).
for o in f['row_overrides']:
 for rid in o['rows']:
  row=plans[rid];i=o.get('sentence_index',1)-1
  if o.get('same_spelling_gender'):
   female=dict(row,id=rid+'_female',parts=row['parts'].copy())
   row['parts'][i]=latest[o['male']];female['parts'][i]=latest[o['female']];plans[female['id']]=female
  elif 'sentence_files' in o:row['parts']=[latest[w] for w in o['sentence_files']]
  elif 'sentence_index' not in o:row['parts']=[latest[o['wav']]]
  else:row['parts'][i]=latest[o['wav']]
# The calculator supplemental keys and late feminine display forms may be genuinely new.
# Use same spelling female prefix only when both game-facing strings match.
keys={}
duplicates=[]
for rid,r in sorted(plans.items()):
 key=norm(r['text'])
 if rid.endswith('_female') and rid[:-7] in plans and key==norm(plans[rid[:-7]]['text']):key='♀'+key
 r['key']=key
 if key in keys:
  other=keys[key]
  duplicates.append([rid,other['id'],key])
  # Existing same-text narrator recordings use one canonical key; identical content is interchangeable.
  if rid.endswith('_female')!=other['id'].endswith('_female'):raise ValueError('gender collision '+str(duplicates[-1]))
 else:keys[key]=r
# Deduplicate exact WAV sequences to share identical clips; content-aware filename avoids browser caching.
for r in keys.values():
 r['filename']=hashlib.sha1(('he|gemini-Erinome|'+','.join(x['sha256'] for x in r['parts'])).encode()).hexdigest()[:16]+'.mp3'
print('rows',len(plans),'unique keys',len(keys),'sources',len({(x['archive'],x['member']) for r in plans.values() for x in r['parts']}),'duplicates',len(duplicates),flush=True)
print('new keys',len(set(keys)-set(old)),'existing overlays',len(set(keys)&set(old)),flush=True)
for k in sorted(set(keys)-set(old)):print('NEW',keys[k]['id'],k[:200],flush=True)
ap=argparse.ArgumentParser();ap.add_argument('--plan-only',action='store_true');ap.add_argument('--jobs',type=int,default=4);ap.add_argument('--output',type=pathlib.Path,default=R/'tools/voice/gemini/narrator-installed-map.json');args=ap.parse_args()
report={'voice':'Gemini TTS Erinome','row_count':len(plans),'key_count':len(keys),'duplicates':duplicates,'rows':list(plans.values()),'chosen_keys':{k:r['id'] for k,r in keys.items()}}
dump(args.output,report)
if args.plan_only:sys.exit(0)
dest=R/'assets/audio/he';dest.mkdir(exist_ok=True)
# Trim only near-digital silence, preserving a 30 ms guard at both ends.
# Do not use an aggressive gate at word onset: quiet initial consonants are intentional.
def trim_pcm(b):
 from array import array
 with wave.open(io.BytesIO(b)) as w: frames=w.readframes(w.getnframes())
 a=array('h');a.frombytes(frames)
 if sys.byteorder!='little':a.byteswap()
 first=next((i for i,x in enumerate(a) if abs(x)>8),None)
 if first is None: raise ValueError('Silent source WAV')
 last=len(a)-next(i for i,x in enumerate(reversed(a)) if abs(x)>8)
 return frames[2*max(0,first-720):2*min(len(a),last+720)]
def render(r):
 out=dest/r['filename']
 with tempfile.TemporaryDirectory() as td:
  src=pathlib.Path(td)/'assembled.wav';parts=[]
  for p in r['parts']:
   b=data(R/p['archive'],p['member']);assert sha(b)==p['sha256']
   parts.append(trim_pcm(b))
  with wave.open(str(src),'wb') as w:
   w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000)
   w.writeframes((b'\0'*(2*8400)).join(parts))
  subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(src),'-af','loudnorm=I=-16:TP=-1.5','-ar','24000','-ac','1','-b:a','40k',str(out)],check=True)
  if not out.stat().st_size:raise ValueError('Empty MP3 '+str(out))
 return r['filename']
unique={r['filename']:r for r in keys.values()}
with concurrent.futures.ThreadPoolExecutor(max_workers=args.jobs) as pool:
 for i,x in enumerate(pool.map(render,unique.values()),1):
  if i%100==0:print('rendered',i,'/',len(unique),flush=True)
new=dict(old)
for k,r in keys.items():new[k]=r['filename']
# Add exact aliases for player-facing female forms whose rendered text can remain masculine.
alias_path=R/'tools/voice/gemini/narrator-female-route-aliases.json'
if alias_path.exists():
 for key,filename in read(alias_path).items():
  if filename not in {r['filename'] for r in keys.values()}:raise ValueError('Missing female route source '+key)
  new[key]=filename
dump(M,new)
# Don't delete archives or existing MP3s; avoid disrupting old references.
voice=R/'js/voice-audio.js';v=voice.read_text();n=int(re.search(r'const MANIFEST_VERSION = "v(\d+)"',v)[1])+1
voice.write_text(re.sub(r'const MANIFEST_VERSION = "v\d+"',f'const MANIFEST_VERSION = "v{n}"',v))
index=R/'index.html';v=index.read_text();v,count=re.subn(r'js/voice-audio\.js\?v=[^"]+',f'js/voice-audio.js?v=v{n}-gemini-narrator',v);assert count==1;index.write_text(v)
# Static post-install check: every selected key resolves to the newly rendered file, old unrelated keys unchanged.
assert all(new[k]==r['filename'] and (dest/r['filename']).stat().st_size for k,r in keys.items())
assert all(new[k]==v for k,v in old.items() if k not in keys)
print('Installed',len(keys),'keys;',len(unique),'MP3s; manifest',len(new),'keys. Version',n,flush=True)
