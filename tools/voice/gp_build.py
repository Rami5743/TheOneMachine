import json, difflib, re, sys
sys.path.insert(0,'.'); from keys import norm
H = {'vonneumann','livesay','oppenheimer','feynman'}
st = json.load(open('story_now.json'))
NAME = {'vonneumann':'פון נוימן','livesay':'נעמי לייבסיי','oppenheimer':'אופנהיימר','feynman':'פיינמן'}
VAR = {'_baby':'גרסה לשחקנים צעירים מאוד','_young':'גרסה לשחקנים צעירים','_older':'גרסה לשחקנים מבוגרים'}
def story(chs):
    out=[]
    for u in st:
        if u['speaker'] not in H or u['chapter'] not in chs: continue
        note = next((v for k,v in VAR.items() if u['stem'].endswith(k)), '')
        out.append({'id':u['stem'],'speaker':NAME[u['speaker']],'to':'שחקן' if u['he_f']!=u['he_m'] else '','note':note,'text':u['he_m']})
        if u['he_f']!=u['he_m']:
            out.append({'id':u['stem']+'_female','speaker':NAME[u['speaker']],'to':'שחקנית','note':note,'text':u['he_f']})
    return out
J = {}
for f in ['jobs_he_ui_all.json','jobs_he_ui_3batch7.json']:
    for j in json.load(open(f)):
        if j['speaker'] in ('vonneumann','livesay'): J[j['id']] = j
m = json.load(open('/home/user/TheOneMachine/assets/audio/manifest-he.json'))
SKIP = {'u0511','u0512','u0444'}
ids = sorted(k for k in J if k not in SKIP)
for k in ids: assert norm(J[k]['text']) in m, k
def group(lo, hi): return [k for k in ids if lo <= int(k[1:]) <= hi]
FEM = re.compile(r'(?<![א-ת])(תנסי|תראי|שימי|לחצי|המשיכי|חברי|חשבי|את יכולה|את צריכה|את יוצרת|הבחורה|תוכלי|תשכחי)(?![א-ת])')
def ui(prefix, keys, speaker, where):
    out=[]; n=0; prev=None
    for k in keys:
        t = J[k]['text']
        if prev and difflib.SequenceMatcher(None, prev['text'], t).ratio() > 0.8 and FEM.search(t) and not FEM.search(prev['text']):
            prev['to']='שחקן'
            out.append({'id':prev['id']+'_female','speaker':speaker,'to':'שחקנית','note':where,'text':t}); prev=None; continue
        n+=1; prev={'id':f'{prefix}_{n:02d}','speaker':speaker,'to':'','note':where,'text':t}; out.append(prev)
    return out
B = {}
B['2.1-2.4'] = story({'chapter-4','chapter-5','chapter-6','chapter-7'})
B['2.5'] = story({'chapter-8'})
B['2.5-livesay'] = ui('ui_2.5_livesay', group(425,427)+group(445,461)+group(1746,1760), 'נעמי לייבסיי', 'רמזים בחוברת האריתמטיקה ובחדר הַמֶחַשְּׁבִים')
B['2.6-3.3'] = story({'chapter-9'}) + ui('ui_2.6_subtraction', group(830,843), 'פון נוימן', 'הדגמת החיסור ב־ALU על שולחן העבודה, צעד אחר צעד') \
    + story({'chapter-10'}) + ui('ui_3.1_clocked', group(130,137)+group(438,438), 'פון נוימן', 'שולחן עם שעון: מעגל של NOT שמחובר לעצמו') \
    + ui('ui_3.1_flipflop', group(498,510), 'פון נוימן', 'הסבר ה־Flip-Flop על שולחן העבודה') \
    + story({'chapter-11','chapter-12'})
B['3.4-3.6'] = story({'chapter-13','chapter-17','chapter-14'})
B['4.1'] = story({'chapter-15'})
B['4.2-4.4'] = story({'chapter-16','chapter-18','chapter-19'})
B['5.1-5.3'] = story({'chapter-20','chapter-21','chapter-22'})
import subprocess
def feminize(texts):
    js = '''const fs=require("fs"),vm=require("vm");const c={window:{}};c.window=c;vm.createContext(c);
vm.runInContext(fs.readFileSync("/home/user/TheOneMachine/js/feminine-text.js","utf8"),c);
const T=JSON.parse(fs.readFileSync(0,"utf8"));console.log(JSON.stringify(T.map(t=>c.feminizeHebrew(t))));'''
    return json.loads(subprocess.run(['node','-e',js], input=json.dumps(texts), capture_output=True, text=True, check=True).stdout)
for name, b in B.items():
    ids_ = {x['id'] for x in b}
    cand = [x for x in b if x['id'].startswith('ui') and not x['id'].endswith('_female') and x['id']+'_female' not in ids_]
    F = feminize([x['text'] for x in cand])
    MAP = {"בפעם הבאה תנסה": ("תנסה","תנסי"), "התחל מלחשב": ("התחל מלחשב","התחילי מלחשב"),
           "צריך עזרה": ("צריך עזרה","צריכה עזרה"), "אבל שים לב שהביט": ("שים לב","שימי לב")}
    F = [next((t.replace(*v) for k,v in MAP.items() if t.startswith(k)), f) for t, f in zip([x['text'] for x in cand], F)]
    for x, f in zip(cand, F):
        if f != x['text']:
            x['to'] = 'שחקן'
            b.insert(b.index(x)+1, {'id':x['id']+'_female','speaker':x['speaker'],'to':'שחקנית','note':x['note'],'text':f,'runtime':True})
B['2.6-3.3'] = [x for x in B['2.6-3.3'] if x['id'] != 'ui_3.1_flipflop_06_female']
for x in B['2.6-3.3']:
    if x['id'] == 'ui_3.1_flipflop_06': x['to'] = ''
used = set(x['text'] for b in B.values() for x in b) | {'אם אנחנו מחברים את כניסת הבקרה, אז חשבי מה יש בכניסה השנייה.'}
for k in ids: assert J[k]['text'] in used, (k, J[k]['text'][:40])
for name, b in B.items():
    assert len({x['id'] for x in b}) == len(b), name
    json.dump(b, open(f'gp/{name}.json','w'), ensure_ascii=False, indent=1)
    print(name, len(b), sum(len(x['text']) for x in b))
for x in B['2.6-3.3']+B['2.5-livesay']:
    if x['id'].startswith('ui'): print(x['id'], x['to'], ('R' if x.get('runtime') else ' '), x['text'][:60])
