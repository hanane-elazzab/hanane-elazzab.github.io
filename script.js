/* Portfolio — Hanane El Azzab (FR / EN) */
"use strict";

/* ---------- DONNÉES ---------- */
/* Images par projet : MAINTELIO, Smart Cart, Arena */
const IMG=[
  [{src:"maintelio1.webp",w:1075,h:889},
   {src:"maintelio2.webp",w:1912,h:877},
   {src:"maintelio3.webp",w:1879,h:873},
   {src:"maintelio4.webp",w:1863,h:886}],
  [{src:"yes1.webp",w:226,h:265}],
  []
];
/* Vidéo par projet : mets "smart-cart.mp4" dans la 2e case pour l'activer */
const VID=["","",""];
const LANGS=["fr","en"];
const CV={fr:"CV_Hanane_El_Azzab_FR.pdf",en:"CV_Hanane_El_Azzab_EN.pdf"};

const T={
 fr:{
  nav:["Accueil","Profil","Formation","Expérience","Compétences","Projets","Contact"],
  tag:"Ingénierie intelligente. Transformer la santé.",
  sub:"IA et ingénierie digitale au service de la santé.",
  b1:"Mes projets",b2:"Mon CV",cv:"Télécharger mon CV",
  aT:"Profil.",
  about:[
   ["Parcours","Élève-ingénieure en 2e année, Génie Digital et IA appliqués à la Santé (SUPTECH Santé)."],
   ["Vision","Mettre l’IA et le digital au service des hôpitaux : systèmes fiables, équipements mieux suivis."]
  ],
  sT:"Compétences.",
  sk:[
   ["Programmation", ["C", "C++", "Python", "JavaScript", "HTML / CSS"]],
   ["Intelligence artificielle", ["KNN", "Arbres de décision", "Data mining", "Systèmes experts"]],
   ["Technologies de santé", ["GMAO", "Équipements médicaux", "Systèmes d’information hospitaliers", "MeVisLab"]],
   ["Bases de données", ["SQL", "MySQL", "Oracle", "MCD / MLD"]],
   ["Outils d’ingénierie", ["SolidWorks", "Arena", "FlexSim", "Arduino", "Proteus"]],
   ["Langues", ["Arabe : maternelle", "Français : courant", "Anglais : courant"]]
  ],
  fT:"Formation.",
  F:[
   {w:"Cycle ingénieur — Génie digital et IA, Santé",r:"SUPTECH Santé · 2025 – présent",l:[]},
   {w:"DEUG — Génie industriel et logistique hospitalière",r:"SUPTECH Santé · 2023 – 2025",l:[]}
  ],
eT:"Expérience.",
  E:[
   {w:"Stagiaire — GMAO web",r:"AKDITAL, Mohammedia · 07/2026",
    l:["Application web de suivi des équipements et des pannes.","Tableau de bord et accès par profil."]}
  ],
  wT:"Projets.",
  st:["Fonctions","Technologies","Résultat"],
  P:[
   {n:"MAINTELIO GMAO",l:"GMAO web développée lors de mon stage chez AKDITAL.",
    s:["Équipements et pannes","Maintenance préventive et corrective","Stock de pièces et tableau de bord"],
    t:"Application web · tableau de bord",
    r:"Réalisée en juillet 2026."},
   {n:"CHARIOT INTELLIGENT",l:"Chariot motorisé à deux niveaux pour charges lourdes.",
    s:["Structure 3D à deux niveaux","Moteur électrique intégré","Commande électronique Arduino"],
    t:"Arduino · Proteus · C++",
    r:"Circuit simulé sous Proteus, chariot programmé en C++ (2025)."},
   {n:"SIMULATION ARENA",l:"Simulation du circuit patient des urgences.",
    s:["Modélisation du circuit patient","Scénarios simulés","Goulots d’étranglement identifiés"],
    t:"Arena · simulation de flux",
    r:"Pistes d’amélioration des flux proposées (2026)."}
  ],
  cT:"Contact.",
  fn:"Votre nom",fe:"Votre e-mail",fm:"Votre message",fs:"Envoyer",
  title:"Hanane El Azzab — Ingénierie intelligente. Transformer la santé.",
  desc:"Portfolio de Hanane El Azzab, élève-ingénieure en Génie Digital et IA appliqués à la Santé.",
  skip:"Aller au contenu",navA:"Navigation principale",langA:"Choix de la langue",
  menu:"Ouvrir le menu",menuX:"Fermer le menu",tabsA:"Projets",
  shot:"capture d’écran",miss:"image introuvable"
 },
 en:{
  nav:["Home","About","Education","Experience","Skills","Projects","Contact"],
  tag:"Engineering Intelligence. Transforming Healthcare.",
  sub:"AI and digital engineering for healthcare.",
  b1:"My projects",b2:"My CV",cv:"Download my CV",
  aT:"About.",
  about:[
   ["Background","Second-year engineering student, Digital Engineering & AI Applied to Healthcare (SUPTECH Santé)."],
   ["Vision","Put AI and digital engineering at the service of hospitals: reliable systems, better-tracked equipment."]
  ],
  sT:"Skills.",
  sk:[
   ["Programming", ["C", "C++", "Python", "JavaScript", "HTML / CSS"]],
   ["Artificial Intelligence", ["KNN", "Decision trees", "Data mining", "Expert systems"]],
   ["Healthcare Technology", ["CMMS", "Medical equipment", "Hospital information systems", "MeVisLab"]],
   ["Database Management", ["SQL", "MySQL", "Oracle", "MCD / MLD"]],
   ["Engineering Tools", ["SolidWorks", "Arena", "FlexSim", "Arduino", "Proteus"]],
   ["Languages", ["Arabic: native", "French: fluent", "English: fluent"]]
  ],
  fT:"Education.",
  F:[
   {w:"Engineering Cycle — Digital Engineering & AI, Healthcare",r:"SUPTECH Santé · 2025 – present",l:[]},
   {w:"DEUG — Industrial Engineering & Hospital Logistics",r:"SUPTECH Santé · 2023 – 2025",l:[]}
  ],
eT:"Experience.",
  E:[
   {w:"Intern — Web CMMS",r:"AKDITAL, Mohammedia · 07/2026",
    l:["Web app for equipment and breakdown tracking.","Dashboard and profile-based access."]}
  ],
  wT:"Projects.",
  st:["Features","Technologies","Result"],
  P:[
   {n:"MAINTELIO CMMS",l:"Web CMMS built during my internship at AKDITAL.",
    s:["Equipment and breakdowns","Preventive and corrective maintenance","Spare-parts stock and dashboard"],
    t:"Web application · dashboard",
    r:"Completed in July 2026."},
   {n:"SMART CART",l:"Two-level motorised cart for heavy loads.",
    s:["Two-level 3D structure","Integrated electric motor","Arduino electronic control"],
    t:"Arduino · Proteus · C++",
    r:"Circuit simulated in Proteus, cart programmed in C++ (2025)."},
   {n:"ARENA SIMULATION",l:"Simulation of the emergency-department patient pathway.",
    s:["Patient pathway model","Simulated scenarios","Bottlenecks identified"],
    t:"Arena · flow simulation",
    r:"Flow-improvement options proposed (2026)."}
  ],
  cT:"Contact.",
  fn:"Your name",fe:"Your email",fm:"Your message",fs:"Send",
  title:"Hanane El Azzab — Engineering Intelligence. Transforming Healthcare.",
  desc:"Portfolio of Hanane El Azzab, engineering student in Digital Engineering & AI Applied to Healthcare.",
  skip:"Skip to content",navA:"Main navigation",langA:"Language selector",
  menu:"Open menu",menuX:"Close menu",tabsA:"Projects",
  shot:"screenshot",miss:"image not found"
 }
};

