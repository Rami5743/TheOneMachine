"""Hebrew jobs from niqqud (method B: only heard marks, no meteg).
   python3 build_he_niq.py units.json niq_out.json... -o jobs.json
units: [{id?, text, speaker, niqqud?}] ; niq_out files: [{id, niqqud}] matched by id."""
import json, re, sys, argparse
sys.path.insert(0, '/home/user/TheOneMachine/tools/voice')
from voices import voice
from keys import norm, fname
from xml.sax.saxutils import escape
GUTT = set('אהחע')
def method_b(t):
    # the agents marked every heard reduced "e" with hataf segol; B writes it as a shva,
    # except under a guttural, where a shva cannot stand
    out = []
    for i, ch in enumerate(t):
        if ch == 'ֱ':
            j = i - 1
            while j >= 0 and '֑' <= t[j] <= 'ׇ': j -= 1
            # the letter under the mark is t[j]; is it the first letter of its word?
            k = j - 1
            while k >= 0 and '֑' <= t[k] <= 'ׇ': k -= 1
            first = k < 0 or not ('א' <= t[k] <= 'ת')
            if j >= 0 and t[j] in GUTT: out.append(ch)
            else: out.append('ְ' if first else 'ֶ')   # inside a word a shva reads silent: write the heard e
        else: out.append(ch)
    t = ''.join(out).replace('\u05bd', '')
    # a dagesh only where it changes the sound: ב כ ך פ, and the shuruk in ו
    import re as _re
    def fix(m):
        letter, marks = m.group(1), m.group(2)
        if '\u05bc' not in marks: return m.group(0)
        vowel = _re.search('[\u05b0-\u05bb\u05c7]', marks)
        keep = letter in 'בכךפ' or (letter == 'ו' and not vowel)   # ו without a vowel: shuruk
        return letter + (marks if keep else marks.replace('\u05bc', ''))
    res = _re.sub('([\u05d0-\u05ea])([\u0591-\u05c7]*)', fix, t)
    return res
ap = argparse.ArgumentParser(); ap.add_argument('units'); ap.add_argument('niq', nargs='*'); ap.add_argument('-o', required=True)
a = ap.parse_args()
pointed = {}
for f in a.niq:
    for u in json.load(open(f)): pointed[u['id']] = u['niqqud']
R = '/home/user/TheOneMachine/assets/audio/he/'
jobs, missing = [], 0
for u in json.load(open(a.units)):
    n = u.get('niqqud') or pointed.get(u.get('id'))
    if not n: missing += 1; continue
    v = voice(u['speaker'], 'he'); t = norm(u['text'])
    jobs.append({'id': u.get('id') or u.get('stem'), 'lang': 'he', 'voice': v, 'speaker': u['speaker'],
                 'text': t, 'body': escape(method_b(norm(n))), 'out': R + fname('he', v, t)})
json.dump(jobs, open(a.o, 'w'), ensure_ascii=False, indent=0)
print(len(jobs), 'jobs;', missing, 'without niqqud;', sum(len(j['body']) for j in jobs), 'chars')
