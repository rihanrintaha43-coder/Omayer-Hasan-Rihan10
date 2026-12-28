# Omayer Hasan Rihan — Premium Website Update Package

এই ZIP আপনার বর্তমান GitHub Pages Website-এর জন্য একটি **complete update patch**। বিদ্যমান HTML pages, profile data, original stylesheets, photos এবং content রেখে shared navigation/interaction, page design polish, project filters ও visual effects উন্নত করা হয়েছে।

## Upload করার নিয়ম

1. ZIP Extract করুন।
2. Extract করা ফাইলগুলো Repository-র Root-এ Upload করুন—যেখানে `index.html` রয়েছে।
3. একই নামের ফাইল Replace করুন:
   - `site.js`
   - `home.js`
   - `pages.js`
   - `blue-enigma-mark.svg`
4. `README-UPLOAD-BN.md` ও `PACKAGE-MANIFEST.txt` চাইলে Repository-তে রেখে দিতে পারেন।
5. GitHub-এ Commit করুন।
6. Live Website খুলে `Ctrl + F5` দিয়ে hard refresh করুন। মোবাইলে browser cache clear করে reload দিন।

## এই Update-এ

- Reference-inspired glass-style sticky header ও responsive slide-out mobile navigation
- Mobile menu backdrop, Escape key close, active navigation এবং dropdown
- Dark/Light theme toggle আগের preference অনুযায়ী রাখা হয়েছে
- Home page OHR intro: 4.2 seconds display + 1.0 second fade/curtain exit = মোট 5.2 seconds
- Secondary pages-এ ছোট branded page transition loader
- Animated stat counters, scroll reveal, card spotlight এবং hover feedback
- Skills, Principles, Education, Project ও অন্যান্য Box-এর spacing/padding/readability refinement
- Gallery portrait ছোট ও responsive
- Projects page-এ category filter chips
- Digital Profile Card-এ public URL QR panel
- 7-Day Challenge-এ circular progress indicator; progress এখনও শুধু visitor-এর নিজের browser/device-এ থাকে
- Blue Enigma-এর নতুন abstract blue signal-aperture symbol
- চারটি project WebP এবং Blue Enigma SVG-এর root-relative image mapping

## Repository-র যেসব ফাইল/Asset অবশ্যই রাখতে হবে

এই Asset-গুলো আপনার Repository-র Root-এ আগে থেকেই রয়েছে। ZIP-এ duplicate করে রাখা হয়নি; আপনার বর্তমান files-ই ব্যবহার হবে:

- `profile-rihan.webp`
- `project-portfolio.webp`
- `project-tvbd-coordination.webp`
- `project-writing-series.webp`
- `project-communication.webp`

আরও রাখবেন:
- `data.js`
- `style.css`
- `style (1).css`
- `index.html` এবং সব বিদ্যমান HTML pages
- `blue-enigma.html` ও `blue-enigma.js`

**`style (1).css` Delete করবেন না।** `style.css` সেটি import করে।

## সীমাবদ্ধতা/সতর্কতা

- Firebase Admin/Firestore backend এই Repository-তে configured নয়। তাই এই package কোনো fake cloud admin, fake authentication বা fake message storage তৈরি করে না; বিদ্যমান Admin Demo যেমন আছে তেমনই থাকে।
- Digital Profile QR তৈরিতে একটি external QR image service ব্যবহৃত হয়; এটি শুধু public page URL encode করে। QR server বন্ধ থাকলে QR image দেখা নাও যেতে পারে, তবে বাকি Digital Card কাজ করবে।
- কোনো GitHub file delete করা হয়নি। এই প্যাকেজ শুধু matching source files replace করার জন্য।

- Challenge fully complete হলে shareable/downloadable PNG completion badge প্রকাশ পায়।
