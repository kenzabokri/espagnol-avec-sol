/* Les écrans de l'application et les actions */
const NAV=[["hoy","Aujourd'hui","Jour"],["cours","Cours"],["cartes","Cartes"],["jeux","Jeux"],["musica","Musique"],["sol","Parler"],["progres","Progrès"]];
const STEPS=[["comprendre","Comprendre","g"],["vocabulaire","Vocabulaire","v"],["dialogue","Dialogue","e"],["parler","Parler","o"],["ecrire","Écrire","l"],["quiz","Quiz"]];
const ACTN={g:"Grammaire",v:"Vocabulaire",e:"Écoute",o:"Expression orale",l:"Lecture et écriture"};
const LVN={A1:"Construire tes fondations",A2:"Communiquer au quotidien",B1:"Devenir autonome","B1+":"Gagner en fluidité",B2:"Maîtriser la communication"};
const JOURS=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];
let R={};                                   /* travail en cours (quiz, examen, cartes) : JSON simple */
let view=[], lastField=null;
const app=$("#app");
const put=h=>{app.innerHTML=h};
const draft=(id,d="")=>LS.get("draft-"+id,d);
const dateFr=t=>parseDay(t).toLocaleDateString("fr-FR",{day:"numeric",month:"long"});
const lref=(id,step="comprendre")=>id.startsWith("h_")?"#histoire-"+id.slice(2):id.startsWith("k_")?"#culture-"+id.slice(2):`#lecon-${id.replace(".","-")}-${step}`;
const accBar=()=>`<div class="acc" aria-label="Lettres espagnoles">${[..."áéíóúñü¿¡"].map(c=>`<button type="button" data-a="acc:${c}" aria-label="Insérer ${c}">${c}</button>`).join("")}</div>`;
const micBtn=(id,label="Dicter en espagnol")=>`<button type="button" class="round mic" data-a="mic:${id}" aria-label="${label}">${ico("mic")}</button>`;

/* ---------- Navigation ---------- */
function go(h){if(location.hash===h)render();else location.hash=h}
function render(){
  ownWords();
  leaveGame();
  const h=(location.hash.slice(1)||"hoy").split("-");
  if(!S.profile.done&&!["bienvenue","appli"].includes(h[0])){view=["bienvenue"];vWelcome()}
  else{view=h;(({hoy:vToday,cours:vCourses,lecon:vLesson,atelier:vAtelier,culture:vCulture,histoires:vStories,histoire:vStory,ecoute:vListen,erreurs:vErrors,dix:vTen,examen:vExam,cartes:vCards,jeux:vGames,jeu:vGame,musica:vMusic,fiche:vFiche,sol:vSpeak,appli:vAppli,progres:vProgress,bienvenue:vWelcome})[h[0]]||vToday)()}
  if(innerWidth<=760)$(".steps [aria-current=page]",app)?.scrollIntoView({block:"nearest",inline:"center"});
  $("#nav").hidden=!S.profile.done;
  const cur={lecon:"cours",atelier:"cours",culture:"cours",histoires:"cours",histoire:"cours",ecoute:"cours",erreurs:"cartes",dix:"hoy",examen:"cours",jeu:"jeux",fiche:"musica",bienvenue:"progres",appli:"progres"}[view[0]]||view[0];
  $("#nav").innerHTML=NAV.map(([k,t,s])=>`<a href="#${k}" ${k===cur?'aria-current="page"':""}>${ico(k)}<span>${innerWidth<=760&&s||t}</span></a>`).join("");
}
addEventListener("hashchange",()=>{stopVoice();render();scrollTo(0,0);const h=$("h1",app);if(h){h.tabIndex=-1;h.focus({preventScroll:true})}});

/* ---------- Bienvenue et réglages ---------- */
function vWelcome(){
  const p=S.profile,opt=(n,list,def)=>`<div class="opts">${list.map(([v,t])=>`<label class="opt"><input type="radio" name="${n}" value="${v}" ${String(p[n]??def)===String(v)?"checked":""}>${t}</label>`).join("")}</div>`;
  put(`<section class="band"><div class="row" style="flex-wrap:nowrap;margin-bottom:22px"><div style="width:110px;flex:none">${solSVG()}</div><div><h1>${p.done?"Tes réglages":"¡Hola! Je suis Sol, ton prof d'espagnol"}</h1><p class="lead">${p.done?"Change ce que tu veux, ta progression reste intacte.":"Quatre questions pour préparer ton programme, puis on commence."}</p></div></div>
  <form class="form" id="wf"><div><label for="w-name">Ton prénom</label><input type="text" id="w-name" maxlength="40" autocomplete="given-name" value="${esc(p.name||"")}"></div>
  <fieldset><legend>Ton niveau aujourd'hui</legend>${opt("start",[[1,"Zéro, je débute"],[3,"Quelques mots et des bases"],[6,"Étudié à l'école, difficulté à parler"],[8,"Petite conversation possible"],[10,"Je me débrouille, objectif B1"],[15,"À l'aise, objectif B2"]],1)}</fieldset>
  <fieldset><legend>Ta priorité</legend>${opt("goal",[["conv","La conversation"],["equi","Tout, à parts égales"],["voy","Voyager"],["pro","Études et travail"]],"equi")}</fieldset>
  <fieldset><legend>Ton temps par jour</legend>${opt("min",[[30,"30 minutes"],[60,"1 heure"],[75,"1 h 15 (le plan conseillé)"],[120,"2 heures"]],75)}</fieldset>
  <fieldset><legend>L'espagnol que tu veux apprendre</legend>${opt("variant",[["es","Espagne"],["latam","Amérique latine"],["les2","Les deux"]],"es")}</fieldset>
  <button class="btn" type="submit">${p.done?"Enregistrer":"Commencer mon programme"}</button></form>${p.done?"":`<div style="margin-top:34px"><h2>Tu as déjà une sauvegarde ?</h2><p>Ouvre le fichier, et tu reprends où tu en étais.</p><p><label class="btn ghost file">Ouvrir une sauvegarde<input type="file" id="restf" accept=".json,application/json,text/plain"></label></p><div id="restq" role="status"></div></div>`}</section>`);
}

