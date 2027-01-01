#!/usr/bin/env python3
"""Restore production workspace from the development branch's durable archives and maps."""
import argparse,json,pathlib,shutil,zipfile
P=pathlib.Path
p=argparse.ArgumentParser();p.add_argument('checkout');p.add_argument('--output',default='.');a=p.parse_args()
repo=P(a.checkout);base=P(a.output);root=base/'english-production';arc=repo/'gemini narration archives/english';ins=repo/'instructions for completion of English audio'
for d in [root/'archives',root/'qa',root/'retakes',base/'tone-audit/english-character-production',base/'narrator-inventory/production',base/'english-gemini']:d.mkdir(parents=True,exist_ok=True)
for name,d in [('character-production-maps.zip',base/'tone-audit/english-character-production'),('narrator-production-maps.zip',base/'narrator-inventory/production')]:
 with zipfile.ZipFile(ins/name) as z:
  for m in z.namelist():assert not m.startswith('/') and '..' not in P(m).parts
  z.extractall(d)
shutil.copy2(ins/'dialogue_1.1_en-sentence-map.json',base/'english-gemini/sentence-map.json')
shutil.copytree(arc/'dialogue_1.1',base/'english-gemini/dialogue_1.1',dirs_exist_ok=True)
shutil.copy2(arc/'dialogue_1.1/approved-selection.json',base/'english-gemini/approved-selection.json')
for f in arc.glob('*/*'):
 if f.parent.name=='dialogue_1.1':continue
 if f.suffix=='.zip' or f.name.endswith('.initial-validation.json'):
  d=root/'archives'/(f.parent.name+'_en');d.mkdir(exist_ok=True);shutil.copy2(f,d/f.name)
 elif f.name.endswith(('-qa.json','-pitch.json')):shutil.copy2(f,root/'qa'/f.name)
 elif f.name.endswith(('-generation.json','-prompt.txt')):shutil.copy2(f,root/'retakes'/f.name)
for f in ins.glob('*retakes01-*'):shutil.copy2(f,root/'retakes'/f.name)
shutil.copy2(arc/'manual-decisions.json',root/'manual-decisions.json')
parts={}
for z in root.joinpath('archives').rglob('*.zip'):
 with zipfile.ZipFile(z) as a:n=len([x for x in a.namelist() if x.endswith('.wav')]);assert a.testzip() is None
 parts[z.name]=dict(count=n,sent=True,downloaded=True,archived=True,qa=(root/'qa'/(z.stem+'-qa.json')).is_file(),qa_archived=(root/'qa'/(z.stem+'-qa.json')).is_file())
specs=[x.name.replace('-generation.json','.zip') for x in root.joinpath('retakes').glob('*-generation.json')]
missing_retakes=[z for z in specs if z not in parts]
n=base/'narrator-inventory/production';idx=json.loads((n/'parts-index.json').read_text());out=n/'combined';out.mkdir(exist_ok=True)
for i in range(0,len(idx),2):
 g=idx[i:i+2];total=sum(x['count'] for x in g);label='-'.join(f"{x['part']:02}" for x in g);(out/f'narrator_en_parts{label}-prompt.txt').write_text(f'Generate exactly {total} actual WAV files using Gemini TTS Erinome in {len(g)} separate flat ZIP archive(s) in the existing private narrator_en folder (create only if absent). Each section has exact filenames; do not merge, edit existing files, or change permissions. Return real download links and SHA-256 whole-archive hashes; verify counts.\n\n'+'\n\n'.join('=== '+x['zip']+' ('+str(x['count'])+' WAV) ===\n'+(n/x['prompt']).read_text() for x in g))
r=root/'retakes';names=[x[:-4] for x in missing_retakes]
if names:
 counts=[len(json.loads((r/(x+'-generation.json')).read_text())) for x in names]
 (r/'character_remaining_en_retakes-combined-prompt.txt').write_text(f'Generate exactly {sum(counts)} actual WAVs in {len(counts)} separate flat ZIPs in existing private folders. Verify counts and actual links, no change permissions or overwrite.\n\n'+'\n\n'.join('=== '+x+'.zip ===\n'+(r/(x+'-prompt.txt')).read_text() for x in names))
print(json.dumps(dict(parts=parts,retakes_remaining=missing_retakes,retake_prompts_archived=specs),indent=2))
