# usage: python3 -I prep_batch.py <wav dir> <batch json> <voice tag> <jobs out>
import json, sys, os, subprocess, glob
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..'))
V=os.environ.get('VOICE_WORK') or sys.exit('set VOICE_WORK to a work folder outside the repo')
os.makedirs(V+'/stage/he', exist_ok=True)
sys.path.insert(0, R+'/tools/voice'); from keys import norm, fname
src, batch, tag, out_jobs = sys.argv[1:5]
d=json.load(open(batch)); L=d if isinstance(d,list) else d.get('lines',d)
byid={x['id']:x for x in L}
jobs=[]
for w in sorted(glob.glob(src+'/*.wav')):
    i=os.path.basename(w)[:-4]
    if i in byid: key=norm(byid[i]['text'])
    elif i.endswith('_female') and i[:-7] in byid: key='♀'+norm(byid[i[:-7]]['text'])
    else: sys.exit('unmapped '+i)
    f=fname('he',tag,key); out=V+'/stage/he/'+f
    subprocess.run(['ffmpeg','-v','error','-y','-i',w,'-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-16:TP=-1.5','-ar','24000','-ac','1','-b:a','40k',out],check=True)
    jobs.append({'id':i,'voice':tag,'text':key,'out':out,'final':R+'/assets/audio/he/'+f})
json.dump(jobs, open(V+'/'+out_jobs,'w'), ensure_ascii=False, indent=0)
print('jobs', len(jobs), 'girl-only keys', sum(j['text'].startswith('♀') for j in jobs))
