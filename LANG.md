# Auto-language system (23 Dec 2026, Ankush ka order)

- `lang.js` har HTML page ke `</body>` se pehle `<script src="lang.js" defer></script>` se laga hai. Naya page bane ya hourly news update ho to ye tag mat hatao, naye page me bhi lagao.
- Languages: Hindi, English, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi.
- Detection order: (1) visitor ki saved choice (localStorage `ipoalert-lang`), (2) browser ki regional language (hi/bn/ta/te/mr/gu/kn/ml/pa), (3) India timezone (Asia/Kolkata) ho to Hindi default, (4) browser English / bahar ka timezone ho to English (Bangladesh timezone par Bengali).
- Upar right corner me 🌐 language switcher hai; choice localStorage me yaad rehti hai, auto-detection use override nahi karta.
- Dictionary UI strings (nav, headings, table headers, buttons, disclaimer) translate karti hai. Lambi Hindi news articles abhi Hindi me hi rehti hain. Number/date/GMP format same rehta hai; GMP header har language me "unofficial" label ke saath hai.
- Nayi UI string add ho to `lang.js` ke DICT me sab 10 language me uska translation jodo, warna wo string original (Hinglish/Hindi) me dikhegi.
- Search Console verification meta, Analytics G-7MYL0RF4DG, banner, ticker ko is system se koi farak nahi padta.

## English pure mode (23 Dec 2026)
- en dictionary expanded to 413 exact strings: all UI + body text of index, guides, about/contact/privacy/disclaimer, IPO GMP/allotment/upcoming, IPO news page is pure English in English mode.
- Phrase fallback translates future dynamic Hinglish strings (dates/status/GMP lines) in English mode.
- Long Hindi stock-market news articles (stock-market-news.html cards/body, news/ articles, news-1..8 redirect titles) stay Hindi in every language; phrase engine skips mostly-Devanagari text so it is not garbled. To make article body English, hourly news must publish an English version per article (separate field/URL) — not done yet.
- Source dicts: en-dict-a.json, en-dict-b.json, en-dict-c.json (merged into lang.js; do not deploy these three).

## Sab kuchh har language me (23 Dec 2026, Ankush: "sab kuchh translate hona chahiye har language me ek ek word")
- DICT ab saari 10 languages me 413-413 strings hai (hi/en/bn/ta/te/mr/gu/kn/ml/pa). Hindi mode bhi pure Devanagari hai. Source files: dict-hi.json, dict-bn.json, dict-ta.json, dict-te.json, dict-mr.json, dict-gu.json, dict-kn.json, dict-ml.json, dict-pa.json, en-source-413.json (deploy sirf lang.js karna hai, ye source JSON deploy mat karo).
- Dictionary se translate hue hisse `notranslate` span me band hote hain. Baaki bacha hua text — lambi Hindi news article ki headline/body, stock-market-news cards, roz badalne wali nayi lines — Google Translate layer (translate.google.com element, pageLanguage hi) usi chuni hui language me translate karta hai. Isse har ghante ki nayi khabar bhi bina dictionary update ke har language me translate hogi.
- Shart: har naye page/article me lang.js tag lazmi rakho, warna translation nahi hoga. News article Hindi (Devanagari) me hi likho, wahi source language hai.
- Seema: Google Translate layer internet par nirbhar hai; agar wo load na ho to dictionary wala UI phir bhi translate rahega, sirf news body Hindi reh jayegi. Machine translation me kabhi-kabhi shabd ajeeb ho sakta hai; number/company naam aam taur par waise hi rehte hain. Page title dictionary/phrase se badalta hai, news article ka title tab tak Hindi reh sakta hai.

## Live verification fix (23 Dec 2026)
- Bug tha: English mode me har text node `notranslate` band ho jata tha, isliye Google Translate layer news headline/body translate nahi kar pa raha tha; language badalne par bhi band span bane rehte the. Ab sirf jo dictionary/phrase se pura translate ho (ya number/company naam jaisa surakshit text ho) wahi `notranslate` hota hai, baaki khula rehta hai aur GT layer use translate karta hai. GT trigger ab `googtrans` cookie ke saath hai aur container display:none ki jagah offscreen hai.
- Phrase fallback ab sirf English nahi, saari 10 languages me hai (163 dynamic phrases har language me; source: phrases-bn-ta-te.json, phrases-mr-gu-kn.json, phrases-ml-pa-hi.json — deploy sirf lang.js). Heading fragments ("Current" + "IPO"), pills, table cell lines ("Kal band • Day 1 subs..."), stat cards, guides, disclaimer body ab phrase engine se translate hote hain.
- "Allotinnt" typo dictionary me tha hi nahi; wo GT garble tha. Ab "Allotment" har language me phrase/dictionary se hota hai aur notranslate surakshit hai.
- Ticker/dynamic content baad me aaye to MutationObserver use current language me kar deta hai.
- Seema: lambi Devanagari news headline/body GT layer par nirbhar hai; GT load na ho to wo Hindi rahegi, baaki UI phir bhi translate rahega.

## 23 Dec update: GT widget hata, API engine
- Google Translate widget layer hata diya (body translate nahi karta tha, bar selector dhakta tha, "Allotment" ko "Allotinnt" garble karta tha).
- Ab lang.js dictionary/phrase ke baad bache text nodes ko translate.googleapis.com gtx endpoint se batch (@@@ separator, 1200-char chunk) me translate karta hai, localStorage `ipoalert-tr-<lang>` cache ke saath. API fail ho to dictionary hissa bana rehta hai.
- @handle/URL/email/"IPO Alert" brand protect hote hain. Lambe paragraph sentence-split hote hain.

## 23 Dec fix 2: lamba paragraph, title, saved-language, month/Day
- Protect token ab alphanumeric `ZXQ<n>QXZ` hai. Purana control-char token Google strip karke sirf ank chhod deta tha — wahi tab title "0 — ... | 1" aur footer "YouTube 0" garble tha. Cache key `ipoalert-tr2-<lang>` kar di, purani garbled cache apne aap bekaar.
- Lamba paragraph: 420-char hisse (vakya -> clause -> shabd), chunk kul 900 char / max 6 item. Separator (@@@) bigde to poora chunk drop nahi hota, ek-ek karke dobara translate hota hai; kuch hissa fail ho to baaki translate dikhta hai, cache sirf poora milne par.
- Tab title alag se translate hota hai, suraksha jaanch ke saath (token bacha/bahut chhota/sirf ank ho to asli title rehta hai). API aane tak asli title dikhta hai.
- Saved language pehli load par hi lagu; MutationObserver debounce (600ms) ke saath sirf naye node translate karta hai aur same-language re-apply chalti API ko cancel nahi karta (pehle ticker/dynamic node har baar sequence cancel kar dete the, isliye article Hindi khulta tha). Window load + 1.5s par late content ke liye dobara apply.
- Mahine ke naam (January/Dec aadi) aur "Day 1" har language me deterministic badalte hain, API result par bhi.
- Local test (jsdom + asli gtx API, dopahar-1143 article, saved English): paragraph Devanagari 601 -> 0, title pura English, "YouTube @ipoalertin" sahi, Bengali me paragraph Bengali, "28 Dec" -> "28 ডিসেম্বর", "Day 1" -> "দিন 1".
