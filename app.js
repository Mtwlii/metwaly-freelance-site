/* Sticker Studio — i18n + interactions */
const SITE = { jobSiteUrl: '' }; // fill after the job site is deployed

const CONTACT = {
  email: 'metwlii.dev@gmail.com', phone: '+20 1008533066',
  wa: 'https://wa.me/201008533066',
  linkedin: 'https://linkedin.com/in/mtwlii', github: 'https://github.com/Mtwlii',
};

const PROJECTS = [
  { id:'evo', img:'img/evo.webp', live:'https://evo-caffe-menu.vercel.app', code:'https://github.com/Mtwlii/EVO-Caffe-Menu',
    stack:['JavaScript','RTL / Arabic','Bilingual','Vercel'],
    ar:{ name:'منيو EVO Café', kind:'موقع لكافيه حقيقي', problem:'كافيه في ميت غمر محتاج منيو سريع يتفتح من QR، بالعربي والإنجليزي، ويشتغل كويس على الموبايل.', built:'منيو ديجيتال بلغتين مع دعم RTL كامل وتجربة موبايل سريعة.', result:'المنيو شغال ومتاح لزباين الكافيه دلوقتي.' },
    en:{ name:'EVO Café menu', kind:'Client site · own café', problem:'A café in Mit Ghamr needed a fast QR menu in Arabic and English that works well on phones.', built:'A bilingual digital menu with full RTL support and a fast mobile experience.', result:'Live and used by the café’s customers now.' } },
  { id:'pharmacy', img:'img/pharmacy.webp', live:'https://dr-mostafa-matter-pharmacy.vercel.app', code:'',
    stack:['React','Vite','Bilingual AR/EN','WhatsApp ordering'],
    ar:{ name:'صيدلية د/ مصطفى مطر', kind:'موقع لصيدلية حقيقية', problem:'صيدلية في ميت غمر محتاجة موقع بسيط يعرض خدماتها ويخلي الزباين يطلبوا بسهولة.', built:'موقع بلغتين: أقسام الصيدلية، قائمة الخدمات المجانية، إرسال الروشتة على واتساب، أسئلة شائعة ومواعيد وخريطة.', result:'شغال لايف وبيستخدمه زباين الصيدلية.' },
    en:{ name:'Dr. Mostafa Matter Pharmacy', kind:'Client site · local pharmacy', problem:'A pharmacy in Mit Ghamr needed a simple site showing its services and letting customers order easily.', built:'A bilingual site: pharmacy sections, a free-services list, prescription-by-WhatsApp flow, FAQ, opening hours and a map.', result:'Live and used by the pharmacy’s customers.' } },
  { id:'freshcart', img:'img/freshcart.webp', live:'https://e-commerce-jet-phi.vercel.app', code:'https://github.com/Mtwlii/E-Commerce',
    stack:['Next.js 15','TypeScript','Tailwind','NextAuth'],
    ar:{ name:'FreshCart', kind:'متجر إلكتروني', problem:'متجر كامل بمنتجات وسلة وتسجيل دخول، مش مجرد صفحة عرض.', built:'صفحات منتجات بـ SSR على Next.js App Router، دخول بـ NextAuth وصفحات محمية، سلة ومفضلة وتاريخ طلبات.', result:'شغال لايف، والكود متاح على GitHub.' },
    en:{ name:'FreshCart', kind:'E-commerce store', problem:'A complete store with products, cart and login, not just a showcase page.', built:'SSR product pages on the Next.js App Router, NextAuth login with protected routes, cart, wishlist and order history.', result:'Live, with the code on GitHub.' } },
  { id:'socialhub', img:'img/socialhub.webp', live:'https://socialhub-blond-delta.vercel.app', code:'https://github.com/Mtwlii/social-app',
    stack:['React 19','Vite','TanStack Query','Zod','Framer Motion'],
    ar:{ name:'SocialHub', kind:'تطبيق سوشيال', problem:'تطبيق بوستات حقيقي برفع صور وتفاعل، مش تصميم ثابت.', built:'بوستات برفع صور، متابعة، حفظ وبروفايلات. كاش بـ TanStack Query وفورمات متحقق منها بـ Zod، ووضع ليلي.', result:'شغال لايف، والكود متاح على GitHub.' },
    en:{ name:'SocialHub', kind:'Social web app', problem:'A real posts app with image upload and interaction, not a static design.', built:'Posts with image upload, follows, bookmarks and profiles. TanStack Query caching, Zod-validated forms, dark mode.', result:'Live, with the code on GitHub.' } },
  { id:'ngl', img:'', live:'', code:'https://github.com/Mtwlii/ngl-app',
    stack:['Node.js','Express 5','MongoDB','Redis','Zod','JWT'],
    ar:{ name:'NGL API', kind:'باك إند REST API', problem:'باك إند لرسائل مجهولة يتحمل استخدام حقيقي ويبقى منظم.', built:'طبقات واضحة (routes وcontrollers وservices وrepositories)، تفعيل إيميل بـ OTP، دخول بجوجل، rate limiting وكاش بـ Redis.', result:'الكود متاح على GitHub مع README شارح.' },
    en:{ name:'NGL API', kind:'Backend REST API', problem:'An anonymous-messaging backend that handles real use and stays organized.', built:'Clear layers (routes, controllers, services, repositories), email OTP, Google sign-in, rate limiting, Redis caching.', result:'Code on GitHub with a full README.' } },
];

