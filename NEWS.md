# Google News permanent URL system (23 Dec 2026)

- Har khabar ka ALAG permanent URL hota hai: `news/YYYY-MM-DD-<slug>.html`
  (jaise `news/2026-12-23-anjali-allotment.html`). Ek baar publish hua article
  kabhi overwrite/delete mat karo — Google News ko permanent URL chahiye.
- Purane `news-1.html` … `news-8.html` ab redirect page hain (canonical
  permanent URL par). In par nayi khabar mat likho.
- Nayi khabar publish karne ke liye `publish_news.py` use karo:
  `python3 publish_news.py --slug anjali-allotment --title "..." --summary "..." --img news-img/xxx.jpg --body-file body.html`
  Ye khud: permanent article banata hai (sabse naye article ko template bana
  kar), NewsArticle schema + og:image + twitter:image lagata hai,
  `stock-market-news.html` listing me naya card sabse upar jodta hai,
  `sitemap.xml` me naya URL jodta hai aur `news-index.json` registry update
  karta hai. Slug sirf chhote English akshar/ank/hyphen me rakho, khabar ke
  vishay par (company/topic), samay par nahi.
- Listing page par 8 se zyada card ho jayein to sabse purana card listing se
  hata sakte ho, lekin uska article page `news/` me hamesha rahega.
- Har article me: Devanagari Hindi ~500 shabd, source ka naam, disclaimer
  (investment advice nahi), GMP ho to amount + % + unofficial, Analytics
  G-7MYL0RF4DG, `../lang.js` tag, banner `../banner.mp4`.
- Homepage ka Search Console verification meta kabhi mat hatao.
- Deploy: naye `news/*.html`, `stock-market-news.html`, `sitemap.xml`,
  `news-index.json` aur nayi thumbnail GitHub repo
  ipoalert/ipoalert.github.io me commit karo, phir live URL khol kar verify.
