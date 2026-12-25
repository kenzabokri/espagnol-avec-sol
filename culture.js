/* Culture et vie quotidienne (themes.js) et « Encore plus de mots » (mots-a.js, mots-b.js).
   Un thème est rangé dans LBY comme une leçon, sous l'identifiant « k_resto » : quiz, dialogue, micro et corrections marchent tels quels.
   Progression : S.progress.kultur = {k_id:{s:{étapes},q:note,ok}}, S.progress.plus = {"1.2":note}. Cartes : « k:id:rang » et « 1.2+rang ». */
const KL="es", KPROF="Sol", KSVG=solSVG, KEN="espagnol", KCHAT="sol";
const KGR={table:["À table","Cuisiner, lire un menu, commander, payer","#b8440f"],achats:["Faire ses achats","Marché, vêtements, boulangerie, pharmacie","#0c7470"],vivre:["Vivre là-bas","Invitations, fêtes, gestes et politesse","#7a3aa8"]};
const wtxt=w=>norm(w.es);
const parseW=(l,k,les)=>{const [t,fr,ex]=l.split("|");return {k,[KL]:t,fr,ex,les}};
{ let cur=null;
  for(const l of (window.PLUS_TXT||"").split("\n")){
    if(!l.trim())continue;
    if(l[0]==="#"){const [id,t]=l.slice(1).split("|");cur=LBY[id]?(LBY[id].plus={t,words:[],txt:[]}):null;if(cur)cur.id=id;continue}
    if(!cur)continue;
    if(l[0]===">"){const [x,fr]=l.slice(1).split("|");cur.txt=[x,fr]}
    else cur.words.push(parseW(l,cur.id+"+"+cur.words.length,cur.id));
  }
  THEMES.forEach((t,i)=>{const id="k_"+t.id;t.kid=id;t.n=i;t.t=nb(t.t);
    LBY[id]={id,c:{n:0,t:t.t},l:t,lv:t.lv,words:t.v.split("\n").map((l,j)=>parseW(l,`k:${t.id}:${j}`,t.les)),
      dia:t.d.split("\n").map(x=>{const [a,fr]=x.split("|"),p=a.indexOf(": ");return {who:a.slice(0,p),[KL]:a.slice(p+2),fr}})}});
}
const PLUSW=LES.flatMap(x=>x.plus?.words||[]), KWORDS=THEMES.flatMap(t=>LBY[t.kid].words);
[...PLUSW,...KWORDS].forEach(w=>{WBY[w.k]=w});
const krec=id=>S.progress.kultur?.[id]||{};
const kdone=()=>THEMES.filter(t=>krec(t.kid).ok).length;
const nextTheme=()=>THEMES.find(t=>!krec(t.kid).ok)||THEMES[0];
const whereOf=id=>id.startsWith("h_")?"histoire, épisode "+id.slice(2):id.startsWith("k_")?"culture : "+(LBY[id]?.l.t||""):"leçon "+id;

/* Ajoute des mots aux cartes sans créer deux fois la même */
const cardTxt=()=>new Set(Object.keys(S.cards.c).map(k=>WBY[k]).filter(Boolean).map(wtxt));
function addWords(list){const have=cardTxt();let n=0;list.forEach(w=>{const t=wtxt(w);if(!have.has(t)){have.add(t);S.cards.c[w.k]=[0,day()];n++}});if(n)save("cards");return n}
const allIn=list=>{const have=cardTxt();return list.every(w=>have.has(wtxt(w)))};
const wordList=ws=>`<ul class="words">${ws.map(w=>`<li>${sayBtn(w[KL])}<div><b lang="${KL}">${esc(w[KL])}</b> : ${esc(w.fr)}<i lang="${KL}" class="es" role="button" tabindex="0" data-say="${esc(w.ex)}">${esc(w.ex)}</i></div></li>`).join("")}</ul>`;
const addBtn=(id,ws)=>allIn(ws)?`<span class="good-t">Ces mots sont dans tes cartes.</span>`:`<button type="button" class="btn" data-a="wadd:${id}">Ajouter ces ${ws.length} mots à mes cartes</button>`;
const setOf=id=>id.startsWith("p_")?LBY[id.slice(2)]?.plus?.words:LBY[id]?.words;

