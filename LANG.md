# Auto-language system (23 Dec 2026, Ankush ka order)

- `lang.js` har HTML page ke `</body>` se pehle `<script src="lang.js" defer></script>` se laga hai. Naya page bane ya hourly news update ho to ye tag mat hatao, naye page me bhi lagao.
- Languages: Hindi, English, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi.
- Detection order: (1) visitor ki saved choice (localStorage `ipoalert-lang`), (2) browser ki regional language (hi/bn/ta/te/mr/gu/kn/ml/pa), (3) India timezone (Asia/Kolkata) ho to Hindi default, (4) browser English / bahar ka timezone ho to English (Bangladesh timezone par Bengali).
- Upar right corner me 🌐 language switcher hai; choice localStorage me yaad rehti hai, auto-detection use override nahi karta.
- Dictionary UI strings (nav, headings, table headers, buttons, disclaimer) translate karti hai. Lambi Hindi news articles abhi Hindi me hi rehti hain. Number/date/GMP format same rehta hai; GMP header har language me "unofficial" label ke saath hai.
- Nayi UI string add ho to `lang.js` ke DICT me sab 10 language me uska translation jodo, warna wo string original (Hinglish/Hindi) me dikhegi.
- Search Console verification meta, Analytics G-7MYL0RF4DG, banner, ticker ko is system se koi farak nahi padta.
