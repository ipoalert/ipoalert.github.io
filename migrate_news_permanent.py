#!/usr/bin/env python3
"""Migrate news-1..8.html to permanent news/YYYY-MM-DD-slug.html URLs.
Keeps old URLs as redirect pages, updates listing links, sitemap, registry.
Safe to re-run: skips articles already migrated (registry check)."""
import re, json, os, html
os.chdir(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://ipoalert.github.io"
os.makedirs("news", exist_ok=True)
registry = []
if os.path.exists("news-index.json"):
    registry = json.load(open("news-index.json", encoding="utf-8"))
known = {r["url"] for r in registry}
mapping = {}  # news-N.html -> news/...html

def slug_from_img(img):
    s = img.split("/")[-1].rsplit(".", 1)[0]
    s = re.sub(r"-\d{3,4}(-23dec|-22dec|-21dec|-20dec|-19dec)?$", "", s)
    s = re.sub(r"-(subah|raat|shaam|dopahar)-\d{3,4}-", "", s)
    s = re.sub(r"[^a-z0-9-]", "-", s.lower())
    s = re.sub(r"-+", "-", s).strip("-")
    return s[:70].rstrip("-")

for i in range(1, 9):
    src = f"news-{i}.html"
    if not os.path.exists(src):
        continue
    t = open(src, encoding="utf-8").read()
    if 'http-equiv="refresh"' in t:
        m = re.search(r'url=(news/[^"]+\.html)', t)
        if m:
            mapping[src] = m.group(1)
        continue
    m = re.search(r'application/ld\+json">\s*(\{.*?\})\s*</script>', t, re.S)
    d = json.loads(m.group(1))
    date = d["datePublished"][:10]
    slug = slug_from_img(d["image"])
    rel = f"news/{date}-{slug}.html"
    n = 2
    while os.path.exists(rel) and rel not in known:
        rel = f"news/{date}-{slug}-{n}.html"; n += 1
    mapping[src] = rel
    url = f"{BASE}/{rel}"
    img_url = d["image"]
    # fix relative paths for subdir
    t = t.replace('src="banner.mp4"', 'src="../banner.mp4"')
    t = t.replace('src="lang.js"', 'src="../lang.js"')
    t = t.replace('src="news-img/', 'src="../news-img/')
    t = re.sub(r'href="(?!https?:|#|mailto:)([a-z0-9-]+\.html)', r'href="../\1', t)
    t = t.replace(f"{BASE}/{src}", url)
    # og:image + twitter image (missing before)
    if 'property="og:image"' not in t:
        t = t.replace('<meta property="og:url"',
                      f'<meta property="og:image" content="{img_url}">\n<meta property="og:url"', 1)
    if 'name="twitter:image"' not in t:
        t = t.replace('<meta name="twitter:card" content="summary">',
                      '<meta name="twitter:card" content="summary_large_image">\n'
                      f'<meta name="twitter:image" content="{img_url}">', 1)
    open(rel, "w", encoding="utf-8").write(t)
    if rel not in known:
        registry.append({"url": rel, "headline": d["headline"],
                         "datePublished": d["datePublished"], "image": img_url,
                         "old_url": src})
    # old URL -> redirect page (canonical to permanent)
    redir = f"""<!DOCTYPE html>
<html lang="hi"><head><meta charset="UTF-8">
<title>{html.escape(d['headline'])} | IPO Alert</title>
<link rel="canonical" href="{url}">
<meta http-equiv="refresh" content="0; url={rel}">
<meta name="robots" content="noindex, follow">
</head><body><p>Ye khabar naye pate par hai: <a href="{rel}">{html.escape(d['headline'])}</a></p></body></html>
"""
    open(src, "w", encoding="utf-8").write(redir)
    print(src, "->", rel)

# sidebar/listing links inside permanent articles + listing pages
for path in list(mapping.values()) + ["stock-market-news.html", "index.html", "news.html"]:
    if not os.path.exists(path):
        continue
    t = open(path, encoding="utf-8").read(); orig = t
    for old, new in mapping.items():
        # inside news/ dir, sibling link is just filename; elsewhere news/...
        target = new.split("/", 1)[1] if path.startswith("news/") else new
        t = t.replace(f'href="../{old}"', f'href="{target}"')
        t = t.replace(f'href="{old}"', f'href="{target}"')
    if t != orig:
        open(path, "w", encoding="utf-8").write(t); print("links updated:", path)

registry.sort(key=lambda r: r["datePublished"], reverse=True)
json.dump(registry, open("news-index.json", "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)

# sitemap: drop news-N entries, add permanent ones
sm = open("sitemap.xml", encoding="utf-8").read()
sm = re.sub(r'\s*<url><loc>https://ipoalert\.github\.io/news-\d\.html</loc>.*?</url>', "", sm)
for r in registry:
    loc = f"{BASE}/{r['url']}"
    if loc not in sm:
        sm = sm.replace("</urlset>",
            f'  <url><loc>{loc}</loc><lastmod>{r["datePublished"][:10]}</lastmod>'
            f'<changefreq>never</changefreq><priority>0.7</priority></url>\n</urlset>')
open("sitemap.xml", "w", encoding="utf-8").write(sm)
print("registry:", len(registry), "articles")
