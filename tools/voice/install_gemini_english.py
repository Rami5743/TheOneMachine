#!/usr/bin/env python3
"""Assemble approved English Gemini sentence WAVs into runtime narration.

Run from repository root; requires ffmpeg and ffprobe. Never replaces Hebrew.
All selected WAV hashes and route membership are checked before writing a manifest.
"""
import argparse, array, collections, concurrent.futures, hashlib, io, json, math, os, pathlib, re, subprocess, sys, tempfile, wave, zipfile
ROOT = pathlib.Path.cwd()
ARCH = ROOT / 'gemini narration archives/english'
MAPS = ROOT / 'instructions for completion of English audio'
AUDIO = ROOT / 'assets/audio/en'
MANIFEST = ROOT / 'assets/audio/manifest-en.json'
PREFIX = re.compile(r'^(?:איינשטיין|סילארד|מזכירה|מהצד השני|אופנהיימר|רוזוולט|פון נוימן|נאנד|פיינמן|לייבסיי|Von Neumann|Oppenheimer|Einstein|Szilard|Secretary|Nand|Feynman|Caller|Roosevelt|Livesay)\s*[:：]\s*')
def norm(t): return re.sub(r'\s+', ' ', re.sub('[\u2066-\u2069\u200e\u200f]', '', PREFIX.sub('', t))).strip()
def digest(b):return hashlib.sha256(b).hexdigest()
def readz(p,n):
    with zipfile.ZipFile(p) as z:return json.loads(z.read(n))
def dump(p,obj):p.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def wav_bytes(raw):
    with wave.open(io.BytesIO(raw)) as w:
        if (w.getnchannels(),w.getsampwidth(),w.getframerate(),w.getcomptype())!=(1,2,24000,'NONE'):
            raise ValueError('Unexpected WAV format')
        return w.readframes(w.getnframes())
def trim(raw):
    a=array.array('h');a.frombytes(raw)
    if sys.byteorder!='little':a.byteswap()
    if not a:raise ValueError('Empty audio')
    # Only trim edge silence, not internal pauses or consonants. 10 ms window,
    # 90 ms guard on both sides of the first/last active window.
    peak=max(abs(x) for x in a); threshold=max(12,peak*10**(-48/20))
    active=[i for i in range(0,len(a),240) if math.sqrt(sum(x*x for x in a[i:i+240])/len(a[i:i+240]))>=threshold]
    if not active:raise ValueError('Silent audio')
    start=max(0,active[0]-2160);end=min(len(a),active[-1]+240+2160)
    return raw[2*start:2*end],start,len(a)-end
