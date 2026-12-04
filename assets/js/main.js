const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G=!reduce && window.gsap && window.ScrollTrigger;
if(G){ gsap.registerPlugin(ScrollTrigger); document.documentElement.classList.add('cine'); }

/* ---------- défilement fluide ---------- */
let lenis=null;
if(G && window.Lenis){
  lenis=new Lenis({lerp:0.075, smoothWheel:true, wheelMultiplier:.9});
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href')); if(!t) return;
    e.preventDefault(); lenis.scrollTo(t,{offset:0, duration:1.6});
  }));
}

function splitWords(el){
  const walk=node=>{
    [...node.childNodes].forEach(n=>{
      if(n.nodeType===3){
        const frag=document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part=>{
          if(!part) return;
          if(/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(' ')); return; }
          const w=document.createElement('span'); w.className='w';
          const i=document.createElement('span'); i.className='wi'; i.textContent=part;
          w.appendChild(i); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if(n.nodeType===1 && !n.classList.contains('grad')) walk(n);
    });
  };
  walk(el); return [...el.querySelectorAll('.w')];
}

/* ---------- fond de lumière : suit la souris et la position dans la page ---------- */
(function(){
  const blobs=['b1','b2','b3','b4'].map(id=>document.getElementById(id));
  const path=[
    [[ -8,-10],[ 58,  5],[ 20, 55],[ 75, 60]],
    [[ 60, 40],[ -5, 50],[ 70, -5],[ 25, 10]],
    [[ 20, 60],[ 55,-10],[ -5, 15],[ 70, 55]],
  ];
  let mx=0, my=0, smx=0, smy=0, sp=0;
  addEventListener('pointermove',e=>{ mx=e.clientX/innerWidth-.5; my=e.clientY/innerHeight-.5; },{passive:true});
  const lerp=(a,b,k)=>a+(b-a)*k;
  function frame(t){
    const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
    sp+=((scrollY/max)-sp)*0.05; smx+=(mx-smx)*0.05; smy+=(my-smy)*0.05;
    const seg=sp<.5?0:1, k=sp<.5?sp*2:(sp-.5)*2;
    blobs.forEach((b,i)=>{
      const a=path[seg][i], c=path[seg+1][i], drift=reduce?0:Math.sin((t||0)/4000+i*1.7)*3;
      b.style.transform=`translate(${lerp(a[0],c[0],k)+drift+smx*(i%2?-12:16)}vw,${lerp(a[1],c[1],k)-drift+smy*(i%2?14:-10)}vh)`;
    });
    if(!reduce) requestAnimationFrame(frame);
  }
  frame(0);
  if(reduce) addEventListener('scroll',()=>frame(0),{passive:true});
})();

/* ---------- projets ---------- */
const projects=[
  {sector:'Projet client', title:'Grâce & Mila', res:'666 477', resLabel:'sessions analysées',
   bg:'linear-gradient(150deg,#FFE1D6,#FF9F80)', accent:'#E8603F', kind:'phone',
   pitch:"Comprendre pourquoi les utilisateurs de l'application mobile décrochaient, et quoi prioriser.",
   role:'PO / PM', dates:'Déc. 2025 – janv. 2026', type:'Projet client', tools:['Figma','Notion'],
   problem:"Des utilisateurs qui décrochent, sans savoir où ni quel indicateur suivre.",
   result:"Une North Star Metric et un backlog priorisé, prêts pour l'équipe.",
   steps:["Analyse des usages et de la rétention mobile sur 666 477 sessions (juillet à décembre 2025).","Repérage des frictions d'onboarding.","Traduction en user stories et backlog priorisé en impact / effort.","Maquettes, recette et itérations avec l'équipe."],
   decision:"Suivre une North Star Metric centrée sur l'engagement : les nouveaux articles ajoutés par utilisateur tous les 2 mois.",
   kpis:[['666 477','sessions analysées'],['1','North Star Metric définie'],['Impact / effort','méthode de priorisation']]},
  {sector:'Projet de Mastère', title:'LeBonPlein', res:'3', resLabel:'jalons de lancement',
   bg:'linear-gradient(150deg,#D9F2EE,#8FD3C8)', accent:'#2C9C8C', kind:'dash',
   pitch:"Aider à acheter une voiture d'occasion sans mauvaise surprise.",
   role:"Membre de l'équipe produit", dates:'Depuis sept. 2026', type:"Projet de fin d'année", tools:['Notion','Figma'],
   problem:"Acheter une occasion, c'est deviner son état, sa durée de vie et son coût réel.",
   result:"Un prototype d'extension navigateur testé sur 3 véhicules.",
   steps:["Cadrage du périmètre du produit.","Backlog priorisé en score RICE, réparti sur 3 jalons de lancement.","Prototype d'extension : note d'état de A à E, durée de vie restante, coût des pièces, rapports payants.","Tests sur 3 véhicules de démonstration."],
   decision:"Lancer d'abord le diagnostic mécanique et le budget carburant, et repousser le verdict marché à plus tard.",
   kpis:[['3','jalons de lancement'],['3','véhicules testés'],['RICE','méthode de priorisation']]},
  {sector:'Projet personnel', title:'Haltère Ego', res:'59', resLabel:'écrans maquettés',
   bg:'linear-gradient(150deg,#FFF0D2,#FFD08A)', accent:'#D98B1C', kind:'phone',
   pitch:"Un carnet de salle qui dit quoi soulever chaque jour et montre la progression.",
   role:'Fondateur et product owner', dates:'En cours', type:'Projet personnel', tools:['Figma','Notion'],
   problem:"À la salle, on ne sait pas toujours quoi soulever, ni si l'on progresse.",
   result:"59 écrans maquettés et un test de prix prêt pour la bêta.",
   steps:["Conception de 17 parcours utilisateurs.","Maquettage de 59 écrans.","Répartition de 30 fonctionnalités entre une offre gratuite et une offre Pro.","Protocole de test A/B sur 3 niveaux de prix."],
   decision:"Tester 3 niveaux de prix pendant la bêta, plutôt que fixer un prix à l'avance.",
   kpis:[['59','écrans maquettés'],['17','parcours'],['30','fonctionnalités']]},
  {sector:'Projet de formation', title:'Vitalis', res:'IA', resLabel:'agent conversationnel',
   bg:'linear-gradient(150deg,#EFE8FF,#C9B6F2)', accent:'#7B5CE6', kind:'board',
   pitch:"Un agent conversationnel pour garder les utilisateurs engagés.",
   role:'Conception et tests', dates:'Projet de formation', type:'Projet de formation', tools:['Voiceflow'],
   problem:"Des utilisateurs se désengagent sans que personne ne s'en rende compte à temps.",
   result:"Des profils utilisateurs et des bugs critiques identifiés avant lancement.",
   steps:["Conception de l'agent dans Voiceflow.","Tests sur une série de conversations.","Identification des profils utilisateurs.","Repérage des bugs critiques."],
   decision:"Tester l'agent sur de vraies conversations avant de le déployer.",
   kpis:[['Voiceflow','outil de conception'],['Profils','utilisateurs identifiés'],['Bugs','critiques repérés']]},
  {sector:'Projet de formation', title:'Onboarding Notion', res:'Guides', resLabel:'pour débutants',
   bg:'linear-gradient(150deg,#FFE3EE,#F4A6C6)', accent:'#D9517F', kind:'dash',
   pitch:"Rendre un espace de travail Notion simple pour des débutants.",
   role:'Conception', dates:'Oct. – nov. 2025', type:'Projet de formation', tools:['Notion'],
   problem:"Un espace de travail jugé difficile à prendre en main par des débutants.",
   result:"Un espace réorganisé et des guides d'onboarding courts.",
   steps:["Refonte de l'arborescence.","Templates et conventions de nommage.","Navigation simplifiée.","Guides d'onboarding courts."],
   decision:"Faire des guides courts et les ajuster au fil des retours utilisateurs.",
   kpis:[['Arborescence','refaite'],['Templates','et conventions'],['Guides','ajustés aux retours']]},
];
/* chaque projet a sa propre scène, qui montre ce qu'est le produit */
const CATS={
  'Projet client':{label:'Client', color:'#E8603F', icon:'<path d="M4 7h16v12H4zM9 7V5h6v2" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>'},
  'Projet de Mastère':{label:'Mastère', color:'#2C9C8C', icon:'<path d="M2 9l10-5 10 5-10 5L2 9z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M6 11v5c2 2 10 2 12 0v-5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'},
  'Projet personnel':{label:'Perso', color:'#C47A12', icon:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>'},
  'Projet de formation':{label:'Formation', color:'#7B5CE6', icon:'<path d="M4 5h7a3 3 0 013 3v11a2 2 0 00-2-2H4V5zM20 5h-3a3 3 0 00-3 3" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>'},
};
function catBadge(p){ const c=CATS[p.sector]; return `<span class="cat" style="--cc:${c.color}"><svg viewBox="0 0 24 24" aria-hidden="true">${c.icon}</svg>${c.label}</span>`; }
function mock(p){
  const t=p.title;
  if(t==='Grâce & Mila') return `<div aria-hidden="true" class="mock sc-data" style="background:${p.bg}">
    <div class="ph"><div class="ph-top"></div>
      <div class="feed"><i></i><i></i><i></i><i></i></div></div>
    <div class="dstat"><b>666 477</b><span>sessions</span>
      <svg viewBox="0 0 120 40" aria-hidden="true"><path d="M2 34 L22 28 L40 31 L60 18 L80 22 L100 9 L118 12" fill="none" stroke="${p.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <div class="dtag">North Star</div></div>`;
  if(t==='LeBonPlein') return `<div aria-hidden="true" class="mock sc-car" style="background:${p.bg}">
    <div class="br"><div class="br-bar"><i></i><i></i><i></i><span>annonce · occasion</span></div>
      <div class="br-body">
        <svg class="car" viewBox="0 0 160 70" aria-hidden="true"><path d="M10 50 L18 34 Q22 26 32 25 L58 24 L76 12 Q82 8 92 8 L118 8 Q128 8 134 16 L146 30 Q154 32 154 42 L154 50 Z" fill="#1D1A33" opacity=".85"/><circle cx="40" cy="52" r="11" fill="#1D1A33"/><circle cx="40" cy="52" r="5" fill="#fff"/><circle cx="124" cy="52" r="11" fill="#1D1A33"/><circle cx="124" cy="52" r="5" fill="#fff"/><path d="M82 13 L116 13 L130 28 L74 28 Z" fill="#fff" opacity=".7"/></svg>
        <div class="grade"><span class="g on">B</span><div class="scale"><i>A</i><i class="on">B</i><i>C</i><i>D</i><i>E</i></div></div>
      </div></div></div>`;
  if(t==='Haltère Ego') return `<div aria-hidden="true" class="mock sc-gym" style="background:${p.bg}">
    <div class="ph"><div class="gy-h"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg><span>Séance du jour</span></div>
      <div class="set"><span>Squat</span><b>4 × 6</b></div><div class="set"><span>Développé</span><b>4 × 8</b></div><div class="set"><span>Rowing</span><b>3 × 10</b></div>
      <div class="prog"><i style="height:30%"></i><i style="height:45%"></i><i style="height:42%"></i><i style="height:60%"></i><i style="height:72%"></i><i class="on" style="height:88%"></i></div></div></div>`;
  if(t==='Vitalis') return `<div aria-hidden="true" class="mock sc-chat" style="background:${p.bg}">
    <div class="chat">
      <div class="msg bot"><span class="av">V</span><p>Ça fait un moment, tout va bien ?</p></div>
      <div class="msg me"><p>Pas trop le temps en ce moment…</p></div>
      <div class="msg bot"><span class="av">V</span><p>Je te propose une version courte ?</p></div>
      <div class="typing"><i></i><i></i><i></i></div>
    </div></div>`;
  return `<div aria-hidden="true" class="mock sc-tree" style="background:${p.bg}">
    <div class="nt"><div class="nt-side"><b>Espace</b><span>Accueil</span><span class="on">Bien démarrer</span><span class="in">Guides</span><span class="in">Templates</span><span>Projets</span></div>
      <div class="nt-page"><div class="nt-t">Bien démarrer</div><div class="ck on"><i></i><span></span></div><div class="ck on"><i></i><span></span></div><div class="ck"><i></i><span></span></div></div></div></div>`;
}
const stage=document.getElementById('stage'), ring=document.getElementById('ring');
ring.innerHTML=projects.map((p,i)=>`
  <button class="card" type="button" data-i="${i}">
    <div class="face front">
      ${mock(p)}
      ${catBadge(p)}
      <div class="over"><span class="sector">${p.sector}</span><h3>${p.title}</h3><div class="res"><b>${p.res}</b><span>${p.resLabel}</span></div></div>
    </div>
    <div class="face back" aria-hidden="true">
      ${mock(p)}
      <div class="over"><span class="sector">${p.sector}</span><h3>${p.title}</h3></div>
    </div>
  </button>`).join('');
const cards=[...ring.querySelectorAll('.card')];
const fronts=cards.map(c=>c.querySelector('.front'));
const mocks=cards.map(c=>c.querySelector('.front .mock'));
const N=cards.length, ANG=360/N;
let R=440, cardW=300, rot=0, target=0, active=-1;
let dragging=false, sx=0, sRot=0, moved=0, lastX=0, lastT=0, vel=0, hover=false, lastInteract=0, inView=false, degPerPx=.2;
const dots=document.getElementById('dots');
dots.innerHTML=projects.map((p,i)=>`<button type="button" aria-label="Aller au projet ${i+1}"></button>`).join('');
const dotBtns=[...dots.children];
dotBtns.forEach((b,i)=>b.onclick=()=>goTo(i));
const counter=document.getElementById('counter');
function layout(){
  cardW=Math.round(Math.min(300, innerWidth*0.64));
  stage.style.setProperty('--card-w',cardW+'px');
  R=Math.round(cardW*(innerWidth<700?1.25:1.55));
  degPerPx=ANG/(cardW*1.2);
  cards.forEach((c,i)=>c.style.transform=`rotateY(${i*ANG}deg) translateZ(${R}px)`);
  const h=Math.max(...fronts.map(f=>f.offsetHeight)), lift=Math.round(R*0.3);
  stage.style.setProperty('--card-h',h+'px');
  stage.style.setProperty('--ring-top',(h/2+lift)+'px');
  stage.style.setProperty('--stage-h',(h+lift+40)+'px');
}
const norm=a=>((a%360)+540)%360-180;
const snap=a=>Math.round(a/ANG)*ANG;
function render(){
  ring.style.transform=`translateZ(${-R}px) rotateX(-10deg) rotateY(${rot}deg)`;
  cards.forEach((c,i)=>{
    const rel=norm(i*ANG+rot), k=Math.cos(rel*Math.PI/180);
    fronts[i].style.opacity=(0.55+0.45*Math.max(0,k)).toFixed(3);
    mocks[i].style.translate=`${rel*-0.35}px 0`;
  });
  const idx=((Math.round(-rot/ANG)%N)+N)%N;
  if(idx!==active){ active=idx; cards.forEach((c,i)=>c.classList.toggle('on',i===idx)); dotBtns.forEach((b,i)=>b.classList.toggle('on',i===idx)); counter.innerHTML=`<b>${idx+1}</b> / ${N}`; }
}
function goTo(i){ const base=-i*ANG; target=base+Math.round((target-base)/360)*360; lastInteract=performance.now(); }
const overlay=document.getElementById('overlay'), sheet=document.getElementById('sheet');
function tick(){
  if(!dragging){
    if(!reduce && performance.now()-lastInteract>3500 && !hover && inView && overlay.hidden) target-=0.05;
    rot+= reduce ? (target-rot) : (target-rot)*0.07;
  }
  render(); requestAnimationFrame(tick);
}
stage.addEventListener('pointerdown',e=>{ if(e.pointerType==='mouse'&&e.button!==0) return; dragging=true; moved=0; sx=lastX=e.clientX; sRot=rot; lastT=performance.now(); vel=0; });
addEventListener('pointermove',e=>{
  if(!dragging) return;
  const dx=e.clientX-sx; moved=Math.max(moved,Math.abs(dx));
  if(moved>5) stage.classList.add('dragging');
  const now=performance.now(); vel=(e.clientX-lastX)*degPerPx/Math.max(1,now-lastT); lastX=e.clientX; lastT=now;
  rot=sRot+dx*degPerPx; target=rot;
});
function endDrag(inertia){ if(!dragging) return; dragging=false; lastInteract=performance.now(); stage.classList.remove('dragging'); target=snap(rot+(inertia?vel*320:0)); }
addEventListener('pointerup',()=>endDrag(true));
addEventListener('pointercancel',()=>endDrag(false));
stage.addEventListener('click',e=>{
  if(moved>6){ e.preventDefault(); moved=0; return; }
  const c=e.target.closest('.card'); if(!c) return;
  const i=+c.dataset.i; if(i===active) openCase(i); else goTo(i);
});
stage.addEventListener('mouseenter',()=>hover=true);
stage.addEventListener('mouseleave',()=>hover=false);
let wheelT=0;
stage.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)) return;
  e.preventDefault(); target-=e.deltaX*0.12; lastInteract=performance.now();
  clearTimeout(wheelT); wheelT=setTimeout(()=>target=snap(target),140);
},{passive:false});
const prevB=document.getElementById('prev'), nextB=document.getElementById('next');
prevB.onclick=()=>{ target=snap(target)+ANG; lastInteract=performance.now(); };
nextB.onclick=()=>{ target=snap(target)-ANG; lastInteract=performance.now(); };
stage.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'){e.preventDefault(); nextB.onclick();}
  if(e.key==='ArrowLeft'){e.preventDefault(); prevB.onclick();}
  if(e.key==='Enter' && e.target===stage){e.preventDefault(); openCase(active);}
});
new IntersectionObserver(es=>{ inView=es[0].isIntersecting; }).observe(stage);

