/* Sticker Studio | i18n + interactions */
const SITE = { jobSiteUrl: '' }; // fill after the job site is deployed

const CONTACT = {
  email: 'metwlii.dev@gmail.com', phone: '+20 1008533066',
  wa: 'https://wa.me/201008533066',
  linkedin: 'https://linkedin.com/in/mtwlii', github: 'https://github.com/Mtwlii',
};

const PROJECTS = [
  { id:"kebda", img:"img/kebda.svg", live:"https://one-kebda-next.vercel.app", code:"https://github.com/Mtwlii/one-kebda-next",
    stack:["Next.js 16","TypeScript","RTL / Arabic","Vercel"],
    ar:{"name":"واحد كبدة","kind":"موقع طلبات لمطعم حقيقي","problem":"احتاج مطعم فول وكبدة في ميت غمر إلى موقع يقدر الزبون يطلب منه من الموبايل، من غير مكالمة ولا تسجيل.","built":"أعدت بناء الموقع على Next.js بالعربية من اليمين إلى اليسار: منيو مكتوب بـ TypeScript، وسلة تفصل كل ساندوتش بعيشه في سطر لوحده، وبيانات زبون متحقق منها، وفي الآخر الطلب بيتحول لرسالة واتساب منسقة للمطعم.","result":"النسخة دي عرض للكود وما بتبعتش طلبات حقيقية، والموقع اللي المطعم بيستخدمه فعلًا هو نسخة HTML وCSS وJavaScript."},
    en:{"name":"ONE KEBDA","kind":"Ordering site · real restaurant","problem":"A foul and liver restaurant in Mit Ghamr needed a site where customers could order from their phone, with no call and no sign-up.","built":"Rebuilt on Next.js in Arabic RTL: a typed menu, a cart that keeps each sandwich with its own bread on its own line, validated customer details, and an order that turns into a formatted WhatsApp message for the restaurant.","result":"This build is a code demo and places no real orders; the site the restaurant actually uses is the HTML/CSS/JS version."} },
  { id:"evo", img:"img/evo.webp", live:"https://evo-caffe-menu.vercel.app", code:"https://github.com/Mtwlii/EVO-Caffe-Menu",
    stack:["JavaScript","RTL / Arabic","Bilingual","Vercel"],
    ar:{"name":"قائمة EVO Café","kind":"موقع لكافيه حقيقي","problem":"احتاج كافيه في ميت غمر إلى قائمة طعام تفتح بسرعة من رمز QR، بالعربية والإنجليزية، وتعمل جيدًا على الهاتف.","built":"قائمة طعام إلكترونية بلغتين، تظهر فيها العربية بشكل صحيح من اليمين إلى اليسار، وتفتح بسرعة على الهاتف.","result":"تعمل حاليًا، ويستخدمها زبائن الكافيه."},
    en:{"name":"EVO Café menu","kind":"Client site · own café","problem":"A café in Mit Ghamr needed a fast QR menu in Arabic and English that works well on phones.","built":"A bilingual digital menu with full RTL support and fast loading on phones.","result":"Live. The café’s customers use it."} },
  { id:"pharmacy", img:"img/pharmacy.webp", live:"https://dr-mostafa-matter-pharmacy.vercel.app", code:"",
    stack:["React","Vite","Bilingual AR/EN","WhatsApp ordering"],
    ar:{"name":"صيدلية د/ مصطفى مطر","kind":"موقع لصيدلية حقيقية","problem":"احتاجت صيدلية في ميت غمر إلى موقع بسيط يعرض خدماتها ويسهل على الزبائن الطلب.","built":"موقع بالعربية والإنجليزية يضم أقسام الصيدلية والخدمات المجانية، وإرسال الروشتة عبر واتساب، وأسئلة شائعة ومواعيد العمل وخريطة.","result":"يعمل حاليًا، ويستخدمه زبائن الصيدلية."},
    en:{"name":"Dr. Mostafa Matter Pharmacy","kind":"Client site · local pharmacy","problem":"A pharmacy in Mit Ghamr needed a simple site showing its services and letting customers order easily.","built":"A bilingual site: pharmacy sections, a free-services list, prescription-by-WhatsApp flow, FAQ, opening hours and a map.","result":"Live and used by the pharmacy’s customers."} },
  { id:"freshcart", img:"img/freshcart.webp", live:"https://e-commerce-jet-phi.vercel.app", code:"https://github.com/Mtwlii/E-Commerce",
    stack:["Next.js 15","TypeScript","Tailwind","NextAuth"],
    ar:{"name":"FreshCart","kind":"متجر إلكتروني","problem":"متجر إلكتروني كامل: منتجات وسلة مشتريات وتسجيل دخول وطلبات.","built":"صفحات المنتجات تُحمّل من الخادم (SSR) على Next.js، وتسجيل الدخول عبر NextAuth مع صفحات محمية، وتتوفر سلة ومفضلة وسجل للطلبات.","result":"يعمل حاليًا، والكود على GitHub."},
    en:{"name":"FreshCart","kind":"E-commerce store","problem":"A full online store: products, cart, login and orders.","built":"SSR product pages on the Next.js App Router, NextAuth login with protected routes, cart, wishlist and order history.","result":"Live, with the code on GitHub."} },
  { id:"socialhub", img:"img/socialhub.webp", live:"https://socialhub-blond-delta.vercel.app", code:"https://github.com/Mtwlii/social-app",
    stack:["React 19","Vite","TanStack Query","Zod","Framer Motion"],
    ar:{"name":"SocialHub","kind":"تطبيق تواصل اجتماعي","problem":"تطبيق منشورات يرفع فيه المستخدم صورًا ويتفاعل مع الآخرين.","built":"منشورات بالصور، ومتابعة، وحفظ للمنشورات، وصفحات شخصية. استخدمنا TanStack Query للتخزين المؤقت وZod للتحقق من النماذج، وفيه وضع ليلي.","result":"يعمل حاليًا، والكود على GitHub."},
    en:{"name":"SocialHub","kind":"Social web app","problem":"A posts app where users upload images and interact with each other.","built":"Posts with image upload, follows, bookmarks and profiles. TanStack Query caching, Zod-validated forms, dark mode.","result":"Live, with the code on GitHub."} },
  { id:"ngl", img:"", live:"", code:"https://github.com/Mtwlii/ngl-app",
    stack:["Node.js","Express 5","MongoDB","Redis","Zod","JWT"],
    ar:{"name":"NGL API","kind":"API للواجهة الخلفية","problem":"الواجهة الخلفية لتطبيق رسائل مجهولة.","built":"الكود مقسم إلى طبقات (routes وcontrollers وservices وrepositories)، وتفعيل البريد برمز OTP، وتسجيل الدخول عبر جوجل، وحد لعدد الطلبات (rate limiting)، وتخزين مؤقت بـ Redis.","result":"الكود على GitHub ومعه README يشرحه."},
    en:{"name":"NGL API","kind":"Backend REST API","problem":"A backend for an anonymous-messaging app.","built":"Clear layers (routes, controllers, services, repositories), email OTP, Google sign-in, rate limiting, Redis caching.","result":"Code on GitHub with a full README."} },
];

