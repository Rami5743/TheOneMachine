import sys,zipfile,io,hashlib,json,re,wave,math,xml.etree.ElementTree as ET
from pathlib import Path
import numpy as np
root=Path(__file__).parent
batch=sys.argv[1];outer=Path(sys.argv[2]);source=root/'prompts'/f'{batch}.txt'
expected=set(re.findall(r'^([A-Za-z0-9_\.-]+\.wav)$',source.read_text(),re.M));assert expected
out=root/'produced'/batch;out.mkdir(parents=True,exist_ok=True);audio=out/'wav';audio.mkdir(exist_ok=True);zipdir=out/'zips';zipdir.mkdir(exist_ok=True)
notes=[];found={};meta={}
def examine(z,depth=0):
 for q in z.infolist():
  if q.is_dir():continue
  name=Path(q.filename).name;dat=z.read(q)
  if name.lower().endswith('.zip'):
   if depth:raise ValueError('nested zip')
   (zipdir/name).write_bytes(dat)
   with zipfile.ZipFile(io.BytesIO(dat)) as inner:
    assert inner.testzip() is None;examine(inner,depth+1)
  elif name.lower().endswith('.wav'):
   if depth and name!=q.filename:notes.append('nonflat path '+q.filename)
   if name in found:raise ValueError('duplicate WAV '+name)
   with wave.open(io.BytesIO(dat),'rb') as w:
    assert (w.getnchannels(),w.getsampwidth(),w.getframerate())==(1,2,24000),(name,w.getparams())
    n=w.getnframes();assert n>2400
    x=np.frombuffer(w.readframes(n),dtype='<i2').astype(np.float32)/32768
    rms=float(np.sqrt(np.mean(x*x)));peak=float(np.max(np.abs(x)))
    if rms<.005:notes.append('very quiet '+name)
    if peak>=.9999:notes.append('peak at full scale '+name)
    found[name]={'sha256':hashlib.sha256(dat).hexdigest(),'bytes':len(dat),'duration':round(n/24000,3),'peak':peak,'rms':rms}
   (audio/name).write_bytes(dat)
  elif name.lower().endswith(('.txt','.json','.csv','.md','.docx')) or name.upper()=='SHA256SUMS':
   if len(dat)<800000:
    if name.lower().endswith('.docx'):
     with zipfile.ZipFile(io.BytesIO(dat)) as d:
      e=ET.fromstring(d.read('word/document.xml')); ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
      txt='\n'.join(''.join(t.text or '' for t in p.findall('.//w:t',ns)) for p in e.findall('.//w:p',ns))
     name=name.removesuffix('.docx')+'.txt';dat=txt.encode()
    if name.upper()=='SHA256SUMS':name='SHA256SUMS.txt'
    meta[name]=dat.decode('utf8',errors='replace');(out/name).write_bytes(dat)
with zipfile.ZipFile(outer) as z:
 assert z.testzip() is None;examine(z)
if not list(zipdir.glob('*.zip')):
 import shutil;shutil.copy(outer,zipdir/f'{batch}.zip')
missing=sorted(expected-found.keys());extra=sorted(found.keys()-expected)
checks={}
for n,txt in meta.items():
 if n.upper().startswith('SHA256SUMS'):
  for l in txt.splitlines():
   m=re.match(r'^([a-fA-F0-9]{64})\s+\*?([^\s]+\.wav)$',l.strip())
   if m:checks[m[2]]=m[1].lower()
manifest={'batch':batch,'expected':len(expected),'available':len(found),'missing':missing,'unexpected':extra,'wav':found,'comments':notes,'metadata_files':list(meta),'checksum_count':len(checks),'checksum_mismatches':[n for n,h in checks.items() if n not in found or found[n]['sha256']!=h],'status':'complete technical inventory; pronunciation review pending' if not missing and not extra else 'incomplete'}
(out/'technical-audit.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
print(json.dumps({k:v for k,v in manifest.items() if k!='wav'},ensure_ascii=False));print('ZIPs:',[(x.name,x.stat().st_size) for x in zipdir.glob('*.zip')])