/* ---------- étude de cas ---------- */
let lastFocus=null;
function openCase(i){
  const p=projects[i]; if(overlay.hidden) lastFocus=document.activeElement;
  const ic={
    pb:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 7v6M12 16.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    role:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="2"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    res:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 16l5-5 4 4 7-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 7h5v5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  sheet.innerHTML=`<div class="sheet-in">
    <div class="sheet-top"><span class="pill glass">${p.sector} · ${p.dates}</span>
      <button class="arrow glass" id="closeCs" type="button" aria-label="Fermer"><svg viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button></div>
    <div class="cs-head">
      <div><h3 id="csTitle">${p.title}</h3><p class="cs-pitch">${p.pitch}</p></div>
      <div class="cs-big"><b>${p.res}</b><span>${p.resLabel}</span></div>
    </div>
    <div class="tldr">
      <div class="tl-card"><span class="tl-ic" style="background:#FFE0D4">${ic.pb}</span><span class="tl-k">Le problème</span><p>${p.problem}</p></div>
      <div class="tl-card"><span class="tl-ic" style="background:#ECE4FF">${ic.role}</span><span class="tl-k">Mon rôle</span><p>${p.role}</p></div>
      <div class="tl-card"><span class="tl-ic" style="background:#D8F1EC">${ic.res}</span><span class="tl-k">Le résultat</span><p>${p.result}</p></div>
    </div>
    <div class="shot">${mock(p)}</div>
    <div class="cs-grid">
      <div>
        <h4>Ce que j'ai fait</h4>
        <ol class="steps">${p.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
      </div>
      <div class="cs-side">
        <div class="decision"><span class="tl-k">La décision clé</span><p>${p.decision}</p></div>
        <div class="cs-kpis">${p.kpis.map(k=>`<div><b>${k[0]}</b><span>${k[1]}</span></div>`).join('')}</div>
        <div class="cs-tools"><span class="tl-k">Outils</span><div>${p.tools.map(t=>`<span class="chip">${t}</span>`).join('')}</div></div>
      </div>
    </div>
    <p class="muted" style="font-size:.82rem; margin-top:22px">Les chiffres décrivent le périmètre du projet, pas un impact mesuré en production.</p>
    <div class="cs-nav">
      <button class="btn light" id="closeCs2" type="button">Fermer</button>
      <button class="btn" id="nextCs" type="button">Projet suivant · ${projects[(i+1)%projects.length].title} →</button>
    </div></div>`;
  overlay.hidden=false; lenis&&lenis.stop(); document.documentElement.style.overflow='hidden';
  sheet.scrollTop=0;
  const c1=sheet.querySelector('#closeCs'); c1.focus(); c1.onclick=closeCase;
  sheet.querySelector('#closeCs2').onclick=closeCase;
  sheet.querySelector('#nextCs').onclick=()=>{ const j=(i+1)%N; goTo(j); openCase(j); };
}
function closeCase(){ overlay.hidden=true; lenis&&lenis.start(); document.documentElement.style.overflow=''; if(lastFocus&&lastFocus.focus) lastFocus.focus({preventScroll:true}); }
overlay.addEventListener('click',e=>{ if(e.target===overlay) closeCase(); });
addEventListener('keydown',e=>{ if(e.key==='Escape'&&!overlay.hidden) closeCase(); });

/* ---------- cartes qui s'inclinent vers la souris ---------- */
if(!reduce && matchMedia('(hover:hover)').matches){
  document.querySelectorAll('.sk, .q, .trait').forEach(t=>{
    t.addEventListener('pointermove',e=>{
      const r=t.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      t.style.rotate=`${-y} ${x} 0 ${Math.hypot(x,y)*10}deg`;
    });
    t.addEventListener('pointerleave',()=>t.style.rotate='');
  });
}

/* ---------- header ---------- */
const header=document.getElementById('top');
let lastY=scrollY;
addEventListener('scroll',()=>{
  const y=scrollY;
  header.classList.toggle('hide', y>lastY && y>300);
  if(!reduce && inView && !dragging) target-=(y-lastY)*0.04;
  lastY=y;
},{passive:true});


addEventListener('resize',layout);
layout(); render(); requestAnimationFrame(tick);
if(document.fonts) document.fonts.ready.then(()=>{ layout(); G&&ScrollTrigger.refresh(); });

/* ---------- compétences : ouvrir le projet où elles ont servi ---------- */
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{ const i=+b.dataset.open; goTo(i); openCase(i); }));