/* ---------- UTILITAIRES ---------- */
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(){try{return localStorage.getItem("l")}catch(_){return null}},set(v){try{localStorage.setItem("l",v)}catch(_){}}};
let lang=LANGS.includes(store.get())?store.get():"fr",cur=0;

/* Apparition au défilement */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
const observe=()=>document.querySelectorAll(".rv:not(.in)").forEach(e=>io.observe(e));

/* ---------- RENDU ---------- */
function renderCase(){
  const t=T[lang],p=t.P[cur],S=t.st;
  const imgs=(IMG[cur]||[]).map((m,i)=>`<img class="shot-img" src="${m.src}" width="${m.w}" height="${m.h}" alt="${esc(p.n+" — "+t.shot+" "+(i+1))}" loading="lazy" decoding="async" data-miss="${esc(t.miss)}">`).join("");
  const vid=VID[cur]?`<video class="vid" controls muted playsinline preload="metadata"><source src="${esc(VID[cur])}" type="video/mp4"></video>`:"";
  $("case").setAttribute("aria-labelledby","tab"+cur);
  $("case").innerHTML=`<article class="case"><h3>${esc(p.n)}</h3><p class="lead">${esc(p.l)}</p>
  <div class="step"><b>${S[0]}</b><ul>${p.s.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
  <div class="step"><b>${S[1]}</b><p>${esc(p.t)}</p></div>
  <div class="step"><b>${S[2]}</b><p>${esc(p.r)}</p></div>
  ${vid}${imgs?`<div class="gal">${imgs}</div>`:""}</article>`;
}
function renderTabs(){
  $("tabs").setAttribute("aria-label",T[lang].tabsA);
  $("tabs").innerHTML=T[lang].P.map((p,i)=>`<button role="tab" id="tab${i}" aria-controls="case" aria-selected="${i===cur}" tabindex="${i===cur?0:-1}" data-i="${i}">${esc(p.n)}</button>`).join("");
}
function selectTab(i,focus){
  cur=i;
  document.querySelectorAll("#tabs button").forEach((b,k)=>{b.setAttribute("aria-selected",k===i);b.tabIndex=k===i?0:-1;if(focus&&k===i)b.focus()});
  renderCase();
}

