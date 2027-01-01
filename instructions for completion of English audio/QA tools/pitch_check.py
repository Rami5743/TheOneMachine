#!/usr/bin/env python3
import sys,zipfile,json,numpy as np
from qa_batch import pitch,wav_read
out={}
for zp in sys.argv[1:]:
 d={}
 with zipfile.ZipFile(zp) as z:
  for n in z.namelist():
   x,sr=wav_read(z.read(n));y=np.array([f for _,f in pitch(x,sr)])
   if len(y):
    p10,med,p90=np.percentile(y,[10,50,90]);d[n]=dict(frames=len(y),p10=round(float(p10),1),median=round(float(med),1),p90=round(float(p90),1),range_semitones=round(float(12*np.log2(p90/p10)),1),voiced_high_ratio=round(float(np.mean(y>=235)),3))
   else:d[n]={}
 out[zp]=d
print(json.dumps(out,indent=2))
