from pathlib import Path
import json,zipfile,hashlib,io,wave,sys
import numpy as np
from scipy.signal import resample_poly
from vosk import Model,KaldiRecognizer,SetLogLevel
p=Path('english-production');SetLogLevel(-1)
model=Model('english-vosk-models/vosk-model-small-en-us-0.15')
plan=json.load(open(p/'sample-plan.json'))
archives={f.name:f for folder in [p/'archives',Path('english-gemini')] for f in folder.rglob('*.zip')}
existing={}
for n in (p/'qa').glob('*-qa.json'):
 r=json.load(open(n))
 for e in r['entries']:existing[r['archive'],e['filename']]=e
out=[]
for x in plan['samples']:
 if not x['category'].startswith('uncertain') or x['archive'] not in archives:continue
 e=existing.get((x['archive'], x['member']))
 if not e or 'vosk-en-us' in e['asr']:continue
 with zipfile.ZipFile(archives[x['archive']]) as z:b=z.read(x['member'])
 assert hashlib.sha256(b).hexdigest()==x['sha256']
 w=wave.open(io.BytesIO(b));raw=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2'); sr=w.getframerate()
 from math import gcd
 g=gcd(sr,16000); y=resample_poly(raw,16000//g,sr//g).clip(-32768,32767).astype('<i2')
 r=KaldiRecognizer(model,16000);r.SetWords(True);r.AcceptWaveform(y.tobytes());v=json.loads(r.FinalResult())
 out.append(dict(canonical=x['canonical'],member=x['member'],sha256=x['sha256'],text=e['text'],transcript=v.get('text',''),segments=v.get('result',[]),prior=[(k,z['transcript']) for k,z in e['asr'].items()]))
 print(x['canonical'],v.get('text'),flush=True)
(p/'uncertain-independent-vosk.json').write_text(json.dumps(out,indent=2))
