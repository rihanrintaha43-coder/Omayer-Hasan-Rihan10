# Omayer Hasan Rihan — সম্পূর্ণ Website Update / GitHub Upload Guide

এই প্যাকেজটি দেওয়া ৪৬-entry ZIP Repository পরীক্ষা করে তৈরি করা হয়েছে। মূল ১৩টি HTML page, বিদ্যমান content/data, image, SVG, legacy CSS/JS এবং nested ZIP backup মুছে ফেলা হয়নি।

## GitHub-এ আপলোড

1. ZIP Extract করুন। Extract করা `Omayer-Hasan-Rihan10-main` ফোল্ডারের **ভেতরের সব ফাইল** Repository root-এ Upload করুন—যে root-এ `index.html` আছে।
2. একই নামের ফাইল Replace করুন। বিশেষভাবে: `site.js`, `index.html`, `about.html`, `achievements.html`, `admin.html`, `blog.html`, `blue-enigma.html`, `card.html`, `challenge.html`, `contact.html`, `cv.html`, `gallery.html`, `organizations.html`, `projects.html`।
3. `style.css`-ও replace করুন/রাখুন; এটি `style (1).css` import করে। **দুটিই Repository root-এ রাখতে হবে।**
4. `blue-enigma-mark.svg`, চারটি `project-*.webp`, `profile-rihan.webp`, `profile-rihan.png` এবং অন্যান্য original asset root-এ রাখুন। ZIP-এ থাকা সব file preserve করুন; `data (1).js`, `data (2).js`, `app.js`, `script.js` এবং nested ZIP-গুলো audit-এ current page include হিসেবে পাওয়া যায়নি, তবে historical/backup হিসেবে রাখা হয়েছে—delete করবেন না।
5. GitHub-এ Commit করুন। Pages deployment শেষ হলে desktop-এ hard refresh (Ctrl+Shift+R) এবং mobile-এ cache clear করে reload দিন।

## কী আপডেট হয়েছে

- Legacy green accent override-কে dark-blue/cyan palette-এ সামঞ্জস্য করা হয়েছে।
- Card/box padding, gap, overflow wrapping ও section description readability-তে final responsive override যোগ হয়েছে।
- Gallery portrait desktop/mobile-এ ছোট 4:5 frame-এ রাখা হয়েছে।
- Home intro-তে OHR mark, orbit rings, name ও `Leadership Through Action.` আছে; standard motion-এ 4.2s display + 1.0s exit (মোট প্রায় 5.2s)। Skip button যোগ হয়েছে; reduced-motion preference থাকলে delay skip হয়।
- Blue Enigma SVG-টি page-এ ব্যবহৃত এবং Blue Enigma project thumbnail-এ contain-fit দেওয়া হয়েছে। চারটি WebP project thumbnail path JS mapping-এ রয়েছে।
- Keyboard focus indicator, reduced-motion override, responsive header tweaks ও cache-busting version update যোগ হয়েছে।

## Audit-এ শনাক্ত বর্তমান/পুরোনো ফাইল

- ১৩টি HTML page-এই `style.css`, `data.js`, `site.js` লোড হয়। `index.html` `home.js` ব্যবহার করে; ৮টি content page `pages.js` ব্যবহার করে; `blue-enigma.html` `blue-enigma.js` ব্যবহার করে। `cv.html`-এ page-specific renderer script নেই, এটি static content page।
- `style.css` হলো active stylesheet এবং `style (1).css`-কে `@import` করে। তাই কোনোটি বাদ দেওয়া যাবে না।
- `data.js` হলো active data source। `data (1).js` ও `data (2).js` আলাদা content snapshot; overwrite/merge করা হয়নি।
- `app.js` ও `script.js` বর্তমান HTML page-গুলোর script include-এ নেই; safety-র জন্য অক্ষত রাখা হয়েছে।
- তিনটি nested ZIP legacy backup; সেগুলোও অক্ষত।

## যাচাই ও সীমাবদ্ধতা

Build-এর আগে সব ১৩টি HTML file-এর local `src`/`href` asset path scan করা হয়েছে; missing local asset পাওয়া যায়নি। Repository-র সব JavaScript file-এ `node --check` চালানো হয়েছে। HTML-এর active script/style references cross-check করা হয়েছে।

Live GitHub Pages deployment, সব device/browser-এ visual rendering, external Google Fonts availability, QR/external services এবং runtime interaction এখানে live server-এ পূর্ণ end-to-end যাচাই করা হয়নি। তাই এটিকে audited repair package বলা হচ্ছে—100% error-free guarantee নয়। GitHub upload-এর পর real-device QA করুন।

## গুরুত্বপূর্ণ

`admin.html` local demo; server-side authentication বা secure cloud admin নয়। `challenge` progress local browser storage-এ থাকতে পারে। কোনো private contact detail যোগ করা হয়নি।
