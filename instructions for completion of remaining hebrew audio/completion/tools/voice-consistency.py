"""Screen synthetic narrator takes for relative voice consistency, not identity.
Model: sherpa-onnx 3D-Speaker CAMPPlus VoxCeleb; local only.
No raw embeddings are needed in the repository, only scores and flags.
"""
import pathlib,json,subprocess,sys,numpy as np,sherpa_onnx
root=pathlib.Path(__file__).parent
aud=root/'missing-narration'/'produced'
cache=root/'voice-embeddings-local.json'
rows=json.loads(cache.read_text()) if cache.exists() else []
done={(x['batch'],x['wav']) for x in rows}
config=sherpa_onnx.SpeakerEmbeddingExtractorConfig(model=str(root/'voice-model'/'campplus-vox.onnx'),num_threads=1,debug=False,provider='cpu')
assert config.validate()
extractor=sherpa_onnx.SpeakerEmbeddingExtractor(config)
for f in sorted(aud.glob('*/wav/*.wav')):
 batch=f.parent.parent.name
 if (batch,f.name) in done:continue
 x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-f','f32le','-ac','1','-ar','16000','-']),dtype=np.float32)
 stream=extractor.create_stream();stream.accept_waveform(sample_rate=16000,waveform=x);stream.input_finished()
 if not extractor.is_ready(stream):
  print(batch,f.name,'too short',flush=True);continue
 v=np.array(extractor.compute(stream),dtype=np.float64); v/=max(np.linalg.norm(v),1e-10)
 rows.append({'batch':batch,'wav':f.name,'duration':len(x)/16000,'embedding':v.tolist()})
 cache.write_text(json.dumps(rows,separators=(',',':')))
 print(batch,f.name,len(rows),flush=True)
if not rows:sys.exit(1)
vec=np.array([x['embedding'] for x in rows])
duration=np.array([r['duration'] for r in rows])
ref=vec[duration>=3]
cent=ref.mean(0);cent/=np.linalg.norm(cent)
for _ in range(3):
 sims=ref@cent; sel=sims>=np.quantile(sims,.15)
 cent=ref[sel].mean(0);cent/=np.linalg.norm(cent)
scores=vec@cent
sc=[]
for i,r in enumerate(rows):
 sc.append({k:v for k,v in r.items() if k!='embedding'}|{'cosine_to_robust_centroid':round(float(scores[i]),5)})
summ=[]
for b in sorted(set(r['batch'] for r in sc)):
 subset=[r for r in sc if r['batch']==b];vals=np.array([r['cosine_to_robust_centroid'] for r in subset]);summ.append({'batch':b,'count':len(subset),'median':round(float(np.median(vals)),5),'min':round(float(vals.min()),5),'p10':round(float(np.quantile(vals,.1)),5)})
out={'scope':'Relative synthetic narrator embedding consistency; not biometric identity, not proof of named voice, accent, pronunciation, or acting. Short clips can score low; candidates need context. Robust centroid based on clips at least 3 seconds, trimming low 15% three times. No raw embeddings included.','model':'3dspeaker_speech_campplus_sv_en_voxceleb_16k.onnx','model_source':'https://github.com/k2-fsa/sherpa-onnx/releases/tag/speaker-recongition-models','count':len(sc),'summary':summ,'lowest_scores':sorted(sc,key=lambda r:r['cosine_to_robust_centroid'])[:40],'scores':sc}
(root/'voice-consistency.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
print('done',len(sc),flush=True)
