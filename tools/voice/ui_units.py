import json, re, sys, subprocess
sys.path.insert(0, '/tmp/claude-0/s/096303998897/scratchpad/voice')
from keys import norm
U = json.load(open('/tmp/claude-0/s/096303998897/scratchpad/voice/ui.json'))
EXCLUDE_FILES = ('achievements-data.js', 'rankings.js', 'toolbar-view.js', 'auth.js', 'board-render.js', 'splitter-resize.js', 'warehouse-hotspots.js')
EXCLUDE_OWNERS = {'data.js:CHAPTERS', 'data.js:PARTS', 'app.js:renderMenu', 'app.js:renderSettings', 'app.js:renderMyPrograms',
                  'app.js:renderMyCards', 'app.js:chapterButtonHtml', 'app.js:accountMenuButton', 'app.js:pageBackButton',
                  'app.js:feminineTextMap', 'app.js:EXPLANATION_SECTIONS', 'app.js:loadProgressFromFile', 'app.js:importProgramBundle',
                  'app.js:importCardBundle', 'app.js:saveRankingsNickname', 'app.js:exportWorkspaceAsSolutionDoc', 'app.js:validateCardName',
                  'app.js:WORKSPACE_COMPONENT_DEFS', 'app.js:portsFramePins', 'app.js:splitterPins', 'app.js:hintButtonLabel', 'app.js:workspaceStatusText'}
SPK = {
 'livesay': ['LIVESAY_OFFICE_TEXT', 'LIVESAY_ALONE_TEXT', 'binHintList', 'notebookColumnTextHint', 'notebookColumnPrompt', 'NOTEBOOK_HINT_NOTE'],
 'nand': ['NAND_MONOLOGUE_TEXTS', 'nand-monologue-view.js'],
 'bus': ['BUS_MONOLOGUE'], 'splitter': ['SPLITTER_MONOLOGUE'], 'nails': ['NAIL_MONOLOGUE'],
 'vonneumann': ['SUBTRACTION_DEMO_TEXTS', 'CLOCKED_SCRIPT', 'FF_EXPLAIN', 'MUX_DEMO', 'MUX_GOAL_LINES', 'renderClockedIntro', 'renderFfExplain'],
 'gnome': ['ASSEMBLER_PAGES', 'renderAssemblerBubble'],
}
def speaker(owner, text):
    if 'אל תספר לג\'ון שאני עוזר' in text: return 'gnome'
    for sp, keys in SPK.items():
        for k in keys:
            if owner.endswith(':' + k) or owner.startswith(k + ':') or owner == k: return sp
    return 'narrator'
out = []
for u in U:
    o = u.get('owner', '?')
    if o.split(':')[0] in EXCLUDE_FILES or o in EXCLUDE_OWNERS: continue
    out.append({'speaker': speaker(o, u['he_m']), 'owner': o, 'he_m': norm(u['he_m']), 'he_f': norm(u['he_f']), 'en': norm(u['en'])})
# the notebook's column hints (templates over the column names) — built here, English via the runtime
extra = []
NAMES = ["אחדות", "עשרות", "מאות", "אלפים"]
extra.append(("livesay", "התחל מלחשב את הסכום של ספרת האחדות של המספר הראשון עם ספרת האחדות של המספר השני."))
for n in NAMES[1:]:
    base = f"המשך לספרת ה{n}: חבר את ספרת ה{n} של המספר הראשון עם ספרת ה{n} של המספר השני"
    extra += [("livesay", base + ", ואל תשכח להוסיף את הספרה שנשאת מהשלב הקודם."), ("livesay", base + ".")]
extra.append(("livesay", "צריך עזרה עם הרמז הראשון?"))
for n in NAMES[1:]: extra.append(("livesay", f"צריך עזרה עם חישוב ספרת ה{n}?"))
json.dump([e[1] for e in extra], open('/tmp/claude-0/s/096303998897/scratchpad/voice/extra_he.json', 'w'), ensure_ascii=False)
tr = json.loads(subprocess.run(['node', '/tmp/claude-0/s/096303998897/scratchpad/voice/tr_extra.js'], capture_output=True, text=True, check=True).stdout)
have = {x['he_m'] for x in out}
for (sp, t), (f, e) in zip(extra, tr):
    if norm(t) in have:
        for x in out:
            if x['he_m'] == norm(t): x['speaker'] = sp
        continue
    out.append({'speaker': sp, 'owner': 'notebook-template', 'he_m': norm(t), 'he_f': norm(f), 'en': norm(e)})
json.dump(out, open('/tmp/claude-0/s/096303998897/scratchpad/voice/ui_units.json', 'w'), ensure_ascii=False, indent=1)
import collections
print(len(out), 'he chars', sum(len(x['he_m']) for x in out), 'fem differ', sum(x['he_f'] != x['he_m'] for x in out), 'en chars', sum(len(x['en']) for x in out))
print(collections.Counter(x['speaker'] for x in out))
