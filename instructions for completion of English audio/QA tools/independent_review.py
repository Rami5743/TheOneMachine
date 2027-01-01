#!/usr/bin/env python3
"""Independent unconstrained offline Vosk decode for residual English speech QA.
This is supplemental evidence, not a rule that can override verified defects.
"""
from pathlib import Path
import argparse,hashlib,io,json,wave,zipfile
import numpy as np
from scipy.signal import resample_poly
from vosk import Model,KaldiRecognizer,SetLogLevel
def main():
 a=argparse.ArgumentParser();a.add_argument('--out',required=True);a.add_argument('--model',default='english-vosk-models/vosk-model-small-en-us-0.15');a.add_argument('--archives',default='english-production/archives');a.add_argument('--decisions',default='english-production/queue/decisions/decisions.json');a.add_argument('--qa',default='english-production/qa');a.add_argument('--targets',help='JSON list of canonical WAV filenames (rather than selected uncertainties)');a=a.parse_args()
 SetLogLevel(-1);model=Model(a.model)
 dec=json.load(open(a.decisions));targets=set(json.load(open(a.targets))) if a.targets else {k for k,v in dec.items() if v['status']=='uncertain'}
 archive={p.name:p for p in Path(a.archives).rglob('*.zip')};out=[]
 for p in sorted(Path(a.qa).glob('*-qa.json')):
  qa=json.load(open(p));fn=qa.get('archive')
  if fn not in archive:continue
  rs=[r for r in qa.get('entries',[]) if any(r['filename']==k or r['filename'].startswith(k[:-4]+'-retake') for k in targets)]
  if not rs:continue
  with zipfile.ZipFile(archive[fn]) as z:
   for r in rs:
    member=r['filename'];data=z.read(member);sha=hashlib.sha256(data).hexdigest()
    if sha!=r['sha256']:raise ValueError(f'hash mismatch {member}')
    with wave.open(io.BytesIO(data)) as w:
     assert w.getsampwidth()==2 and w.getnchannels()==1 and w.getframerate()==24000
     x=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float64)
    x=np.clip(np.round(resample_poly(x,2,3)),-32768,32767).astype('<i2')
    rec=KaldiRecognizer(model,16000);rec.SetWords(True);parts=[]
    for j in range(0,len(x),4000):
     if rec.AcceptWaveform(x[j:j+4000].tobytes()):parts.append(json.loads(rec.Result()))
    parts.append(json.loads(rec.FinalResult()))
    result={'member':member,'archive':fn,'sha256':sha,'expected':r['text'],'transcript':' '.join(p.get('text','') for p in parts).strip(),'words':[w for p in parts for w in p.get('result',[])],'existing':{k:v.get('transcript') for k,v in r.get('asr',{}).items()}}
    out.append(result);print(member,result['transcript'],flush=True)
 Path(a.out).write_text(json.dumps({'model':'vosk-model-small-en-us-0.15','grammar':'unconstrained','entries':out},indent=2,ensure_ascii=False)+'\n')
if __name__=='__main__':main()
