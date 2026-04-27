import os, re
files = set(os.listdir('.'))
text = open('index.js', 'r', encoding='utf-8').read()
refs = set(re.findall(r"image:\s*'([^']+)'", text))
missing = [ref for ref in refs if ref not in files]
print('refs', len(refs))
print('missing', len(missing))
for m in missing:
    print('MISSING', m)
