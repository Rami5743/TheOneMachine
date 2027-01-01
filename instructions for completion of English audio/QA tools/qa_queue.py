#!/usr/bin/env python3
"""Build a reproducible selected-take queue with explicit conservative QA decisions."""
import argparse, collections, json, pathlib,re,sys
from qa_batch import compare,compare_row,expected_map,read_json,write_json,tokenize
P=pathlib.Path
ORTHO=[(r'\bwork table\b','worktable'),(r'\bstore room\b','storeroom'),(r'\balright\b','all right'),(r'\bok\b','okay'),(r'\bcolour(s|ed)?\b',r'color\1'),(r'\bcentre(s|d)?\b',r'center\1'),(r'\bprogramme(s)?\b',r'program\1'),(r'\bneighbour(s)?\b',r'neighbor\1'),(r'\borganis(e|ed|ing|ation)\b',r'organiz\1'),(r'\bumm+\b','um'),(r'\buhh+\b','uh'),(r'\bahh+\b','ah')]
def ortho(s,expected):
 s=s.lower()
 for p,r in ORTHO:s=re.sub(p,r,s)
 # Proper-name spelling variants only when the source explicitly contains the name.
 for name,variants in {'szilard':'szilard|silard|sillard|zilard|zalard|salard|zillard|selard|zelard|seelard','klara':'klara|clara','turing':'turing|turring|touring','livesay':'livesay|livesey|livsay|libsay|livease|livese|live say'}.items():
  if re.search(r'\b'+name+r'\b',expected.lower()):s=re.sub(r'\b(?:'+variants+r')\b',name,s)
 # ASR typography and exact homophones in named game labels do not establish an audio error.
 if re.search(r'\bits beginning\b',expected,re.I):s=re.sub(r"\bit['’]s beginning\b",'its beginning',s)
 if re.search(r"\bquotient['’]s\b",expected,re.I):s=re.sub(r'\bquotients\b',"quotient's",s)
 if re.search(r'\bjmpcnt\b',expected,re.I):s=re.sub(r'\bjmp[ -]?cnt\b','jmpcnt',s)
 if re.search(r'^\s*\d+\.\s*[^-–—]{1,80}\s+[-–—]\s+(?:a|an)\s+\w',expected,re.I):s=re.sub(r'\s+[-–—]\s+(?=(?:a|an)\b)',' ',s)
 # In a numbered port description a typographic dash is not subtraction; address ranges use “to”.
 if re.search(r'^\s*\d+\.\s*(?:(?:data|address|control)\s+)?(?:input|output)\s*[-–—]\s+a\b',expected,re.I):s=re.sub(r'\b(input|output)\s*[-–—]\s+a\b',r'\1 a',s)
 if re.search(r'^\s*addresses\s+\d+[-–—]\d+\s*[-–—]+\s*(?:input|output)\s*$',expected,re.I):s=re.sub(r'\b(\d+)[-–—](\d+)\b',r'\1 to \2',s)
 if re.search(r'\bwrite address\b',expected,re.I):s=re.sub(r'\bright address\b','write address',s)
 for label in ('wadr','radr'):
  if re.search(r'\b'+label+r'\b',expected,re.I):s=re.sub(r'\b'+label[0]+r'[ -]?a[ -]?d[ -]?r\b',label,s)
 if '2¹⁶' in expected:s=s.replace('2¹⁶','2 to the power of 16')
 if re.search(r'\bbetween writes\b',expected,re.I):s=re.sub(r'\bbetween rights\b','between writes',s)
 if re.search(r'\bprg-adr\b',expected,re.I):s=re.sub(r'\bp[ -]?r[ -]?g[ -]?a[ -]?d[ -]?r\b','prgadr',s)
 if re.search(r'\boverwrote\b',expected,re.I):s=re.sub(r'\bover[ -]wrote\b','overwrote',s)
 if re.search(r'\binto D\b',expected):s=re.sub(r'\bin to d\b','into d',s)
 if re.search(r'\bappear too\b',expected,re.I):s=re.sub(r'\bappear (?:to|two|2)\b','appear too',s)
 if '→' in expected:s=s.replace('→',' arrow ')
 for label in ('oports','iports'):
  if re.search(r'\b'+label+r'\b',expected,re.I):s=re.sub(r'\b'+label[0]+r'[ -]?ports\b',label,s)
 if re.search(r'\brole\b',expected,re.I) and not re.search(r'\broll\b',expected,re.I):s=re.sub(r'\broll\b','role',s)
 if re.search(r"\bnot(?:[’']s)?\b",expected,re.I) and 'knot' not in expected.lower():s=re.sub(r"\bknot(s|[’']s)?\b",lambda m:"not's" if m.group(1) else 'not',s)
 if re.search(r'\bnots\b',expected,re.I):s=re.sub(r"\bknots\b","nots",s).replace("not's","nots")
 if re.search(r'\bors\b',expected,re.I):s=re.sub(r'\boars\b','ors',s)
 for gate in ('not','and','or','xor','nand'):
  if re.search(r'\b'+gate+r'4\b',expected,re.I):s=re.sub(r'\b'+gate+r' (?:for|fore|four)\b',gate+'4',s)
 if re.search(r'\bdmux(?:\d|\b)',expected,re.I):s=re.sub(r'\b(?:de[- ]?mux|d[- ]?mux|dee[- ]?mux)\b','dmux',s)
 if re.search(r"\badd4\b",expected,re.I):s=re.sub(r'\b(?:ad|add) (?:for|fore|four)\b','add4',s)
 for number,word in [(100,'hundred'),(1000,'thousand')]:
  if re.search(r"\b"+word+r"s digit\b",expected,re.I):s=re.sub(r"\b"+str(number)+r"s(?=\s+digit\b)",word+'s',s)
 if re.search(r'\bprepernum\b',expected,re.I):s=re.sub(r'\b(?:prepare[- ]?numb|prepare[- ]?num|preparenum)\b','prepare num',s)
 if re.search(r'\badding to D\b',expected):s=re.sub(r'\badding (?:2|two) ?d\b','adding to d',s)
 if re.search(r'\bInc\b',expected) and 'ink' not in expected.lower():s=re.sub(r'\bink\b','inc',s)
 if re.search(r"\bALU\d+[’']s\b",expected,re.I):s=re.sub(r"\balu[- ]?(\d+)[’']?s\b",r"alu\1's",s)
 if re.search(r'\bhalfadder\b',expected,re.I):s=re.sub(r'\bhalf[ -]?adder\b','halfadder',s)
 if re.search(r'\bfulladder\b',expected,re.I):s=re.sub(r'\bfull[ -]?adder\b','fulladder',s)
 if re.search(r'\bline of thought 2\s*:',expected,re.I):s=re.sub(r'\bline of thought (?:to|too|two)\b','line of thought 2',s)
 for number,word in [(1,'one'),(2,'two'),(4,'four'),(8,'eight'),(10,'ten')]:
  s=re.sub(r"\b(?:"+str(number)+"|"+word+r")[’']?s(?=\s+(?:digit|place|column|bit|group)\b)",word+'s',s)
 return s
