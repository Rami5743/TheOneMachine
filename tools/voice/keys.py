import re, hashlib
def norm(text):
    t = re.sub(r'^(?:איינשטיין|סילארד|מזכירה|מהצד השני|אופנהיימר|רוזוולט|פון נוימן|נאנד|פיינמן|לייבסיי|Von Neumann|Oppenheimer|Einstein|Szilard|Secretary|Nand|Feynman|Caller|Roosevelt|Livesay)\s*[:：]\s*', '', str(text))
    t = re.sub(r'[⁦-⁩‎‏]', '', t)
    return re.sub(r'\s+', ' ', t).strip()
def fname(lang, voice, text):
    return hashlib.sha1(f'{lang}|{voice}|{norm(text)}'.encode()).hexdigest()[:16] + '.mp3'
