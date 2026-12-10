import re
PUNCT = '.,!?…:;"()[]–—״“”\'„'
def tokens(text):
    out = []
    for piece in text.split():
        core = piece.strip(PUNCT)
        # keep a trailing geresh of words like ג'
        if piece.endswith("'") and re.search(r"[גזצחת]'$", piece.rstrip(PUNCT[:-1])):
            core = piece.rstrip(PUNCT.replace("'", "")).lstrip(PUNCT)
        if core and re.search(r"[0-9A-Za-zא-ת*]", core):
            out.append(core)
    return out
