import pathlib,json,subprocess,zipfile,hashlib,concurrent.futures
root=pathlib.Path(__file__).parent
groups=json.loads((root/'recovery-manifest.json').read_text())
def fetch(pair):
 b,f=pair; d=root/'recovered'/b;d.mkdir(parents=True,exist_ok=True);p=d/f['name']
 if not p.exists() or p.stat().st_size!=f['size']:
  subprocess.run(['curl','-sSL','--fail','--max-time','45','-o',str(p),f['url']],check=True)
 dat=p.read_bytes();sha=hashlib.sha1(b'blob '+str(len(dat)).encode()+b'\0'+dat).hexdigest()
 assert len(dat)==f['size'] and sha==f['gitsha'],(f['name'],sha)
 print(b,f['name'],len(dat),'verified',flush=True)
 return p
pairs=[(g['batch'],f) for g in groups for f in g['files']]
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:list(ex.map(fetch,pairs))
for g in groups:
 b=g['batch']; d=root/'recovered'/b; outer=root/(b+'-recovered.zip')
 with zipfile.ZipFile(outer,'w') as z:
  for f in g['files']:z.write(d/f['name'],f['name'])
 subprocess.run(['python',str(root/'verify.py'),b,str(outer)],check=True)
