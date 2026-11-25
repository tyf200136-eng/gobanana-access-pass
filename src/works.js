// GoBanana — Selected work section (ring on desktop, arc on phone)
// Self-contained: needs only the markup in index.html. Edit PROJ below to change the projects.
import './works.css';

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const L=(en,ar)=>root.lang==="ar"?ar:en;

/* title + labels (EN / AR) */
const RING='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M50 8C22 6 6 30 9 55c3 24 25 38 47 36 26-2 39-24 35-48C87 18 64 4 40 9"/><path vector-effect="non-scaling-stroke" class="sl" d="M66 -4L34 104"/></svg>';
const RING_EN='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8C22 6 6 30 9 55c3 24 25 38 47 36 26-2 39-24 35-48C87 18 64 4 40 9"/><path class="sl" d="M66 -4L34 104"/></svg>';
const TXT={
 title:[`Selected<br>w<span class="o">o${RING_EN}</span>rk.`,`أعمال<br><span class="o">مختارة${RING}</span>.`],
 nav:["Work","أعمالنا"],
 hint:["Scroll or drag to spin","انزل أو اسحب عشان تلف"],
 note:["Placeholder projects — real work coming soon","مشاريع مؤقتة — الأعمال الحقيقية قريبًا"]
};
function renderTexts(){
  $("#wtitle").innerHTML=L(...TXT.title);
  $$("[data-w]").forEach(el=>el.textContent=L(...TXT[el.dataset.w]));
}

/* ---------- selected work: ring (desktop) / arc (phone) ---------- */
const PROJ=[
 {img:"img/p1.jpg",t:["Created to create","Created to create"],s:["Art direction","إخراج فني"],c:"GoBanana",d:["Our own campaign: the disc, the hand and the slash.","حملتنا الخاصة: الأسطوانة واليد والشرطة."]},
 {ty:"y",t:["Summer launch","إطلاق الصيف"],s:["Campaign","حملة"],c:"Client 01"},
 {ty:"k",t:["Night drop","إصدار الليل"],s:["Product shoot","تصوير منتجات"],c:"Client 02"},
 {img:"img/p3.jpg",t:["Models book","كتالوج المودلز"],s:["Casting · Print","اختيار · طباعة"],c:"GoBanana Models",d:["A photocopied lookbook for the GoBanana Models roster.","كتالوج بطابع الفوتوكوبي لمودلز GoBanana."]},
 {ty:"w",t:["Fresh identity","هوية جديدة"],s:["Brand identity","هوية بصرية"],c:"Client 03"},
 {ty:"g",t:["Café menu","منيو مقهى"],s:["Food photography","تصوير أكل"],c:"Client 04"},
 {img:"img/p2.jpg",t:["Jewel case","علبة الأسطوانة"],s:["Packaging","تغليف"],c:"GoBanana",d:["Packaging study built around the CD jewel case.","دراسة تغليف مبنية على علبة السي دي."]},
 {ty:"n",num:"26",t:["SS/26","SS/26"],s:["Fashion editorial","تحريري أزياء"],c:"Client 05",cls:"y"},
 {ty:"k",t:["Store relaunch","إعادة إطلاق متجر"],s:["Product management","إدارة منتجات"],c:"Client 06"},
 {img:"img/p4.jpg",t:["Hands on","باليد"],s:["Photography","تصوير"],c:"GoBanana",d:["Studio test for hand and product framing.","تجربة استوديو لتأطير اليد مع المنتج."]},
 {ty:"y",t:["Ramadan film","فيلم رمضان"],s:["Video · Social","فيديو · سوشال"],c:"Client 07"},
 {ty:"w",t:["Open studio","استوديو مفتوح"],s:["Event","فعالية"],c:"Client 08"}
];
const ring=$("#ring"),wsec=$("#work"),wstage=$("#wstage");
let wcards=[],mode="ring",theta=0,thetaT=0,dragT=0,wvel=0,R=500,cw=220,ch=286,wdrag=null,wmoved=0;
const cover=(p,big)=>p.img?`<img class="m" src="${p.img}" alt="" ${big?"":'loading="lazy"'} draggable="false">`:`<div class="ty ${p.ty==="n"?"n "+(p.cls||"y"):p.ty}"><span class="mono">${L(p.c,p.c)} · 2026</span><b>${p.ty==="n"?p.num:L(p.t[0],p.t[1]).replace(" ","<br>")}</b><i></i></div>`;
function renderWork(){
  ring.innerHTML=PROJ.map((p,i)=>`<button class="wc" data-i="${i}" aria-label="${L(p.t[0],p.t[1])}">${cover(p)}<span class="meta"><b>${L(p.t[0],p.t[1])}</b><span>${p.c} · ${L(p.s[0],p.s[1])}</span></span></button>`).join("");
  wcards=$$("#ring .wc");
  wcards.forEach(el=>el.addEventListener("click",e=>{if(wmoved>6){e.preventDefault();return}openCase(+el.dataset.i,el)}));
  layoutWork();
}
function layoutWork(){
  const W=wstage.clientWidth,H=wstage.clientHeight;mode=W<=860?"arc":"ring";wstage.classList.toggle("arc",mode==="arc");
  if(mode==="ring"){R=Math.max(340,Math.min(W*.34,580,H*.62));cw=Math.round(R*.37);ch=Math.round(cw*1.3)}
  else{R=H*.62;cw=Math.round(Math.min(W*.46,H*.27));ch=Math.round(cw*1.3)}
  ring.style.setProperty("--cw",cw+"px");ring.style.setProperty("--ch",ch+"px");
  workScroll();placeCards();
}
function workScroll(){if(!wcards.length)return;const r=wsec.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight));thetaT=mode==="ring"?p*300:Math.round(p*(PROJ.length-1))}
function placeCards(){
  const n=PROJ.length,rtl=root.dir==="rtl";
  if(mode==="ring"){
    const step=360/n,rot=(rtl?1:-1)*theta;
    ring.style.transform=`rotateX(-11deg) rotateZ(-4deg) rotateY(${rot}deg)`;
    wcards.forEach((el,i)=>{const a=i*step,face=Math.cos((a+rot)*Math.PI/180);
      el.style.transform=`rotateY(${a}deg) translateZ(${R}px)`;el.style.setProperty("--shade",(Math.max(0,.62-face*.62)).toFixed(3));el.style.pointerEvents=face>.2?"auto":"none"});
  }else{
    const W=wstage.clientWidth,H=wstage.clientHeight,cx=W/2,cy=H*.6+R,stepA=17,off=theta;
    ring.style.transform="none";
    wcards.forEach((el,i)=>{const a=(i-off)*stepA*(rtl?-1:1),vis=Math.abs(a)<75;
      el.style.transform=`translate(${cx-cw/2}px,${cy-ch/2}px) rotate(${a}deg) translateY(${-R}px)`;el.style.opacity=vis?1:0;el.style.pointerEvents=Math.abs(a)<10?"auto":"none";el.style.setProperty("--shade",Math.min(.6,Math.abs(a)/80).toFixed(3));el.style.zIndex=100-Math.round(Math.abs(a))});
  }
}
function wtick(){
  if(!wdrag){dragT+=wvel;wvel*=.94}
  const target=thetaT+dragT;theta+=(target-theta)*(reduce?1:.12);
  if(wcards.length&&wsec.getBoundingClientRect().bottom>0&&wsec.getBoundingClientRect().top<innerHeight)placeCards();
  requestAnimationFrame(wtick);
}
requestAnimationFrame(wtick);
wstage.addEventListener("pointerdown",e=>{wdrag={x:e.clientX,last:e.clientX};wmoved=0;wvel=0});
addEventListener("pointermove",e=>{if(!wdrag)return;const dx=e.clientX-wdrag.last;wdrag.last=e.clientX;wmoved+=Math.abs(dx);if(wmoved>6)wstage.classList.add("drag");
  const k=(mode==="ring"?.28:-.012)*(root.dir==="rtl"?-1:1);dragT-=dx*k;wvel=-dx*k});
