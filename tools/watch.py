"""Checks official websites once a day. If a page mentions something new about admissions or dates,
or a date in content.js has just passed, it writes report.md, which the workflow turns into a GitHub issue."""
import concurrent.futures as cf, datetime as dt, hashlib, html, json, os, re, ssl, urllib.request
STATE = os.environ.get('STATE', 'state/pages.json')
src = open('content.js', encoding='utf-8').read()
urls = sorted(set(re.findall(r"https?://[^'\"\s]+\.(?:gov|nic|ac|org|edu)\.in[^'\"\s]*", src)))
WORD = re.compile(r'admission|last date|apply|application|registration|notif|extend|schedule|lottery|2027|2028|प्रवेश|आवेदन|अंतिम तिथि', re.I)
ctx = ssl.create_default_context(); ctx.check_hostname = False; ctx.verify_mode = ssl.CERT_NONE  # many government sites have broken certificates; nothing private is sent
def lines(u):
    try:
        r = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (compatible; VidyaFinder date check, once a day)'})
        t = urllib.request.urlopen(r, timeout=25, context=ctx).read(900000).decode('utf-8', 'ignore')
    except Exception:
        return u, None
    t = re.sub(r'(?is)<(script|style|noscript).*?</\1>', ' ', t)
    t = html.unescape(re.sub(r'<[^>]+>', '\n', t))
    return u, sorted({re.sub(r'\s+', ' ', x).strip()[:180] for x in t.split('\n') if 12 < len(x.strip()) < 400 and WORD.search(x)})
old = json.load(open(STATE)) if os.path.exists(STATE) else {}
new, out, down = dict(old), [], []
key = lambda s: hashlib.sha1(s.encode()).hexdigest()[:12]
with cf.ThreadPoolExecutor(12) as ex:
    for u, L in ex.map(lines, urls):
        if L is None: down.append(u); continue
        if u in old:
            fresh = [x for x in L if key(x) not in set(old[u])]
            if fresh: out.append((u, fresh[:6]))
        new[u] = [key(x) for x in L][:400]
os.makedirs(os.path.dirname(STATE), exist_ok=True); json.dump(new, open(STATE, 'w'))
today = dt.date.today(); y = (today - dt.timedelta(days=1)).isoformat()
names = re.findall(r"n:(?:'([^']*)'|\"([^\"]*)\"),o:'([\d-]*)',c:'([\d-]*)'", src)
closed = [a or b for a, b, o, c in names if c == y]
clean = lambda s: s.replace('`', "'").replace('@', '(at)')
with open('report.md', 'w', encoding='utf-8') as f:
    if out or closed:
        f.write('Check each item on the official page, then correct `content.js` if a date has changed.\n')
        if closed: f.write('\n### Closed yesterday\n' + ''.join(f'- {clean(x)}\n' for x in closed))
        if out: f.write('\n### New text on official pages\n')
        for u, L in out[:40]: f.write(f'\n{u}\n```\n' + '\n'.join(clean(x) for x in L) + '\n```\n')
print(f'{len(urls)} pages, {len(out)} changed, {len(down)} did not answer, {len(closed)} closed yesterday')