/* ---------- Encore plus de mots, sous le vocabulaire de la leçon ---------- */
function plusHTML(x){
  const p=x.plus;if(!p)return "";
  return `<div class="plus"><h2>Encore plus de mots : ${esc(nb(p.t))}</h2><p>${p.words.length} mots pour enrichir la leçon. Prends-les tout de suite, ou reviens quand les premiers sont bien connus.</p>
  <p class="row voz"><button type="button" class="btn ghost" data-a="wsay:p_${x.id}">${ico("son")} Tout écouter</button></p>${wordList(p.words)}
  <h3>Ces mots dans un petit texte</h3><p class="ptxt" lang="${KL}">${sayBtn(p.txt[0],"Écouter le texte")} <span>${esc(p.txt[0])}</span></p><details class="trad"><summary>Voir la traduction</summary><p>${esc(p.txt[1])}</p></details>
  <p class="row" style="margin:20px 0 26px">${addBtn("p_"+x.id,p.words)}</p><div id="quiz"></div></div>`;
}
const MAKE={p:id=>makePlusQuiz(id)};   /* fabriques de quiz par première lettre, complétées dans pratique.js */
function makePlusQuiz(id){
  const ws=shuffle(LBY[id.slice(2)].plus.words),t=ws.filter(typable).slice(0,2),o=ws.filter(w=>!t.includes(w));
  return {id,i:0,ans:[],qs:shuffle([...o.slice(0,3).map(w=>vocM(w,false,ws)),...o.slice(3,6).map(w=>vocM(w,true,ws)),...t.map(vocT)])};
}

/* ---------- Liste des thèmes ---------- */
const KICO=[
 `<circle cx="24" cy="25" r="12"/><circle cx="24" cy="25" r="6.500"/><path d="M6 11v8a3 3 0 0 0 6 0v-8M9 11v28M42 39V11c-4 3-5 9-4 15h4"/>`,
 `<path d="M24 16c-10-5-17 2-15 12 1 7 6 12 10 12 2 0 3-1 5-1s3 1 5 1c4 0 9-5 10-12 2-10-5-17-15-12z"/><path d="M24 16c0-4 2-8 7-9M24 16c-3-4-7-5-11-4"/>`,
 `<path d="M9 22h30v11a7 7 0 0 1-7 7H16a7 7 0 0 1-7-7zM5 26h4M39 26h4M8 22h32"/><path d="M17 16c-3-4 3-5 0-9M24 16c-3-4 3-5 0-9M31 16c-3-4 3-5 0-9"/>`,
 `<path d="M11 6h26v36H11zM17 14h14M17 21h9M17 28h14M17 35h9"/><path d="M31 21h1M31 35h1"/>`,
 `<path d="M9 19h25v11a9 9 0 0 1-9 9h-7a9 9 0 0 1-9-9zM34 22h3a5 5 0 0 1 0 10h-3M6 43h32"/><path d="M17 14c-3-4 3-4 0-8M26 14c-3-4 3-4 0-8"/>`,
 `<ellipse cx="18" cy="14" rx="11" ry="5"/><path d="M7 14v8c0 3 5 5 11 5s11-2 11-5v-8M7 22v8c0 3 5 5 11 5 2 0 4 0 6-1"/><circle cx="34" cy="33" r="9"/><path d="M34 28v10M31 31h5M31 35h5"/>`,
 `<path d="M6 21h36l-4 20H10zM14 21L21 7M34 21L27 7M18 27v8M24 27v8M30 27v8"/>`,
 `<path d="M18 6l-2 12-8 24h32l-8-24-2-12M18 6c1 5 11 5 12 0M16 18h16"/>`,
 `<path d="M8 20v22h32V20M5 20l5-13h28l5 13a5 5 0 0 1-9 0 5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-9 0zM27 42V29h8v13M13 29h9v7h-9z"/>`,
 `<path d="M6 23L24 7l18 16M10 20v22h28V20"/><path d="M24 36c-7-5-8-8-6-11 2-2 5-1 6 1 1-2 4-3 6-1 2 3 1 6-6 11z"/>`,
 `<path d="M24 24V9M24 24l11-10M24 24h15M24 24l11 11M24 24v15M24 24L13 35M24 24H9M24 24L13 14"/><circle cx="24" cy="5" r="1.500"/><circle cx="43" cy="24" r="1.500"/><circle cx="24" cy="43" r="1.500"/><circle cx="5" cy="24" r="1.500"/>`,
 `<circle cx="19" cy="20" r="13"/><path d="M19 12v8l6 4"/><path d="M34 24h8v13h-4l-4 5v-5h-9v-3"/>`];
