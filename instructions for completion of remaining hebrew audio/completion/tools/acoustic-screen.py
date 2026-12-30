"""Local synthetic narration acoustics screening. No ASR or subjective judgments."""
import json,wave,pathlib,numpy as np
root=pathlib.Path('.')
rows=[]
def analyze(path):
 with wave.open(str(path),'rb') as w:
  sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float32)/32768
 # 40ms pitch-analysis frame at 20ms intervals; remove DC, use normalized autocorrelation.
 sz=int(sr*.04);hop=int(sr*.02)
 if len(x)<sz:return None
 f=np.lib.stride_tricks.sliding_window_view(x,sz)[::hop];rms=np.sqrt(np.mean(f*f,axis=1));thr=max(.003,np.quantile(rms,.90)*.07)
 active=rms>thr;f=f[active].copy();f-=f.mean(1,keepdims=True)
 if len(f)<3:return None
 spec=np.fft.rfft(f,n=2048,axis=1);a=np.fft.irfft(spec*spec.conj(),axis=1)[:,:sz]
 lo=int(sr/480);hi=min(int(sr/75),sz-2)
 ac=a[:,lo:hi+1]/np.maximum(a[:,:1],1e-12);peakmask=(ac[:,1:-1]>=ac[:,:-2])&(ac[:,1:-1]>=ac[:,2:]);candidate=np.where(peakmask,ac[:,1:-1],-1)
 loc=np.argmax(candidate,axis=1)+1;score=ac[np.arange(len(ac)),loc];v=score>.62
 pitch=sr/(loc[v]+lo)
 return {'batch':path.parent.parent.name,'wav':path.name,'duration':len(x)/sr,'active_ratio':float(active.mean()),'rms_active':float(np.median(rms[active])),'voiced_ratio':float(v.mean()),'median_periodicity':float(np.median(score)),'median_f0_hz':float(np.median(pitch)) if len(pitch) else None,'f0_p10':float(np.quantile(pitch,.1)) if len(pitch) else None,'f0_p90':float(np.quantile(pitch,.9)) if len(pitch) else None}
for p in sorted((root/'missing-narration'/'produced').glob('*/wav/*.wav')):
 r=analyze(p)
 if r:rows.append(r)
 print(len(rows),p.name,flush=True)
out={'scope':'Simple periodicity and amplitude screening, not a whisper classifier; unvoiced consonants and short speech are expected and can lower scores. Compare only similar duration/content. Low-voicing flags require review, not automatic rejection.','count':len(rows),'rows':rows}
(root/'acoustic-screen.json').write_text(json.dumps(out,indent=2))
