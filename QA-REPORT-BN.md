# OHR Portfolio — QA Report

তারিখ: 29 ডিসেম্বর 2026

## সংশোধিত সমস্যা

1. Mobile hero section-এ experience floating card ও photo caption-এর overlap কমাতে পৃথক vertical positions, stacking order ও bounded card widths যোগ করা হয়েছে।
2. Mobile statistics-কে 2-column grid-এর প্রতিটি cell-এ vertical layout করা হয়েছে, ফলে number ও label আলাদা লাইনে থাকে।
3. Counter animation-এ 03 ও 01-এর leading zero রাখা হয়েছে।
4. Blue Enigma-এর Clarity, Consistency, Collaboration ও Contribution-এর data data.js-এ যোগ করা হয়েছে; click ও arrow/Home/End keyboard navigation যোগ হয়েছে।
5. Challenge page-এ completion-panel variable initialization আগেই করা হয়েছে, যাতে Temporal Dead Zone error না হয়। localStorage unavailable হলেও page যেন ভেঙে না যায়, সেই guard যোগ করা হয়েছে।
6. Email data centralised করা হয়েছে; footer, contact page, digital card ও vCard একই email source ব্যবহার করে।
7. Homepage intro heading-কে non-heading text করা হয়েছে, ফলে primary page-এর H1 hierarchy ঠিক থাকে।
8. সব 13টি HTML page-এ unique description, canonical URL, favicon এবং Open Graph/Twitter metadata যোগ করা হয়েছে। Admin page noindex।
9. Subpage-এ skip-to-content link, menu aria-controls/expanded state এবং More menu keyboard state যোগ হয়েছে। Escape দিয়ে menu বন্ধ হলে expanded state reset হয়।
10. Primary navigation থেকে local-only Admin Demo সরানো হয়েছে।
11. Favicon, robots.txt ও sitemap.xml যোগ করা হয়েছে।
12. পুরোনো duplicate/backup/document files _archive/-এ সংরক্ষণ করা হয়েছে। style (1).css root-এ রাখা হয়েছে, কারণ মূল style.css সেটি import করে।

## Verification scope
- GitHub source files ও commit/deploy status পরীক্ষা করা হয়েছে।
- JavaScript source syntax ও static HTML references validate করা হয়েছে।
- Mobile hero/stats CSS-এর visual regression আলাদাভাবে পরীক্ষা করা প্রয়োজন।
- GitHub Pages deployment complete হওয়ার পর বাস্তব mobile browser-এ cache-cleared smoke test করা উচিত।
- Lighthouse/Core Web Vitals score এই report-এ দাবি করা হয়নি।

## Important
Deployment pipeline success একা সব interaction বা সব device-এ pixel-perfect layout প্রমাণ করে না। Live release-এর পর অন্তত একটি Android Chrome এবং একটি desktop browser-এ visual check করা উচিত।