const SKILLS = [
  { g:{ar:'الواجهة (Frontend)',en:'Frontend'}, items:[['React','d'],['Next.js','d'],['TypeScript','d'],['Tailwind CSS','d'],['Framer Motion','d'],['TanStack Query','d'],['React Hook Form + Zod','d'],['Redux','w'],['Responsive & RTL','d'],['Vite','d']] },
  { g:{ar:'الباك إند والـ APIs',en:'Backend & APIs'}, items:[['Node.js','d'],['Express 5','d'],['REST API design','d'],['NestJS','w'],['GraphQL','n'],['Socket.IO','w'],['JWT + OAuth','d'],['Rate limiting','d'],['Laravel','w']] },
  { g:{ar:'قواعد البيانات',en:'Databases'}, items:[['PostgreSQL','n'],['MongoDB','d'],['Redis','w'],['MySQL','w'],['Prisma / TypeORM','w']] },
  { g:{ar:'أدوات وخدمات سحابية',en:'Tools & cloud'}, items:[['Git & GitHub','d'],['Vercel','d'],['Docker (basics)','w'],['AWS (S3)','w'],['Jest','w'],['Postman','d'],['Figma','w'],['Stripe','w']] },
];

const T = {
ar:{"title":"متولي محمد | مواقع ومتاجر لأعمالكم",
  "desc":"مطور ويب مستقل من مصر. ننفذ مواقع ومتاجر إلكترونية وقوائم طعام برمز QR ولوحات تحكم، بالعربية والإنجليزية. تواصلوا معنا على واتساب.",
  "nav":["الخدمات",
  "أعمالنا",
  "طريقة العمل",
  "تواصل"],"navIds":["services",
  "work",
  "process",
  "contact"],"langBtn":"EN",
  "waShort":"واتساب",
  "eyebrow":"مطور ويب مستقل · من مصر ونعمل عن بعد",
  "h1a":"مواقع ومتاجر",
  "h1b":"تعمل",
  "h1c":"لعملائكم.",
  "lead":"ننفذ مواقع ومتاجر إلكترونية وقوائم طعام برمز QR، بالعربية والإنجليزية. تتواصلون معنا مباشرة، من أول رسالة حتى يعمل الموقع.",
  "cta1":"تواصلوا معنا على واتساب",
  "cta2":"شاهدوا أعمالنا ↓",
  "stickers":["قائمة طعام لكافيه يعمل فعلاً ☕",
  "عربي وإنجليزي",
  "متجر بسلة مشتريات 🛒"],"marquee":["مواقع شركات ونشاطات",
  "متاجر إلكترونية",
  "قوائم طعام QR",
  "لوحات تحكم",
  "APIs",
  "صفحات هبوط"],"svcKick":"الخدمات",
  "svcH":"ماذا",
  "svcU":"ننفذ",
  "svcSub":"أخبرونا بما تحتاجونه، وبعد حديث قصير نرسل لكم السعر.",
  "svc":[["🏪",
  "موقع لنشاطكم أو صفحة هبوط",
  "صفحات سريعة وتظهر بشكل جيد على الهاتف، ويستطيع الزائر التواصل معكم بضغطة واحدة."],["🛒",
  "متجر إلكتروني",
  "منتجات وسلة مشتريات وتسجيل دخول ومتابعة للطلبات، ويعمل بشكل جيد على الهاتف."],["☕",
  "قائمة طعام برمز QR",
  "يمسح الزبون الرمز فتفتح القائمة على هاتفه، بالعربية أو الإنجليزية."],["📊",
  "لوحات تحكم وتطبيقات ويب",
  "ننفذها بـ React وNext.js، مع تسجيل دخول وصلاحيات مختلفة لكل مستخدم."],["⚙️",
  "الواجهة الخلفية وواجهات الـ API",
  "نعمل بـ Node.js وقاعدة بيانات PostgreSQL أو MongoDB، ونبني الـ API بنمط REST أو GraphQL."],["🌐",
  "موقع بلغتين",
  "يعمل الموقع بالعربية والإنجليزية، وتظهر العربية بشكل صحيح من اليمين إلى اليسار."]],"workKick":"الأعمال",
  "workH":"أعمال",
  "workU":"نفذناها",
  "workSub":"لكل مشروع هنا رابط يعمل أو كود على GitHub.",
  "caseKick":"مشروع",
  "lProblem":"المطلوب",
  "lBuilt":"ما نفذناه",
  "lResult":"النتيجة",
  "liveBtn":"افتحوا الموقع",
  "codeBtn":"الكود على GitHub",
  "codeOnly":"مشروع للواجهة الخلفية: الكود على GitHub",
  "stats":[["+2",
  "سنوات خبرة في مواقع الويب"],["5",
  "مشاريع، جميعها تعمل أو كودها على GitHub"],["AR / EN",
  "نعمل بالعربية والإنجليزية"]],"procKick":"طريقة الشغل",
  "procH":"كيف",
  "procU":"نعمل",
  "procSub":"من أول رسالة حتى إطلاق الموقع.",
  "steps":[["نتحدث",
  "أخبرونا بفكرتكم وما تحتاجونه، عبر واتساب أو مكالمة قصيرة."],["السعر",
  "نوضح لكم ما سننفذه بالتحديد وسعره. يختلف السعر من مشروع لآخر، ولذلك نتحدث أولاً."],["التنفيذ",
  "نرسل لكم رابطًا تتابعونه أثناء العمل، فترون المشروع وهو قيد التنفيذ."],["التسليم",
  "ننشر الموقع ونسلمه لكم، ونبقى إلى جانبكم بعد التسليم إذا احتجتم إلى أي شيء."]],"supKick":"الدعم",
  "supH":"الدعم بعد",
  "supU":"التسليم",
  "supSub":"نلتزم بدعم عملائنا بعد تسليم المشروع. خلال أول 6 أشهر من تاريخ التسليم، يكون الدعم مجانًا: يتم إصلاح أي عيب في العمل المتفق عليه دون مقابل، ونوضح لكم طريقة استخدام الموقع.",
  "supCards":[["مدة الاستجابة",
  "نرد على استفساركم خلال 24 ساعة، ونصلح العيوب المعتادة خلال 3 أيام، وإذا توقف الموقع عن العمل فيتم إصلاحه في اليوم نفسه."],["لا يشمله الدعم المجاني",
  "إضافة ميزات جديدة أو تغيير التصميم بعد الموافقة عليه، أو أي تعديل على الكود من طرف آخر، أو مشكلات الاستضافة والنطاق (الدومين) والخدمات الخارجية."]],"skKick":"الأدوات",
  "skH":"أدوات",
  "skU":"نعمل بها",
  "skSub":"ما نستخدمه كل يوم، وما عملنا عليه عمليًا.",
  "lvD":"نستخدمه يوميًا",
  "lvW":"معرفة عملية",
  "lvN":"نستخدمه حاليًا",
  "aboutKick":"من نحن",
  "aboutH":"من",
  "aboutU":"نحن",
  "aboutBody":"متولي محمد، مطور ويب من مصر. ننفذ مواقع وتطبيقات ويب منذ أكثر من سنتين، ونعمل بشكل مستقل منذ 2023. تدربنا على React وNext.js في Route Academy وElevate، ونشرح C++ وPython وأساسيات علوم الحاسب عبر الإنترنت. ولدينا كافيه، فنفهم احتياج العميل.",
  "cKick":"تواصل",
  "cH":"راسلونا",
  "cU":"على واتساب",
  "cSub":"أرسلوا لنا فكرتكم على واتساب وسنرد عليكم في اليوم نفسه، ثم نتحدث عن السعر.",
  "cvEn":"السيرة الذاتية بالإنجليزية",
  "cvAr":"السيرة الذاتية بالعربية",
  "cross":"بتدور على مطور للتوظيف؟",
  "crossA":"نسخة التوظيف من موقعي",
  "foot":"تصميم وبرمجة متولي، دون قوالب جاهزة."},
en:{"title":"Metwaly Mohamed | Websites and stores for your business",
  "desc":"Freelance web developer in Egypt. We build business sites, online stores, digital menus and dashboards in Arabic and English. Message us on WhatsApp.",
  "nav":["Services",
  "Work",
  "Process",
  "Contact"],"navIds":["services",
  "work",
  "process",
  "contact"],"langBtn":"عربي",
  "waShort":"WhatsApp",
  "eyebrow":"Freelance web developer · Egypt & remote",
  "h1a":"Websites and stores",
  "h1b":"that work",
  "h1c":"for your customers.",
  "lead":"We build websites, online stores and digital menus in Arabic and English. You deal with us directly, from the first message until the site is live.",
  "cta1":"Message us on WhatsApp",
  "cta2":"See our work ↓",
  "stickers":["A menu for a real café ☕",
  "Arabic + English",
  "Store with cart & checkout 🛒"],"marquee":["Business sites",
  "Online stores",
  "Digital menus",
  "Dashboards",
  "APIs",
  "Landing pages"],"svcKick":"SERVICES",
  "svcH":"What we",
  "svcU":"build",
  "svcSub":"Tell us what you need and we will send a quote after a short conversation.",
  "svc":[["🏪",
  "Business sites & landing pages",
  "Pages that load quickly on phones and let visitors contact you in one tap."],["🛒",
  "Online stores",
  "Products, cart, login and order tracking, working well on phones."],["☕",
  "Digital menus",
  "Customers scan a QR code and the menu opens on their phone, in Arabic or English."],["📊",
  "Web apps & dashboards",
  "Built with React and Next.js, with login and separate permissions for each user."],["⚙️",
  "APIs & backends",
  "We work with Node.js and PostgreSQL or MongoDB, and build APIs in REST or GraphQL."],["🌐",
  "Arabic + English",
  "The site runs in Arabic and English, with Arabic displayed correctly from right to left."]],"workKick":"WORK",
  "workH":"Work we",
  "workU":"delivered",
  "workSub":"Every project here has a live link or public code.",
  "caseKick":"CASE STUDY",
  "lProblem":"The request",
  "lBuilt":"What we built",
  "lResult":"The result",
  "liveBtn":"Live site",
  "codeBtn":"Code on GitHub",
  "codeOnly":"Code available (backend project)",
  "stats":[["2+",
  "years building for the web"],["5",
  "live or open-source projects"],["AR / EN",
  "bilingual RTL experience"]],"procKick":"PROCESS",
  "procH":"How we",
  "procU":"work",
  "procSub":"From the first message to launch.",
  "steps":[["Talk",
  "Tell us your idea and what you need, on WhatsApp or a short call."],["Quote",
  "We explain exactly what the work includes and the price. Price varies by project, so we talk first."],["Build",
  "We send you a link to follow while we work, so you can see the project as it develops."],["Launch",
  "We publish the site and hand it over, and we stay available after launch if you need anything."]],"supKick":"SUPPORT",
  "supH":"After-delivery",
  "supU":"support",
  "supSub":"We stand behind our work after delivery. For the first 6 months from the handover date, support is free of charge: any defect in the agreed work is fixed at no cost, and we explain how to use the site.",
  "supCards":[["Response times",
  "We respond within 24 hours, fix standard defects within 3 days, and fix a site that is down on the same day."],["Not included in free support",
  "New features or design changes after approval, changes made to the code by a third party, or issues with hosting, domains, and external services."]],"skKick":"TOOLBOX",
  "skH":"What we",
  "skU":"work with",
  "skSub":"What we use every day, and what we have worked with hands-on.",
  "lvD":"Daily use",
  "lvW":"Working knowledge",
  "lvN":"Currently using",
  "aboutKick":"ABOUT",
  "aboutH":"About",
  "aboutU":"us",
  "aboutBody":"Metwaly Mohamed is a full-stack developer from Egypt. We have been building websites and web apps for more than 2 years and have worked independently since 2023. We trained in React and Next.js at Route Academy and Elevate, and we teach C++, Python and CS fundamentals online. We also own a café, so we understand the client side.",
  "cKick":"CONTACT",
  "cH":"Message us",
  "cU":"on WhatsApp",
  "cSub":"Send us your idea on WhatsApp and we will reply the same day. Then we talk about price.",
  "cvEn":"CV (English)",
  "cvAr":"CV (Arabic)",
  "cross":"Looking to hire a developer instead?",
  "crossA":"My hiring version",
  "foot":"Designed and built by Metwaly, without templates."}
};

