from pathlib import Path
import json,re,hashlib,zipfile
root=Path('narrator-inventory/production')
old={p.name:hashlib.sha256(p.read_bytes()).hexdigest() for i in range(1,23) for p in root.glob(f'parts/narrator_en_part{i:02d}-*')}
changes={}
for i in range(23,60):
 p=root/f'parts/narrator_en_part{i:02d}-generation.json';rs=json.loads(p.read_text());q=p.with_name(p.name.replace('-generation.json','-prompt.txt'));txt=q.read_text();changed=False
 for r in rs:
  t=r['text']
  if not re.search(r'\b(?:Cont0?|ng|zr)\b',t):continue
  spoken=re.sub(r'\bCont0\b','kont zero',t);spoken=re.sub(r'\bCont\b','kont',spoken)
  spoken=re.sub(r'\bng\b','N G',spoken);spoken=re.sub(r'\bzr\b','Z R',spoken)
  spoken=re.sub(r'\bIn([012])\b',lambda m:'in '+['zero','one','two'][int(m[1])],spoken)
  d='For synthesis input only, use the exact labels as spoken: Cont is “kont” (one syllable, clear n before final t, never control); Cont0 is “kont zero”; ng is N G (two separate letters, never and G), zr is Z R. Exact pronunciation rendering (same intended words): '+spoken
  fn=r['filename'];pat=r'(Unspoken direction: [^\n]*)(\n'+re.escape(fn)+r':)';txt,n=re.subn(pat,lambda m:m[1]+' '+d+m[2],txt);assert n==1
  changes[fn]=d;changed=True
  for k in ['direction','sentence_direction']:r[k]+=' '+d
 if changed:p.write_text(json.dumps(rs,ensure_ascii=False,indent=2)+'\n');q.write_text(txt)
for p in list(root.glob('*-jobs.json'))+[root/'jobs.json',root/'all-remaining-narrator-generation.json']:
 rs=json.loads(p.read_text());changed=False
 for r in rs:
  if r['filename'] in changes:
   for k in ['direction','sentence_direction']:r[k]+=' '+changes[r['filename']]
   changed=True
 if changed:p.write_text(json.dumps(rs,ensure_ascii=False,indent=2)+'\n')
for p in root.glob('combined/*-prompt.txt'):
 if min(map(int,re.findall(r'\d+',p.stem)))<23:continue
 txt=p.read_text()
 for fn,d in changes.items():txt=re.sub(r'(Unspoken direction: [^\n]*)(\n'+re.escape(fn)+r':)',lambda m:m[1]+' '+d+m[2],txt)
 p.write_text(txt)
assert all(hashlib.sha256((root/'parts'/fn).read_bytes()).hexdigest()==sha for fn,sha in old.items())
with zipfile.ZipFile('english-production/narrator-production-maps-v4.zip') as z:a=json.loads(z.read('jobs.json'))
b=json.load(open(root/'jobs.json'));assert len(a)==len(b)==2026
for x,y in zip(a,b):assert {k:v for k,v in x.items() if k not in ('direction','sentence_direction')}=={k:v for k,v in y.items() if k not in ('direction','sentence_direction')}
with zipfile.ZipFile('english-production/narrator-production-maps-v5.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
 for p in sorted(root.rglob('*')):
  if p.is_file():z.write(p,p.relative_to(root))
print('Strengthened',len(changes),'remaining control-label sentences; source, route keys, submitted parts unchanged.')