function applyLang(){
  const t=T[lang],h=document.documentElement;
  h.lang=lang;h.dir="ltr";
  document.title=t.title;document.querySelector('meta[name="description"]').content=t.desc;
  document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t[e.dataset.i18n]);
  document.querySelectorAll("[data-i18n-ph]").forEach(e=>{e.placeholder=t[e.dataset.i18nPh];e.setAttribute("aria-label",t[e.dataset.i18nPh])});
  document.querySelectorAll("[data-i18n-aria]").forEach(e=>e.setAttribute("aria-label",t[e.dataset.i18nAria]));
  document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
  setMenu(false);
  const ids=["hero","about","edu","exp","skills","work","contact"];
  $("nl").innerHTML=ids.map((x,i)=>`<a href="#${x}">${esc(t.nav[i])}</a>`).join("");
  $("aG").innerHTML=t.about.map(a=>`<div class="card rv"><h3>${esc(a[0])}</h3><p>${esc(a[1])}</p></div>`).join("");
  $("sG").innerHTML=t.sk.map(([g,c])=>`<div class="sg rv"><b>${esc(g)}</b><div class="chips">${c.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div></div>`).join("");
  $("eG").innerHTML=t.E.map(e=>`<div class="tl rv"><h3>${esc(e.w)}</h3><p class="where">${esc(e.r)}</p>${e.l.length?`<ul>${e.l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}</div>`).join("");
  $("fG").innerHTML=t.F.map(e=>`<div class="tl rv"><h3>${esc(e.w)}</h3><p class="where">${esc(e.r)}</p>${e.l.length?`<ul>${e.l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}</div>`).join("");
  $("cv2").textContent="↓ "+t.cv;
  $("b2").href=CV[lang];$("cv2").href=CV[lang];
  renderTabs();renderCase();observe();
  h.classList.add("ready");
}

