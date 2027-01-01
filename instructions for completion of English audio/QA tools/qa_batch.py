#!/usr/bin/env python3
"""Independent English narration waveform/dual ASR screening; never claims listening."""
import argparse, collections, difflib, hashlib, io, json, math, os, pathlib, re, sys, unicodedata, wave, zipfile
import numpy as np
P=pathlib.Path
def read_json(path): return json.loads(P(path).read_text(encoding='utf8'))
def _json_scalar(obj):
 if isinstance(obj,np.generic):return obj.item()
 raise TypeError(f'Object of type {type(obj).__name__} is not JSON serializable')
def write_json(path,obj):
 p=P(path);p.parent.mkdir(parents=True,exist_ok=True);t=p.with_suffix(p.suffix+'.tmp');t.write_text(json.dumps(obj,ensure_ascii=False,indent=2,default=_json_scalar)+'\n',encoding='utf8');t.replace(p)
def sha(data):return hashlib.sha256(data).hexdigest()
def spec_rows(o):
 if isinstance(o,list):return o
 for k in ('entries','jobs','rows','generation','sentences','clips','files'):
  if isinstance(o.get(k),(list,dict)):return spec_rows(o[k])
 if isinstance(o,dict) and all(isinstance(v,dict) for v in o.values()):return [dict(v,filename=v.get('filename') or k) for k,v in o.items()]
 raise ValueError('Unrecognized generation spec')
def expected_map(path):
 return {(r.get('filename') or r.get('wav') or r['id']+'.wav'):dict(r,filename=(r.get('filename') or r.get('wav') or r['id']+'.wav'),text=r.get('text',r.get('spoken_text',''))) for r in spec_rows(read_json(path))}
