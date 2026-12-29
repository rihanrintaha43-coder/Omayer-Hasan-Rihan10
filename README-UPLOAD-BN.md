# Omayer Hasan Rihan — Final Website Repair

এই প্যাকেজে মূল website-এর content ও assets অক্ষত রেখে shared theme, intro behavior, Gallery presentation এবং cache version একসঙ্গে ঠিক করা হয়েছে।

## এই আপডেটে যা করা হয়েছে
- Shared CSS এবং runtime-injected site styles-এর green accent-গুলোকে coordinated midnight-blue / cyan palette-এ রূপান্তর করা হয়েছে।
- ১৩টি HTML page-এর stylesheet/script cache-busting version একসঙ্গে আপডেট করা হয়েছে।
- Home intro-তে Skip Intro control যোগ করা হয়েছে; Reduced Motion চালু থাকলে intro দেখানো হয় না। সাধারণ motion-এ ৪.২ সেকেন্ড display + ১ সেকেন্ড exit রাখা হয়েছে।
- Gallery-তে repository-তে থাকা ৬টি visual asset যোগ করা হয়েছে: profile portrait, চারটি project visual এবং Blue Enigma emblem। এগুলোকে event photo বা certificate বলে উপস্থাপন করা হয়নি।
- Keyboard focus visibility ও responsive Gallery grid যোগ করা হয়েছে।
- style.css-এর style (1).css import বজায় রাখা হয়েছে; কোনো original data, page, image, SVG, legacy file বা nested ZIP মুছে ফেলা হয়নি।

## GitHub-এ আপলোড
ZIP Extract করে ভেতরের সব ফাইল repository root-এ upload/replace করুন—যে root-এ index.html আছে। GitHub Pages deployment শেষ হলে site-টি reload করুন।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
- admin.html এখনো local browser demo; এটি GitHub-এ publish করার admin dashboard নয় এবং secure login/backend নেই।
- Gallery-তে কেবল repository-তে থাকা portrait ও project visuals দেখানো হয়েছে। Event photo/certificate যোগ করতে original files প্রয়োজন।
- Contact page-এ প্রকাশিত email link ব্যবহার করা হয়েছে; কোনো phone number যোগ করা হয়নি।

## পরীক্ষা
এই package-এর source-level check-এ ১৩টি HTML page, JavaScript syntax, CSS parse, cache version, local HTML asset references, image decoding, SVG XML, nested ZIP integrity, intro Skip handler, Reduced Motion gate এবং shared CSS import যাচাই করা হয়েছে। Chromium headless চালিয়ে local page render পরীক্ষা করার চেষ্টা করা হয়েছে, কিন্তু এই runtime-এ browser startup/navigation timeout হয়েছে। তাই browser-rendered visual QA সম্পন্ন হয়নি। Lighthouse, assistive technology এবং physical mobile device testing-ও বাকি। 100% error-free guarantee দেওয়া হচ্ছে না—deploy-এর পর real-device smoke test প্রয়োজন।
