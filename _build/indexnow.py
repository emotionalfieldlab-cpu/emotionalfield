"""Submit the pages with the newest <lastmod> in sitemap.xml to IndexNow. The key file lies in the site root."""
import json, re, time, urllib.error, urllib.request
from pathlib import Path
root = Path(__file__).resolve().parents[1]
key = next(p.stem for p in root.glob('*.txt') if re.fullmatch(r'[0-9a-f]{32}', p.stem))
urls = re.findall(r'<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>', (root / 'sitemap.xml').read_text())
last = max(d for _, d in urls)
body = dict(host='emotionalfield.org', key=key, keyLocation=f'https://emotionalfield.org/{key}.txt', urlList=[u for u, d in urls if d == last])
req = urllib.request.Request('https://api.indexnow.org/indexnow', json.dumps(body).encode(), {'Content-Type': 'application/json; charset=utf-8'})
for wait in (0, 60, 120):  # right after a deployment the key file may not be visible to the service yet
    time.sleep(wait)
    try:
        with urllib.request.urlopen(req) as r: print(r.status, len(body['urlList']), 'URLs')
        break
    except urllib.error.HTTPError as e:
        print(e.code, e.read().decode(errors='replace'))
        if wait == 120: raise