/* isolate Latin runs inside Arabic strings */
const LATIN=/[A-Za-z\u00C0-\u017F][A-Za-z0-9+.#\/\-\u00C0-\u017F]*(?: [A-Za-z0-9+.#\u00C0-\u017F]+)*/g;
const iso=s=>s.replace(LATIN,m=>'⁦'+m+'⁩');

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let lang='ar';
try{ lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('fl-lang') || 'ar'; }catch(e){}
if(!T[lang]) lang='ar';

function apply(){
  const t=T[lang], ar=lang==='ar';
  document.querySelectorAll('.me').forEach(e=>e.textContent=ar?'متولي':'metwaly');
  document.querySelectorAll('.mk').forEach(e=>e.textContent=ar?'م':'M');
  { const L=ar?'م':'M'; const f=document.getElementById('fav'); if(f) f.href="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect x='6' y='6' width='88' height='88' rx='24' fill='#FFC83D' stroke='#14110F' stroke-width='8'/><text x='50' y='72' font-size='60' font-weight='900' text-anchor='middle' fill='#14110F' font-family='Arial,Tahoma,sans-serif'>${L}</text></svg>`); }
  document.documentElement.lang=lang; document.documentElement.dir=ar?'rtl':'ltr';
  document.title=t.title;
  $('meta[name=description]').setAttribute('content',t.desc);
  const fix=s=>ar?iso(s):s;
  $$('#navlinks a').forEach((a,i)=>{a.textContent=t.nav[i];a.href='#'+t.navIds[i];});
  $('#langbtn').textContent=t.langBtn;
  $('#waNav .tx').textContent=t.waShort;
  $('#eyebrow').textContent=t.eyebrow;
  $('#h1').innerHTML=`${fix(t.h1a)} <em>${fix(t.h1b)}</em><br>${fix(t.h1c)}`;
  $('#lead').textContent=t.lead;
  $('#cta1 .tx').textContent=t.cta1; $('#cta2').textContent=t.cta2;
  ['s1','s2','s3'].forEach((id,i)=>$('#'+id).textContent=t.stickers[i]);
  const mq=t.marquee.map(x=>`<span>${fix(x)} ★</span>`).join('');
  $('#mq').innerHTML=mq+mq;
  $('#svc-h').innerHTML=`<span class=kick>${t.svcKick}</span><h2>${fix(t.svcH)} <u>${fix(t.svcU)}</u>؟</h2>`.replace('؟',ar?'؟':'');
  $('#svc-sub').textContent=t.svcSub;
  $('#svc-grid').innerHTML=t.svc.map((s,i)=>`<div class="card rv" style="--rr:${(i%2?1:-1)*1.2}deg"><div class=ic>${s[0]}</div><h3>${fix(s[1])}</h3><p>${fix(s[2])}</p></div>`).join('');
  $('#work-h').innerHTML=`<span class=kick>${t.workKick}</span><h2>${fix(t.workH)} <u>${fix(t.workU)}</u></h2>`;
  $('#work-sub').textContent=t.workSub;
  $('#cases').innerHTML=PROJECTS.map((p,i)=>{
    const c=p[lang];
    const media=p.img?`<div class=case-media><img src="${p.img}" alt="${c.name}" loading=lazy></div>`:'';
    const links=`${p.live?`<a class=clink href="${p.live}" target=_blank rel=noopener>${t.liveBtn} ↗</a>`:''}${p.code?`<a class="clink ghost" href="${p.code}" target=_blank rel=noopener>${t.codeBtn} ↗</a>`:''}`;
    return `<article class="case rv" style="--rr:${(i%2?-.6:.6)}deg">${media}<div><span class=kick>${t.caseKick}</span><h3>${fix(c.name)}</h3><div class=kind>${fix(c.kind)}</div>
      <dl><dt>${t.lProblem}</dt><dd>${fix(c.problem)}</dd><dt>${t.lBuilt}</dt><dd>${fix(c.built)}</dd><dt>${t.lResult}</dt><dd>${fix(c.result)}</dd></dl>
      <div class=chips>${p.stack.map(s=>`<span class=chip dir=ltr>${s}</span>`).join('')}</div>
      <div class=case-links>${links}</div></div></article>`;
  }).join('');
  $('#stats').innerHTML=t.stats.map(s=>`<div class=stat><b dir=ltr>${s[0]}</b><span>${fix(s[1])}</span></div>`).join('');
  $('#proc-h').innerHTML=`<span class=kick>${t.procKick}</span><h2>${fix(t.procH)} <u>${fix(t.procU)}</u>؟</h2>`.replace('؟',ar?'؟':'');
  $('#proc-sub').textContent=t.procSub;
  $('#steps').innerHTML=t.steps.map((s,i)=>`<div class="step rv" style="--rr:${(i%2?1:-1)*.8}deg"><span class=n>0${i+1}</span><h3>${fix(s[0])}</h3><p>${fix(s[1])}</p></div>`).join('');
  $('#sup-h').innerHTML=`<span class=kick>${t.supKick}</span><h2>${fix(t.supH)} <u>${fix(t.supU)}</u></h2>`;
  $('#sup-sub').textContent=t.supSub;
  $('#sup-grid').innerHTML=t.supCards.map((s,i)=>`<div class="step rv" style="--rr:${(i%2?1:-1)*.8}deg"><h3>${fix(s[0])}</h3><p>${fix(s[1])}</p></div>`).join('');
  $('#sk-h').innerHTML=`<span class=kick>${t.skKick}</span><h2>${fix(t.skH)} <u>${fix(t.skU)}</u></h2>`;
  $('#sk-sub').textContent=t.skSub;
  $('#sk-groups').innerHTML=SKILLS.map(g=>`<div class="sk rv"><h3>${fix(g.g[lang])}</h3><div class=chips>${g.items.map(([n,l])=>`<span class="chip lv-${l==='d'?'daily':l==='n'?'now':'working'}" dir=ltr>${n}</span>`).join('')}</div></div>`).join('');
  $('#legend').innerHTML=`<span><i style="background:var(--mint)"></i>${t.lvD}</span><span><i style="background:var(--sun)"></i>${t.lvN}</span><span><i style="background:var(--card)"></i>${t.lvW}</span>`;
  $('#about-h').innerHTML=`<span class=kick>${t.aboutKick}</span><h2>${fix(t.aboutH)} <u>${fix(t.aboutU)}</u></h2>`;
  $('#about-body').textContent=t.aboutBody;
  $('#c-h').innerHTML=`<h2>${fix(t.cH)} <u>${fix(t.cU)}</u></h2>`;
  $('#c-sub').textContent=t.cSub;
  $('#cwa .tx').textContent=t.cta1;
  $('#cvrow').innerHTML=`<a class=cvlink href="cv/Metwaly-Mohamed-CV-freelance-EN.pdf">${t.cvEn} ↓</a><a class=cvlink href="cv/Metwaly-Mohamed-CV-freelance-AR.pdf">${t.cvAr} ↓</a>`;
  $('#mailrow').innerHTML=`<a href="mailto:${CONTACT.email}">${CONTACT.email}</a> · <a href="tel:${CONTACT.phone.replace(/\s/g,'')}">${CONTACT.phone}</a>`;
  if(SITE.jobSiteUrl){ $('#cross').innerHTML=`${t.cross} <a href="${SITE.jobSiteUrl}" target=_blank rel=noopener>${t.crossA} ↗</a>`; $('#cross').style.display=''; }
  $('#foot').textContent=t.foot;
  bindReveals();
}

/* interactions */
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let io;
function bindReveals(){
  if(io) io.disconnect();
  if(reduced){ $$('.rv').forEach(e=>e.classList.add('in')); return; }
  io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.12});
  $$('.rv').forEach(e=>io.observe(e));
}
addEventListener('scroll',()=>{
  const h=document.documentElement;
  $('#prog').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
  const pr=$('#process');
  if(pr){ const r=pr.getBoundingClientRect(); const p=Math.min(1,Math.max(0,(innerHeight-r.top)/(r.height+innerHeight*.4))); $('#pfill').style.width=(p*100)+'%'; }
},{passive:true});
if(!reduced){
  addEventListener('mousemove',e=>{
    const dx=(e.clientX/innerWidth-.5), dy=(e.clientY/innerHeight-.5);
    const st=$('#stage'); if(!st) return;
    st.style.setProperty('--px',dx); st.style.setProperty('--py',dy);
    $$('#stage .st').forEach((s,i)=>{ const f=(i+1)*7; s.style.translate=`${dx*f}px ${dy*f}px`; });
    const av=$('#stage .av'); if(av) av.style.translate=`${dx*-8}px ${dy*-6}px`;
  },{passive:true});
}
$('#langbtn').addEventListener('click',()=>{ lang=lang==='ar'?'en':'ar'; try{localStorage.setItem('fl-lang',lang);}catch(e){} apply(); });
$('#burger').addEventListener('click',()=>$('#navlinks').classList.toggle('open'));
$$('#navlinks a').forEach(a=>a.addEventListener('click',()=>$('#navlinks').classList.remove('open')));
apply();
