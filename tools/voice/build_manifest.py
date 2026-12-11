#!/usr/bin/env python3
"""manifest-<lang>.json: normalised text -> audio file, from job lists whose files exist.
    python3 build_manifest.py jobs.json... --root /home/user/TheOneMachine/assets/audio
Later job lists win on the same text."""
import json, os, sys, argparse
ap = argparse.ArgumentParser(); ap.add_argument('jobs', nargs='+'); ap.add_argument('--root', required=True)
a = ap.parse_args()
man = {'he': {}, 'en': {}}
for f in a.jobs:
    for j in json.load(open(f)):
        if os.path.exists(j['out']):
            man[j['lang']][j['text']] = os.path.basename(j['out'])
for lang, m in man.items():
    p = os.path.join(a.root, f'manifest-{lang}.json')
    old = json.load(open(p)) if os.path.exists(p) else {}
    old.update(m)
    json.dump(old, open(p, 'w'), ensure_ascii=False, indent=0, sort_keys=True)
    print(lang, len(old))