def run(args,**kw):return subprocess.run(args,check=True,stdout=subprocess.PIPE,stderr=subprocess.PIPE,**kw)
def main():
    p=argparse.ArgumentParser();p.add_argument('--check-only',action='store_true');p.add_argument('--jobs',type=int,default=min(4,os.cpu_count() or 1));a=p.parse_args()
    c=readz(MAPS/'character-production-maps.zip','all-remaining-character-routes.json')
    n=readz(MAPS/'narrator-production-maps.zip','all-remaining-narrator-routes.json')
    selected=readz(ARCH/'final-selection.zip','selection.json')
    opening=readz(ARCH/'final-selection.zip','opening-approved-selection.json')
    approval=json.loads((ARCH/'approved-selection.json').read_text())
    if approval.get('status')!='approved':raise ValueError('No approval')
    overrides=approval['overrides']
    for k,v in overrides.items():
        if not {'archive','member','sha256'} <= set(v) or k not in selected:raise ValueError('Unexpected override '+k)
        selected[k].update(v)
    assert len(c)==333 and len(n)==1336 and len(selected)==2846 and len(opening)==45
    routes=[]
    for r in c:
        routes.append({'id':r['route_id'],'key':norm(r['text']),'voice':r['voice'],'kind':r['kind'],'sentences':[s['id']+'.wav' for s in r['sentences']],'alias':[]})
    for r in n:
        rr={'id':r['id'],'key':norm(r['key']),'voice':r['voice'],'kind':'narrator','sentences':[s+'.wav' for s in r['sentences']],'alias':[]}
        if r.get('rendered_full_text'):
            rr['alias']=[norm(r['rendered_full_text'])]
        routes.append(rr)
    assert len(routes)==1669
    used=set()
    for r in routes:
        for s in r['sentences']:
            if s not in selected:raise ValueError('Unselected '+s)
            if selected[s]['voice']!=r['voice']:raise ValueError('Wrong voice '+s)
            used.add(s)
    assert used==set(selected), (len(used),len(selected))
    # Same text in two story panels, both separately approved. Use per-panel
    # alias for both and keep default generic text as the first route.
    same=collections.defaultdict(list)
    for r in routes:same[r['key']].append(r)
    duplicates={k:v for k,v in same.items() if len(v)>1}
    assert set(duplicates)=={'Good luck'} and len(duplicates['Good luck'])==2
    for r in duplicates['Good luck']:r['alias'].append('@story:'+r['id'])
    m=json.loads(MANIFEST.read_text())
    opened=json.loads((ARCH/'dialogue_1.1/installed-map.json').read_text())
    for p0 in opened['panels']:
        assert m[norm(p0['text'])]==p0['new_file'] and digest((AUDIO/p0['new_file']).read_bytes())==p0['new_sha256'],p0['panel']
    # Resolve each archived source name to a unique file.
    paths=collections.defaultdict(list)
    for path in ARCH.rglob('*.zip'):paths[path.name].append(path)
    source={}
    for k,s in selected.items():
        xs=paths[s['archive']]
        if len(xs)!=1:raise ValueError(f'Archive {s["archive"]} not unique: {xs}')
        source[k]=xs[0]
    # Verify every selected sentence in one pass and decode to a temporary PCM
    # per canonical member; avoids repeated ZIP scans and keeps memory bounded.
    with tempfile.TemporaryDirectory(prefix='english-voice-') as temp:
        d=pathlib.Path(temp); group=collections.defaultdict(list)
        for k,path in source.items():group[path].append(k)
        tr={}
        for path,keys in group.items():
            with zipfile.ZipFile(path) as z:
                for k in keys:
                    s=selected[k];b=z.read(s['member'])
                    if digest(b)!=s['sha256']:raise ValueError('Hash mismatch '+k)
                    pcm,lead,tail=trim(wav_bytes(b))
                    (d/k).write_bytes(pcm)
                    tr[k]={'archive':s['archive'],'member':s['member'],'sha256':s['sha256'],'trim_start_samples':lead,'trim_end_samples':tail}
        print(f'Verified and trimmed {len(tr)} selected source WAVs across {len(group)} archives.',flush=True)
        if a.check_only:return
        AUDIO.mkdir(parents=True,exist_ok=True)
        outdir=d/'assembled';outdir.mkdir()
        def assemble(r):
            parts=[(d/k).read_bytes() for k in r['sentences']]
            pcm=(b'\0\0'*8400).join(parts)
            out=run(['ffmpeg','-v','error','-f','s16le','-ar','24000','-ac','1','-i','pipe:0','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','24000','-ac','1','-c:a','libmp3lame','-b:a','40k','-f','mp3','pipe:1'],input=pcm).stdout
            if len(out)<100:raise ValueError('Empty MP3 '+r['id'])
            sha=digest(out);name=sha[:16]+'.mp3'
            # Decode every generated file, checking rate/channels/length implicitly
            # through conversion to raw PCM at its expected sample rate.
            decoded=run(['ffmpeg','-v','error','-i','pipe:0','-f','s16le','-ar','24000','-ac','1','pipe:1'],input=out).stdout
            duration=len(decoded)/48000
            if abs(duration-len(pcm)/48000)>.25:raise ValueError('Output duration mismatch '+r['id'])
            return (r,out,{'route_id':r['id'],'key':r['key'],'alias':r['alias'],'voice':r['voice'],'new_file':name,'sha256':sha,'duration_seconds':round(duration,4),'sentences':[dict(tr[k],sentence=k) for k in r['sentences']]})
        result=[]
        with concurrent.futures.ThreadPoolExecutor(max_workers=a.jobs) as pool:
            for i,(r,out,rec) in enumerate(pool.map(assemble,routes),1):
                fn=outdir/rec['new_file']
                if fn.exists() and digest(fn.read_bytes())!=rec['sha256']:raise ValueError('Output filename collision')
                fn.write_bytes(out);result.append(rec)
                if i%100==0:print('Assembled',i,'of',len(routes),flush=True)
        installed={}
        # Exact source keys take priority over whitespace/markup-stripped aliases.
        for r in result:
            k=r['key']
            if k in installed and installed[k]!=r['new_file']:
                if k=='Good luck':continue
                raise ValueError('Ambiguous manifest key '+k)
            installed[k]=r['new_file']
        for r in result:
            for k in r['alias']:
                # A rendered alias can equal a separately recorded plain route.
                # The exact marked source is exposed by data-voice-route in the DOM.
                if k not in installed:installed[k]=r['new_file']
                elif k.startswith('@story:') and installed[k]!=r['new_file']:
                    raise ValueError('Ambiguous story alias '+k)
        for fn in outdir.glob('*.mp3'):
            dst=AUDIO/fn.name
            if dst.exists() and dst.read_bytes()!=fn.read_bytes():raise ValueError('Existing file collision')
            dst.write_bytes(fn.read_bytes())
        m.update(installed)
        for k,fn in m.items():
            if not (AUDIO/fn).is_file():raise ValueError('Missing manifest file '+k)
        dump(MANIFEST,dict(sorted(m.items())))
        dump(ARCH/'installed-english-map.json',{'approval':approval,'selected_sentences':len(selected),'opening_sentences_preserved':len(opening),'routes':len(routes),'new_manifest_keys':len(installed),'manifest_keys':len(m),'unique_generated_mp3s':len(list(outdir.glob('*.mp3'))),'gap_seconds':.35,'output':'24kHz mono MP3 40kbps loudnorm -16 LUFS','entries':result})
        print(f'Installed {len(routes)} routes, {len(installed)} keys, {len(m)} total manifest keys.',flush=True)
if __name__=='__main__':main()