addEventListener("pointerup",()=>{if(!wdrag)return;wdrag=null;wstage.classList.remove("drag");setTimeout(()=>wmoved=0,0)});

/* case view with a FLIP open */
const cs=$("#case"),cmedia=$("#cmedia"),cinfo=$("#cinfo");let ccur=0,cfrom=null;
function fillCase(i){ccur=(i+PROJ.length)%PROJ.length;const p=PROJ[ccur];
  cmedia.innerHTML=cover(p,true);
  cinfo.innerHTML=`<span class="mono" style="color:rgba(244,244,244,.5)">${String(ccur+1).padStart(2,"0")} / ${String(PROJ.length).padStart(2,"0")}</span><h3>${L(p.t[0],p.t[1])}</h3><p>${p.d?L(p.d[0],p.d[1]):L("Placeholder project — the real story, photos and results go here.","مشروع مؤقت — هنا تنحط القصة الحقيقية والصور والنتائج.")}</p><dl><dt>${L("Client","العميل")}</dt><dd>${p.c}</dd><dt>${L("Service","الخدمة")}</dt><dd>${L(p.s[0],p.s[1])}</dd><dt>${L("Year","السنة")}</dt><dd>2026</dd></dl><a class="cta" href="#contact" id="ccta">${L("Start a similar project →","ابدأ مشروع مشابه ←")}</a>`;
  $("#ccta").onclick=()=>closeCase(true);}
function flip(from,reverse){
  const to=cmedia.getBoundingClientRect(),f=from.getBoundingClientRect();
  const k=[{transform:`translate(${f.left-to.left}px,${f.top-to.top}px) scale(${f.width/to.width},${f.height/to.height})`,borderRadius:"14px"},{transform:"none",borderRadius:"18px"}];
  return cmedia.animate(reverse?k.reverse():k,{duration:reduce?0:620,easing:"cubic-bezier(.7,0,.2,1)",fill:"both"});
}
function openCase(i,el){cfrom=el;fillCase(i);cs.hidden=false;document.body.style.overflow="hidden";requestAnimationFrame(()=>{cs.classList.add("on");flip(el,false)});$("#cx").focus({preventScroll:true})}
function closeCase(jump){cs.classList.remove("on");const done=()=>{cs.hidden=true;cmedia.getAnimations().forEach(a=>a.cancel());document.body.style.overflow="";cfrom&&!jump&&cfrom.focus({preventScroll:true})};
  const el=wcards[ccur];if(el&&!jump&&el.getBoundingClientRect().width>0)flip(el,true).finished.then(done);else done()}
$("#cx").onclick=()=>closeCase();$("#cbg").onclick=()=>closeCase();
$("#cn").onclick=()=>fillCase(ccur+(root.dir==="rtl"?-1:1));$("#cp").onclick=()=>fillCase(ccur-(root.dir==="rtl"?-1:1));
addEventListener("keydown",e=>{if(cs.hidden)return;if(e.key==="Escape")closeCase();if(e.key==="ArrowRight")fillCase(ccur+1);if(e.key==="ArrowLeft")fillCase(ccur-1)});

/* boot */
renderTexts();renderWork();
addEventListener("scroll",workScroll,{passive:true});
addEventListener("resize",layoutWork);
addEventListener("langchange",()=>{renderTexts();renderWork()});
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("drawn");o.unobserve(e.target)}}),{threshold:.4}).observe($("#wtitle"));
