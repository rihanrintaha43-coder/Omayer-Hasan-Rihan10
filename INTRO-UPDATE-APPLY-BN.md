# OHR Website — Intro Fix Apply Guide

এই প্যাকেজে Home Intro-এর critical fix ও responsive premium styling অন্তর্ভুক্ত আছে।

## GitHub-এ আপলোড

1. `OHR-Premium-Intro-Fix-GitHub-Ready.zip` extract করুন।
2. Extract করা `Omayer-Hasan-Rihan10-main` folder-এর ভেতরের website files GitHub repository `Omayer-Hasan-Rihan10`-এর root-এ upload/replace করুন।
3. Commit message দিতে পারেন: `Fix OHR intro loading sequence and premium animation`.
4. GitHub Actions / GitHub Pages deployment শেষ হলে website নতুন tab-এ খুলে test করুন।

## যে পরিবর্তনগুলো হয়েছে

- `index.html`: Static intro markup ও independent timing script যোগ করা হয়েছে।
- `style.css`: Premium animated orbit rings, logo, glow, progress line, responsive layout ও fade-out styling যোগ করা হয়েছে।
- `site.js`: পুরোনো late-generated intro block সরানো হয়েছে; shared site functionality রাখা হয়েছে।
- ১৩টি HTML page-এ shared CSS/JS asset cache-busting version update করা হয়েছে।

পুরো ZIP upload করলে সব file একই revision-এ থাকবে। শুধু তিনটি source file replace করলে অন্য HTML page-এর cache-busting references পুরোনো থাকতে পারে; তাই পুরো package upload করাই ভালো।

## Local browser test

Project root-এ terminal খুলে চালান:

```bash
python -m http.server 8000
```

তারপর `http://localhost:8000/` খুলুন। Intro প্রায় ৫.২ সেকেন্ডে শেষ হওয়ার কথা। Skip button-ও পরীক্ষা করুন।