/* Menu mobile */
function setMenu(open){
  const b=$("mb");$("nl").classList.toggle("open",open);
  b.setAttribute("aria-expanded",open);b.setAttribute("aria-label",T[lang][open?"menuX":"menu"]);
}

/* ---------- ÉVÉNEMENTS ---------- */
document.addEventListener("click",e=>{
  const l=e.target.closest("[data-l]");
  if(l&&l.dataset.l!==lang){lang=l.dataset.l;store.set(lang);applyLang();return}
  const tb=e.target.closest("#tabs button");if(tb){selectTab(+tb.dataset.i);return}
  if(e.target.closest("#mb")){setMenu(!$("nl").classList.contains("open"));return}
  if(e.target.closest("#nl a"))setMenu(false);
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape")setMenu(false);
  const tb=e.target.closest&&e.target.closest("#tabs button");
  if(tb&&["ArrowRight","ArrowLeft","Home","End"].includes(e.key)){
    const n=T[lang].P.length;let i=cur;
    if(e.key==="Home")i=0;else if(e.key==="End")i=n-1;
    else i=(cur+(e.key==="ArrowRight"?1:-1)+n)%n;
    e.preventDefault();selectTab(i,true);
  }
});
/* Image ou vidéo introuvable */
document.addEventListener("error",e=>{
  const el=e.target;
  if(el.tagName==="IMG"&&el.dataset.miss)el.replaceWith(Object.assign(document.createElement("div"),{className:"shot",textContent:el.dataset.miss}));
  else if(el.tagName==="SOURCE")el.parentNode.remove();
},true);
/* Formulaire : envoi avec Formspree */
$("f").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.target,btn=form.querySelector("button"),en=lang==="en";
  const data=new FormData();
  data.append("name",$("fn").value);
  data.append("email",$("fe").value);
  data.append("message",$("fm").value);
  btn.disabled=true;
  try{
    const r=await fetch("https://formspree.io/f/xzegedqp",{method:"POST",body:data,headers:{Accept:"application/json"}});
    if(!r.ok)throw new Error();
    form.reset();
    alert(en?"Message sent. Thank you!":"Message envoyé. Merci !");
  }catch(_){
    alert(en?"Sending failed. Please try again.":"Échec de l’envoi. Réessayez.");
  }finally{
    btn.disabled=false;
  }
});

applyLang();

/* ---------- FOND ANIMÉ ---------- */
(()=>{
  const c=$("cv"),x=c.getContext("2d"),col=["61,123,255","139,108,240","200,215,255"];
  const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  let w,h,N=[],m={x:-999,y:-999},run=false,vis=true;
  function size(){w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;
    N=Array.from({length:Math.min(70,w/16|0)},(_,i)=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,k:i%3}))}
  function f(){
    run=false;x.clearRect(0,0,w,h);
    for(const a of N){
      if(!calm){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>w)a.vx*=-1;if(a.y<0||a.y>h)a.vy*=-1;
        const dx=a.x-m.x,dy=a.y-m.y,d=Math.hypot(dx,dy)||1;if(d<140){a.x+=dx/d*1.2;a.y+=dy/d*1.2}}
      for(const b of N){const d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<130){x.strokeStyle=`rgba(${col[a.k]},${(1-d/130)*.35})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
      x.fillStyle=`rgb(${col[a.k]})`;x.beginPath();x.arc(a.x,a.y,2.4,0,7);x.fill();
    }
    if(!calm&&vis&&!document.hidden){run=true;requestAnimationFrame(f)}
  }
  const go=()=>{if(!run)f()};
  let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{size();go()},150)});
  c.parentNode.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;go()}).observe(c);
  document.addEventListener("visibilitychange",go);
  size();go();
})();
