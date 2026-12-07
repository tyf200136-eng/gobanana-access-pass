// GoBanana page sections (services folders, process disc, models deck, packages, i18n, light/dark)
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const root=document.documentElement;
let lang="en";
const L=(en,ar)=>lang==="ar"?ar:en;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

const T={
 en:{n1:"Services",n2:"Process",n3:"Models",n4:"Space",n5:"Packages",lead:"A creative agency for brands that refuse to be ordinary strategy, design, content and production under one roof.",book:"Book the space",member:"A member of",hint:"Drag the pass · tap to flip",sh:"Pick a folder everything a brand needs, filed in one place.",ph:"Four tracks from brief to launch keep scrolling.",mh:"Scroll to flip through the roster.",sp:"One studio, ready for product, fashion and content shoots. Book it by the hour or the day with or without our crew.",c1:"Cyclorama wall",c2:"Lighting kit",slot:"Book a slot →",tour:"Take the tour",pkh:"Sample packages final pricing to come.",ft:"Ready when you are",note:"Preview · placeholder photos, copy and packages",lang:"ع"},
 ar:{n1:"الخدمات",n2:"طريقتنا",n3:"المودلز",n4:"المساحة",n5:"الباقات",lead:"وكالة إبداعية للعلامات اللي ترفض تكون عادية استراتيجية وتصميم ومحتوى وإنتاج تحت سقف واحد.",book:"احجز المساحة",member:"جزء من",hint:"اسحب البطاقة · اضغط لتقلبها",sh:"اختر ملف كل اللي تحتاجه علامتك في مكان واحد.",ph:"أربع مراحل من الفكرة للإطلاق كمل نزول.",mh:"انزل عشان تقلب الكروت.",sp:"استوديو واحد جاهز لتصوير المنتجات والأزياء والمحتوى. احجزه بالساعة أو باليوم مع فريقنا أو بدونه.",c1:"خلفية سايكلوراما",c2:"عدة إضاءة",slot:"احجز موعد ←",tour:"جولة في المساحة",pkh:"باقات مبدئية الأسعار النهائية لاحقًا.",ft:"جاهزين متى ما كنت جاهز",note:"معاينة · الصور والنصوص والباقات مؤقتة",lang:"EN"}
};
const SERV=[
 {en:"Brand identity",ar:"الهوية البصرية",d:["Logos, systems and guidelines that make a brand impossible to forget.","شعارات وأنظمة بصرية ودليل هوية يخلي علامتك ما تنتسى."],b:[["Logo","Guidelines","Packaging"],["الشعار","دليل الهوية","التغليف"]],img:"img/p2.jpg"},
 {en:"Photography",ar:"التصوير",d:["Product, fashion and event shoots styled, lit and edited in house.","تصوير منتجات وأزياء وفعاليات تنسيق وإضاءة وتعديل عندنا."],b:[["Product","Fashion","Events"],["منتجات","أزياء","فعاليات"]],img:"img/p1.jpg"},
 {en:"Studio space",ar:"المساحة",d:["A ready-to-shoot studio you can book by the hour or the day.","استوديو جاهز للتصوير تحجزه بالساعة أو باليوم."],b:[["Hourly","Daily","With crew"],["بالساعة","باليوم","مع الفريق"]],img:"img/p4.jpg"},
 {en:"Models",ar:"المودلز",d:["Cast the right face from our roster and book them with your shoot.","اختر الوجه المناسب من مودلزنا واحجزه مع جلستك."],b:[["Casting","Booking","Styling"],["اختيار","حجز","تنسيق"]],img:"img/p3.jpg"},
 {en:"Marketing",ar:"التسويق",d:["Campaigns and social content planned, produced and run end to end.","حملات ومحتوى سوشال نخطط له وننتجه وندير نشره من البداية للنهاية."],b:[["Campaigns","Social","Ads"],["حملات","سوشال","إعلانات"]],img:"img/p5.jpg"},
 {en:"Product management",ar:"إدارة المنتجات",d:["We shoot, list and look after your products so your store keeps moving.","نصور منتجاتك ونرفعها ونتابعها عشان متجرك يظل متحرك."],b:[["Listings","Content","Updates"],["رفع المنتجات","المحتوى","التحديثات"]],img:"img/p2.jpg"}
];
const STEPS=[
 {en:"Brief & hello",ar:"الطلب والتعارف",d:["Tell us the goal, the audience, the date and the budget.","تقول لنا الهدف والجمهور والموعد والميزانية."],img:"img/p1.jpg",slot:[.34,.13,-7],m:[.04,.27,-6]},
 {en:"Idea & concept",ar:"الفكرة والمفهوم",d:["We come back with a concept, a moodboard and a plan.","نرجع لك بفكرة ومود بورد وخطة واضحة."],img:"img/p3.jpg",slot:[.5,.5,4],m:[.5,.31,5]},
 {en:"Shoot & produce",ar:"التصوير والإنتاج",d:["Crew, models, space and kit we run the day.","الفريق والمودلز والمساحة والمعدات نحن ندير اليوم."],img:"img/p4.jpg",slot:[.68,.1,6],m:[.06,.56,4]},
 {en:"Deliver & launch",ar:"التسليم والإطلاق",d:["Edited files in your account, ready to post and sell.","الملفات المعدلة في حسابك، جاهزة للنشر والبيع."],img:"img/p2.jpg",slot:[.8,.48,-4],m:[.5,.6,-5]}
];
// one entry per model. photo: put the files in public/img/models/ with these exact names.
// name / sex / bio are [English, Arabic]. Until a photo file exists, the card shows the placeholder silhouette.
const MODELS=[
 {photo:"img/models/shahad.png",name:["SHAHAD","شهد"],age:"24",sex:["Female","أنثى"],
  bio:["A model with 3 years of experience in photography and advertising content. Her on-camera style blends spontaneity and confidence, brings a brand's identity to life across every kind of shoot, and adapts to each project's vision and audience.",
       "مودل بخبرة تمتد إلى 3 سنوات في التصوير وصناعة المحتوى الإعلاني، تمتلك أسلوب ظهور احترافيًا يجمع بين العفوية والثقة والقدرة على تجسيد هوية العلامات التجارية، والعمل في مختلف مجالات التصوير مع مرونة في تنويع الأداء وتقديم كل مشروع بأسلوب يتناسب مع رؤيته وجمهوره المستهدف."]},
 {photo:"img/models/fanar.png",name:["FANAR","فنار"],age:"23",sex:["Female","أنثى"],
  bio:["A model with a distinctive presence in front of the camera and a passion for creative visual content that reflects a brand's identity. Flexible across different roles, she connects with the camera and brings ideas to life professionally.",
       "مودل تتمتع بحضور مميز أمام الكاميرا وشغف بتقديم محتوى بصري إبداعي يعكس هوية العلامات التجارية. تتميز بالمرونة في أداء الأدوار المختلفة، والتفاعل مع الكاميرا، والقدرة على تجسيد الأفكار بأسلوب احترافي."]},
 {photo:"img/models/watin.png",name:["WATIN","وتين"],age:"24",sex:["Female","أنثى"],
  bio:["A model and cosplayer who specialises in bringing characters to life, with experience in social media and content creation and a versatile presence in front of the camera.",
       "مودل وكوسبلاير متخصصة في تجسيد الشخصيات، بخبرة في منصات التواصل الاجتماعي وصناعة المحتوى، تتمتع بحضور متنوع أمام الكاميرا وتجسيد الشخصيات المختلفة."]},
 {photo:"img/models/albarra.png",name:["ALBARRA","البراء"],age:"25",sex:["Male","ذكر"],
  bio:["A model who specialises in visual identity and photo shoots, thanks to his artistic experience and passion for photography. A horse rider with a striking presence and strong charisma on camera, and a deep understanding of the light and angles behind it.",
       "مودل متخصص في إبراز الهوية البصرية وجلسات التصوير بفضل خبرته الفنية وشغفه بالتصوير، يتمتع بهواية ركوب الخيل ويتميز بحضور لافت وكاريزما قوية أمام الكاميرا، مع فهم عميق لتفاصيل الإضاءة والزوايا خلفها."]},
 {photo:"img/models/duha.png",name:["DUHA","ضحى"],age:"30",sex:["Female","أنثى"],
  bio:["An independent, ambitious model into fashion, beauty and photography, who loves expressing herself in her own way.",
       "مودل تمتلك شخصية مستقلة وطموحة، وتهتم بعالم الموضة والجمال والتصوير، وتحب التعبير عن ذاتها بأسلوب مختلف."]},
 {photo:"img/models/leen.png",name:["LEEN","لين"],age:"24",sex:["Female","أنثى"],
  bio:["A model passionate about fashion and about expressing visual identity through photography and performance. She moves easily between styles and characters and adapts to the needs of shoots and ad campaigns.",
       "مودل مهتمة بعالم الأزياء والموضة، تمتلك شغفًا بالتعبير عن الهوية البصرية من خلال التصوير والأداء أمام الكاميرا، وتتميز بمرونة في تقديم مختلف الستايلات والشخصيات، والقدرة على التكيف مع متطلبات جلسات التصوير والحملات الإعلانية."]},
 {photo:"img/models/sahar.png",name:["SAHAR","سحر"],age:"25",sex:["Female","أنثى"],
  bio:["A model into photography who loves travel, exploring cultures and new experiences. Passionate about sport and motorcycling, she believes that varied experiences are a source of inspiration and fresh passion.",
       "مودل تهتم بالتصوير وتحب السفر واستكشاف الثقافات والتعرّف على تجارب جديدة. شغوفة بالرياضة والأنشطة الحركية، وتستمتع بركوب الدراجات النارية وخوض المغامرات، وتؤمن بأن تنوّع التجارب مصدر للإلهام وتجديد الشغف."]},
 {photo:"img/models/waleed.png",name:["WALEED","وليد"],age:"31",sex:["Male","ذكر"],
  bio:["A model who specialises in visual identity and photo shoots, thanks to his artistic experience and passion for photography. A horse rider with a striking presence and strong charisma on camera, and a deep understanding of the light and angles behind it.",
       "مودل متخصص في إبراز الهوية البصرية وجلسات التصوير بفضل خبرته الفنية وشغفه بالتصوير، يتمتع بهواية ركوب الخيل ويتميز بحضور لافت وكاريزما قوية أمام الكاميرا، مع فهم عميق لتفاصيل الإضاءة والزوايا خلفها."]}
];const PACKS=[
 {fig:"50%",tag:"Collab",side:"Offer 01 · Side A",en:"Ad collaboration offer",ar:"عرض التعاون الإعلاني",
  b:[["A special rate of <b>50%</b> of the base hourly price","In return for adding <b>“In collaboration with Turki Omar Group”</b> at the end of the ad video","Subject to the approved terms and conditions"],
     ["يُمنح العميل سعرًا خاصًا يعادل <b>50%</b> من السعر الأساسي للساعة","مقابل إضافة عبارة <b>«بالتعاون مع مجموعة تركي عمر»</b> في نهاية الفيديو الإعلاني","وفق الضوابط والشروط المعتمدة"]]},
 {fig:"30%",tag:"5h+",side:"Offer 02 · Side B",en:"Extra hours discount",ar:"خصم الساعات الإضافية",
  b:[["<b>30% off</b> when your booking runs past <b>5 hours</b>","Applied to the value of the booked hours","Per the approved pricing policy"],
     ["يُمنح خصم بنسبة <b>30%</b> عند تجاوز مدة الحجز <b>5 ساعات</b>","ويُطبق الخصم على قيمة ساعات الحجز","وفق آلية التسعير المعتمدة"]]}
];

