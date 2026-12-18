# usage: python3 -I join_map.py <wav dir> <sentence-map.json> <batch json> <voice tag> <jobs out> [skip ids...]
import json, sys, os, subprocess, tempfile
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..'))
V=os.environ.get('VOICE_WORK') or sys.exit('set VOICE_WORK to a work folder outside the repo')
os.makedirs(V+'/stage/he', exist_ok=True)
sys.path.insert(0, R+'/tools/voice'); from keys import norm, fname
src, mapf, batch, tag, out_jobs = sys.argv[1:6]; skip=set(sys.argv[6:])
mp=json.load(open(mapf))['clips']
d=json.load(open(batch)); L=d if isinstance(d,list) else d.get('lines',d); T={x['id']:x['text'] for x in L}
TRIM='silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse'
tmp=tempfile.mkdtemp(dir=V); jobs=[]
subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','anullsrc=r=24000:cl=mono','-t','0.35','-c:a','pcm_s16le',tmp+'/gap.wav'],check=True)
for cid, sents in mp.items():
    if cid in skip: continue
    parts=[]
    for k,s in enumerate(sents):
        o=f'{tmp}/{cid}_{k}.wav'
        subprocess.run(['ffmpeg','-v','error','-y','-i',src+'/'+s['file'],'-af',TRIM,'-ar','24000','-ac','1','-c:a','pcm_s16le',o],check=True)
        if parts: parts.append(tmp+'/gap.wav')
        parts.append(o)
    lst=f'{tmp}/{cid}.txt'; open(lst,'w').write(''.join(f"file '{p}'\n" for p in parts))
    if cid in T: key=norm(T[cid])
    elif cid.endswith('_female') and cid[:-7] in T: key='\u2640'+norm(T[cid[:-7]])
    else: sys.exit('unmapped '+cid)
    f=fname('he',tag,key); out=V+'/stage/he/'+f
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',lst,'-af','loudnorm=I=-16:TP=-1.5','-ar','24000','-ac','1','-b:a','40k',out],check=True)
    jobs.append({'id':cid,'voice':tag,'text':key,'out':out,'final':R+'/assets/audio/he/'+f,'sentences':len(sents)})
json.dump(jobs, open(V+'/'+out_jobs,'w'), ensure_ascii=False, indent=0)
print('jobs', len(jobs))