def normal_matches(row):
 a=[]
 for k,v in row.get('asr',{}).items():
  if 'transcript' not in v:continue
  raw=compare_row(row,v['transcript']) if row.get('qa_expected_text') else v if 'match'in v else compare(row['text'],v['transcript'])
  exp=row.get('qa_expected_text') or row['text']
  norm=raw if raw['match'] else compare_row(dict(row,qa_expected_text=ortho(exp,exp)),ortho(v['transcript'],exp))
  a.append((k,norm,v['transcript']))
 return a
def classify(q):
 if q.get('status')=='error':return ('retake','structural audio error',0)
 a=normal_matches(q);m=q.get('metrics',{});flags={f['reason'] for f in q.get('flags',[])}
 if len(a)<2:return ('retake','independent transcription unavailable',0)
 n=sum(x[1]['match'] for x in a);dif='; '.join(f'{k}: {t!r}' for k,_,t in a)
 # Strong signal risks, not just an octave-ambiguous pitch range.
 risks=[]
 if m.get('clipped_fraction',0)>.003:risks.append('significant clipped samples')
 if m.get('lead_seconds',0)>.65 or m.get('tail_seconds',0)>.7:risks.append('excessive edge silence')
 if m.get('approx_words_per_second',0)>6.8 and (len(tokenize(q['text']))>3 or m.get('duration_seconds',0)<.5):risks.append('unusually fast speech')
 if m.get('approx_words_per_second',4)<1.1 and len(tokenize(q['text']))>3:risks.append('unusually slow speech')
 if m.get('speech_span_rms_dbfs',0)<-31:risks.append('unusually low speech level')
 if m.get('longest_interior_silence_seconds',0)> (1.4 if re.search(r'[,;.!?…]',q['text'][:-1]) else 1.05):risks.append('unusually long interior pause')
 
 if n:
  if all(not v['match'] or v.get('binary_rendering_ambiguous') for _,v,_ in a):return ('uncertain','ASR writes binary codes as numerals; exact digit-by-digit reading is not established. '+dif,n)
  if risks:return ('retake','; '.join(risks)+'. '+dif,n)
  if n==1 and a[0][0]=='base.en' and not a[0][1]['match'] and a[0][1]['similarity']<.65 and len(tokenize(q['text']))>=4:return ('uncertain','Substantial discrepancy in one recognizer. '+dif,n)
  return ('pass',('Both independent recognizers match (including ordinary spelling variants).' if n==2 else 'One independent recognizer matches; other discrepancy alone is not proof of error.')+' '+dif,n)
 c=[{d['pos'] for d in v.get('differences',[]) if d['kind']!='insert'} for _,v,_ in a]
 common=set.intersection(*c) if c else set()
 # Insertions shared by both recognizers also require targeted review.
 same_tokens=len({tuple(v['asr_tokens']) for _,v,_ in a})==1
 if common or same_tokens or risks:return ('retake','Both transcripts differ in the same or overlapping content, or corroborating signal risk. '+dif+('; '+', '.join(risks) if risks else ''),0)
 return ('uncertain','Different recognizer discrepancies; actual error not established. '+dif,0)
