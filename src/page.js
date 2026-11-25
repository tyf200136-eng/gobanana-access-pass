// GoBanana — page sections (services folders, process disc, models deck, packages, i18n, light/dark)
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const root=document.documentElement;
let lang="en";
const L=(en,ar)=>lang==="ar"?ar:en;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

const T={
 en:{n1:"Services",n2:"Process",n3:"Models",n4:"Space",n5:"Packages",lead:"A creative agency for brands that refuse to be ordinary — strategy, design, content and production under one roof.",book:"Book the space",member:"A member of",hint:"Drag the pass · tap to flip",sh:"Pick a folder — everything a brand needs, filed in one place.",ph:"Four tracks from brief to launch — keep scrolling.",mh:"Scroll to flip through the roster.",sp:"One studio, ready for product, fashion and content shoots. Book it by the hour or the day — with or without our crew.",c1:"Cyclorama wall",c2:"Lighting kit",c3:"Makeup corner",c4:"3D tour soon",slot:"Book a slot →",tour:"Take the tour",pkh:"Sample packages — final pricing to come.",ft:"Ready when you are",note:"Preview · placeholder photos, copy and packages",lang:"ع"},
 ar:{n1:"الخدمات",n2:"طريقتنا",n3:"المودلز",n4:"المساحة",n5:"الباقات",lead:"وكالة إبداعية للعلامات اللي ترفض تكون عادية — استراتيجية وتصميم ومحتوى وإنتاج تحت سقف واحد.",book:"احجز المساحة",member:"جزء من",hint:"اسحب البطاقة · اضغط لتقلبها",sh:"اختر ملف — كل اللي تحتاجه علامتك في مكان واحد.",ph:"أربع مراحل من الفكرة للإطلاق — كمّل نزول.",mh:"انزل عشان تقلّب الكروت.",sp:"استوديو واحد جاهز لتصوير المنتجات والأزياء والمحتوى. احجزه بالساعة أو باليوم — مع فريقنا أو بدونه.",c1:"خلفية سايكلوراما",c2:"عدة إضاءة",c3:"ركن مكياج",c4:"جولة 3D قريبًا",slot:"احجز موعد ←",tour:"جولة في المساحة",pkh:"باقات مبدئية — الأسعار النهائية لاحقًا.",ft:"جاهزين متى ما كنت جاهز",note:"معاينة · الصور والنصوص والباقات مؤقتة",lang:"EN"}
};
const SERV=[
 {en:"Brand identity",ar:"الهوية البصرية",d:["Logos, systems and guidelines that make a brand impossible to forget.","شعارات وأنظمة بصرية ودليل هوية يخلي علامتك ما تنتسى."],b:[["Logo","Guidelines","Packaging"],["الشعار","دليل الهوية","التغليف"]],img:"img/p2.jpg"},
 {en:"Photography",ar:"التصوير",d:["Product, fashion and event shoots — styled, lit and edited in house.","تصوير منتجات وأزياء وفعاليات — تنسيق وإضاءة وتعديل عندنا."],b:[["Product","Fashion","Events"],["منتجات","أزياء","فعاليات"]],img:"img/p1.jpg"},
 {en:"Studio space",ar:"المساحة",d:["A ready-to-shoot studio you can book by the hour or the day.","استوديو جاهز للتصوير تحجزه بالساعة أو باليوم."],b:[["Hourly","Daily","With crew"],["بالساعة","باليوم","مع الفريق"]],img:"img/p4.jpg"},
 {en:"Models",ar:"المودلز",d:["Cast the right face from our roster and book them with your shoot.","اختر الوجه المناسب من مودلزنا واحجزه مع جلستك."],b:[["Casting","Booking","Styling"],["اختيار","حجز","تنسيق"]],img:"img/p3.jpg"},
 {en:"Marketing",ar:"التسويق",d:["Campaigns and social content planned, produced and run end to end.","حملات ومحتوى سوشال نخطط له وننتجه وندير نشره من البداية للنهاية."],b:[["Campaigns","Social","Ads"],["حملات","سوشال","إعلانات"]],img:"img/p5.jpg"},
 {en:"Product management",ar:"إدارة المنتجات",d:["We shoot, list and look after your products so your store keeps moving.","نصوّر منتجاتك ونرفعها ونتابعها عشان متجرك يظل متحرك."],b:[["Listings","Content","Updates"],["رفع المنتجات","المحتوى","التحديثات"]],img:"img/p2.jpg"}
];
const STEPS=[
 {en:"Brief & hello",ar:"الطلب والتعارف",d:["Tell us the goal, the audience, the date and the budget.","تقول لنا الهدف والجمهور والموعد والميزانية."],img:"img/p1.jpg",slot:[.34,.13,-7],m:[.04,.27,-6]},
 {en:"Idea & concept",ar:"الفكرة والمفهوم",d:["We come back with a concept, a moodboard and a plan.","نرجع لك بفكرة ومود بورد وخطة واضحة."],img:"img/p3.jpg",slot:[.5,.5,4],m:[.5,.31,5]},
 {en:"Shoot & produce",ar:"التصوير والإنتاج",d:["Crew, models, space and kit — we run the day.","الفريق والمودلز والمساحة والمعدات — نحن ندير اليوم."],img:"img/p4.jpg",slot:[.68,.1,6],m:[.06,.56,4]},
 {en:"Deliver & launch",ar:"التسليم والإطلاق",d:["Edited files in your account, ready to post and sell.","الملفات المعدّلة في حسابك، جاهزة للنشر والبيع."],img:"img/p2.jpg",slot:[.8,.48,-4],m:[.5,.6,-5]}
];
const MODELS=[["Model 01","Editorial","تحريري"],["Model 02","Commercial","تجاري"],["Model 03","Fashion","أزياء"],["Model 04","Lifestyle","لايف ستايل"],["Model 05","Beauty","بيوتي"]];
const PACKS=[
 {en:"Essential",ar:"الأساسية",b:[["1 studio session","10 edited photos","Delivery in 5 days"],["جلسة تصوير واحدة","١٠ صور معدّلة","تسليم خلال ٥ أيام"]]},
 {en:"Pro",ar:"الاحترافية",hot:1,b:[["Session + model","30 photos + 1 reel","Styling included"],["جلسة + مودل","٣٠ صورة + ريل","التنسيق مشمول"]]},
 {en:"Signature",ar:"المتكاملة",b:[["Full campaign","Content + marketing","Dedicated manager"],["حملة كاملة","محتوى + تسويق","مدير حساب مخصص"]]}
];

