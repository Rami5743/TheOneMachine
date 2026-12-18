#!/bin/bash
# Overlay the job lists named in JOBS onto manifest-he.json, copy their files in, commit and push.
# usage: VOICE_WORK=<work folder with the job lists> MSG="what" JOBS="jobs_a.json jobs_b.json" TRAILER="<trailer lines>" bash <repo>/tools/voice/gemini/commit_he.sh
REPO=$(cd "$(dirname "$0")/../../.." && pwd)
cd "${VOICE_WORK:?set VOICE_WORK to the work folder that holds the job lists}"
export REPO
python3 - <<'PY'
import json, os, glob, shutil
R = os.environ['REPO'] + '/assets/audio'
import sys
# Overlay mode: start from the manifest in the repo (others edit it too) and
# apply only the job lists named in JOBS (space-separated env var).
m = json.load(open(R + '/manifest-he.json'))
replaced = set()
for f in os.environ.get('JOBS', '').split():
    for j in json.load(open(f)):
        fin = j.get('final', j['out'])
        if j['out'] != fin and os.path.exists(j['out']) and not os.path.exists(fin):
            shutil.copyfile(j['out'], fin)
        if os.path.exists(fin):
            if m.get(j['text']) and m[j['text']] != os.path.basename(fin): replaced.add(m[j['text']])
            m[j['text']] = os.path.basename(fin)
json.dump(m, open(R + '/manifest-he.json', 'w'), ensure_ascii=False, indent=0, sort_keys=True)
keep = set(m.values())
# Only the files this run replaced: others' unreferenced files are theirs to remove.
for f in replaced - keep:
    if os.path.exists(R + '/he/' + f): os.remove(R + '/he/' + f)
print('he manifest', len(m))
PY
cd "$REPO"
v=$(grep -o 'const MANIFEST_VERSION = "v[0-9]*"' js/voice-audio.js | grep -o '[0-9]*'); n=$((v+1))
sed -i "s/const MANIFEST_VERSION = \"v$v\"/const MANIFEST_VERSION = \"v$n\"/" js/voice-audio.js
sed -i "s/js\/voice-audio.js?v=v[0-9]*-voices-1/js\/voice-audio.js?v=v$n-voices-1/" index.html
git add assets/audio js/voice-audio.js index.html
git commit -q -m "Recorded narration: $MSG

${TRAILER:?set TRAILER to the commit trailer lines}"
for t in 1 2 3; do git push -q origin HEAD:claude/github-project-editing-bw3mcp 2>&1 | grep -v '^remote:' && { git fetch -q origin claude/github-project-editing-bw3mcp; git merge -q --no-edit FETCH_HEAD; } || break; done
git log --oneline -1