const kicon=i=>`<svg class="kico" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">${KICO[i%12]}</svg>`;
const courseTabs=cur=>`<nav class="steps" aria-label="Rubriques des cours">${[["cours","Chapitres"],["histoires","Histoire à suivre"],["ecoute","Écouter sans lire"],["cours-culture","Culture et vie quotidienne"]].map(([h,t])=>`<a href="#${h}" ${h===cur?'aria-current="page"':""}>${t}</a>`).join("")}</nav>`;
function vThemes(){
  put(`${courseTabs("cours-culture")}<section class="band"><h1>Culture et vie quotidienne</h1><p class="lead">Commander au restaurant, faire le marché, acheter une robe, être invitée : ${THEMES.length} thèmes avec les mots, une scène à jouer et un quiz.</p>
  <p class="soft">${kdone()?`${kdone()} thème${kdone()>1?"s":""} validé${kdone()>1?"s":""} sur ${THEMES.length}.`:"Tout est ouvert : commence par ce qui te fait envie."}</p>
  ${Object.entries(KGR).map(([g,[t,d,c]])=>`<h2 style="margin-top:34px">${t}</h2><p class="soft">${d}</p><div class="kgrid">${THEMES.filter(x=>x.gr===g).map(x=>{const r=krec(x.kid);return `<a href="#culture-${x.id}" style="background:${c}">${kicon(x.n)}<div><h3>${esc(x.t)}</h3><p lang="${KL}">${esc(x[KL])}</p><p><b>${x.lv}</b>${r.q!=null?` · ${fr1(r.q)}/20`:""}${r.ok?" "+ico("ok"):""}</p></div></a>`}).join("")}</div>`).join("")}</section>`);
}

