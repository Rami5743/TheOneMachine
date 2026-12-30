"""Approximate acoustic tracks around register tokens; timestamps from ASR.
No forced phoneme alignment, hence not a definitive vowel/stress result.
"""
import numpy as np,json,parselmouth,pathlib,re
from unicodedata import normalize,category
root=pathlib.Path('missing-narration/produced')
rows=[]
for d in sorted(root.iterdir()):
 if not d.is_dir() or not (d/'wav').exists():continue
 samples={}
 for f in [d/'asr-audit.json',d/'asr-ivrit.json']:
  if not f.exists():continue
  for a in json.loads(f.read_text()):
   samples[a['wav']]=a
 for name,a in samples.items():
  words=[w for w in a['words'] if re.search(r"ר(?:ג|ג[׳'])יסטר",w['word'])]
  if not words:continue
  snd=parselmouth.Sound(str(d/'wav'/name));ft=snd.to_formant_burg(time_step=.01,max_number_of_formants=5,maximum_formant=5500);pitch=snd.to_pitch(time_step=.01,pitch_floor=75,pitch_ceiling=500)
  for w in words:
   track=[]
   for t in np.arange(max(0,w['start']-.06),min(snd.duration,w['end']+.06),.02):
    vals=[pitch.get_value_at_time(t)]+[ft.get_value_at_time(i,t) for i in (1,2,3)]
    track.append({'offset':round(float(t-w['start']),3),'f0':round(vals[0]) if np.isfinite(vals[0]) else None,'f1':round(vals[1]) if np.isfinite(vals[1]) else None,'f2':round(vals[2]) if np.isfinite(vals[2]) else None,'f3':round(vals[3]) if np.isfinite(vals[3]) else None})
   rows.append({'batch':d.name,'wav':name,'asr_token':w['word'],'start':w['start'],'end':w['end'],'track':track})
print('register ASR word tracks',len(rows))
pathlib.Path('register-formants.json').write_text(json.dumps({'scope':'Approximate context-based acoustic tracks, ASR word boundaries do not identify first vowel precisely; no automatic vowel/stress verdict. Only transcribed tokens tracked, other register occurrences may not be recognized by ASR.','count':len(rows),'rows':rows},ensure_ascii=False,indent=2))
