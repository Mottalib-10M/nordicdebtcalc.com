"""Entoure de <!--ex--> … <!--/ex--> les phrases du résumé qui chiffrent l'exemple du site (portage D, 2026-11-27)."""
import re, sys, pathlib
PAT = re.compile(r'H\.ex\.|\bb\.(?!grense)|\bf\.ialt|\bl\.totalt|\b(DAGE|DAGAR|DAGER|START|VARSEL|MANADER|VAADITTU_OSA|VELAT|SKULDER|GJELD)\b|maaliskuussa 2026|in March 2026')
SAUF = {'se/betalningsforelaggande.ts'}  # b = paramètres, pas l'exemple
dry = '--dry' in sys.argv
for f in sorted(pathlib.Path('src/content').glob('*/*.ts')):
    rel = '/'.join(f.parts[-2:])
    if rel in SAUF or rel.endswith('.test.ts'): continue
    s = f.read_text(); out = s
    for m in re.finditer(r"resume: \(H\) => \{?.*?return `(.*?)`;|resume: \(H\) => `(.*?)`", s, re.S):
        g = 1 if m.group(1) is not None else 2
        body = m.group(g)
        if '<!--ex-->' in body: continue
        sents = re.split(r'(?<=[.!?])\s+(?=[A-ZÅÄÖÆØ])', body)
        idx = [i for i, x in enumerate(sents) if PAT.search(x)]
        if not idx: print(rel, 'AUCUN'); continue
        a, b = idx[0], idx[-1]
        new = ' '.join(sents[:a] + ['<!--ex-->' + ' '.join(sents[a:b+1]) + '<!--/ex-->'] + sents[b+1:])
        assert re.sub(r'\s+', ' ', new.replace('<!--ex-->', '').replace('<!--/ex-->', '')) == re.sub(r'\s+', ' ', body), rel
        print(rel, '|', ' '.join(sents[a:b+1])[:160], '... après:', len(sents)-b-1, 'avant:', a)
        out = out.replace(body, new, 1)
    if not dry and out != s: f.write_text(out)
