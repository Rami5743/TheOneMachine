#!/usr/bin/env python3
import argparse, collections, hashlib, io, json, pathlib, zipfile, wave, shutil
P=pathlib.Path
from qa_batch import expected_map,sha,write_json
p=argparse.ArgumentParser();p.add_argument('download');p.add_argument('archive');p.add_argument('spec');p.add_argument('--sha256',required=True);a=p.parse_args()
src=P(a.download);dst=P(a.archive);actual=sha(src.read_bytes())
if actual!=a.sha256:raise ValueError('Wrong archive SHA-256')
spec=expected_map(a.spec)
with zipfile.ZipFile(src) as z:
 names=z.namelist();assert set(names)==set(spec) and len(names)==len(spec) and z.testzip() is None,(set(spec)-set(names),set(names)-set(spec))
 rows=[]
 for f in names:
  assert P(f).name==f and f.endswith('.wav')
  b=z.read(f)
  with wave.open(io.BytesIO(b)) as w:
   assert (w.getnchannels(),w.getsampwidth(),w.getframerate(),w.getcomptype())==(1,2,24000,'NONE')
   assert w.getnframes()>0 and len(w.readframes(w.getnframes()))==w.getnframes()*2
   rows.append(dict(filename=f,sha256=sha(b),bytes=len(b),duration_seconds=w.getnframes()/24000))
 assert len({r['sha256'] for r in rows})==len(rows)
dst.parent.mkdir(parents=True,exist_ok=True)
if dst.exists() and sha(dst.read_bytes())!=actual:raise ValueError('Would overwrite different archive')
shutil.copyfile(src,dst)
write_json(dst.with_suffix('.initial-validation.json'),dict(archive=dst.name,sha256=actual,bytes=dst.stat().st_size,expected_count=len(spec),actual_count=len(rows),entries=rows,archive_structurally_valid=True))
print(dst,dst.stat().st_size,actual,len(rows))