let sid=0;
const stamp=(txt,cls="")=>{const id="cp"+(++sid);return `<span class="stamp ${cls}"><svg viewBox="0 0 132 132" aria-hidden="true"><defs><path id="${id}" d="M66 66m-50 0a50 50 0 1 1 100 0a50 50 0 1 1 -100 0"/></defs><text><textPath href="#${id}">${txt}</textPath></text></svg><i></i></span>`};
const sil=k=>{const x=200+(k%2?24:-18),r=k%3;return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="400" style="fill:var(--bg2)"/><path d="M${250+r*20} 30 L${300+r*20} 30 L${170+r*20} 380 L${120+r*20} 380Z" fill="#FFD600"/><g style="color:var(--ink)"><circle cx="${x}" cy="${150+r*8}" r="${62+r*5}" fill="url(#dots)"/><path d="M${x-150} 420 C${x-136} 280 ${x-70} 245 ${x} 245 S${x+136} 280 ${x+150} 420Z" fill="url(#dots)"/></g></svg>`};

/* ---------- section titles ---------- */
const RING='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8C22 6 6 30 9 55c3 24 25 38 47 36 26-2 39-24 35-48C87 18 64 4 40 9"/><path class="sl" d="M66 -4L34 104"/></svg>';
const RING_AR=RING.replace('viewBox="0 0 100 100"','viewBox="0 0 100 100" preserveAspectRatio="none"').replace(/<path /g,'<path vector-effect="non-scaling-stroke" ');
const HEADS={
 services:[`Services that<br>m<span class="o">o${RING}</span>ve brands.`,`خدمات<br><span class="o">تحرك${RING_AR}</span> علامتك.`],
 process:[`How we<br>w<span class="o">o${RING}</span>rk.`,`كيف<br><span class="o">نشتغل${RING_AR}</span>.`],
 models:[`Faces that<br>m<span class="o">o${RING}</span>ve.`,`وجوه<br><span class="o">تحرك${RING_AR}</span>.`],
 space:[`The<br>space.`,`المساحة.`],
 packages:[`Pick your<br>package.`,`اختر<br>باقتك.`]
};
function renderHeads(){$$("h2.sec").forEach(h=>{h.innerHTML=HEADS[h.dataset.h][lang==="ar"?1:0]})}

/* ---------- folder decorations: one studio-desk object per service (drawn as SVG, photos from public/img) ---------- */
// order follows SERV: identity → stamp, photography → film strip, space → clapperboard, models → film frame + clip,
// marketing → cassette, product management → hanging polaroids
const INK="#0B0B0B",PAPER="#F4F4F4",YEL="#FFD600",STEEL="#cfd3da";
const svgWrap=(id,body)=>`<svg viewBox="0 0 520 380" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><filter id="${id}s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#000" flood-opacity=".28"/></filter></defs>${body}</svg>`;
const photo=(id,href,x,y,w,h,r=0)=>`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`;
const slashP=(x,y,h,w,fill)=>{const s=h*.4245;return `<path d="M${x} ${y+h}H${x+w}L${x+w+s} ${y}H${x+s}Z" fill="${fill}"/>`};
// a small metal binder clip: black body, steel handles
const binder=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-14 0C-16 -22 -6 -34 0 -34S16 -22 14 0" fill="none" stroke="${STEEL}" stroke-width="3.5" stroke-linecap="round"/><path d="M-8 0C-10 -16 -4 -26 0 -26S10 -16 8 0" fill="none" stroke="#9aa0a8" stroke-width="3" stroke-linecap="round"/><path d="M-26 2H26L22 30H-22Z" fill="${INK}"/><path d="M-22 4H22" stroke="#3a3a3a" stroke-width="2"/></g>`;
// a silver paperclip
const clip=(x,y,rot,s=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="none" stroke="${STEEL}" stroke-width="3.2" stroke-linecap="round"><path d="M6 46V8a6 6 0 0 0-12 0v44a10 10 0 0 0 20 0V2a14 14 0 0 0-28 0v40"/></g>`;

const DECO=[
 // 01 identity: two postage stamps, GoBanana content
 id=>{const holes=[];for(let x=0;x<=300;x+=15){holes.push(`<circle cx="${x}" cy="0" r="5"/><circle cx="${x}" cy="210" r="5"/>`)}for(let y=15;y<210;y+=15){holes.push(`<circle cx="0" cy="${y}" r="5"/><circle cx="300" cy="${y}" r="5"/>`)}
  const mask=(m,w,h)=>`<mask id="${m}"><rect x="-6" y="-6" width="${w+12}" height="${h+12}" fill="#fff"/><g fill="#000">${holes.join("")}</g></mask>`;
  return svgWrap(id,`${mask(id+"m",300,210)}
  <g transform="translate(300 60) rotate(9)" filter="url(#${id}s)"><g transform="scale(.62)"><rect width="300" height="210" fill="${YEL}" mask="url(#${id}m)"/><rect x="22" y="22" width="256" height="166" fill="none" stroke="${INK}" stroke-width="2"/>${slashP(118,48,116,30,INK)}<text x="40" y="172" font-family="Courier Prime,monospace" font-weight="700" font-size="18" fill="${INK}">N° 0002</text></g></g>
  <g transform="translate(70 95) rotate(-5)" filter="url(#${id}s)"><rect width="300" height="210" fill="${PAPER}" mask="url(#${id}m)"/>
   <rect x="20" y="20" width="150" height="170" fill="none" stroke="${INK}" stroke-width="1.6"/><rect x="28" y="28" width="134" height="154" fill="${INK}"/>${slashP(72,52,104,26,YEL)}
   <text x="186" y="74" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="50" letter-spacing="-2" fill="${INK}">26</text>
   <text x="188" y="96" font-family="Courier Prime,monospace" font-weight="700" font-size="15" fill="${INK}">GoBanana</text>
   <text x="188" y="114" font-family="Inter,sans-serif" font-weight="600" font-size="8.5" letter-spacing="2.2" fill="${INK}" opacity=".7">IDENTITY</text>
   <text transform="translate(282 182) rotate(-90)" font-family="Inter,sans-serif" font-size="8" letter-spacing="1.5" fill="${INK}" opacity=".6">CREATIVE AGENCY · 2026</text>
   <g opacity=".5" fill="none" stroke="${INK}" stroke-width="1.6"><circle cx="196" cy="160" r="40"/><circle cx="196" cy="160" r="31" stroke-dasharray="3 4"/><path d="M226 140c12-6 24 6 36 0s24-6 36 0M226 152c12-6 24 6 36 0s24-6 36 0M226 164c12-6 24 6 36 0s24-6 36 0"/></g>
   <text x="196" y="157" text-anchor="middle" font-family="Courier Prime,monospace" font-weight="700" font-size="10" fill="${INK}" opacity=".55">GO/B</text><text x="196" y="171" text-anchor="middle" font-family="Courier Prime,monospace" font-size="9" fill="${INK}" opacity=".55">2026</text></g>`)},
 // 02 photography: horizontal film strip with three frames, running out of a yellow canister
 id=>{let holes="";for(let x=48;x<392;x+=21)holes+=`<rect x="${x}" y="122" width="10" height="12" rx="2.5"/><rect x="${x}" y="247" width="10" height="12" rx="2.5"/>`;
  return svgWrap(id,`<mask id="${id}m"><rect width="520" height="380" fill="#fff"/><g fill="#000">${holes}</g></mask>
  <g transform="rotate(-4 260 190)" filter="url(#${id}s)">
   <path d="M410 112H86C60 112 58 150 28 152V270H410Z" fill="#111" mask="url(#${id}m)"/>
   ${photo(id+"a","img/p1.jpg",56,141,108,98,2)}${photo(id+"b","img/p3.jpg",172,141,108,98,2)}${photo(id+"c","img/p2.jpg",288,141,108,98,2)}
   <text x="60" y="267" font-family="Courier Prime,monospace" font-size="8" fill="${YEL}" opacity=".85">GOBANANA 400</text><text x="300" y="267" font-family="Courier Prime,monospace" font-size="8" fill="${YEL}" opacity=".85">▸ 24A</text>
   <rect x="452" y="70" width="26" height="16" rx="3" fill="#1a1a1a"/><rect x="408" y="84" width="112" height="16" rx="5" fill="#1a1a1a"/><rect x="408" y="282" width="112" height="16" rx="5" fill="#1a1a1a"/>
   <linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#b89a00"/><stop offset=".25" stop-color="${YEL}"/><stop offset=".6" stop-color="#ffe55c"/><stop offset="1" stop-color="#a88c00"/></linearGradient>
   <rect x="414" y="98" width="100" height="186" fill="url(#${id}g)"/><rect x="404" y="112" width="12" height="158" rx="3" fill="#222"/>
   <g transform="translate(470 270) rotate(-90)"><text font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="26" letter-spacing="-1" fill="${INK}">GoBanana</text>${slashP(128,-21,22,6,INK)}
    <text y="34" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="30" fill="${PAPER}" stroke="${INK}" stroke-width="1.4">0001</text>
    <text x="96" y="30" font-family="Inter,sans-serif" font-size="8" fill="${INK}">35mm · 36 EXP</text><path d="M0 44H160M0 49H160M0 54H160" stroke="${INK}" stroke-width="1.2"/></g></g>`)},
 // 03 studio space: clapperboard (black/yellow sticks) with a polaroid behind
 id=>svgWrap(id,`<pattern id="${id}p" width="44" height="30" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)"><rect width="44" height="30" fill="${INK}"/><rect width="22" height="30" fill="${YEL}"/></pattern>
  <g transform="translate(318 44) rotate(9)" filter="url(#${id}s)"><rect width="150" height="176" fill="${PAPER}"/>${photo(id+"a","img/p4.jpg",10,10,130,126)}<text x="12" y="160" font-family="Caveat,cursive" font-weight="700" font-size="20" fill="${INK}">set day ✶</text></g>
  <g transform="rotate(-5 250 220)" filter="url(#${id}s)">
   <rect x="96" y="146" width="300" height="200" rx="8" fill="#111"/><rect x="96" y="118" width="300" height="30" rx="3" fill="url(#${id}p)"/>
   <g transform="rotate(-16 98 118)"><rect x="96" y="88" width="300" height="30" rx="3" fill="url(#${id}p)"/></g><circle cx="106" cy="118" r="5" fill="${STEEL}"/>
   <g font-family="Inter,sans-serif" fill="${PAPER}"><text x="118" y="180" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="20" letter-spacing="-.5">GOBANANA STUDIO</text>
    <text x="118" y="210" font-size="11" font-weight="600" letter-spacing="1">PRODUCTION</text><text x="118" y="234" font-size="11" font-weight="600" letter-spacing="1">DIRECTOR</text><text x="118" y="258" font-size="11" font-weight="600" letter-spacing="1">CAMERA</text>
    <path d="M206 212H380M190 236H380M180 260H380M112 282H380M200 282V336M290 282V336" stroke="${PAPER}" stroke-width="1" opacity=".6"/>
    <text x="214" y="207" font-family="Caveat,cursive" font-weight="700" font-size="20" fill="${YEL}">The space</text>
    <text x="118" y="300" font-size="10" font-weight="600" letter-spacing="1">DATE</text><text x="208" y="300" font-size="10" font-weight="600" letter-spacing="1">SCENE</text><text x="298" y="300" font-size="10" font-weight="600" letter-spacing="1">TAKE</text>
    <g font-family="Caveat,cursive" font-weight="700" font-size="24" fill="${YEL}"><text x="122" y="328">2026</text><text x="222" y="328">03</text><text x="312" y="328">01</text></g></g></g>`),
 // 04 models: black film frame with a photo inside, held by a binder clip, a second frame behind
 id=>{const marks=(x,y)=>`<g fill="${YEL}"><rect x="${x}" y="${y}" width="12" height="4"/><rect x="${x}" y="${y+8}" width="12" height="4"/><rect x="${x}" y="${y+16}" width="12" height="4"/><rect x="${x}" y="${y+60}" width="12" height="4"/><rect x="${x}" y="${y+68}" width="12" height="4"/><rect x="${x}" y="${y+130}" width="12" height="4"/><rect x="${x}" y="${y+138}" width="12" height="4"/><rect x="${x}" y="${y+146}" width="12" height="4"/><rect x="${x}" y="${y+154}" width="12" height="4"/><rect x="${x}" y="${y+162}" width="12" height="4"/></g>`;
  return svgWrap(id,`<g transform="translate(250 40) rotate(8)" filter="url(#${id}s)"><rect width="200" height="270" fill="#111" stroke="#2a2a2a"/>${photo(id+"b","img/p1.jpg",30,22,150,226,10)}${marks(10,40)}<path d="M186 30l6 10h-12z" fill="${YEL}"/></g>
  <g transform="translate(110 52) rotate(-4)" filter="url(#${id}s)"><rect width="220" height="296" fill="#0e0e0e" stroke="#2a2a2a"/>${photo(id+"a","img/p3.jpg",34,24,164,248,12)}${marks(12,48)}<path d="M206 34l7 12h-14z" fill="${YEL}"/><path d="M206 190l7 12h-14z" fill="${YEL}"/>
   <text x="34" y="288" font-family="Courier Prime,monospace" font-size="9" fill="${YEL}" opacity=".9">GOBANANA MODELS · 01</text>${binder(176,6,0)}</g>`)},
 // 05 marketing: clear cassette with a yellow GoBanana label
 id=>{const reel=(cx,cy,tape)=>{let t="";for(let k=0;k<6;k++)t+=`<rect x="${cx-2.5}" y="${cy-15}" width="5" height="7" rx="1.5" fill="${PAPER}" transform="rotate(${k*60} ${cx} ${cy})"/>`;return `<circle cx="${cx}" cy="${cy}" r="${tape}" fill="#151515"/><circle cx="${cx}" cy="${cy}" r="20" fill="#3a3a3a"/><circle cx="${cx}" cy="${cy}" r="16" fill="#1d1d1d"/>${t}`};
  return svgWrap(id,`<g transform="rotate(-6 260 200)" filter="url(#${id}s)">
   <rect x="64" y="86" width="392" height="246" rx="16" fill="rgba(244,244,244,.82)" stroke="#9aa0a8" stroke-width="2"/>
   <rect x="74" y="96" width="372" height="226" rx="10" fill="none" stroke="#c6c9ce" stroke-width="1.2"/>
   <rect x="96" y="108" width="328" height="136" rx="6" fill="${YEL}"/>
   <text x="112" y="136" font-family="Plus Jakarta Sans,sans-serif" font-weight="800" font-size="22" letter-spacing="-.5" fill="${INK}">GoBanana</text>${slashP(214,116,24,6,INK)}
   <text x="250" y="134" font-family="Courier Prime,monospace" font-weight="700" font-size="12" fill="${INK}">SIDE A</text>
   <text x="112" y="236" font-family="Courier Prime,monospace" font-size="10" fill="${INK}">CAMPAIGN MIX · SOCIAL · ADS · 2026</text>
   <rect x="160" y="150" width="200" height="66" rx="33" fill="rgba(20,20,20,.85)"/>${reel(205,183,30)}${reel(315,183,22)}
   <path d="M150 332l14-50h192l14 50" fill="rgba(230,230,230,.9)" stroke="#9aa0a8" stroke-width="1.5"/>
   <g fill="#555"><circle cx="196" cy="314" r="4"/><circle cx="324" cy="314" r="4"/><circle cx="260" cy="304" r="5"/><circle cx="84" cy="106" r="4"/><circle cx="436" cy="106" r="4"/><circle cx="84" cy="312" r="4"/><circle cx="436" cy="312" r="4"/></g></g>`)},
 // 06 product management: three polaroids hanging from a black lanyard strap
 id=>{const pol=(x,y,r,href,cap,k)=>`<g transform="translate(${x} ${y}) rotate(${r})" filter="url(#${id}s)"><rect width="138" height="122" fill="${PAPER}"/>${photo(id+k,href,9,9,120,84)}<text x="10" y="110" font-family="Courier Prime,monospace" font-size="8.5" fill="${INK}">${cap}</text><text x="128" y="110" text-anchor="end" font-family="Courier Prime,monospace" font-size="8.5" fill="${INK}" opacity=".6">2026</text></g>`;
  return svgWrap(id,`<rect x="252" y="-20" width="16" height="74" fill="#151515"/><path d="M252 54h16l-2 14h-12z" fill="#2a2a2a"/>
   ${pol(196,252,3,"img/p4.jpg","03 · LIVE","c")}${pol(178,146,-4,"img/p2.jpg","02 · LISTED","b")}${pol(192,40,2,"img/p1.jpg","01 · SHOT","a")}
   ${clip(250,26,0,.8)}`)}
];
const deco=i=>DECO[i]("dc"+i);

/* ---------- folders ---------- */
const folders=$("#folders");let active=0;
const TABX=["3%","28%","54%","12%","40%","66%"],FC=["var(--f1)","var(--f2)","var(--f3)"];
function renderFolders(){
  folders.innerHTML=SERV.map((s,i)=>`<div class="folder" data-i="${i}" style="--fc:${FC[i%3]}">
    ${i%2?`<div class="pin" style="inset-inline-start:calc(${TABX[i]} + 270px);--r:${[-4,3,-2,5,-5,2][i]}deg"><img src="${s.img}" alt="" loading="lazy"></div>`:""}
    <button class="tab" style="inset-inline-start:${TABX[i]}"><b>0${i+1}</b>${L(s.en,s.ar)}</button>
    <div class="fin"><div><h3 class="big">${L(s.en,s.ar)}</h3><p>${L(s.d[0],s.d[1])}</p><ul>${(lang==="ar"?s.b[1]:s.b[0]).map(x=>`<li>${x}</li>`).join("")}</ul><div class="btns" style="margin-top:28px"><a class="cta" href="#contact">${L("Start this →","ابدأ ←")}</a></div></div>
    <div class="ph deco">${deco(i)}${stamp("Let's create · Let's create · Let's create ·")}</div><span class="num">0${i+1}</span></div></div>`).join("");
  $$(".folder").forEach(f=>f.addEventListener("click",e=>{const i=+f.dataset.i;if(i!==active){e.preventDefault();active=i;layoutFolders()}}));
  layoutFolders();
}
// keep every tab (and its curved sides) and photo inside the folder, whatever the screen width or language
function placeTabs(m){
  const W=folders.clientWidth,flare=m?26:38,edge=flare+24;
  $$(".folder").forEach(f=>{const i=+f.dataset.i,tab=f.querySelector(".tab"),pin=f.querySelector(".pin");
    const want=parseFloat(TABX[i])/100*W,x=Math.max(edge,Math.min(want,W-tab.offsetWidth-edge));
    tab.style.insetInlineStart=x+"px";
    if(pin){const pw=pin.offsetWidth;pin.style.insetInlineStart=Math.max(8,Math.min(want+270,W-pw-12))+"px"}});
}
function layoutFolders(){
  const m=innerWidth<=860,step=m?50:60,fh=m?600:480;
  const order=SERV.map((_,i)=>i).filter(i=>i!==active).concat(active);
  $$(".folder").forEach(f=>{const i=+f.dataset.i,k=order.indexOf(i);f.style.top=56+k*step+"px";f.style.zIndex=k+1;f.style.setProperty("--fh",fh+"px");f.classList.toggle("front",i===active)});
  placeTabs(m);
  folders.style.height=56+(SERV.length-1)*step+fh+"px";
}

/* ---------- process ---------- */
const pols=$("#pols"),steps=$("#steps"),pcd=$("#pcd"),prot=$("#prot"),proc=$("#process"),pstage=$("#pstage");
function renderProcess(){
  pols.innerHTML=STEPS.map((s,i)=>`<figure class="pol" data-i="${i}"><span class="hn">0${i+1}</span><img src="${s.img}" alt="" loading="lazy"><h4>${L(s.en,s.ar)}</h4><p>${L(s.d[0],s.d[1])}</p></figure>`).join("");
  steps.innerHTML=STEPS.map((s,i)=>`<div><b>0${i+1}</b><span>${L(s.en,s.ar)}</span></div>`).join("");
  layoutProcess();
}
function layoutProcess(){
  const W=pstage.clientWidth,H=pstage.clientHeight,m=W<=860,rtl=root.dir==="rtl";
  const D=m?W*1.15:Math.min(H*1.0,W*.62),cx=m?W*.5:(rtl?W*.3:W*.72),cy=m?H*.86:H*.6;
  Object.assign(pcd.style,{width:D+"px",height:D+"px",left:cx-D/2+"px",top:cy-D/2+"px","--fs":D/26+"px"});
  $$(".pol").forEach(p=>{const s=STEPS[+p.dataset.i],sl=m?s.m:s.slot;p.style.insetInlineStart=sl[0]*100+"%";p.style.top=sl[1]*100+"%";p.style.width=m?"42vw":"";p.dataset.r=sl[2]});
}
function processScroll(){
  const r=proc.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight));
  prot.style.transform=`rotate(${p*900}deg)`;
  let on=0;
  $$(".pol").forEach((el,i)=>{const t=reduce?1:clamp((p-.05-i*.21)/.14);if(t>.5)on=i+1;const e=1-(1-t)**3;
    el.style.setProperty("--tx",`${(1-e)*(i%2?30:-30)}vw`);el.style.setProperty("--ty",`${(1-e)*70}vh`);el.style.setProperty("--rr",`${(+el.dataset.r)+(1-e)*(i%2?-25:25)}deg`);el.style.setProperty("--op",t>0?1:0)});
  $$("#steps div").forEach((d,i)=>d.classList.toggle("on",i===Math.max(on,1)-1));
}

/* ---------- models deck ---------- */
const deck=$("#deck"),models=$("#models");
// ring of small GoBanana slashes around a big one (the card's seal)
const SEAL=(()=>{let t="";for(let k=0;k<12;k++){const a=k*Math.PI/6,x=50+38*Math.sin(a),y=50-38*Math.cos(a);t+=`<path d="M${x-2.2} ${y+5}h3l3.2-10h-3z" fill="#0B0B0B"/>`}return `<svg class="seal" viewBox="0 0 100 100" aria-hidden="true">${t}<path d="M42 66h8l10-32h-8z" fill="#FFD600"/></svg>`})();
function renderDeck(){
  models.style.height=(MODELS.length*60+80)+"vh"; // more models = a longer scroll, so each card gets the same time
  const nn=i=>String(i+1).padStart(2,"0");
  deck.innerHTML=`<div class="sheet" style="transform:rotate(-2.2deg) translateY(16px)"></div><div class="sheet" style="transform:rotate(1.6deg) translateY(8px);background:var(--f3)"></div>`+
  MODELS.map((m,i)=>`<article class="card" data-i="${i}" style="z-index:${MODELS.length-i+2}">
    <span class="tape">GoBanana Models</span>
    <div class="in"><div class="ph"${m.pos?` style="--pos:${m.pos}"`:""}>${sil(i)}<img src="${m.photo}" alt="${L(m.name[0],m.name[1])}" loading="lazy" onerror="this.remove()"></div>
      <div class="info"><span class="ttl">MODEL PASS</span>${SEAL}
        <span class="row">${L("Name :","الاسم :")}<b>${L(m.name[0],m.name[1])}</b></span>
        <span class="row">${L("Age :","العمر :")}<b>${m.age}</b></span>
        <span class="row">${L("Type :","النوع :")}<b>${L(m.sex[0],m.sex[1])}</b></span>
        <p class="bio">${L(m.bio[0],m.bio[1])}</p>
        <div class="go"><a href="#contact">${L("Book this face →","احجز المودل ←")}</a><span>N° ${nn(i)}/${String(MODELS.length).padStart(2,"0")}</span></div></div></div></article>`).join("");
  modelsScroll();
}
function modelsScroll(){
  const r=models.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight)),n=MODELS.length,f=reduce?0:p*(n-1)*1.08;
  $$(".card").forEach((c,i)=>{const t=i<n-1?clamp(f-i):0,prev=i>0?clamp(f-(i-1)):1,depth=Math.max(0,i-Math.floor(f));
    const s=i===0?1:.95+.05*prev,ty=i===0?0:(1-prev)*Math.min(depth,2)*14;
    c.style.transform=`translateY(calc(${ty}px - ${t*10}%)) scale(${s}) rotateX(${-t*112}deg)`;c.style.opacity=1-clamp((t-.5)/.35)});
}

/* ---------- packages ---------- */
function renderPacks(){
  $("#packs").innerHTML=PACKS.map(p=>`<div class="pack"><div class="cover"><span class="hot">${p.tag}</span><span class="mono">${p.side}</span><div class="cd"><div class="base"></div><div class="rot"><div class="print"><b>GoBanana<s></s></b><small>Creative agency</small></div></div><div class="rain"></div></div><b class="big">${p.fig}</b></div>
  <h3>${L(p.en,p.ar)}</h3><ul>${(lang==="ar"?p.b[1]:p.b[0]).map(x=>`<li>${x}</li>`).join("")}</ul><a class="price" href="#contact">${L("Book this offer →","احجز العرض ←")}</a></div>`).join("");
}

/* ---------- ticker ---------- */
const track=$("#track"),words=["Ideas","People","Brands","Culture","And beyond"];
track.innerHTML=Array(3).fill(words.map(w=>`<span>${w}<s></s></span>`).join("")).join("");
let tx=0,boost=0,lastY=scrollY,last=performance.now();
function loop(t){const dt=Math.min((t-last)/1000,.1);last=t;tx-=(60+boost)*dt;boost*=Math.pow(.05,dt);const third=track.scrollWidth/3;if(third&&-tx>=third)tx+=third;track.style.transform=`translateX(${tx}px)`;
  root.style.setProperty("--la",(30+(scrollY*.08)%360).toFixed(1)+"deg");requestAnimationFrame(loop)}
if(!reduce)requestAnimationFrame(loop);
addEventListener("scroll",()=>{boost=Math.min(boost+Math.abs(scrollY-lastY)*2,2400);lastY=scrollY;processScroll();modelsScroll()},{passive:true});

/* ---------- mode + language ---------- */
const MOON='<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',SUN='<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>';
function setMode(m){root.dataset.mode=m;$("#modeIcon").innerHTML=m==="light"?MOON:SUN;try{localStorage.setItem("gb-mode",m)}catch(e){}dispatchEvent(new CustomEvent("modechange",{detail:m}))}
let saved="light";try{saved=localStorage.getItem("gb-mode")||"light"}catch(e){}
setMode(saved);
$("#mode").addEventListener("click",()=>setMode(root.dataset.mode==="light"?"dark":"light"));
function renderAll(){renderHeads();renderFolders();renderProcess();renderDeck();renderPacks();processScroll()}
function setLang(l){lang=l;root.lang=l;root.dir=l==="ar"?"rtl":"ltr";$$("[data-t]").forEach(e=>{const v=T[l][e.dataset.t];if(v)e.textContent=v});$("#lang").textContent=T[l].lang;renderAll();dispatchEvent(new Event("langchange"))}
$("#lang").addEventListener("click",()=>setLang(lang==="en"?"ar":"en"));
renderAll();
addEventListener("resize",()=>{layoutFolders();layoutProcess();processScroll();modelsScroll()});

/* ---------- reveals ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("drawn");io.unobserve(e.target)}}),{threshold:.4});
$$(".head,.foot").forEach(h=>io.observe(h));
const ready=()=>{document.body.classList.add("ready");setTimeout(()=>$(".hcopy h1").classList.add("drawn"),700)};
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(ready,250));