/* ---------- Un thème ---------- */
const FRCOL=new Set(["Français","Quand","Où","Ce que c'est","Origine","Ville","Tu veux…","Situation","Taille"]);
const ktable=t=>`<div class="scroll"><table><thead><tr>${t[0].map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(r=>`<tr>${r.map((c,j)=>{if(c[0]==="~"||FRCOL.has(t[0][j]))return `<td>${esc(c.replace(/^~/,""))}</td>`;const [a,b]=c.split(" (");return `<td>${rich("**"+a+"**")}${b?` <span class="soft">(${esc(b)}</span>`:""}</td>`}).join("")}</tr>`).join("")}</tbody></table></div>`;
const kcarte=c=>`<div class="carte"><h2>La carte</h2>${c.map(([h,l])=>`<h3 lang="${KL}">${esc(h)}</h3><ul>${l.map(([a,f,p])=>`<li><span><b class="es" lang="${KL}" role="button" tabindex="0" data-say="${esc(a.replace(/ \(.*?\)/,""))}">${esc(a)}</b><small>${esc(f)}</small></span><i>${esc(p)}</i></li>`).join("")}</ul>`).join("")}<p class="soft small">Prix donnés comme exemple.</p></div>`;
const krow=x=>{const [a,f]=x.split("|");return `<li><b class="es" lang="${KL}" role="button" tabindex="0" data-say="${esc(a)}">${esc(a)}</b><small>${esc(f)}</small></li>`};
const krecette=r=>`<section class="band sunb"><h2>La recette : <span lang="${KL}">${esc(r.t)}</span></h2><p class="lead">${esc(r.fr)} · <span lang="${KL}">${esc(r.p)}</span></p><div class="two rec"><div><h3>Les ingrédients</h3><ul>${r.ing.map(krow).join("")}</ul></div><div><h3>Les étapes</h3><ol>${r.et.map(krow).join("")}</ol><p class="voz"><button type="button" class="btn ghost" data-a="krec">${ico("son")} Écouter les étapes</button></p></div></div></section>`;
function vCulture(){
  const id="k_"+view[1],x=LBY[id];if(!x)return go("#cours-culture");
  const t=x.l,r=krec(id),les=LBY[t.les],nx=THEMES[(t.n+1)%THEMES.length];
  put(`<section class="lhead band klhead" style="background:${KGR[t.gr][2]}"><div><a href="#cours-culture">Culture et vie quotidienne</a><h1>${esc(t.t)}</h1><p class="lead"><span lang="${KL}">${esc(t[KL])}</span> · ${t.lv}${r.q!=null?` · ${fr1(r.q)}/20`:""}</p></div>${kicon(t.n)}</section>
  <div class="steps" role="group" aria-label="Aller à">${[["k-savoir","À savoir"],["k-mots","Les mots"],["k-scene","La scène"],["k-toi","À toi"],["k-quiz","Quiz"]].map(([h,l])=>`<button type="button" data-a="jump:${h}">${l}</button>`).join("")}</div>
  <section class="band" id="k-savoir"><div class="duo"><div class="prose">${md(t.g)}</div><div>${t.carte?kcarte(t.carte):""}${(t.tb||[]).map(ktable).join("")}<div class="tip">${KSVG()}<p><b>L'astuce de ${KPROF}.</b> ${rich(t.k)}</p></div><p class="soft small voz">Touche un mot en couleur pour l'entendre.</p>${les?`<p><a href="${lref(les.id)}">À revoir : leçon ${les.id}, ${esc(les.l.t)}</a></p>`:""}</div></div></section>
  ${t.rec?krecette(t.rec):""}
  <section class="band ${t.rec?"":"pinkb"}" id="k-mots"><h2>Les ${x.words.length} mots du thème</h2><p class="row voz"><button type="button" class="btn ghost" data-a="wsay:${id}">${ico("son")} Tout écouter</button></p>${wordList(x.words)}<p>${addBtn(id,x.words)}</p></section>
  <section class="band" id="k-scene"><h2>La scène</h2><p>Écoute une première fois sans la traduction. Puis touche le micro et répète chaque réplique.</p><p class="row"><button type="button" class="btn voz" data-a="dia:${id}">${ico("son")} Écouter la scène</button><button type="button" class="btn ghost voz" data-a="diaslow:${id}">Plus lentement</button><button type="button" class="btn ghost" data-a="tr" aria-pressed="false">Montrer la traduction</button></p><ul class="dia hidefr">${dia(x,(d,j)=>`<span class="tr">${esc(d.fr)}</span><span class="heard" id="h${j}" role="status"></span>`,true)}</ul></section>
  <section class="band pinkb" id="k-toi"><div class="two"><div><h2>Joue la scène</h2><p class="lead">${esc(t.rol[0])}</p><p>L'appli lit l'autre personne. Toi, tu choisis un rôle et tu réponds à voix haute.</p><p><a class="btn" href="#${KCHAT}-${id}">Choisir mon rôle</a></p></div><div><h2>Écris un petit texte</h2>${prod(id,"l",t.wr,"Écris sans traducteur. Les fautes sont utiles.")}</div></div></section>
  <section class="band" id="k-quiz"><div id="quiz"></div><p class="center" style="margin-top:30px"><a href="#culture-${nx.id}">Thème suivant : ${esc(nx.t)}</a></p></section>`);
  quizDraw(id);
}

/* ---------- Quiz : accueil et résultat selon la première lettre de l'identifiant ---------- */
const xEnd=(z,box,ok,n,msg,links)=>{const bad=z.qs.map((q,i)=>[q,z.ans[i]]).filter(([q,a])=>!judge(q,a).ok);
  box.innerHTML=`<div class="end">${KSVG(ok?"celebra":"piensa")}<p class="note">${fr1(n)}<small>/20</small></p><h2>${ok?"¡Muy bien!":"Encore un essai ?"}</h2><p>${msg}</p><p class="row"><button type="button" class="btn ${ok?"ghost":""}" data-a="xquiz:${z.id}">Refaire le quiz</button>${links}</p></div>${bad.length?`<h3>À revoir</h3><ul class="review">${bad.map(([q,a])=>`<li><p>${esc(q.t==="o"||q.t==="d"?q.e||q.q:q.q)}</p><p>${a?`<span class="miss">${esc(a)}</span> → `:""}<b class="good-t">${esc(right(q))}</b></p></li>`).join("")}</ul>`:""}`};
const xNote=z=>Math.round(z.qs.filter((q,k)=>judge(q,z.ans[k]).ok).length/z.qs.length*40)/2;
const XQ={
 m:{intro:id=>musQuizIntro(id.slice(2)),end:(z,box)=>musQuizEnd(z,box)},
 k:{intro:id=>{const q=krec(id).q;return `<div class="q"><h2>Quiz du thème</h2><p class="lead">10 questions sur la culture, les mots et la scène.</p>${q!=null?`<p>Ton meilleur score : <b>${fr1(q)}/20</b></p>`:""}<button type="button" class="btn" data-a="xquiz:${id}">${q!=null?"Refaire le quiz":"Commencer le quiz"}</button></div>`},
  end:(z,box)=>{const n=xNote(z),ok=n>=12;if(!z.saved){z.saved=1;const K=(S.progress.kultur||={}),r=(K[z.id]||={s:{}}),first=ok&&!r.ok;if(ok){r.ok=1;addWords(LBY[z.id].words)}r.q=Math.max(r.q??0,n);save("progress");log("v",10+Math.round(n/2)+(first?20:0))}
   const nx=THEMES[(LBY[z.id].l.n+1)%THEMES.length];xEnd(z,box,ok,n,ok?"Thème validé. Ses mots sont dans tes cartes.":"Relis la partie « À savoir », puis retente.",ok?`<a class="btn" href="#culture-${nx.id}">Thème suivant</a>`:"")}},
 p:{intro:id=>{const q=S.progress.plus?.[id.slice(2)];return `<div class="q"><h3 style="margin-top:0">Entraîne-toi sur ces mots</h3><p>8 questions rapides.${q!=null?` Ton meilleur score : <b>${fr1(q)}/20</b>.`:""}</p><button type="button" class="btn ghost" data-a="xquiz:${id}">${q!=null?"Refaire":"Commencer"}</button></div>`},
  end:(z,box)=>{const n=xNote(z),ok=n>=12,id=z.id.slice(2);if(!z.saved){z.saved=1;const P=(S.progress.plus||={}),first=ok&&!(P[id]>=12);if(ok)addWords(LBY[id].plus.words);P[id]=Math.max(P[id]??0,n);save("progress");log("v",8+(first?10:0))}
   xEnd(z,box,ok,n,ok?"Ces mots sont dans tes cartes.":"Réécoute la liste, puis réessaie.","")}}};

const KACT={
 xquiz:id=>{R.quiz=(MAKE[id[0]]||makeQuiz)(id);quizDraw(id)},
 wadd:(id,b)=>{const n=addWords(setOf(id));log("v",3);b.outerHTML=`<span class="good-t">${n?`${n} mot${n>1?"s ajoutés":" ajouté"} à tes cartes.`:"Tu les avais déjà."}</span>`},
 wsay:id=>sayLines(setOf(id).map(w=>({text:w[KL]})),.9),
 krec:()=>sayLines(LBY["k_"+view[1]].l.rec.et.map(e=>({text:e.split("|")[0]})),.85)
};