UNITS='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS='zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split()
def cardinal(n):
 if n<20:return UNITS[n]
 if n<100:return TENS[n//10]+(' '+UNITS[n%10] if n%10 else '')
 if n<1000:return UNITS[n//100]+' hundred'+(' '+cardinal(n%100) if n%100 else '')
 for scale,word in [(10**12,'trillion'),(10**9,'billion'),(10**6,'million'),(1000,'thousand')]:
  if n>=scale:return cardinal(n//scale)+' '+word+(' '+cardinal(n%scale) if n%scale else '')
def year(n):
 if 1000<=n<2100 and n%100:return cardinal(n//100)+' '+('oh ' if n%100<10 else '')+cardinal(n%100)
 return cardinal(n)
def ordinal(n):
 special={1:'first',2:'second',3:'third',5:'fifth',8:'eighth',9:'ninth',12:'twelfth'}
 if n in special:return special[n]
 if n<20:return cardinal(n)+'th'
 w=cardinal(n)
 if w.endswith('y'):return w[:-1]+'ieth'
 last=n%10
 if last and n%100>=20:return w.rsplit(' ',1)[0]+' '+ordinal(last)
 return w+'th'
CONTRACT={"i'm":"i am","you're":"you are","we're":"we are","they're":"they are","he's":"he is","she's":"she is","it's":"it is","that's":"that is","what's":"what is","there's":"there is","who's":"who is","i'll":"i will","you'll":"you will","we'll":"we will","they'll":"they will","he'll":"he will","she'll":"she will","can't":"can not","cannot":"can not","won't":"will not","don't":"do not","doesn't":"does not","didn't":"did not","isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not","wouldn't":"would not","couldn't":"could not","shouldn't":"should not","haven't":"have not","hasn't":"has not","hadn't":"had not","i've":"i have","you've":"you have","we've":"we have","they've":"they have"}
def tokenize(s,style='cardinal',expand_contractions=True):
 s=unicodedata.normalize('NFKC',s.replace('²',' squared ').replace('³',' cubed ')).replace('’',"'").replace('−','-').lower()
 s=re.sub(r'(?<=\d),(?=\d{3}(?!\d))','',s)
 s=re.sub(r'\b(\d+)(st|nd|rd|th)\b',lambda m:ordinal(int(m[1])),s)
 s=re.sub(r'\b(\d+)s\b',lambda m:cardinal(int(m[1]))+'s',s)
 s=re.sub(r'(?<=\d)\s*[-–]\s*(?=\d)|(?<!\w)-(?=\d)',' minus ',s)
 s=re.sub(r'(?<=[a-z0-9])\s*-\s*(?=\*a\b|(?:in|out)\d+\b|[abdxyz]\b)',' minus ',s)
 s=re.sub(r'(?<!\w)-(?=[abdxyz]\b)',' minus ',s)
 s=re.sub(r'\*a\b',' star a ',s)
 for pattern,replacement in [(r'≤|<=',' less than or equal to '),(r'≥|>=',' greater than or equal to '),(r'≠|!=',' not equal to '),(r'<',' less than '),(r'>',' greater than '),(r'\+',' plus '),(r'×',' times '),(r'÷',' divided by '),(r'(?<=[a-z0-9])/(?=[a-z0-9])',' divided by '),(r'(?<=\d)\^(?=\d)',' to the power of '),(r'=',' equals '),(r'\bequal to\b|\bequal\b',' equals '),(r'\b(?:mucks|mux)\b',' mux '),(r'\b(?:dmux|dee[- ]mucks|d[- ]mucks)\b',' dmux '),(r'\b(?:xor|ex[- ]or|x[- ]or)\b',' xor '),(r'\b(?:prepernum|prepare[- ]num)\b',' prepare num ')]:
  s=re.sub(pattern,replacement,s)
 s=re.sub(r'\b(\d{1,2}):(\d{2})\b',lambda m:cardinal(int(m[1]))+' '+('o clock' if m[2]=='00' else ('oh ' if int(m[2])<10 else '')+cardinal(int(m[2]))),s)
 s=re.sub(r'\b(\d+)\.(\d+)\b',lambda m:cardinal(int(m[1]))+' point '+' '.join(UNITS[int(c)] for c in m[2]),s)
 def cn(m):
  raw=m[0];n=int(raw)
  if len(raw)>1 and (raw.startswith('0') or style=='digits' or style=='binary' and set(raw)<={'0','1'}):return ' '.join(UNITS[int(c)] for c in raw)
  return year(n) if style=='years' and len(raw)==4 else cardinal(n)
 s=re.sub(r'\d+',lambda m:' '+cn(m)+' ',s)
 for acr in ('alu','cpu','ram','rom','pc','ibm','ias','usa','uk','io','pm','am','nand','ng','zr','utf','hz','kb','mhz','prg','wadr','radr'):
  s=re.sub(r'\b'+r'[.\s-]+'.join(acr)+r'\b',acr,s)
 for k,v in [('mr','mister'),('mrs','missus'),('dr','doctor'),('prof','professor')]:s=re.sub(r'\b'+k+r'\b\.?',v,s)
 if expand_contractions:s=re.sub(r"[a-z]+(?:'[a-z]+)+|\bcannot\b",lambda m:CONTRACT.get(m[0],m[0]),s)
 tok=re.findall(r"[a-z]+(?:'[a-z]+)?",s)
 return [t for i,t in enumerate(tok) if not(t=='and' and 0<i<len(tok)-1 and tok[i-1] in {'hundred','thousand','million','billion'} and tok[i+1] in set(UNITS+TENS))]
def variants(s):
 out=[]
 for style in ('cardinal','years','binary','digits'):
  for ec in (True,False):
   t=tokenize(s,style,ec)
   if t not in out:out.append(t)
 return out
def alignment(a,b):
 n,m=len(a),len(b);d=[[0]*(m+1) for _ in range(n+1)]
 for i in range(n+1):d[i][0]=i
 for j in range(m+1):d[0][j]=j
 for i in range(1,n+1):
  for j in range(1,m+1):d[i][j]=min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!=b[j-1]))
 i,j=n,m;ops=[]
 while i or j:
  if i and j and d[i][j]==d[i-1][j-1]+(a[i-1]!=b[j-1]):
   if a[i-1]!=b[j-1]:ops.append(dict(kind='substitute',expected=a[i-1],asr=b[j-1],pos=i-1))
   i-=1;j-=1
  elif i and d[i][j]==d[i-1][j]+1:ops.append(dict(kind='delete',expected=a[i-1],asr=None,pos=i-1));i-=1
  else:ops.append(dict(kind='insert',expected=None,asr=b[j-1],pos=i));j-=1
 return d[n][m],list(reversed(ops))
def compare(exp,hyp):
 best=None
 for a in variants(exp):
  for b in variants(hyp):
   d,ops=alignment(a,b);rat=1-d/max(1,len(a),len(b));key=(d,-rat,abs(len(a)-len(b)))
   if best is None or key<best[0]:best=(key,dict(match=d==0,edits=d,similarity=round(rat,4),word_error_rate=round(d/max(1,len(a)),4),expected_tokens=a,asr_tokens=b,differences=ops))
 return best[1]
def compare_row(row,hyp):
 exp=row.get('qa_expected_text') or row['text']
 result=compare(exp,hyp)
 codes=row.get('qa_binary_codes',[])
 # A number written as digits by ASR cannot resolve how it was spoken.
 ambiguous=bool(result['match'] and any(re.search(r'(?<![a-z0-9])'+re.escape(code)+r'(?![a-z0-9])',hyp,re.I) for code in codes))
 if ambiguous:result['binary_rendering_ambiguous']=True
 return result
def wav_read(data):
 with wave.open(io.BytesIO(data)) as f:
  n,c,sw,sr,comp=f.getnframes(),f.getnchannels(),f.getsampwidth(),f.getframerate(),f.getcomptype()
  if (c,sw,sr,comp)!=(1,2,24000,'NONE'):raise ValueError(f'expected mono PCM16 24kHz; got {c},{sw},{sr},{comp}')
  raw=f.readframes(n)
  if n<=0 or len(raw)!=n*2:raise ValueError('Empty or truncated WAV')
 return np.frombuffer(raw,dtype='<i2').astype(np.float32)/32768,sr
def db(x):return round(float(20*np.log10(max(1e-10,x))),4)
def spans(mask):
 ix=np.flatnonzero(np.diff(np.r_[False,mask,False]));return list(zip(ix[::2],ix[1::2]))
def pitch(x,sr):
 # YIN-like cumulative mean normalized difference; downsample for efficient lag computation.
 rate=8000;y=x[::3];win=400;hop=160;lo,hi=17,114
 vals=[]
 for i in range(0,max(0,len(y)-win),hop):
  w=y[i:i+win];w=w-w.mean()
  if np.sqrt(np.mean(w*w))<.012:continue
  a=w[:win-hi];d=np.array([np.sum((a-w[k:k+win-hi])**2) for k in range(1,hi+1)])
  d=d*np.arange(1,hi+1)/np.maximum(np.cumsum(d),1e-9)
  opts=np.flatnonzero(d[lo-1:]<.19)+lo-1
  if not len(opts):continue
  k=int(opts[0])
  while k+1<len(d) and d[k+1]<d[k]:k+=1
  if d[k]>.19:continue
  f=rate/(k+1)
  if 70<=f<=470:vals.append((round(i/rate,3),f))
 return vals
def metrics(x,sr,text):
 n=len(x);dur=n/sr;hop=480;pad=(-n)%hop;rms=np.sqrt(np.mean(np.pad(x,(0,pad)).reshape(-1,hop)**2,axis=1))
 peak=float(np.max(np.abs(x)));thr=max(.002, float(np.max(rms))*.035);active=rms>=thr;idx=np.flatnonzero(active)
 if not len(idx):return dict(duration_seconds=dur,active_span_seconds=0,peak_dbfs=db(peak),rms_dbfs=db(np.sqrt(np.mean(x*x))),speech_span_rms_dbfs=-200,approx_words_per_second=0,longest_interior_silence_seconds=dur,pitch_hz={},voiced_frame_fraction=0)
 a,b=int(idx[0]),int(idx[-1])+1;lead=a*.02;tail=max(0,dur-b*.02);span=min(dur,b*.02)-lead
 pauses=[dict(start=round((a+i)*.02,3),duration=round((j-i)*.02,3)) for i,j in spans(~active[a:b])]
 contour=pitch(x,sr);pv=np.array([v for _,v in contour]);pd={}
 if len(pv):
  p10,med,p90=np.percentile(pv,[10,50,90]);pd=dict(p10=round(float(p10),2),median=round(float(med),2),p90=round(float(p90),2),p90_p10_semitones=round(float(12*np.log2(p90/p10)),2),frames=len(pv),contour_approx=[[t,round(f,2)] for t,f in contour])
 clipped=int(np.sum(np.abs(x)>=32760/32768))
 return dict(duration_seconds=round(dur,3),active_span_seconds=round(span,3),active_seconds=round(float(sum(active))*.02,3),lead_seconds=round(lead,3),tail_seconds=round(tail,3),longest_interior_silence_seconds=max([p['duration'] for p in pauses],default=0),interior_silences=sorted(pauses,key=lambda p:-p['duration'])[:10],peak_dbfs=db(peak),rms_dbfs=db(np.sqrt(np.mean(x*x))),speech_span_rms_dbfs=db(np.sqrt(np.mean(x[a*hop:min(n,b*hop)]**2))),activity_threshold_dbfs=db(thr),clipped_samples=clipped,clipped_fraction=clipped/n,longest_clip_run=max([b-a for a,b in spans(np.abs(x)>=32760/32768)],default=0),pitch_hz=pd,voiced_frame_fraction=len(pv)/max(1,sum(active)),approx_words_per_second=round(len(tokenize(text))/max(.1,span),3))
def assess(m,asr,text):
 flags=[]
 def add(level,reason,detail):flags.append(dict(level=level,reason=reason,detail=detail))
 if m.get('active_span_seconds',0)<.16:add('error','empty_audio','No sustained audible speech')
 if m.get('clipped_fraction',0)>.003:add('candidate','clipping','Significant clipped sample fraction')
 elif m.get('clipped_samples',0):add('uncertain','peak_near_full_scale','Peak near full-scale; isolated samples do not prove distortion')
 if m.get('lead_seconds',0)>.6 or m.get('tail_seconds',0)>.65:add('candidate','edge_silence','Excessive leading or trailing silence')
 if m.get('longest_interior_silence_seconds',0)>.85:add('candidate','long_internal_pause','Potential unusually long pause; check punctuation')
 if m.get('approx_words_per_second',0)>6.5:add('candidate','implausibly_fast','Rapid speech; check short utterance and word completeness')
 if m.get('approx_words_per_second',4)<1.2 and len(tokenize(text))>3:add('candidate','implausibly_slow','Slow speech; check whether context requires this')
 if m.get('speech_span_rms_dbfs',0)<-30:add('candidate','low_speech_level','May be whispered / too quiet; compare recording voice baseline')
 p=m.get('pitch_hz',{})
 if p.get('p90_p10_semitones',0)>17:add('uncertain','wide_pitch_range','Pitch screening proxy only; false positives possible')
 if not asr:add('candidate','asr_unavailable','No independent transcription')
 elif all(v['match'] for v in asr.values()):pass
 elif any(v['match'] for v in asr.values()):add('uncertain','asr_disagreement','At least one recognizer matches exact text')
 else:
  same=len({tuple(v['asr_tokens']) for v in asr.values()})==1
  add('candidate' if same else 'uncertain','both_asr_same_mismatch' if same else 'both_asr_mismatch','Independent transcriptions do not match source')
 return flags
def main():
 p=argparse.ArgumentParser();p.add_argument('archive');p.add_argument('spec');p.add_argument('out');p.add_argument('--prior',action='append',default=[]);p.add_argument('--vosk',help='Local Vosk model directory; use offline Whisper base.en + unconstrained Vosk instead of Whisper base.en + tiny.en');a=p.parse_args()
 from faster_whisper import WhisperModel
 zpath=P(a.archive);spec=expected_map(a.spec);z=zipfile.ZipFile(zpath);names=z.namelist();missing=set(spec)-set(names);extra=set(names)-set(spec);dup=[n for n,c in collections.Counter(names).items() if c>1]
 if missing or extra or dup or z.testzip():raise ValueError(f'Invalid archive missing {missing} extra {extra} dup {dup}')
 models={};errors={}
 for k in (['base.en'] if a.vosk else ['base.en','tiny.en']):
  try:models[k]=WhisperModel(str(P('english-models/models--Systran--faster-whisper-'+k).resolve()) if (P('english-models/models--Systran--faster-whisper-'+k)/'model.bin').is_file() else k,device='cpu',compute_type='int8',download_root=os.environ.get('ENGLISH_MODELS','english-models'),local_files_only=bool(a.vosk),cpu_threads=3)
  except Exception as e:errors[k]=str(e)
 if a.vosk:
  from vosk import Model,KaldiRecognizer,SetLogLevel
  from scipy.signal import resample_poly
  SetLogLevel(-1)
  models['vosk-en-us']=Model(a.vosk)
 if len(models)<2:raise RuntimeError('Dual ASR not available: '+str(errors))
 entries=[]
 for fn,row in spec.items():
  b=z.read(fn);x,sr=wav_read(b);m=metrics(x,sr,row['text']);asr={}
  for name,model in models.items():
   if name=='vosk-en-us':
    rec=KaldiRecognizer(model,16000);rec.SetWords(True);parts=[]
    pcm=np.clip(np.round(resample_poly(x.astype(np.float64)*32768,2,3)),-32768,32767).astype('<i2')
    for j in range(0,len(pcm),4000):
     if rec.AcceptWaveform(pcm[j:j+4000].tobytes()):parts.append(json.loads(rec.Result()))
    parts.append(json.loads(rec.FinalResult()))
    transcript=' '.join(v.get('text','') for v in parts).strip()
    asr[name]=dict(compare_row(row,transcript),transcript=transcript,segments=[w for v in parts for w in v.get('result',[])])
    continue
   # resample for direct 16k audio; preserve waveform and punctuation; no prompt leakage.
   samples=np.interp(np.arange(0,len(x),sr/16000),np.arange(len(x)),x).astype(np.float32)
   segments,_=model.transcribe(samples,language='en',beam_size=3,temperature=0,condition_on_previous_text=False,vad_filter=False)
   seg=list(segments);transcript=' '.join(v.text.strip() for v in seg).strip();asr[name]=dict(compare_row(row,transcript),transcript=transcript,segments=[dict(start=v.start,end=v.end,avg_logprob=v.avg_logprob,no_speech_prob=v.no_speech_prob) for v in seg])
  flags=assess(m,asr,row['text']);
  if any(v.get('binary_rendering_ambiguous') for v in asr.values()) and not any(v['match'] and not v.get('binary_rendering_ambiguous') for v in asr.values()):flags.append(dict(level='uncertain',reason='binary_rendering_ambiguous',detail='ASR numeral orthography obscures exact digit-by-digit pronunciation; focused QA needed.'))
  status='error' if any(x['level']=='error' for x in flags) else 'candidate' if any(x['level']=='candidate' for x in flags) else 'uncertain' if flags else 'screened'
  entries.append(dict(filename=fn,text=row['text'],qa_expected_text=row.get('qa_expected_text'),qa_binary_codes=row.get('qa_binary_codes',[]),speaker=row.get('speaker'),voice=row.get('voice'),batch=row.get('batch'),route_ids=row.get('route_ids',[]),flags=flags,sha256=sha(b),bytes=len(b),metrics=m,context_review_markers=[],asr=asr,status=status));print(fn,status,flush=True)
 r=dict(schema='english-gemini-qa-v1',archive=zpath.name,archive_path=str(zpath.resolve()),archive_sha256=sha(zpath.read_bytes()),spec=P(a.spec).name,spec_sha256=sha(P(a.spec).read_bytes()),expected_count=len(spec),asr_models=list(models),asr_errors=errors,limitations='Independent ASR and waveform screening only; no claim of listening or speaker identity.',archive_flags=[],entries=entries,actual_count=len(entries),missing=[],extra=[],duplicates=[],voice_baselines={},summary=dict(collections.Counter(x['status'] for x in entries)),archive_structurally_valid=True,retake_candidates=[x['filename'] for x in entries if x['status']=='candidate'],uncertain=[x['filename'] for x in entries if x['status']=='uncertain'])
 write_json(a.out,r);print(r['summary'])
if __name__=='__main__':main()