/* ---------- reflet du verre qui suit la souris ---------- */
document.querySelectorAll('.sheen').forEach(el=>el.addEventListener('pointermove',e=>{
  const r=el.getBoundingClientRect();
  el.style.setProperty('--mx',(e.clientX-r.left)+'px'); el.style.setProperty('--my',(e.clientY-r.top)+'px');
}));

/* ---------- objets 3D brillants en arrière-plan : on voyage entre eux en scrollant ---------- */
(function(){
  if(!window.THREE) return;
  const cv=document.getElementById('gl');
  let renderer;
  try{ renderer=new THREE.WebGLRenderer({canvas:cv, alpha:true, antialias:true}); }catch(e){ return; }
  const small=innerWidth<700;
  renderer.setPixelRatio(Math.min(small?1.5:2, devicePixelRatio||1));
  renderer.outputEncoding=THREE.sRGBEncoding;
  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(35, innerWidth/innerHeight, .1, 100);
  cam.position.set(0,0,14);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xf3d6cc, 1.05));
  const key=new THREE.DirectionalLight(0xffffff, 1.25); key.position.set(5,7,9); scene.add(key);
  const rim=new THREE.PointLight(0xff9f80, 1.1, 40); rim.position.set(-7,-3,5); scene.add(rim);
  const rim2=new THREE.PointLight(0x9e86f0, .9, 40); rim2.position.set(7,2,3); scene.add(rim2);
  const mat=(c,flat)=>new THREE.MeshPhysicalMaterial({color:c, roughness:.18, metalness:.08, clearcoat:1, clearcoatRoughness:.08, flatShading:!!flat});
  const geo={
    torus:new THREE.TorusGeometry(1,.4,48,120),
    sphere:new THREE.SphereGeometry(1,64,64),
    gem:new THREE.IcosahedronGeometry(1.1,0),
    knot:new THREE.TorusKnotGeometry(.8,.27,180,24),
    ring:new THREE.TorusGeometry(1.2,.12,24,120),
  };
  // [géométrie, couleur, x, y (le long de la page), z, taille]
  const defs=[
    ['torus',0xFF9F80, 4.6,  1.8,-1, .95], ['sphere',0xC9B6F2,-5.2, -1.2,-2, .8], ['gem',0x8FD3C8,-3.6, 3.2,-4, .7],
    ['knot',0xFFD08A, 5.4, -7,-2, .9],     ['ring',0xF4A6C6,-5.4, -9,-1, 1],      ['sphere',0xFF9F80, 3.6,-13,-5, .6],
    ['gem',0xC9B6F2,-4.8,-17,-2, .9],      ['torus',0x8FD3C8, 5,  -21,-3, .8],    ['knot',0xF4A6C6,-5,  -26,-2, .75],
    ['sphere',0xFFD08A, 4.8,-30,-1, .7],   ['ring',0xC9B6F2,-4.4,-33,-3, 1.1],    ['gem',0xFF9F80, 4.4,-37,-2, .8],
  ].filter((d,i)=>!small||i%2===0);
  const objs=defs.map(([g,c,x,y,z,s],i)=>{
    const m=new THREE.Mesh(geo[g], mat(c, g==='gem'));
    m.position.set(small?x*.55:x, y, z); m.scale.setScalar(small?s*.7:s);
    m.rotation.set(Math.random()*3, Math.random()*3, 0);
    m.userData={baseY:y, spin:.002+Math.random()*.004, phase:i*1.3};
    scene.add(m); return m;
  });
  const travel=36;   // distance parcourue par la caméra du haut au bas de la page
  let mx=0,my=0,smx=0,smy=0,sp=0,lastS=scrollY,vel=0;
  addEventListener('pointermove',e=>{ mx=e.clientX/innerWidth-.5; my=e.clientY/innerHeight-.5; },{passive:true});
  function size(){ renderer.setSize(innerWidth,innerHeight,false); cam.aspect=innerWidth/innerHeight; cam.updateProjectionMatrix(); }
  size(); addEventListener('resize',size);
  function frame(t){
    const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
    sp+=((scrollY/max)-sp)*.08; smx+=(mx-smx)*.05; smy+=(my-smy)*.05;
    vel+=((scrollY-lastS)-vel)*.1; lastS=scrollY;
    cam.position.x=smx*1.6; cam.position.y=-sp*travel - smy*1.2;
    cam.lookAt(smx*.6, cam.position.y, 0);
    objs.forEach(o=>{
      const u=o.userData;
      o.rotation.x+=u.spin+Math.abs(vel)*.0006; o.rotation.y+=u.spin*1.3+vel*.0008;
      o.position.y=u.baseY+Math.sin((t||0)/1600+u.phase)*.25;
    });
    renderer.render(scene,cam);
    if(!reduce) requestAnimationFrame(frame);
  }
  frame(0);
  if(reduce) addEventListener('scroll',()=>frame(0),{passive:true});
})();

