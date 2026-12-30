import sys,json,pathlib,subprocess,numpy as np
from faster_whisper import WhisperModel
batch=pathlib.Path(sys.argv[1]);base=pathlib.Path(__file__).parent
model=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=3,download_root=str(base/'model'))
out=batch/'asr-targeted.json'; rows=json.loads(out.read_text()) if out.exists() else []; done={(x['wav'],x['speed']) for x in rows}
names=['001__01-single','002__01-single','005__01-single','005__02-single','007__01-single','007__03-single','008__01-single','009__02-single','009__03-single','010__01-single','010__02-single','013__02-single','014__01-single','014__03-single','015__01-single','015__02-single','017__01-single','019__02-single','021__01-single','022__01-single','023__01-single','024__03-single','025__02-single']
for k in names:
 f=batch/'wav'/('solutions-1_'+k+'.wav')
 for speed in [0.8,1.1]:
  if (f.name,speed) in done:continue
  x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-af',f'atempo={speed}','-f','f32le','-ac','1','-ar','16000','-']),dtype=np.float32)
  segs,_=model.transcribe(x,language='he',beam_size=5,temperature=0,word_timestamps=False,condition_on_previous_text=False)
  row={'wav':f.name,'speed':speed,'text':' '.join(s.text.strip() for s in segs)}
  rows.append(row); print(json.dumps(row,ensure_ascii=False),flush=True);out.write_text(json.dumps(rows,ensure_ascii=False,indent=2))