def score(q,c):
 st,reason,matches=c;m=q.get('metrics',{});p=m.get('pitch_hz',{});risks=len([f for f in q.get('flags',[]) if f['level']=='candidate'])
 return (0 if st=='pass' else 1 if st=='uncertain' else 2,-matches,risks,abs(m.get('approx_words_per_second',3)-3),m.get('longest_interior_silence_seconds',0),p.get('p90_p10_semitones',0),q['filename'])
def main():
 p=argparse.ArgumentParser();p.add_argument('--inventory',action='append',required=True);p.add_argument('--qa',action='append',required=True);p.add_argument('--retakes',default='english-production/retakes');p.add_argument('--out',default='english-production/queue');p.add_argument('--manual-decisions',action='append',default=[]);p.add_argument('--emit-retakes',action='store_true');a=p.parse_args()
 inventory={};by_take={};groups=collections.defaultdict(list);qrows=collections.defaultdict(list);manual={}
 for i in a.inventory:inventory.update(expected_map(i))
 for k in P(a.retakes).glob('*-generation.json'):
  for n,r in expected_map(k).items():
   if not r.get('original_filename'):continue
   by_take[n]=dict(r,retake_spec=k.name);groups[r['original_filename']].append(by_take[n])
 for qdir in a.qa:
  for k in P(qdir).rglob('*-qa.json'):
   q=read_json(k)
   if q.get('schema')!='english-gemini-qa-v1' or q.get('partial'):continue
   for e in q['entries']:qrows[e['filename']].append(dict(e,archive=q['archive'],archive_sha256=q['archive_sha256']))
 # Earlier alternatives may predate a persistent retake spec; recover only
 # exact canonical filename prefix plus matching transcript source and voice.
 for fn,qq in qrows.items():
  if fn in inventory or fn in by_take:continue
  canon=re.sub(r'-retake.*\.wav$','.wav',fn)
  if canon not in inventory:continue
  r=inventory[canon]
  if any(q['text']!=r['text'] or q.get('voice')!=r.get('voice') for q in qq):continue
  by_take[fn]=dict(r,filename=fn,original_filename=canon,retake_spec='recovered:'+qq[0]['archive']);groups[canon].append(by_take[fn])
 for k in a.manual_decisions:manual.update(read_json(k))
 decisions={};selection={};status={};requests=[]
 for f,row in inventory.items():
  originals=qrows.get(f,[]);rt=groups[f];allq=originals+[q for r in rt for q in qrows.get(r['filename'],[])]
  if not originals:status[f]='awaiting_initial_qa';continue
  if f in manual:
   d=manual[f];q=next((q for q in allq if q['filename']==d['selected_member'] and q['sha256']==d['sha256']),None)
   if q is None:raise ValueError('Manual decision target absent: '+f)
   st,why=d['status'],d['reason']
  else:
   if any(not qrows.get(r['filename']) for r in rt):status[f]='awaiting_retake_qa';continue
   candidates=[(q,classify(q)) for q in allq];q,c=min(candidates,key=lambda e:score(*e));st,why,_=c
   if st=='retake':
    status[f]='needs_retake';requests.append((row,q,why,len({r['retake_spec'] for r in rt})));continue
   if st=='uncertain' and not rt and row.get('speaker')=='Narrator':
    status[f]='needs_retake';requests.append((row,q,why,0));continue
  if st not in ('pass','uncertain'):status[f]=st;continue
  status[f]='selected' if st=='pass' else 'selected_uncertain'
  decisions[f]=dict(status=st,reason=why,sha256=q['sha256'],selected_member=q['filename'],archive=q['archive'])
  selection[f]=dict(filename=f,text=row['text'],voice=row.get('voice'),speaker=row.get('speaker'),archive=q['archive'],member=q['filename'],sha256=q['sha256'])
 counts=dict(collections.Counter(status.values()));out=P(a.out);write_json(out/'status.json',dict(counts=counts,status=status));write_json(out/'decisions/decisions.json',decisions);write_json(out/'selected/selection.json',selection)
 retake_requests=[];new=[]
 for row,q,why,rounds in requests:
  retake_requests.append(dict(filename=row['filename'],voice=row['voice'],text=row['text'],reason=why,rounds=rounds))
 if a.emit_retakes:
  buckets=collections.defaultdict(list)
  for row,q,why,rounds in requests:
   prefix=re.sub(r'_part\d+\.zip$','',qrows[row['filename']][0]['archive'])
   prefix=re.sub(r'_retakes\d+\.zip$','',prefix)
   prefix=re.sub(r'\.zip$','',prefix)
   if rounds>=3:continue
   for i in range(2 if rounds or len(tokenize(row['text']))<=4 else 1):
    suffix=f"-retake-{'r'+str(rounds+1)+'-' if rounds else ''}{chr(97+i)}"
    fn=row['filename'][:-4]+suffix+'.wav'
    # Prior externally made retakes may use overlapping suffixes; choose a unique member name.
    while fn in by_take or fn in qrows:fn=fn[:-4]+'-new.wav'
    d=(row.get('sentence_direction') or row.get('direction') or '')+' Read the exact sentence, ordinary voice, every word and technical label distinctly; no whisper, no added words. Independent alternative. Focus on the differing words/numbers shown in these independent transcriptions: '+why
    buckets[prefix].append(dict(row,filename=fn,id=P(fn).stem,original_filename=row['filename'],retake_reason=why,direction=d))
  for prefix,items in buckets.items():
   used=[int(m[1]) for z in P(a.retakes).glob(prefix+'_retakes*-generation.json') if (m:=re.search(r'_retakes(\d+)-generation\.json$',z.name))];n=max(used or [0])+1
   for i in range(0,len(items),35):
    g=items[i:i+35];tag=f'{prefix}_retakes{n:02}';n+=1
    spec=P(a.retakes)/(tag+'-generation.json');prompt=P(a.retakes)/(tag+'-prompt.txt')
    write_json(spec,g)
    txt=f'Generate {len(g)} actual whole-sentence WAVs using Gemini TTS only in exact voices, PCM16 mono 24kHz, no music or effects. Save a flat ZIP {tag}.zip in the existing private folder {prefix}; verify counts, real links, SHA256, no permission change or overwriting. Read only exact English text below, not directions or context.'
    for r in g:txt+=f"\n\n{r['filename']} ({r['voice']})\nUnspoken direction: {r['direction']}\nExact English text: {r['text']}"
    prompt.write_text(txt+'\n');new.append(dict(spec=str(spec),prompt=str(prompt),archive=tag+'.zip',count=len(g)))
 print(json.dumps(dict(counts=counts,retake_requests=retake_requests,new_retakes=new),indent=2))
if __name__=='__main__':main()
