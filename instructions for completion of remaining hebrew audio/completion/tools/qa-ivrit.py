import sys,json,pathlib,subprocess,numpy as np
from faster_whisper import WhisperModel
root=pathlib.Path(__file__).parent
model=WhisperModel('ivrit-ai/whisper-large-v3-turbo-ct2',device='cpu',compute_type='int8',cpu_threads=2,download_root=str(root/'ivrit-model'))
for arg in sys.argv[1:]:
 batch=pathlib.Path(arg)
 audit=batch/'asr-ivrit.json'
 rows=json.loads(audit.read_text()) if audit.exists() else []
 done={x['wav'] for x in rows}
 files=sorted((batch/'wav').glob('*.wav'))
 if (batch/'ivrit-selection.json').exists():
  names=set(json.loads((batch/'ivrit-selection.json').read_text()))
  files=[f for f in files if f.name in names]
 for f in files:
  if f.name in done:continue
  x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-f','f32le','-ac','1','-ar','16000','-']),dtype=np.float32)
  segs,info=model.transcribe(x,language='he',beam_size=3,temperature=0,word_timestamps=True,condition_on_previous_text=False)
  segs=list(segs)
  row={'wav':f.name,'text':' '.join(s.text.strip() for s in segs),'words':[{'word':w.word,'start':w.start,'end':w.end,'prob':w.probability} for s in segs for w in s.words or []],'model':'ivrit-ai/whisper-large-v3-turbo-ct2'}
  rows.append(row);print(batch.name,json.dumps(row,ensure_ascii=False),flush=True);audit.write_text(json.dumps(rows,ensure_ascii=False,indent=2))