const SKILLS = [
  { g:{ar:'الواجهة الأمامية',en:'Frontend'}, items:[['React','d'],['Next.js','d'],['TypeScript','d'],['Tailwind CSS','d'],['Framer Motion','d'],['TanStack Query','d'],['React Hook Form + Zod','d'],['Redux','w'],['Responsive & RTL','d'],['Vite','d']] },
  { g:{ar:'الباك إند والـ APIs',en:'Backend & APIs'}, items:[['Node.js','d'],['Express 5','d'],['REST API design','d'],['NestJS','w'],['GraphQL','n'],['Socket.IO','w'],['JWT + OAuth','d'],['Rate limiting','d'],['Laravel','w']] },
  { g:{ar:'قواعد البيانات',en:'Databases'}, items:[['PostgreSQL','n'],['MongoDB','d'],['Redis','w'],['MySQL','w'],['Prisma / TypeORM','w']] },
  { g:{ar:'أدوات وكلاود',en:'Tools & cloud'}, items:[['Git & GitHub','d'],['Vercel','d'],['Docker (basics)','w'],['AWS (S3)','w'],['Jest','w'],['Postman','d'],['Figma','w'],['Stripe','w']] },
];

const T = {
ar:{
  title:'متولي محمد — مواقع ومتاجر لبيزنسك',
  desc:'مطور ويب فريلانس: مواقع بيزنس، متاجر، منيو ديجيتال ولوحات تحكم بالعربي والإنجليزي. كلمني واتساب.',
  nav:['خدماتي','أعمالي','إزاي بشتغل','تواصل'], navIds:['services','work','process','contact'],
  langBtn:'EN', waShort:'واتساب',
  eyebrow:'مطور ويب فريلانس · مصر وعن بعد',
  h1a:'موقعك يجيبلك', h1b:'عملاء', h1c:'مش بس زوّار.',
  lead:'بصمم وببرمج مواقع ومتاجر ومنيو ديجيتال بالعربي والإنجليزي، من الفكرة للموقع الشغال. معاك شخص واحد بيرد عليك بنفسه.',
  cta1:'كلمني على واتساب', cta2:'شوف شغلي ↓',
  stickers:['منيو لكافيه حقيقي ☕','عربي + English','متجر بسلة ودفع 🛒'],
  marquee:['مواقع بيزنس','متاجر إلكترونية','منيو ديجيتال','لوحات تحكم','APIs','لاندينج بيدج'],
  svcKick:'الخدمات', svcH:'بعمل إيه', svcU:'بالظبط', svcSub:'نطاق واضح ومواعيد صريحة، وسعر ثابت بعد شات قصير.',
  svc:[['🏪','موقع بيزنس ولاندينج بيدج','سريعة ومتظبطة للموبايل، بتشرح شغلك وتخلي العميل يتواصل من أول زيارة.'],
       ['🛒','متجر إلكتروني','منتجات وسلة وتسجيل دخول وطلبات، متظبط للموبايل.'],
       ['☕','منيو ديجيتال','منيو عربي/إنجليزي بيتفتح بـ QR، زي اللي شغال في EVO Café.'],
       ['📊','تطبيقات ولوحات تحكم','واجهات React / Next.js بتسجيل دخول وصلاحيات حقيقية.'],
       ['⚙️','APIs وباك إند','Node.js مع PostgreSQL أو MongoDB، GraphQL أو REST.'],
       ['🌐','عربي + إنجليزي','كل موقع بيتبني بلغتين مع دعم RTL كامل لو محتاج.']],
  workKick:'الأعمال', workH:'شغل', workU:'حقيقي', workSub:'مش صور ولا وعود. كل مشروع ليه لينك لايف أو الكود متاح.',
  caseKick:'دراسة حالة', lProblem:'المشكلة', lBuilt:'اللي اتبنى', lResult:'النتيجة',
  liveBtn:'الموقع الشغال', codeBtn:'الكود على GitHub', codeOnly:'الكود متاح (مشروع باك إند)',
  stats:[['+2','سنين في بناء مواقع الويب'],['5','مشاريع شغالة أو مفتوحة المصدر'],['AR / EN','خبرة في مواقع ثنائية اللغة RTL']],
  procKick:'الطريقة', procH:'إزاي', procU:'بنشتغل', procSub:'أربع خطوات واضحة من أول مكالمة لحد ما الموقع يشتغل.',
  steps:[['نتكلم','تحكيلي الفكرة والهدف على واتساب أو مكالمة قصيرة.'],['السعر','نطاق ثابت وسعر واضح. التسعير بالتواصل، كل مشروع ليه ظروفه.'],['البناء','بتشوف التقدم على لينك شغال وهو بيتبني، مش مفاجآت في الآخر.'],['الإطلاق','نشر وتسليم كامل، ودعم بعد الإطلاق لو احتجت.']],
  skKick:'الأدوات', skH:'اللي بشتغل', skU:'بيه', skSub:'بدون نسب مبالغ فيها: اللي بستخدمه يومياً، واللي عندي معرفة عملية بيه.',
  lvD:'بستخدمه يومياً', lvW:'معرفة عملية', lvN:'شغال بيه حالياً',
  aboutKick:'عني', aboutH:'مين', aboutU:'متولي',
  aboutBody:'مطور فل ستاك من مصر، بابني مواقع وتطبيقات ويب من أكتر من سنتين. بدأت فريلانس في 2023، واتدربت على React وNext.js في Route Academy وElevate، وبدرّس C++ وPython وأساسيات علوم الحاسب أونلاين. عندي كافيه، فعارف يعني إيه عميل حقيقي محتاج موقع يشتغل.',
  cKick:'تواصل', cH:'يلا نشتغل', cU:'مع بعض', cSub:'ابعتلي فكرتك على واتساب وهرد عليك في نفس اليوم. التسعير بعد ما نتكلم، كل مشروع ليه ظروفه.',
  cvEn:'السيرة الذاتية (إنجليزي)', cvAr:'السيرة الذاتية (عربي)',
  cross:'بتدور على مطور للتوظيف؟', crossA:'نسخة التوظيف من موقعي',
  foot:'اتصمم واتبنى بإيدي، بدون قوالب جاهزة.',
},
en:{
  title:'Metwaly Mohamed — websites & stores for your business',
  desc:'Freelance web developer: business sites, stores, digital menus and dashboards in Arabic and English. Chat on WhatsApp.',
  nav:['Services','Work','Process','Contact'], navIds:['services','work','process','contact'],
  langBtn:'عربي', waShort:'WhatsApp',
  eyebrow:'Freelance web developer · Egypt & remote',
  h1a:'Your site should bring', h1b:'clients', h1c:'not just visits.',
  lead:'I design and build websites, stores and digital menus in Arabic and English, from idea to live site. One person who answers you directly.',
  cta1:'Chat on WhatsApp', cta2:'See my work ↓',
  stickers:['A menu for a real café ☕','Arabic + English','Store with cart & checkout 🛒'],
  marquee:['Business sites','Online stores','Digital menus','Dashboards','APIs','Landing pages'],
  svcKick:'SERVICES', svcH:'What I', svcU:'build', svcSub:'Clear scope, honest timelines, and a fixed quote after a short chat.',
  svc:[['🏪','Business sites & landing pages','Fast and mobile-first, explaining your work and turning visits into messages.'],
       ['🛒','Online stores','Products, cart, login and orders, tuned for mobile.'],
       ['☕','Digital menus','Arabic/English QR menus, like the one running at EVO Café.'],
       ['📊','Web apps & dashboards','React / Next.js front ends with real login and roles.'],
       ['⚙️','APIs & backends','Node.js with PostgreSQL or MongoDB, GraphQL or REST.'],
       ['🌐','Arabic + English','Every site can ship bilingual with full RTL support.']],
  workKick:'WORK', workH:'Real work,', workU:'real links', workSub:'No mockups or promises. Every project has a live link or public code.',
  caseKick:'CASE STUDY', lProblem:'The problem', lBuilt:'What I built', lResult:'The result',
  liveBtn:'Live site', codeBtn:'Code on GitHub', codeOnly:'Code available (backend project)',
  stats:[['2+','years building for the web'],['5','live or open-source projects'],['AR / EN','bilingual RTL experience']],
  procKick:'PROCESS', procH:'How we', procU:'work', procSub:'Four clear steps from the first call to launch.',
  steps:[['Talk','You tell me the idea and the goal on WhatsApp or a short call.'],['Quote','Fixed scope and a clear price. Pricing is per project, after we talk.'],['Build','You watch progress on a live link as it grows, no last-minute surprises.'],['Launch','Deploy, full handover, and support after launch if you need it.']],
  skKick:'TOOLBOX', skH:'What I', skU:'work with', skSub:'No inflated bars: what I use daily versus what I know workingly.',
  lvD:'Daily use', lvW:'Working knowledge', lvN:'Currently using',
  aboutKick:'ABOUT', aboutH:'Meet', aboutU:'Metwaly',
  aboutBody:'I am a full-stack developer from Egypt, building websites and web apps for more than 2 years. I started freelancing in 2023, trained in React and Next.js at Route Academy and Elevate, and I teach C++, Python and CS fundamentals online. I own a café, so I know what a real client needs from a website.',
  cKick:'CONTACT', cH:'Let’s work', cU:'together', cSub:'Send me your idea on WhatsApp and I will reply the same day. Pricing comes after we talk, every project is different.',
  cvEn:'CV (English)', cvAr:'CV (Arabic)',
  cross:'Looking to hire a developer instead?', crossA:'My hiring version',
  foot:'Designed and built by hand, no templates.',
}};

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
