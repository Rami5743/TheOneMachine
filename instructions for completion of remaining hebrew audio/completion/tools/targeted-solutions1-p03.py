import sys,json,pathlib,subprocess,numpy as np
from faster_whisper import WhisperModel
batch=pathlib.Path(sys.argv[1]);base=pathlib.Path(__file__).parent
model=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=3,download_root=str(base/'model'))
out=batch/'asr-targeted.json'; rows=json.loads(out.read_text()) if out.exists() else []; done={(x['wav'],x['speed']) for x in rows}
names=['026__01-single','026__02-single','027__01-female','028__01-single','030__03-single','032__01-male','033__01-single','034__01-single','035__01-single','036__02-single','037__02-single','039__01-single','039__02-single','039__03-single','040__01-single','041__02-single','042__01-single','044__01-female','044__01-male','045__02-single','046__01-single','047__02-single','048__02-single','049__01-single','050__02-single','050__03-single','051__01-single']
for k in names:
 f=batch/'wav'/('solutions-1_'+k+'.wav')
 for speed in [0.8,1.1]:
  if (f.name,speed) in done:continue
  x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-af',f'atempo={speed}','-f','f32le','-ac','1','-ar','16000','-']),dtype=np.float32)
  segs,_=model.transcribe(x,language='he',beam_size=5,temperature=0,word_timestamps=False,condition_on_previous_text=False)
  row={'wav':f.name,'speed':speed,'text':' '.join(s.text.strip() for s in segs)}
  rows.append(row); print(json.dumps(row,ensure_ascii=False),flush=True);out.write_text(json.dumps(rows,ensure_ascii=False,indent=2))
