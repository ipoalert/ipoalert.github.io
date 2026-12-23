#!/usr/bin/env python3
"""Publish a NEW hourly news article at a permanent URL.
Usage: python3 publish_news.py --slug anjali-allotment --title "..." \
  --summary "..." --img news-img/xxx.jpg --body-file body.html
Creates news/YYYY-MM-DD-<slug>.html from the newest existing article as
template, prepends a card to stock-market-news.html, updates sitemap.xml
and news-index.json. Never overwrites an existing article."""
import argparse, re, json, os, html
from datetime import datetime, timezone, timedelta
os.chdir(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://ipoalert.github.io"
IST = timezone(timedelta(hours=5, minutes=30))
ap = argparse.ArgumentParser()
ap.add_argument("--slug", required=True)
ap.add_argument("--title", required=True)
ap.add_argument("--summary", required=True)
ap.add_argument("--img", required=True, help="path like news-img/xxx.jpg")
ap.add_argument("--body-file", required=True, help="HTML body of the article")
a = ap.parse_args()
slug = re.sub(r"[^a-z0-9-]", "-", a.slug.lower()).strip("-")
now = datetime.now(IST)
date, rel = now.strftime("%Y-%m-%d"), f"news/{now:%Y-%m-%d}-{slug}.html"
assert not os.path.exists(rel), f"{rel} pehle se hai — slug badlo, overwrite mat karo"
registry = json.load(open("news-index.json", encoding="utf-8"))
template = registry[0]["url"]
t = open(template, encoding="utf-8").read()
old = json.loads(re.search(r'application/ld\+json">\s*(\{.*?\})\s*</script>', t, re.S).group(1))
body = open(a.body_file, encoding="utf-8").read()
url, img_url = f"{BASE}/{rel}", f"{BASE}/{a.img}"
esc = lambda s: html.escape(s, quote=True)
t = t.replace(old["headline"], a.title)
for pat in [r'(<meta name="description" content=")[^"]*(")',
            r'(property="og:description" content=")[^"]*(")',
            r'(name="twitter:description" content=")[^"]*(")']:
    t = re.sub(pat, r"\g<1>" + esc(a.summary) + r"\g<2>", t)
t = t.replace(old["image"], img_url)
t = t.replace("../" + old["image"].split("ipoalert.github.io/")[1], "../" + a.img)
t = t.replace(f"{BASE}/{template}", url)
schema = {"@context": "https://schema.org", "@type": "NewsArticle",
          "headline": a.title, "description": a.summary, "image": img_url,
          "datePublished": now.isoformat(timespec="seconds"),
          "dateModified": now.isoformat(timespec="seconds"),
          "author": {"@type": "Organization", "name": "IPO Alert India"},
          "publisher": {"@type": "Organization", "name": "IPO Alert India"},
          "mainEntityOfPage": url, "inLanguage": "hi-IN"}
t = re.sub(r'(application/ld\+json">\s*)\{.*?\}(\s*</script>)',
           lambda m: m.group(1) + json.dumps(schema, ensure_ascii=False) + m.group(2),
           t, flags=re.S)
# body: replace between main article img and sidebar
t, n = re.subn(r'(<img src="\.\./' + re.escape(a.img) + r'"[^>]*>).*?(</div><aside)',
               lambda m: m.group(1) + body + m.group(2), t, flags=re.S)
assert n == 1, "template body marker nahi mila"
open(rel, "w", encoding="utf-8").write(t)
# listing card on top
s = open("stock-market-news.html", encoding="utf-8").read()
card = (f'<article class="news-card"><img src="{a.img}" alt="{esc(a.title)}">'
        f'<div class="pad"><h2><a href="{rel}" style="color:inherit;text-decoration:none">'
        f'{a.title}</a></h2><p class="sum">{a.summary}</p>'
        f'<details><summary><a href="{rel}">पूरी खबर पढ़ें →</a></summary>'
        f'<div class="full">{body}</div></details></div></article>')
idx = s.find('<article class="news-card">')
s = s[:idx] + card + s[idx:]
open("stock-market-news.html", "w", encoding="utf-8").write(s)
# sitemap + registry
sm = open("sitemap.xml", encoding="utf-8").read()
if url not in sm:
    sm = sm.replace("</urlset>",
        f'  <url><loc>{url}</loc><lastmod>{date}</lastmod>'
        f'<changefreq>never</changefreq><priority>0.7</priority></url>\n</urlset>')
    open("sitemap.xml", "w", encoding="utf-8").write(sm)
registry.insert(0, {"url": rel, "headline": a.title,
                    "datePublished": schema["datePublished"], "image": img_url})
json.dump(registry, open("news-index.json", "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print("published:", url)