let sid=0;
const stamp=(txt,cls="")=>{const id="cp"+(++sid);return `<span class="stamp ${cls}"><svg viewBox="0 0 132 132" aria-hidden="true"><defs><path id="${id}" d="M66 66m-50 0a50 50 0 1 1 100 0a50 50 0 1 1 -100 0"/></defs><text><textPath href="#${id}">${txt}</textPath></text></svg><i></i></span>`};
const sil=k=>{const x=200+(k%2?24:-18),r=k%3;return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="400" style="fill:var(--bg2)"/><path d="M${250+r*20} 30 L${300+r*20} 30 L${170+r*20} 380 L${120+r*20} 380Z" fill="#FFD600"/><g style="color:var(--ink)"><circle cx="${x}" cy="${150+r*8}" r="${62+r*5}" fill="url(#dots)"/><path d="M${x-150} 420 C${x-136} 280 ${x-70} 245 ${x} 245 S${x+136} 280 ${x+150} 420Z" fill="url(#dots)"/></g></svg>`};

/* ---------- section titles ---------- */
const RING='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8C22 6 6 30 9 55c3 24 25 38 47 36 26-2 39-24 35-48C87 18 64 4 40 9"/><path class="sl" d="M66 -4L34 104"/></svg>';
const RING_AR=RING.replace('viewBox="0 0 100 100"','viewBox="0 0 100 100" preserveAspectRatio="none"').replace(/<path /g,'<path vector-effect="non-scaling-stroke" ');
const HEADS={
 services:[`Services that<br>m<span class="o">o${RING}</span>ve brands.`,`خدمات<br><span class="o">تحرّك${RING_AR}</span> علامتك.`],
 process:[`How we<br>w<span class="o">o${RING}</span>rk.`,`كيف<br><span class="o">نشتغل${RING_AR}</span>.`],
 models:[`Faces that<br>m<span class="o">o${RING}</span>ve.`,`وجوه<br><span class="o">تحرّك${RING_AR}</span>.`],
 space:[`The<br>space.`,`المساحة.`],
 packages:[`Pick your<br>package.`,`اختر<br>باقتك.`]
};
function renderHeads(){$$("h2.sec").forEach(h=>{h.innerHTML=HEADS[h.dataset.h][lang==="ar"?1:0]})}

/* ---------- folders ---------- */
const folders=$("#folders");let active=0;
const TABX=["3%","28%","54%","12%","40%","66%"],FC=["var(--f1)","var(--f2)","var(--f3)"];
function renderFolders(){
  folders.innerHTML=SERV.map((s,i)=>`<div class="folder" data-i="${i}" style="--fc:${FC[i%3]}">
    ${i%2?`<div class="pin" style="inset-inline-start:calc(${TABX[i]} + 270px);--r:${[-4,3,-2,5,-5,2][i]}deg"><img src="${s.img}" alt="" loading="lazy"></div>`:""}
    <button class="tab" style="inset-inline-start:${TABX[i]}"><b>0${i+1}</b>${L(s.en,s.ar)}</button>
    <div class="fin"><div><h3 class="big">${L(s.en,s.ar)}</h3><p>${L(s.d[0],s.d[1])}</p><ul>${(lang==="ar"?s.b[1]:s.b[0]).map(x=>`<li>${x}</li>`).join("")}</ul><div class="btns" style="margin-top:28px"><a class="cta" href="#contact">${L("Start this →","ابدأ ←")}</a></div></div>
    <div class="ph"><img src="${s.img}" alt="" loading="lazy">${stamp(L("Let's create · Let's create · Let's create ·","لنبدع · لنبدع · لنبدع · لنبدع · لنبدع ·"))}</div><span class="num">0${i+1}</span></div></div>`).join("");
  $$(".folder").forEach(f=>f.addEventListener("click",e=>{const i=+f.dataset.i;if(i!==active){e.preventDefault();active=i;layoutFolders()}}));
  layoutFolders();
}
function layoutFolders(){
  const m=innerWidth<=860,step=m?50:60,fh=m?600:480;
  const order=SERV.map((_,i)=>i).filter(i=>i!==active).concat(active);
  $$(".folder").forEach(f=>{const i=+f.dataset.i,k=order.indexOf(i);f.style.top=56+k*step+"px";f.style.zIndex=k+1;f.style.setProperty("--fh",fh+"px");f.classList.toggle("front",i===active)});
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
function renderDeck(){
  deck.innerHTML=`<div class="sheet" style="transform:rotate(-2.2deg) translateY(16px)"></div><div class="sheet" style="transform:rotate(1.6deg) translateY(8px);background:var(--f3)"></div>`+
  MODELS.map((m,i)=>`<article class="card" data-i="${i}" style="z-index:${MODELS.length-i+2}">
    <span class="tape">GoBanana Models</span>
    <div><span class="mono" style="color:var(--dim)">${L("Roster","القائمة")} · 0${i+1}/0${MODELS.length}</span><h3 style="margin-top:14px">${L(m[0],"مودل ٠"+(i+1))}</h3><p>${L("Placeholder profile — the real photo, measurements and portfolio drop in here.","ملف مؤقت — هنا تنحط الصورة الحقيقية والمقاسات والأعمال.")}</p>
      <div class="meta mono"><span><em style="font-style:normal">${L("Look","الستايل")}</em><b>${L(m[1],m[2])}</b></span><span><em style="font-style:normal">${L("Height","الطول")}</em><b>—</b></span><span><em style="font-style:normal">${L("Based in","المدينة")}</em><b>—</b></span></div>
      <div class="btns" style="margin-top:24px"><a class="cta" href="#contact">${L("Book this face →","احجز المودل ←")}</a></div></div>
    <div class="ph">${sil(i)}${stamp(L("Book now · Book now · Book now ·","احجز الآن · احجز الآن · احجز الآن ·"))}</div>
    <span class="num">(0${i+1})</span></article>`).join("");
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
  $("#packs").innerHTML=PACKS.map(p=>`<div class="pk ${p.hot?"hot":""}">${p.hot?`<span class="mono" style="color:var(--y)">${L("Most picked","الأكثر طلبًا")}</span>`:""}<h3>${L(p.en,p.ar)}</h3><span class="price">SAR —</span><div class="perf"></div><ul>${(lang==="ar"?p.b[1]:p.b[0]).map(x=>`<li>${x}</li>`).join("")}</ul><a class="${p.hot?"cta":"ghost"}" href="#contact">${L("Choose →","اختر ←")}</a></div>`).join("");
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