/* ---------- Aujourd'hui ---------- */
function plan(){
  const wd=new Date().getDay(),focus=[["v"],["g","v"],["g","e"],["l","o"],["g"],["e","o","v"],["o","l"]][wd];
  const at=CH.find(c=>chapterReady(c)&&!atelierOk(c.n)),n=nextLesson(),lp=S.progress.lessons[n.id]?.s||{},total=S.profile.min||75,due=dueCards().length;
  const w=Object.keys(ACTN).map(k=>focus.includes(k)?2:1),sum=w.reduce((a,b)=>a+b);
  let mins=w.map(x=>Math.max(5,Math.round(total*x/sum/5)*5));mins[4]=Math.max(5,mins[4]+total-mins.reduce((a,b)=>a+b));
  const T={g:[lp.comprendre?"Réviser":"Comprendre",`${n.l.t}`,lref(n.id),"Ouvrir le cours"],
    v:["Mémoriser",due?`${due} carte${due>1?"s":""} à revoir, puis les mots nouveaux`:"Les mots de la leçon, puis tes cartes",due?"#cartes":lref(n.id,"vocabulaire"),due?"Mes cartes":"Voir les mots"],
    e:["Écouter",`Le dialogue « ${n.l.es} », deux fois`,lref(n.id,"dialogue"),"Écouter"],
    o:at?["Prononcer",`L'atelier du chapitre ${at.n} : ${ATELIERS[at.n].t}`,`#atelier-${at.n}`,"Ouvrir l'atelier"]:["Parler",wd===6?"Jouer un rôle dans un dialogue":"Répéter le dialogue, puis te lancer",wd===6?"#sol":lref(n.id,"parler"),"Parler"],
    l:["Écrire",wd===6?"Rédiger un texte, puis le relire":"Un petit texte, puis sa relecture",lref(n.id,"ecrire"),"Écrire"]};
  return Object.keys(ACTN).map((k,i)=>({k,min:mins[i],focus:focus.includes(k),t:T[k]}));
}
function vToday(){
  const n=nextLesson(),h=new Date().getHours(),hi=h<13?"Buenos días":h<20?"Buenas tardes":"Buenas noches",p=plan(),done=today().a||{};
  const seen=LES.filter(x=>x.c.n<=n.c.n).flatMap(x=>x.words),w=seen[Math.floor(parseDay(day()).getTime()/864e5)%seen.length];
  const st=S.progress.lessons[n.id]?.s||{},step=STEPS.find(s=>!st[s[0]])||STEPS[5],nd=p.filter(x=>done[x.k]).length,sun=new Date().getDay()===0,sat=new Date().getDay()===6;
  const ex=CH.find(c=>chapterReady(c)),at=ex&&!atelierOk(ex.n);
  put(`<section class="hero band"><div><h1>¡${hi}${S.profile.name?", "+esc(S.profile.name):""}!</h1>
   <div class="phrase">${sayBtn(w.ex)}<p style="margin:0"><b lang="es">${esc(w.ex)}</b>${esc(w.es)} : ${esc(w.fr)}</p></div>
   <p class="lead">${ex?`Tu as fini le chapitre ${ex.n}. ${at?"Travaille ta prononciation, puis passe l'examen.":"L'examen t'attend !"}`:`Leçon ${n.id} : ${esc(n.l.t)}`}</p>
   <p class="row"><a class="btn sun" href="${at?"#atelier-"+ex.n:ex?"#examen-"+ex.n:lref(n.id,step[0])}">${at?"Atelier de prononciation":ex?"Passer l'examen":Object.keys(st).length?"Continuer la leçon":"Commencer la leçon"}</a>${at?`<a class="btn ghost" href="#examen-${ex.n}">Passer l'examen</a>`:`<a class="btn ghost" href="${lref(n.id,"dialogue")}">Écouter le dialogue</a>`}</p></div>${solSVG(nd===5?"celebra":"feliz")}${puebloSVG()}</section>
  <section class="band"><ul class="stats"><li><b>${streak()}</b>jour${streak()>1?"s":""} de suite</li><li><b>${LES.filter(x=>passed(x.id)).length}</b>leçon${LES.filter(x=>passed(x.id)).length>1?"s":""} sur ${LES.length}</li><li><b>${Object.keys(S.cards.c).length}</b>mots en mémoire</li><li><b>${totalXP()}</b>points</li></ul>
  <h2>${sun?"Dimanche, repos ou immersion légère":nd===5?"Programme du jour terminé, ¡bravo!":`Ton programme de ce ${JOURS[new Date().getDay()]}`}</h2>
  ${dayMode()}${isShort()?shortHTML():`<p class="soft">${sun?"Écoute une chanson espagnole ou joue un peu. Le reste est facultatif aujourd'hui.":`${S.profile.min||75} minutes en cinq activités. Elles se cochent quand tu les fais ici ; coche toi-même ce que tu fais ailleurs.`}</p>
  <ul class="tasks">${p.map(x=>`<li><button type="button" class="tick" data-a="tick:${x.k}" aria-pressed="${!!done[x.k]}" aria-label="${ACTN[x.k]} : ${done[x.k]?"fait":"à faire"}">${ico("ok")}</button><div class="${done[x.k]?"done":""}"><b>${x.t[0]}</b> · ${x.min} min${x.focus&&!sun?' · <span style="color:var(--bou);font-weight:700">priorité du jour</span>':""}<br>${esc(x.t[1])}</div><a class="btn ghost" href="${x.t[2]}">${x.t[3]}</a></li>`).join("")}</ul>`}</section>
  ${installHTML()}${gHome()}${alsoHTML()}
  <section class="band sunb"><div class="two"><div><h2>Envie d'une pause ?</h2><p>Six jeux avec tes mots, ou une chanson de Violetta ou de Shakira à travailler.</p><p class="row"><a class="btn" href="#jeux">Choisir un jeu</a><a class="btn ghost" href="#musica">Écouter une chanson</a></p></div>
  <div>${sat?`<h2>Samedi, c'est bilan</h2><p>Qu'as-tu appris ? Qu'est-ce qui reste difficile ? Regarde ta semaine et choisis la suite.</p><a class="btn" href="#progres">Faire mon bilan</a>`:`<h2>Envie de parler ?</h2><p>Choisis un rôle dans un dialogue : l'appli lit l'autre personne, et toi tu réponds à voix haute.</p><a class="btn" href="#sol">Jouer un rôle</a>`}</div></div></section>`);
}

/* ---------- Liste des cours ---------- */
function vCourses(){
  if(view[1]==="culture")return vThemes();
  const nx=nextLesson().id,lvs=[...new Set(CH.map(c=>c.lv))];
  put(`${courseTabs("cours")}<section class="band"><h1>Tes cours, de A1 à B2</h1><p class="lead">Chaque leçon se termine par un quiz, chaque chapitre par un atelier de prononciation et un examen corrigé. Tout est ouvert : passe au niveau suivant quand tu te sens prête.</p>
  <div class="jump">${lvs.map(l=>`<button type="button" style="background:${COL[l]}" data-a="jump:lv-${l.replace("+","p")}">${l}</button>`).join("")}</div>
  ${lvs.map(l=>`<h2 id="lv-${l.replace("+","p")}" style="margin-top:34px;scroll-margin-top:80px">${l} · ${LVN[l]}</h2>${CH.filter(c=>c.lv===l).map(c=>{const e=S.progress.exams[c.n];return `<article class="chap">${azulejo(c.n,COL[l])}<div><h3 style="margin-top:0;font-size:25px">${esc(c.t)}</h3><p class="soft" lang="es" style="margin:0">${esc(c.es)}</p></div>
  <ul class="lessons">${c.lessons.map((x,i)=>{const id=c.n+"."+(i+1),q=S.progress.lessons[id];return `<li><a href="${lref(id)}"><span class="dot ${q?.ok?"ok":id===nx?"now":""}">${q?.ok?ico("ok"):i+1}</span><span>${esc(x.t)}<small lang="es">${esc(x.es)}</small></span>${q?.q!=null?`<span class="end">${fr1(q.q)}/20</span>`:""}</a></li>`}).join("")}
  <li><a href="#atelier-${c.n}"><span class="dot ${atelierOk(c.n)?"ok":""}">${ico(atelierOk(c.n)?"ok":"mic")}</span><span><b>Atelier de prononciation</b><small>${esc(ATELIERS[c.n].t)}</small></span>${atelierN(c.n)?`<span class="end">${atelierN(c.n)}/${atelierTot(c.n)}</span>`:""}</a></li>
  <li><a href="#examen-${c.n}"><span class="dot ${e?.best>=12?"ok":""}">${e?.best>=12?ico("ok"):"E"}</span><b>Examen du chapitre</b>${e?.best!=null?`<span class="end">${fr1(e.best)}/20</span>`:""}</a></li>${epLink(c.n)}</ul></article>`}).join("")}`).join("")}</section>`);
}

/* ---------- Leçon ---------- */
function vLesson(){
  const id=view[1]+"."+view[2],x=LBY[id];if(!x)return go("#cours");
  const step=STEPS.some(s=>s[0]===view[3])?view[3]:"comprendre",st=S.progress.lessons[id]?.s||{},l=x.l;
  const i=STEPS.findIndex(s=>s[0]===step),next=STEPS[i+1];
  const body={comprendre:()=>`<div class="duo"><div class="prose">${md(l.g)}</div><div>${(l.tb||[]).map(t=>`<div class="scroll"><table><thead><tr>${t[0].map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.slice(1).map(r=>`<tr>${r.map((c,j)=>`<td>${j?rich("**"+c+"**"):esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}
    <div class="tip">${solSVG()}<p><b>L'astuce de Sol.</b> ${rich(l.k)}</p></div><p class="soft small voz">Touche un mot en couleur pour l'entendre.</p><p><a href="${yt("cours espagnol français "+l.t+" "+l.es)}">Voir une vidéo sur ce thème (YouTube)</a></p></div></div>`,
  vocabulaire:()=>`<p class="lead">${x.words.length} mots à connaître${x.plus?`, puis ${x.plus.words.length} de plus en bas de page`:""}. Écoute, répète, puis ajoute-les à tes cartes.</p><p class="row voz"><button class="btn ghost" data-a="sayall:${id}">${ico("son")} Tout écouter</button></p><ul class="words">${x.words.map(w=>`<li>${sayBtn(w.es)}<div><b lang="es">${esc(w.es)}</b> : ${esc(w.fr)}<i lang="es" class="es" role="button" tabindex="0" data-say="${esc(w.ex)}">${esc(w.ex)}</i></div></li>`).join("")}</ul>${plusHTML(x)}`,
  dialogue:()=>`<p class="lead">Écoute une première fois sans lire la traduction, puis réécoute.</p><p class="row"><button class="btn voz" data-a="dia:${id}">${ico("son")} Écouter le dialogue</button><button class="btn ghost voz" data-a="diaslow:${id}">Plus lentement</button><button class="btn ghost" data-a="tr" aria-pressed="false">Montrer la traduction</button></p><ul class="dia hidefr">${dia(x,d=>`<span class="tr">${esc(d.fr)}</span>`)}</ul>`,
  parler:()=>`<h2>Répète comme un écho</h2><p>Écoute une phrase, touche le micro et répète-la en imitant l'intonation. Les mots reconnus passent en vert.</p><p class="ifnomic soft">Le micro n'est pas disponible dans ce navigateur : répète à voix haute après chaque phrase. Avec Chrome, ta voix sera reconnue.</p><ul class="dia">${dia(x,(d,j)=>`<span class="heard" id="h${j}" role="status"></span>`,true)}</ul><p><a class="btn ghost" href="#sol-${id}">Jouer ce dialogue avec un rôle</a></p>
    <h2 style="margin-top:34px">À toi de parler</h2>${prod(id,"o",l.sp,"Parle au micro, ou écris ce que tu dirais.")}`,
  ecrire:()=>`<h2>À toi d'écrire</h2>${prod(id,"l",l.wr,"Écris sans traducteur. "+(gOn()?"Les fautes sont utiles : "+KPROF+" te les expliquera.":"Ensuite, relis avec l'aide de l'appli.")+"")}`,
  quiz:()=>`<div id="quiz"></div>`}[step]();
  put(`<section class="lhead band" style="background:${COL[x.lv]}"><a href="#cours">Tous les cours</a><h1>${esc(l.t)}</h1><p class="lead"><span lang="es">${esc(l.es)}</span> · ${x.lv}, leçon ${id}</p></section>
  <nav class="steps" aria-label="Étapes de la leçon">${STEPS.map(s=>`<a href="${lref(id,s[0])}" ${s[0]===step?'aria-current="step"':""}>${st[s[0]]?ico("ok"):""}${s[1]}</a>`).join("")}</nav>
  <section class="band">${body}${next?`<p class="row" style="margin-top:28px"><button class="btn" data-a="next:${id}:${step}">${step==="vocabulaire"?`Ajouter les ${x.words.length} premiers mots et continuer`:`Continuer : ${next[1].toLowerCase()}`} ${ico("go")}</button></p>`:""}</section>`);
  if(step==="quiz")quizDraw(id);
  if(step==="vocabulaire"&&x.plus)quizDraw("p_"+id);
  $(".steps [aria-current]")?.scrollIntoView({block:"nearest",inline:"center"});
}
const dia=(x,extra,mic)=>{const who=[...new Set(x.dia.map(d=>d.who))];return x.dia.map((d,j)=>`<li class="${who.indexOf(d.who)%2?"b":""}">${sayBtn(d.es)}${mic?`<button type="button" class="round mic" data-a="echo:${x.id}:${j}" aria-label="Répéter : ${esc(d.es)}">${ico("mic")}</button>`:""}<div><small>${esc(d.who)}</small><span lang="es">${esc(d.es)}</span>${extra(d,j)}</div></li>`).join("")};
function prod(id,k,task,help){
  const f=`${k}-${id}`,last=S.notebook.txt.find(t=>t.id===f);
  return `<p class="lead">${esc(task)}</p><p class="soft">${help}</p><div class="q"><label class="small" for="${f}">Ta réponse en espagnol</label><textarea id="${f}" lang="es" spellcheck="false" data-draft>${esc(draft(f))}</textarea><div class="row" style="justify-content:space-between">${accBar()}<span class="soft small" data-count="${f}"></span></div>
  <p class="row">${micBtn(f)}<button class="btn" data-a="correct:${id}:${k}">${gOn()?"Faire corriger par "+KPROF:"Relire ma réponse"}</button></p><div id="corr-${f}" role="status">${last?`<p class="soft small">Ta dernière relecture, le ${dateFr(last.t)}</p>${corrHTML(last.c,10)}`:""}</div></div>`;
}
function corrHTML(c,max){if(!c)return "";if(c.auto)return autoCorr(c,max);if(c.g)return corrHTML({...c,g:0},max)+gNote;const n=num(c.note,max);return `<div class="panel good">${n!=null?`<p class="lead"><b>${fr1(n)}/${max}</b></p>`:""}<p>${rich(String(c.bravo||""))}</p></div>
  ${Array.isArray(c.erreurs)&&c.erreurs.length?`<h3>À corriger</h3><ul class="review">${c.erreurs.slice(0,8).map(e=>`<li><p><span class="miss">${esc(e.faux)}</span> → <b class="good-t">${esc(e.juste)}</b></p><p class="soft">${rich(String(e.pourquoi||""))}</p></li>`).join("")}</ul>`:""}
  ${c.corrige?`<h3>Ton texte corrigé</h3><p lang="es">${sayBtn(String(c.corrige).slice(0,1800),"Écouter le texte corrigé")} ${esc(c.corrige)}</p>`:""}${c.conseil?`<p><b>Conseil :</b> ${rich(String(c.conseil))}</p>`:""}`}
function mark(id,step){const P=id.startsWith("h_")?(S.progress.hist||={}):id.startsWith("k_")?(S.progress.kultur||={}):S.progress.lessons,L=P[id]||(P[id]={s:{}});L.s||={};const first=!L.s[step];L.s[step]=1;save("progress");return first}

/* ---------- Questions (quiz et examens) ---------- */
const mk=q=>q[0]==="m"?{t:"m",q:q[1],a:q[2],o:shuffle([q[2],...q[3]]),e:q[4]}:q[0]==="f"?{t:"f",q:q[1],a:q[2],h:q[3],e:q[4]}:{t:"o",q:q[2],a:q[1],o:shuffle(q[1].split(" "))};
const vocM=(w,rev,pool)=>{const [a,b]=rev?["fr","es"]:["es","fr"];return {t:"m",q:rev?`Comment dit-on « ${w.fr} » ?`:`Que veut dire « ${w.es} » ?`,a:w[b],o:options(w,b,pool.filter(p=>p[a]!==w[a])),e:w.ex,k:w.k}};
const vocT=w=>({t:"f",q:`« ${w.fr} » en espagnol : ___`,a:w.es,h:"",e:w.ex,k:w.k});
const typable=w=>w.es.length<20&&!/[…?(]/.test(w.es);
function makeQuiz(id){
  const x=LBY[id],w=shuffle(x.words),t=w.find(typable)||w[0],o=w.filter(y=>y!==t),d=shuffle(x.dia).find(y=>y.es.split(" ").length<=9)||x.dia[0];
  return {id,i:0,ans:[],qs:[...shuffle(x.l.q.map(mk)),vocM(o[0],false,x.words),vocM(o[1],true,x.words),vocT(t),{t:"d",q:"Écris la phrase que tu entends.",a:d.es,e:d.fr}]};
}
const judge=(q,v)=>q.t==="s"?{ok:v==="fait"||similar(q.a,v||"")>=.6}:q.t==="m"?{ok:v===q.a}:q.t==="o"?{ok:v===q.a}:q.t==="d"?(()=>{const s=similar(q.a,v||"");return {ok:s>=.85,s,note:s>=.85&&norm(q.a)!==norm(v)?"À un détail près, regarde bien l'orthographe et les accents.":""}})():check(v||"",q.a);
const right=q=>[].concat(q.a)[0];
const fullQ=q=>q.q.includes("___")?q.q.replace("___",right(q)):q.q;
function dict(q){return `<p class="center">${hasVoice()?`<button type="button" class="round big" data-say="${esc(q.au||q.a)}" aria-label="Écouter la phrase">${ico("son")}</button><button type="button" class="round" data-say="${esc(q.au||q.a)}" data-rate=".7" aria-label="Écouter lentement">${ico("lent")}</button>`:`<button type="button" class="btn ghost" data-a="peek:${esc(q.au||q.a)}">Voir la phrase 3 secondes, puis l'écrire de mémoire</button>`}</p>`}
function quizDraw(id){
  const box=$("#quiz");if(!box)return;
  const z=R.quiz?.id===id?R.quiz:null;
  if(!z&&XQ[id[0]]){box.innerHTML=XQ[id[0]].intro(id);return}
  if(!z){const b=S.progress.lessons[id]?.q;box.innerHTML=`<div class="q"><h2>Quiz de la leçon</h2><p class="lead">10 questions, corrigées une par une. À partir de 12 sur 20, la leçon est validée.</p>${b!=null?`<p>Ton meilleur score : <b>${fr1(b)}/20</b></p>`:""}<button class="btn" data-a="quiz:${id}">${b!=null?"Refaire le quiz":"Commencer le quiz"}</button></div>`;return}
  if(z.i>=z.qs.length)return (XQ[z.id[0]]?.end||quizEnd)(z,box);
  const q=z.qs[z.i],a=z.ans[z.i],j=a!=null?judge(q,a):null;
  let mid="";
  if(q.t==="s")mid=j?"":sayStep(q);
  else if(q.t==="m")mid=`${q.au?dict(q):""}<div class="opts">${q.o.map((o,k)=>`<button type="button" data-a="ans:${k}" ${j?"disabled":""} class="${j?(o===q.a?"good":o===a?"bad":""):""}">${esc(o)}</button>`).join("")}</div>`;
  else if(q.t==="o"){const out=z.out||[];mid=j?"":`<div class="slots" lang="es">${out.map((k,n)=>`<button type="button" class="tok" data-a="qback:${n}">${esc(q.o[k])}</button>`).join("")||"<span>Touche les mots dans l'ordre</span>"}</div><div class="toks" lang="es">${q.o.map((t,k)=>`<button type="button" class="tok" data-a="qput:${k}" ${out.includes(k)?"disabled":""}>${esc(t)}</button>`).join("")}</div><p><button class="btn" data-a="qok" ${out.length<q.o.length?"disabled":""}>Vérifier</button></p>`}
  else mid=`${q.t==="d"||q.au?dict(q):""}${j?"":`<form data-f="quiz"><label class="small" for="qa">Ta réponse</label><input type="text" id="qa" lang="es" autocomplete="off" autocapitalize="off" spellcheck="false">${accBar()}<button class="btn">Vérifier</button></form>`}`;
  box.innerHTML=`<div class="q"><p class="hud"><span>Question ${z.i+1} sur ${z.qs.length}</span><span>${z.ans.filter((v,k)=>k<z.i+(j?1:0)&&judge(z.qs[k],v).ok).length} justes</span></p><div class="bar" style="margin-bottom:22px"><i style="width:${(z.i+(j?1:0))/z.qs.length*100}%"></i></div>
   <p class="ask">${q.t==="o"?`Mets dans l'ordre : ${esc(q.q)}`:esc(q.q)}${q.h?` <span class="soft">(${esc(q.h)})</span>`:""}</p>${mid}
   <div role="status">${j?`<div class="panel ${j.ok?"good":"bad"}"><p><b>${j.ok?pick(["¡Muy bien!","¡Perfecto!","¡Eso es!","¡Genial!"],1)[0]:"Pas tout à fait."}</b> ${j.note||""}</p>${q.t!=="m"&&q.t!=="s"&&(!j.ok||j.note)?`<p>${!j.ok&&a?`Ta réponse : <span class="miss">${esc(a)}</span><br>`:""}La bonne réponse : ${q.t==="d"&&!j.ok?`<span lang="es">${diffWords(q.a,a||"")}</span>`:`<b lang="es">${esc(right(q))}</b>`}</p>`:""}${q.e?`<p>${esc(q.e)}</p>`:""}</div><p class="row"><button class="btn" id="qnext" data-a="qnext">${z.i+1<z.qs.length?"Question suivante":"Voir mon résultat"}</button></p>`:""}</div></div>`;
  (j?$("#qnext"):$("#qa"))?.focus({preventScroll:true});
  if((q.t==="d"||q.au)&&!j&&hasVoice()&&!z.heard){z.heard=1;say(q.au||q.a,z.rate||1)}
}
function answer(v){const z=R.quiz,q=z.qs[z.i];z.ans[z.i]=v;z.out=[];
  if(!judge(q,v).ok){if(!q.x&&!q.c&&q.t!=="s")noteErr(q.t==="d"||q.t==="o"?q.a:q.q,v,right(q),q.e||(q.t==="o"?q.q:""),q.s||z.id);if(q.k&&S.cards.c[q.k]){S.cards.c[q.k]=[0,day()];save("cards")}}
  quizDraw(z.id)}
function quizEnd(z,box){
  const good=z.qs.filter((q,k)=>judge(q,z.ans[k]).ok).length,n=Math.round(good/z.qs.length*40)/2,ok=n>=12,L=S.progress.lessons[z.id]||(S.progress.lessons[z.id]={s:{}});
  if(!z.saved){z.saved=1;const first=!L.ok&&ok;if(ok){mark(z.id,"quiz");L.ok=1;addCards(z.id)}L.q=Math.max(L.q??0,n);save("progress");log("g",10+good+(first?20:0))}
  const x=LBY[z.id],k=LES.indexOf(x),last=x.c.lessons.length===+z.id.split(".")[1],bad=z.qs.map((q,i)=>[q,z.ans[i]]).filter(([q,a])=>!judge(q,a).ok);
  box.innerHTML=`<div class="end">${solSVG(ok?"celebra":"piensa")}<p class="note">${fr1(n)}<small>/20</small></p><h2>${n>=18?"¡Excelente!":ok?"¡Bien hecho! Leçon validée":"On y est presque"}</h2><p>${ok?"Les mots de la leçon sont dans tes cartes.":"Relis l'explication, puis retente. C'est en se trompant qu'on retient."}</p><p class="row">${ok?(last?`<a class="btn" href="#atelier-${x.c.n}">Atelier de prononciation</a><a class="btn ghost" href="#examen-${x.c.n}">Examen du chapitre</a>`:`<a class="btn" href="${lref(LES[k+1].id)}">Leçon suivante</a>`):`<a class="btn" href="${lref(z.id)}">Relire la leçon</a>`}<button class="btn ghost" data-a="quiz:${z.id}">Refaire le quiz</button></p></div>
  ${bad.length?`<h2>Tes erreurs à revoir</h2><ul class="review">${bad.map(([q,a])=>`<li><p>${esc(q.t==="o"||q.t==="d"?q.e||q.q:q.q)}</p><p>${a?`<span class="miss">${esc(a)}</span> → `:""}<b class="good-t">${esc(right(q))}</b></p>${q.e&&q.t!=="d"?`<p class="soft">${esc(q.e)}</p>`:""}</li>`).join("")}</ul><p><a class="btn ghost" href="#erreurs">Les retravailler</a></p>`:""}`;
}

/* ---------- Examen ---------- */
function makeExam(n){
  const c=CH[n-1],ls=LES.filter(x=>x.c===c),pool=ls.flatMap(x=>x.words),per=Math.ceil(8/ls.length);
  const g=ls.flatMap(x=>pick(x.l.q.filter(q=>q[0]!=="o"),per)).slice(0,8).map(mk),w=shuffle(pool),t=w.filter(typable).slice(0,2),m=w.filter(y=>!t.includes(y)).slice(0,2);
  return {n,ans:{},qs:[...g,vocM(m[0],false,pool),vocM(m[1],true,pool),...t.map(vocT)],ear:c.ear,rd:c.read.q.map(q=>({t:"m",q:q[0],a:q[1],o:shuffle([q[1],...q[2]]),c:1}))};
}
function vExam(){
  const n=+view[1],c=CH[n-1];if(!c)return go("#cours");
  const E=R.exam?.n===n?R.exam:null,rec=S.progress.exams[n];
  const head=`<section class="lhead band" style="background:${COL[c.lv]}"><a href="#cours">Tous les cours</a><h1>Examen du chapitre ${n}</h1><p class="lead">${esc(c.t)} · ${c.lv}</p></section>`;
  if(!E){
    const todo=c.lessons.filter((_,i)=>!passed(n+"."+(i+1))).length;
    put(head+`<section class="band">${rec?.last?examResult(c,rec):`<div class="two"><div><h2>Comment ça se passe</h2><p>L'examen réunit les quatre compétences, sur 20 points. Il faut 12 pour réussir. Prends ton temps et n'ouvre pas tes cours.</p>${todo?`<p class="panel" style="background:var(--sunbg)">Il te reste ${todo} leçon${todo>1?"s":""} à valider dans ce chapitre. Tu peux quand même passer l'examen pour te tester.</p>`:""}<p class="row"><button class="btn" data-a="exam:${n}">Commencer l'examen</button>${atelierOk(n)?"":`<a class="btn ghost" href="#atelier-${n}">D'abord l'atelier de prononciation</a>`}</p></div><ul class="parts">${[["Grammaire et vocabulaire",8],["Écoute (dictées)",3],["Lecture",3],[gOn()?"Écriture, corrigée par "+KPROF:"Écriture, avec un modèle",3],[gOn()?"Oral, corrigé par "+KPROF:"Oral, que tu notes toi-même",3]].map(([t,v])=>`<li><span>${t}</span><b>${v} points</b><div class="bar"><i style="width:${v/8*100}%"></i></div></li>`).join("")}</ul></div>`}</section>`);
    return;
  }
  const A=E.ans,qh=(q,k)=>`<fieldset><legend>${esc(q.q)}${q.h?` <span class="soft">(${esc(q.h)})</span>`:""}</legend>${q.t==="m"?`<div class="opts">${q.o.map((o,j)=>`<label class="opt"><input type="radio" name="${k}" value="${esc(o)}" ${A[k]===o?"checked":""}>${esc(o)}</label>`).join("")}</div>`:`<input type="text" name="${k}" aria-label="Ta réponse" lang="es" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(A[k]||"")}">`}</fieldset>`;
  const area=(k,t)=>`<p class="lead">${esc(t)}</p><textarea id="ex-${k}" name="${k}" lang="es" spellcheck="false" aria-label="Ta réponse en espagnol">${esc(A[k]||"")}</textarea><p class="soft small" data-count="ex-${k}"></p>`;
  put(head+`<section class="band"><form data-f="exam" class="q"><p class="soft">Tes réponses sont conservées si tu changes d'écran, jusqu'à ce que tu fermes la page.</p>
  <h2>Grammaire et vocabulaire</h2>${E.qs.map((q,i)=>qh(q,"q"+i)).join("")}
  <h2>Écoute</h2><p>Écoute autant de fois que tu veux et écris chaque phrase.</p>${E.ear.map((s,i)=>`${dict({a:s})}${qh({t:"f",q:`Phrase ${i+1}`},"d"+i)}`).join("")}
  <h2>Lecture</h2><div class="panel pinkb" lang="es"><h3 style="margin-top:0">${esc(c.read.t)}</h3><p>${esc(c.read.x)}</p></div>${E.rd.map((q,i)=>qh(q,"r"+i)).join("")}
  <h2>Écriture</h2>${area("w",c.write)}
  <h2 style="margin-top:34px">Oral</h2>${area("s",c.speak)}<p class="row">${micBtn("ex-s","Répondre à l'oral")}<span class="soft small">Parle au micro : tes mots s'écrivent tout seuls. Sans micro, écris ce que tu dirais.</span></p>
  ${accBar()}<p id="exw" class="fb bad" role="status"></p><p class="row" style="margin-top:20px"><button class="btn">Rendre ma copie</button><button type="button" class="btn ghost" data-a="exquit">Abandonner</button></p></form></section>`);
}
function submitExam(){
  const E=R.exam,c=CH[E.n-1],A=E.ans;
  const empty=[...E.qs.map((_,i)=>"q"+i),...E.ear.map((_,i)=>"d"+i),...E.rd.map((_,i)=>"r"+i),"w","s"].filter(k=>!norm(A[k]||"")).length;
  if(empty&&!E.sure){E.sure=1;$("#exw").textContent=`Il reste ${empty} réponse${empty>1?"s":""} vide${empty>1?"s":""}. Complète, ou rends ta copie une deuxième fois pour confirmer.`;return}
  const half=x=>Math.round(x*2)/2,wrong=[];
  const seen=(q,v,s)=>{const j=judge(q,v);if(!j.ok){wrong.push({q:q.q,g:v||"",r:right(q),e:q.e||""});if(!q.c)noteErr(q.q,v,right(q),q.e,"Examen "+E.n)}return j};
  const gv=half(E.qs.filter((q,i)=>seen(q,A["q"+i]).ok).length/E.qs.length*8);
  const ec=half(E.ear.reduce((t,s,i)=>{const j=seen({t:"d",q:`Dictée ${i+1}`,a:s},A["d"+i]);return t+(j.s>=.85?1.5:j.s>=.5?.75:0)},0));
  const le=E.rd.filter((q,i)=>seen(q,A["r"+i]).ok).length;
  const rec=S.progress.exams[E.n]||(S.progress.exams[E.n]={best:null,n:0});
  rec.n=(rec.n||0)+1;rec.last={t:day(),p:{gv,ec,le},w:(A.w||"").slice(0,4000),s:(A.s||"").slice(0,4000),wrong,ia:null};
  R.exam=null;log("l",30);log("g");log("e");save("progress");render();scrollTo(0,0);gradeExam(E.n);
}
function finGrade(n){const rec=S.progress.exams[n],t=examTotal(rec.last),first=!(rec.best>=12)&&t>=12;rec.best=Math.max(rec.best??0,t);save("progress");log("o",first?50:0);if(view[0]==="examen"&&+view[1]===n&&!R.exam)render()}
const examTotal=L=>L.p.gv+L.p.ec+L.p.le+(L.ia?num(L.ia.ecriture.note,3)+num(L.ia.oral.note,3):0);
function examResult(c,rec){
  const L=rec.last,t=examTotal(L),ok=t>=12,ia=L.ia,P=[["Grammaire et vocabulaire",L.p.gv,8],["Écoute",L.p.ec,3],["Lecture",L.p.le,3],["Écriture",ia?num(ia.ecriture.note,3):null,3],["Oral",ia?num(ia.oral.note,3):null,3]];
  const nx=LES.find(x=>x.c.n===c.n+1);
  return `<div class="two" style="align-items:center;margin-bottom:26px"><div class="end">${solSVG(!ia?"piensa":ok?"celebra":"piensa")}<p class="note">${fr1(t)}<small>/${ia?20:14}</small></p><h2>${!ia?"Première partie corrigée":ok?"¡Enhorabuena! Chapitre réussi":"Pas encore, mais tu avances"}</h2><p class="soft">Copie du ${dateFr(L.t)}${rec.best>t&&ia?` · meilleure note : ${fr1(rec.best)}/20`:""}</p></div>
  <ul class="parts">${P.map(([n,v,m])=>`<li><span>${n}</span><b>${v==null?"en attente":fr1(v)+"/"+m}</b><div class="bar"><i style="width:${(v||0)/m*100}%"></i></div></li>`).join("")}</ul></div>
  <div id="iax" role="status">${ia?`<div class="tip">${solSVG(ok?"celebra":"feliz")}<p><b>Le bilan.</b> ${rich(String(ia.bilan||""))}</p></div><div class="two"><div><h2>Ton écrit</h2>${L.w?corrHTML(ia.ecriture,3):"<p>Copie vide.</p>"}</div><div><h2>Ton oral</h2>${L.s?corrHTML(ia.oral,3):"<p>Pas de réponse.</p>"}</div></div>`:examSelf(c,L)}</div>
  ${L.wrong.length?`<h2 style="margin-top:34px">Correction des exercices</h2><ul class="review">${L.wrong.map(w=>`<li><p>${esc(w.q)}</p><p>${w.g?`<span class="miss">${esc(w.g)}</span> → `:"Sans réponse → "}<b class="good-t">${esc(w.r)}</b></p>${w.e?`<p class="soft">${esc(w.e)}</p>`:""}</li>`).join("")}</ul>`:""}
  ${ia?`<details><summary>Un exemple de bonne copie écrite</summary><p lang="es" class="prose">${esc(c.model)}</p></details>`:""}
  <p class="row" style="margin-top:24px">${ok&&nx?`<a class="btn" href="${lref(nx.id)}">Chapitre suivant</a>`:""}<button class="btn ${ok?"ghost":""}" data-a="exam:${c.n}">Repasser l'examen</button><a class="btn ghost" href="#atelier-${c.n}">Travailler ma prononciation</a><a class="btn ghost" href="#histoire-${c.n}">Lire l'épisode ${c.n}</a></p>`;
}

/* ---------- Cartes ---------- */
function vCards(){
  const all=Object.keys(S.cards.c).filter(k=>WBY[k]),due=dueCards(),z=R.cards;
  if(z?.list?.length)return flashDraw();
  const chs=CH.filter(c=>LES.some(x=>x.c===c&&x.words.some(w=>S.cards.c[w.k])));
  put(`${cardTabs("cartes")}<section class="band"><h1>Tes cartes</h1><p class="lead">Un mot revient après 1, 3, 7, 30 puis 90 jours : juste avant que tu l'oublies.</p>
  ${all.length?`<ul class="stats"><li><b>${due.length}</b>à revoir aujourd'hui</li><li><b>${all.length}</b>mots appris</li><li><b>${all.filter(k=>S.cards.c[k][0]>=4).length}</b>bien ancrés</li></ul><p class="row">${due.length?`<button class="btn" data-a="cards:due">Réviser ${Math.min(due.length,25)} carte${due.length>1?"s":""}</button>`:`<span class="panel good" style="margin:0">Tout est à jour. Reviens demain, ou entraîne-toi librement.</span>`}<button class="btn ghost" data-a="cards:all">S'entraîner au hasard</button></p>`:`<div class="tip">${solSVG()}<p><b>Ta boîte est vide.</b> Les mots arrivent ici quand tu termines l'étape Vocabulaire ou un quiz.</p></div><p><button class="btn" data-a="firstcards">Commencer avec les mots de la leçon ${nextLesson().id}</button></p>`}</section>
  ${chs.length?`<section class="band pinkb"><h2>Mes mots</h2><label for="find">Chercher un mot, en français ou en espagnol</label><input type="text" id="find" data-find autocomplete="off" style="max-width:480px;display:block;margin:6px 0 16px"><ul class="words" id="found"></ul></section>`:""}`);
  if(chs.length)findWords("");
}
function findWords(q){const b=bare(q),l=Object.keys(S.cards.c).map(k=>WBY[k]).filter(w=>w&&(!b||bare(w.es).includes(b)||bare(w.fr).includes(b)));
  $("#found").innerHTML=l.slice(-40).reverse().map(w=>`<li>${sayBtn(w.es)}<div><b lang="es">${esc(w.es)}</b> : ${esc(w.fr)}<i>${["Nouveau","Vu une fois","Tous les 3 jours","Toutes les semaines","Tous les mois","Acquis"][S.cards.c[w.k][0]]}</i></div></li>`).join("")||"<li>Aucun mot trouvé dans tes cartes.</li>"}
function startCards(kind){const l=kind==="due"?dueCards():Object.keys(S.cards.c).map(k=>WBY[k]).filter(Boolean);
  R.cards={list:pick(l,25).map(w=>({k:w.k,rev:Math.random()<.5})),i:0,back:false,ok:0,free:kind!=="due"};vCards()}
function flashDraw(){
  const z=R.cards;
  if(z.i>=z.list.length){const n=z.list.length;R.cards=null;log("v",Math.min(30,n));put(`<section class="band"><div class="end">${solSVG("celebra")}<h1>Session terminée</h1><p class="lead">${z.ok} carte${z.ok>1?"s":""} connue${z.ok>1?"s":""} du premier coup.</p><p class="row"><a class="btn" href="#hoy">Retour au programme</a><button class="btn ghost" data-a="cards:all">Encore un tour</button></p></div></section>`);return}
  const c=z.list[z.i],w=WBY[c.k],box=S.cards.c[c.k]?.[0]||0,nx=DECKS[Math.min(5,box+1)];
  put(`<section class="band"><div style="max-width:560px;margin:0 auto"><p class="hud"><span>Carte ${z.i+1} sur ${z.list.length}</span><button type="button" class="btn ghost" style="min-height:44px" data-a="cardstop">Arrêter</button></p></div>
  <button type="button" class="flash ${z.back?"back":""}" data-a="flip" aria-label="${z.back?"Carte retournée":"Retourner la carte"}">${z.back?`<span class="bigword" lang="es">${esc(w.es)}</span><p class="lead">${esc(w.fr)}</p>${w.ex!==w.es?`<p lang="es"><i>${esc(w.ex)}</i></p>`:""}`:`<span class="bigword" lang="${c.rev?"fr":"es"}">${esc(c.rev?w.fr:w.es)}</span><p>${c.rev?"Dis-le en espagnol":"Que veut dire ce mot ?"}</p>`}</button>
  ${z.back?`<p class="center">${sayBtn(w.es)} ${w.ex!==w.es?sayBtn(w.ex,"Écouter l'exemple"):""}</p><div class="grades"><button type="button" class="g0" data-a="grade:0">Oublié<small>tout de suite</small></button><button type="button" class="g1" data-a="grade:1">Difficile<small>demain</small></button><button type="button" class="g2" data-a="grade:2">Je savais<small>${nx} jour${nx>1?"s":""}</small></button></div><p class="center soft small kbd" style="margin-top:12px">Au clavier : 1, 2 ou 3</p>`:`<p class="center soft small kbd">Au clavier : Espace pour retourner</p>`}</section>`);
}
function flip(){const z=R.cards;if(z.back)return;z.back=true;flashDraw();say(WBY[z.list[z.i].k].es);$(".g2").focus({preventScroll:true})}
function grade(g){const z=R.cards,c=z.list[z.i],b=S.cards.c[c.k]?.[0]||0;
  if(g===0){S.cards.c[c.k]=[0,day()];if((c.r||0)<2)z.list.push({k:c.k,rev:!c.rev,r:(c.r||0)+1})}
  else if(!z.free||g===1){const nb=c.r?1:g===1?Math.max(1,Math.min(b,2)):Math.min(5,b+1);S.cards.c[c.k]=[nb,addDays(day(),g===1?1:DECKS[nb])]}
  if(g===2&&!c.r)z.ok++;
  z.i++;z.back=false;save("cards");flashDraw();$(".flash")?.focus({preventScroll:true})}

/* ---------- Jeux ---------- */
function vGames(){put(`<section class="band"><h1>À toi de jouer</h1><p class="lead">Les jeux utilisent les mots de tes cartes. Au début, ils piochent dans ton premier chapitre.</p><div class="games">${GAMES.map((g,i)=>`<a href="#jeu-${g.id}" style="background:${g.c}"><div><h2 lang="es">${g.t}</h2><p>${g.d}</p><p><b>${S.progress.games[g.id]!=null?`Record : ${S.progress.games[g.id]}${g.id==="memoria"?" coups":""}`:"Pas encore joué"}</b></p></div>${azulejo(i+1,"#24102f").replace(/<text.*?<\/text>/,"")}</a>`).join("")}</div></section>`)}
function vGame(){const g=GAMES.find(x=>x.id===view[1]);if(!g)return go("#jeux");put(`<section class="band"><p><a href="#jeux">Tous les jeux</a></p><h1 lang="es">${g.t}</h1><p class="lead">${g.d}</p><div id="jeu"><button class="btn" data-a="game:${g.id}">Jouer</button></div></section>`)}

/* Idées de conversation */
const CHIPS=[["Conversation libre","Je veux discuter en espagnol. Choisis un sujet adapté à mon niveau et commence."],["Au café","On joue une scène : je suis cliente dans un café et tu es le serveur. Commence."],["Au restaurant","On joue une scène : je suis cliente dans un restaurant de Séville et tu es le serveur. Commence."],["Au marché","On joue une scène : je fais mes courses au marché et tu es le marchand de fruits. Commence."],["Dans une boutique","On joue une scène : je cherche une tenue dans une boutique et tu es la vendeuse. Commence."],["Invitée à dîner","On joue une scène : je suis invitée à dîner dans une famille espagnole et tu m'accueilles à la porte. Commence."],["Chez le médecin","On joue une scène : j'ai un rendez-vous chez le médecin et tu es le médecin. Commence."],["À l'aéroport","On joue une scène : ma valise est perdue et tu travailles à l'aéroport. Commence."],["Entretien d'embauche","On joue un entretien d'embauche en espagnol, à mon niveau. Tu es la personne qui recrute. Commence."],["Au téléphone","On joue un appel : je téléphone pour prendre un rendez-vous. Tu réponds. Commence."],["Lecture","Écris-moi un petit texte en espagnol à mon niveau, puis pose-moi trois questions de compréhension, une par une."],["Mes erreurs","Fais-moi retravailler mes erreurs récentes avec de petits exercices, un par un."],["Culture","Raconte-moi quelque chose de surprenant sur un pays hispanophone, à mon niveau, puis pose-moi une question."]];

/* ---------- Progrès ---------- */
const SKILLS=[["Défi des 30 premiers jours",["Me présenter sans lire","Décrire ma famille et ma personnalité","Parler de mes études","Décrire une journée habituelle","Comprendre une vidéo de débutant de 3 à 5 minutes"]],
["Niveau A1",["Je peux me présenter pendant une minute","Je connais les articles et les pronoms","Je peux conjuguer les verbes réguliers au présent","Je comprends des dialogues très simples","Je peux lire un petit texte et le comprendre"]],
["Niveau A2",["Je peux raconter ma journée au passé","Je peux parler de mes projets futurs","Je comprends des conversations quotidiennes simples","Je peux écrire un texte de 100 à 150 mots","Je peux tenir une conversation de cinq minutes"]],
["Niveau B1",["Je peux exprimer et expliquer mon opinion","Je peux raconter une expérience en détail","Je comprends l'essentiel d'une vidéo adaptée à mon niveau","Je peux lire des articles simples","Je peux parler dix minutes sur un sujet familier"]],
["Niveau B2",["Je peux défendre mon opinion et argumenter","Je comprends des conversations naturelles sur plusieurs sujets","Je peux lire des articles complexes","Je peux rédiger un texte structuré et argumenté","Je peux participer spontanément à une discussion"]]];
const LINKS=[["Écouter",[["Dreaming Spanish","https://www.dreamingspanish.com/","vidéos par niveau, dès A1"],["Easy Spanish","https://www.youtube.com/@EasySpanish","interviews dans la rue, dès A2"],["Spanish After Hours","https://www.youtube.com/@SpanishAfterHours","vidéos pour apprenants"],["RTVE Play","https://www.rtve.es/play/","radio et émissions, B1 et plus"]]],
["Comprendre et vérifier",[["Language Transfer","https://www.languagetransfer.org/","cours audio gratuit, en anglais"],["ProfeDeELE","https://www.profedeele.es/","leçons par niveau"],["SpanishDict","https://www.spanishdict.com/","dictionnaire et conjugaison"],["WordReference","https://www.wordreference.com/","traductions et nuances"],["RAE","https://www.rae.es/","le dictionnaire de référence"]]],
["Lire et échanger",[["BBC Mundo","https://www.bbc.com/mundo","articles clairs, B1"],["El País","https://elpais.com/","presse, B1+ et B2"],["News in Slow Spanish","https://www.newsinslowspanish.com/","actualité lente, en partie payant"],["Tandem","https://www.tandem.net/","échanges avec des natifs"],["HelloTalk","https://www.hellotalk.com/","échanges avec des natifs"]]]];
function vProgress(){
  const ds=Array.from({length:14},(_,i)=>addDays(day(),i-13)),mx=Math.max(30,...ds.map(d=>S.days.d[d]?.x||0)),er=S.notebook.err,tx=S.notebook.txt;
  put(`<section class="band"><h1>Tes progrès</h1><ul class="stats"><li><b>${streak()}</b>jour${streak()>1?"s":""} de suite</li><li><b>${totalXP()}</b>points</li><li><b>${LES.filter(x=>passed(x.id)).length}</b>${LES.filter(x=>passed(x.id)).length>1?"leçons validées":"leçon validée"}</li><li><b>${CH.filter(c=>S.progress.exams[c.n]?.best>=12).length}</b>examen${CH.filter(c=>S.progress.exams[c.n]?.best>=12).length>1?"s réussis":" réussi"} sur ${CH.length}</li></ul>
  <div class="two"><div><h2>Ces deux dernières semaines</h2><div class="days" role="img" aria-label="Points gagnés par jour sur 14 jours : ${ds.map(d=>S.days.d[d]?.x||0).join(", ")}">${ds.map(d=>`<div title="${dateFr(d)} : ${S.days.d[d]?.x||0} points"><i style="height:${(S.days.d[d]?.x||0)/mx*92}px"></i>${"DLMMJVS"[parseDay(d).getDay()]}</div>`).join("")}</div><p class="soft small">Points gagnés par jour. Le dimanche ne casse pas ta série.</p></div>
  <div><h2>Chemin vers le B2</h2><ul class="parts">${Object.keys(LVN).map(l=>{const a=LES.filter(x=>x.lv===l),n=a.filter(x=>passed(x.id)).length;return `<li><span><b>${l}</b> ${LVN[l]}</span><b>${n}/${a.length}</b><div class="bar"><i style="width:${n/a.length*100}%;background:${COL[l]}"></i></div></li>`}).join("")}<li><span><b>Culture</b> et vie quotidienne</span><b>${kdone()}/${THEMES.length}</b><div class="bar"><i style="width:${kdone()/THEMES.length*100}%;background:var(--ok)"></i></div></li><li><span><b>Histoire</b> à suivre</span><b>${hdone()}/${EPS.length}</b><div class="bar"><i style="width:${hdone()/EPS.length*100}%;background:var(--ok)"></i></div></li></ul></div></div></section>
  <section class="band sunb"><h2>Le bilan de la semaine</h2>${weekHTML()}</section>
  <section class="band"><div class="two"><div><h2>Mon cahier d'erreurs</h2>${errWon()?`<p><b>${errWon()}</b> ${errWon()>1?"fautes vaincues":"faute vaincue"}.</p>`:""}${er.length?`<ul class="review">${er.slice(0,8).map(e=>`<li><p>${esc(e.q)}</p><p><span class="miss">${esc(e.g)}</span> → <b class="good-t">${esc(e.r)}</b></p>${e.w?`<p class="soft small">${esc(e.w)}</p>`:""}</li>`).join("")}</ul><p style="margin-top:16px"><a class="btn" href="#erreurs">Les retravailler</a></p>`:`<p>Tes erreurs de quiz et d'examens s'écriront ici, avec leur correction.</p>`}</div>
  <div><h2>Mes textes</h2>${tx.length?tx.slice(0,8).map(t=>`<details><summary>${t.id[0]==="o"?"Oral":"Écrit"}, ${esc(whereOf(t.id.slice(2)))}, ${dateFr(t.t)}</summary><p lang="es">${esc(t.x)}</p>${corrHTML(t.c,10)}</details>`).join(""):"<p>Tes textes et tes oraux se rangeront ici.</p>"}</div></div></section>
  <section class="band pinkb"><h2>Ce que je sais faire</h2><p>Coche une compétence quand tu la réussis sans aide importante.</p><div class="two">${SKILLS.map(([t,l],i)=>`<div><h3 style="margin-top:0">${t}</h3>${l.map((s,j)=>`<label class="skill"><input type="checkbox" data-skill="${i}-${j}" ${S.progress.skills[i+"-"+j]?"checked":""}>${s}</label>`).join("")}</div>`).join("")}</div></section>
  <section class="band"><h2>Aller plus loin, gratuitement</h2><div class="two">${LINKS.map(([t,l])=>`<div><h3 style="margin-top:0">${t}</h3><ul>${l.map(([n,u,d])=>`<li><a href="${u}">${n}</a> : ${d}</li>`).join("")}</ul></div>`).join("")}</div><p style="margin-top:20px"><a class="btn" href="#appli">Installer, sauvegarder, régler la voix</a> <a class="btn ghost" href="#bienvenue">Changer mes réglages</a></p></section>`);
}

/* ---------- Actions ---------- */
const ACT={
 acc:c=>{const f=lastField?.isConnected?lastField:$("#qa")||$("textarea",app);if(!f)return;const s=f.selectionStart??f.value.length;f.setRangeText(c,s,f.selectionEnd??s,"end");f.focus();f.dispatchEvent(new Event("input",{bubbles:true}))},
 mic:(id,b)=>{const f=$("#"+CSS.escape(id)),base=f.value.trim();if(!rec)b.classList.add("on");stopVoice();listen({onText:t=>{f.value=(base?base+" ":"")+t;f.dispatchEvent(new Event("input",{bubbles:true}))}})},
 echo:(id,b)=>{const [l,j]=id.split(":"),d=LBY[l].dia[j],h=$("#h"+j);if(rec){rec.stop();return}b.classList.add("on");stopVoice();h.textContent="Je t'écoute…";
   listen({auto:true,onText:t=>{h.textContent=t},onEnd:t=>{if(!t){h.textContent="Je n'ai rien entendu. Rapproche-toi du micro et réessaie.";return}const s=similar(d.es,t);h.innerHTML=`${diffWords(d.es,t)} <b>${s>=.85?"¡Perfecto!":s>=.6?"Bien, encore une fois ?":"Réécoute, puis réessaie."}</b>`;log("o",s>=.6?2:1)}})},
 ...SONACT,...MUSACT,...KACT,...PACT,...APACT,
 tick:k=>{const d=S.days.d[day()]||(S.days.d[day()]={x:0,a:{}});d.a||={};if(d.a[k])delete d.a[k];else{d.a[k]=1;if(!d["m"+k]){d["m"+k]=1;d.x+=5}}save("days");const y=scrollY;render();scrollTo(0,y)},
 jump:id=>$("#"+id).scrollIntoView({behavior:"smooth"}),
 sayall:id=>sayLines(LBY[id].words.map(w=>({text:w.es})),.9),
 dia:id=>playDia(id,1),diaslow:id=>playDia(id,.75),
 tr:(_,b)=>{const h=$(".dia").classList.toggle("hidefr");b.textContent=h?"Montrer la traduction":"Cacher la traduction";b.setAttribute("aria-pressed",!h)},
 next:a=>{const [id,step]=a.split(":"),i=STEPS.findIndex(s=>s[0]===step);if(step==="vocabulaire"){const n=addCards(id);if(n)toast(`${n} mots ajoutés à tes cartes.`)}log(STEPS[i][2],mark(id,step)?5:0);go(lref(id,STEPS[i+1][0]))},
 quiz:id=>{R.quiz=makeQuiz(id);quizDraw(id)},
 ans:k=>answer(R.quiz.qs[R.quiz.i].o[k]),
 qput:k=>{(R.quiz.out||=[]).push(+k);quizDraw(R.quiz.id)},qback:n=>{R.quiz.out.splice(n,1);quizDraw(R.quiz.id)},
 qok:()=>{const z=R.quiz,q=z.qs[z.i];answer(z.out.map(k=>q.o[k]).join(" "))},
 qnext:()=>{R.quiz.i++;R.quiz.heard=0;quizDraw(R.quiz.id)},
 peek:(t,b)=>{const o=b.textContent;b.textContent=t;setTimeout(()=>{if(b.isConnected)b.textContent=o},3000)},
 exam:n=>{R.exam=makeExam(+n);go("#examen-"+n);scrollTo(0,0)},
 exquit:()=>{R.exam=null;render();scrollTo(0,0)},
 cards:k=>startCards(k),flip,grade:g=>grade(+g),cardstop:()=>{if(R.cards.i)log("v",Math.min(20,R.cards.i));R.cards=null;vCards()},
 firstcards:()=>{addCards(nextLesson().id);startCards("due")},
 game:id=>startGame(id),memo:i=>memoClick(+i),reloj:relojClick,fput:k=>frasesPut(+k),fback:k=>{if(G.lock)return;G.out=G.out.filter(x=>x!==+k);frasesDraw()},oido:oidoClick,conj:conjClick,key:c=>secretaKey(c)
};
function playDia(id,rate){const x=LBY[id],who=[...new Set(x.dia.map(d=>d.who))];log("e",2);sayLines(x.dia.map(d=>({text:d.es,voice:who.indexOf(d.who)%2?"glassy":"airy"})),rate)}
function fire(el){if(el.dataset.say!=null)return say(el.dataset.say,+el.dataset.rate||1);const a=el.dataset.a,i=a.indexOf(":");ACT[i<0?a:a.slice(0,i)]?.(i<0?"":a.slice(i+1),el)}
document.addEventListener("click",e=>{const el=e.target.closest("[data-say],[data-a]");if(el&&!el.disabled)fire(el)});
document.addEventListener("mousedown",e=>{if(e.target.closest(".acc button"))e.preventDefault()});
document.addEventListener("keydown",e=>{
  if((e.key==="Enter"||e.key===" ")&&e.target.matches("[role=button][data-say]")){e.preventDefault();fire(e.target);return}
  if(view[0]==="cartes"&&R.cards&&!e.target.matches("input")){if(e.key===" "&&!R.cards.back){e.preventDefault();flip()}else if(R.cards.back&&"123".includes(e.key)&&e.key.length===1){e.preventDefault();grade(+e.key-1)}}
  if(G?.id==="secreta"&&/^[a-zñ]$/i.test(e.key)&&!e.ctrlKey&&!e.metaKey&&$(".keys"))secretaKey(e.key.toLowerCase());
});
document.addEventListener("focusin",e=>{if(e.target.matches("input[type=text],textarea"))lastField=e.target});
const words=t=>t.trim()?t.trim().split(/\s+/).length:0;
document.addEventListener("input",e=>{const t=e.target;
  if(t.matches("[data-draft]"))LS.set("draft-"+t.id,t.value);
  if(t.matches("[data-find]"))findWords(t.value);
  if(t.form?.dataset.f==="exam"&&t.name&&R.exam)R.exam.ans[t.name]=t.value;
  const c=t.id&&$(`[data-count="${t.id}"]`);if(c)c.textContent=words(t.value)+" mots";
});
document.addEventListener("change",e=>{const t=e.target;
  if(t.dataset.skill){S.progress.skills[t.dataset.skill]=t.checked?1:0;save("progress")}
});
document.addEventListener("submit",e=>{e.preventDefault();const f=e.target;
  if(f.id==="wf"){const d=new FormData(f);Object.assign(S.profile,{name:$("#w-name").value.trim(),start:+d.get("start"),goal:d.get("goal"),min:+d.get("min"),variant:d.get("variant"),done:1});S.profile.since||=day();save("profile");go("#hoy");scrollTo(0,0)}
  else if(f.dataset.f==="quiz"){const v=$("#qa").value;if(!v.trim()){toast("Écris une réponse, même si tu hésites.");return}answer(v)}
  else if(f.dataset.f==="msong")addSong($("#mt").value,$("#ma").value);
  else if(f.dataset.f==="exam")submitExam();});
$("#stop").addEventListener("click",stopVoice);

/* ---------- Démarrage ---------- */
$("#logo-sol").innerHTML=solSVG();
dic=SR?makeMic():null;
document.body.classList.toggle("nomic",!dic);
if(!hasVoice())document.body.classList.add("novoice");
connect();gLink();instShow();render();
