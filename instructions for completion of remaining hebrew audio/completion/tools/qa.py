import sys,json,pathlib,subprocess,numpy as np
from faster_whisper import WhisperModel
batch=pathlib.Path(sys.argv[1]);base=pathlib.Path(__file__).parent
model=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=3,download_root=str(base/'model'))
audit=batch/'asr-audit.json';rows=json.loads(audit.read_text()) if audit.exists() else [];done={x['wav'] for x in rows}
for f in sorted((batch/'wav').glob('*.wav')):
 if f.name in done:continue
 x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-f','f32le','-ac','1','-ar','16000','-']),dtype=np.float32)
 segs,info=model.transcribe(x,language='he',beam_size=5,temperature=0,word_timestamps=True,condition_on_previous_text=False);segs=list(segs)
 line={'wav':f.name,'text':' '.join(s.text.strip() for s in segs),'words':[{'word':w.word,'start':w.start,'end':w.end,'prob':w.probability} for s in segs for w in s.words or []]}
 rows.append(line);print(json.dumps(line,ensure_ascii=False),flush=True)
 audit.write_text(json.dumps(rows,ensure_ascii=False,indent=2))