/* ---------- la mise en scène au scroll ---------- */
if(G){
  const nameWords=splitWords(document.getElementById('name'));
  const stWords=splitWords(document.getElementById('stText'));
  const titles=[...document.querySelectorAll('[data-split]')].map(el=>({el, words:splitWords(el)}));
  let settled=false; const small=innerWidth<700;

  const ctx=gsap.context(()=>{
    // arrivée
    gsap.from(nameWords.map(w=>w.firstChild),{yPercent:110, duration:1.4, ease:'expo.out', stagger:.1, delay:.25});
    gsap.from('#name .grad',{yPercent:60, opacity:0, duration:1.4, ease:'expo.out', delay:.45});
    gsap.from('#role, #avail, .q, #cue',{y:24, opacity:0, duration:1.1, ease:'power3.out', stagger:.08, delay:.6});

    // 1. l'accueil se dézoome et devient une carte de verre qui s'éloigne
    gsap.timeline({scrollTrigger:{trigger:'#intro', start:'top top', end:'+=55%', pin:true, scrub:1, refreshPriority:4}})
      .to('#cue',{opacity:0, duration:.15},0)
      .to('#introCard',{scale:.62, borderRadius:48, ease:'power2.inOut', duration:.6},0)
      .to('#shine',{opacity:1, ease:'none', duration:.4},.1)
      .to('#introCard',{yPercent:-30, opacity:0, scale:.5, ease:'power2.in', duration:.4},.6);

    // 2. une petite carte s'ouvre jusqu'à remplir l'écran : on entre dedans
    gsap.timeline({scrollTrigger:{trigger:'#portal', start:small?'top 85%':'top top', end:small?'bottom 75%':'+=130%', pin:!small, scrub:1, refreshPriority:2}})
      .fromTo('#portalCard',{clipPath:innerWidth<600?'inset(18% 10% 18% 10% round 36px)':'inset(22% 28% 22% 28% round 44px)'},{clipPath:'inset(0% 0% 0% 0% round 44px)', ease:'power2.inOut', duration:.45},0)
      .fromTo('#portalIn',{scale:.6},{scale:1, ease:'power2.inOut', duration:.45},0)
      .fromTo(stWords,{opacity:.12},{opacity:1, stagger:.03, ease:'none', duration:.3},.3)
      .fromTo('#aboutPill',{opacity:0, y:-10},{opacity:1, y:0, duration:.1},.2)
      .fromTo('#aboutLine',{opacity:0, y:20},{opacity:1, y:0, duration:.15},.42)
      .fromTo('.trait',{opacity:0, y:60, rotateX:-25},{opacity:1, y:0, rotateX:0, stagger:.07, ease:'power3.out', duration:.25},.52)
      .to('#portalCard',{scale:.95, ease:'none', duration:.08},.95);

    // grands mots en fond : glissent en sens inverse du scroll
    gsap.utils.toArray('.ghost').forEach((g,i)=>gsap.fromTo(g,{x:0, y:0, yPercent:-50, xPercent:i%2?-38:-62},{x:0, y:0, yPercent:-50, xPercent:i%2?-62:-38, ease:'none', scrollTrigger:{trigger:g.parentElement, start:'top bottom', end:'bottom top', scrub:true}}));
    // titres
    titles.forEach(({el,words})=>gsap.from(words.map(w=>w.firstChild),{yPercent:110, duration:1.2, ease:'expo.out', stagger:.08, scrollTrigger:{trigger:el, start:'top 85%'}}));

    // 3. l'anneau arrive de loin
    gsap.fromTo('#stage',{scale:.45, rotateX:25, opacity:.2},{scale:1, rotateX:0, opacity:1, ease:'none', scrollTrigger:{trigger:'#stage', start:'top bottom', end:'top 25%', scrub:1}});
    ScrollTrigger.create({trigger:'#stage', start:'top 60%', once:true, onEnter:()=>{ target=snap(target)-360; lastInteract=performance.now(); }});

    // 4. méthode : défilement horizontal, sur tous les écrans.
    // La section reste épinglée assez longtemps pour qu'un scroll rapide ne la saute pas,
    // et l'animation suit le scroll presque sans retard.
    {
      const hs=document.getElementById('hscroll');
      const dist=()=>Math.max(0, hs.scrollWidth-hs.parentElement.clientWidth);   // largeur réelle de la bande (qui a une marge sur les côtés)
      const span=()=>Math.max(dist()*1.6, innerHeight*1.4);
      gsap.to(hs,{x:()=>-dist(), ease:'none', scrollTrigger:{trigger:'#methode', start:'top top', end:()=>'+='+span(), pin:true, scrub:.35, anticipatePin:1, invalidateOnRefresh:true, refreshPriority:3}});
    }

    // 5. parcours : la carte se pose
    gsap.fromTo('#tl',{scale:1.15, opacity:.3},{scale:1, opacity:1, ease:'none', scrollTrigger:{trigger:'#tl', start:'top bottom', end:'top 40%', scrub:1}});
    gsap.from('.tl-row',{y:30, opacity:0, stagger:.1, duration:1, ease:'power3.out', scrollTrigger:{trigger:'#tl', start:'top 75%'}});

    // 6. compétences : le pont produit / tech se trace, puis les cartes montent
    gsap.from('.srow',{y:50, opacity:0, stagger:.08, duration:1.1, ease:'expo.out', scrollTrigger:{trigger:'#skills', start:'top 80%'}});

    // 7. contact : zoom avant final
    gsap.timeline({scrollTrigger:{trigger:'#contact', start:'top top', end:'+=40%', pin:true, scrub:1, refreshPriority:1}})
      .fromTo('#outroCard',{scale:.55, borderRadius:80},{scale:1, borderRadius:44, ease:'power2.out', duration:.6},0)
      .fromTo('#outroTitle',{scale:.7, opacity:.2},{scale:1, opacity:1, duration:.6},0)
      .fromTo('#outroMail',{y:40, opacity:0},{y:0, opacity:1, duration:.3},.5);
  });
  // les scènes épinglées sont calculées dans l'ordre de la page, de haut en bas
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  // recalcule une fois tout chargé (polices, images), sinon les longueurs peuvent être fausses
  addEventListener('load',()=>ScrollTrigger.refresh());

  function settle(){
    if(settled) return; settled=true;
    setTimeout(()=>{
      ctx.revert();
      document.documentElement.classList.remove('cine');
      countAll();
      requestAnimationFrame(()=>{
        layout(); ScrollTrigger.refresh();
        const max=document.documentElement.scrollHeight-innerHeight;
        if(lenis) lenis.scrollTo(max,{immediate:true, force:true}); else scrollTo(0,max);
        // une animation légère reste : les sections apparaissent doucement en remontant
        document.querySelectorAll('main > section').forEach(s=>{
          gsap.from(s.children,{y:30, opacity:.4, duration:.9, ease:'power3.out', stagger:.05, scrollTrigger:{trigger:s, start:'top 85%', once:true}});
        });
      });
    },600);
  }
}

/* ---------- compteurs ---------- */
let counted=false;
function countAll(){
  if(counted) return; counted=true;
  document.querySelectorAll('[data-count]').forEach(el=>{
    const to=+el.dataset.count, t0=performance.now(), dur=1400;
    (function tick(t){ const k=Math.min(1,Math.max(0,(t-t0)/dur)), e=1-Math.pow(1-k,4); el.textContent=Math.round(to*e); if(k<1) requestAnimationFrame(tick); })(t0);
  });
}

/* ---------- année du pied de page, toujours à jour ---------- */
{ const y=document.getElementById("year"); if(y) y.textContent=new Date().getFullYear(); }
