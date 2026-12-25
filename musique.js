/* Musique et séries : catalogue, fiches (avant, pendant, après), quiz, chansons ajoutées par l'élève. Contenu dans chansons.js.
   Progression : S.progress.musica = {s:{id:{fav,m:humeur,n:notes,q:note,ok}}, own:[fiches ajoutées]} */
const slug=t=>bare(t).replace(/ñ/g,"n").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const parseFiche=(l,x)=>{const [t,a,fr,lv,les,pt,ej,ejfr,w]=l.split("|"),id=slug(t);return {id,t,a,fr,lv,les,pt,ej,ejfr,...x,w:w.split(";").map((p,j)=>{const [es,f]=p.split("=");return mword(id,j,es,f,ej)})}};
function mword(id,j,es,fr,ej){const stem=bare(es).replace(/^(el|la|los|las) /,"").slice(0,5);return {k:`m:${id}:${j}`,es,fr,ex:bare(ej).includes(stem)?ej:es}}
const FICHES=[...DISCOS.flatMap(d=>d.s.split("\n").map(l=>parseFiche(l,{g:d.g,disc:d.t,kind:"song"}))),...SERIES.map(s=>{const f=parseFiche(s.l,{g:"serie",kind:"serie",acc:s.acc,x:s.x,vos:s.vos});f.id="serie-"+f.id;f.w.forEach((w,j)=>{w.k=`m:${f.id}:${j}`});return f})];
const FBY=Object.fromEntries(FICHES.map(f=>[f.id,f]));
const MWORDS=FICHES.flatMap(f=>f.w);
MWORDS.forEach(w=>{WBY[w.k]=w});
const ESW=Object.fromEntries(LES.flatMap(x=>x.words).map(w=>[noArt(bare(w.es)),w]));   /* mots déjà enseignés dans les leçons */
const mus=()=>S.progress.musica||{};
const own=()=>mus().own||[];
const ownWords=()=>own().forEach(f=>[...(f.w||[]),...(f.mw||[])].forEach(w=>{WBY[w.k]=w}));                /* à refaire après chaque chargement de la progression */
const ficheOf=id=>FBY[id]||own().find(f=>f.id===id);
const mrec=id=>mus().s?.[id]||{};
const medit=id=>{const m=(S.progress.musica||={});m.s||={};return m.s[id]||={}};
const yt=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
const cardOf=w=>S.cards.c[w.k]?w:ESW[noArt(bare(w.es))]||w;                                               /* un mot de leçon garde sa carte : pas de doublon */
const MCOL={facil:"#b8440f",violetta:"#7a3aa8",shakira:"#c01059",serie:"#0c7470",own:"#0f6fba"};
const PICKS=["me-gustas-tu","en-mi-mundo","voy-por-ti","estoy-aqui","la-bicicleta","bailando"];
let MF={g:"",lv:"",q:""};

const disco=()=>`<svg class="disco" viewBox="0 0 300 300" aria-hidden="true"><g class="gira"><circle cx="150" cy="150" r="146" fill="#24102f"/>${[132,118,104,90].map(r=>`<circle cx="150" cy="150" r="${r}" fill="none" stroke="#5a3a6b" stroke-width="2"/>`).join("")}<path d="M150 12A138 138 0 0 1 262 70L196 116A56 56 0 0 0 150 92Z" fill="#fff" opacity=".13"/><circle cx="150" cy="150" r="72" fill="#c01059"/></g><g transform="translate(88 88)">${solSVG("celebra").replace("<svg ",'<svg width="124" height="124" ')}</g></svg>`;

/* ---------- Rubrique ---------- */
function vMusic(){
  const tab=["series","videos"].includes(view[1])?view[1]:"canciones",n=FICHES.filter(f=>f.kind==="song").length;
  put(`<section class="mhero band"><div><h1>Musique et séries</h1><p class="lead">Apprends avec ce que tu aimes : ${n} chansons, ${SERIES.length} séries et films, et des vidéos pour comprendre les leçons.</p></div>${disco()}</section>
  <nav class="steps" aria-label="Rubriques">${[["canciones","Chansons"],["series","Séries et films"],["videos","Vidéos de cours"]].map(([k,t])=>`<a href="#musica${k==="canciones"?"":"-"+k}" ${k===tab?'aria-current="page"':""}>${t}</a>`).join("")}</nav>
  <section class="band">${{canciones:mSongs,series:mSeries,videos:mVideos}[tab]()}</section>`);
  if(tab==="canciones")mList();
}
const mrow=f=>{const r=mrec(f.id);return `<li><a href="#fiche-${f.id}"><span class="dot ${r.ok?"ok":""}">${r.ok?ico("ok"):r.fav?ico("jeux"):ico("musica")}</span><span><b lang="es">${esc(f.t)}</b><small>${esc(f.fr||"Ajoutée par toi")}</small><small>${esc(f.a)}</small></span><span class="end soft">${f.lv||""}</span></a></li>`};
const mSongs=()=>`<h2>Par où commencer</h2><ul class="lessons cols">${PICKS.map(id=>mrow(FBY[id])).join("")}</ul>
  <h2 style="margin-top:36px">Toutes les chansons</h2><div class="mfilt"><div><label for="mq">Chercher un titre, un mot ou un personnage</label><input type="text" id="mq" data-mq autocomplete="off" value="${esc(MF.q)}"></div>
  <div class="chips" aria-label="Filtrer">${[["","Tout"],["fav","Mes favorites"],["violetta","Violetta"],["shakira","Shakira"],["facil","Autres artistes"],["own","Mes ajouts"]].map(([k,t])=>`<button type="button" data-a="mfilter:g:${k}" aria-pressed="${MF.g===k}">${t}</button>`).join("")}${["A1","A2","B1"].map(k=>`<button type="button" data-a="mfilter:lv:${k}" aria-pressed="${MF.lv===k}">Niveau ${k}</button>`).join("")}</div></div><div id="mlist"></div>
  <div class="panel sunb" style="margin-top:30px"><h2>Il manque une chanson ?</h2><p>Écris son titre : tu pourras l'écouter, noter ses mots et les mettre dans tes cartes.</p><form data-f="msong" class="madd"><div><label for="mt">Titre</label><input type="text" id="mt" maxlength="90" lang="es" autocomplete="off"></div><div><label for="ma">Artiste ou personnage</label><input type="text" id="ma" maxlength="60" autocomplete="off"></div><button class="btn">Ajouter</button></form></div>`;
function mList(){
  const box=$("#mlist");if(!box)return;const q=bare(MF.q);
  const ok=f=>(!MF.g||(MF.g==="fav"?mrec(f.id).fav:f.g===MF.g))&&(!MF.lv||f.lv===MF.lv)&&(!q||bare([f.t,f.a,f.fr,f.disc].join(" ")).includes(q));
  const groups=[...(own().length?[["Mes ajouts",own()]]:[]),...DISCOS.map(d=>[(d.g==="facil"?"":d.a+" · ")+d.t,FICHES.filter(f=>f.g===d.g&&f.disc===d.t)])].map(([t,l])=>[t,l.filter(ok)]).filter(([,l])=>l.length),tot=groups.reduce((a,[,l])=>a+l.length,0);
  const open=q||MF.lv||["fav","own"].includes(MF.g);
  box.innerHTML=(tot?groups.map(([t,l],i)=>`<details ${open||i===0?"open":""}><summary>${esc(t)} <span class="soft">${l.length}</span></summary><ul class="lessons cols">${l.map(mrow).join("")}</ul></details>`).join(""):`<p>${MF.g==="fav"?"Pas encore de favorite. Ouvre une chanson et touche « Ajouter à mes favorites ».":"Aucune chanson trouvée. Tu peux l'ajouter juste en dessous."}</p>`)
   +(MF.g&&SIN_ESPANOL[MF.g]&&!q?`<p class="soft small" style="margin-top:14px">${SIN_ESPANOL[MF.g]}</p>`:"");
}
const mSeries=()=>`<h2>La bonne méthode, selon ton niveau</h2><ul class="prose"><li><b>A1 :</b> voix en espagnol, sous-titres en français. Une scène de 3 minutes, deux fois.</li><li><b>A2 et B1 :</b> voix et sous-titres en espagnol. Mets en pause et répète une réplique.</li><li><b>B2 :</b> sans sous-titres d'abord, puis avec, pour vérifier.</li></ul>
  <div class="games">${FICHES.filter(f=>f.kind==="serie").map((f,i)=>`<a href="#fiche-${f.id}" style="background:${["#0f6fba","#7a3aa8","#c01059","#b8440f","#0c7470","#a11d1d"][i]}"><div><h2 lang="es">${esc(f.t)}</h2><p>${esc(f.acc)}</p><p><b>À partir de ${f.lv}</b></p></div>${azulejo(i+1,"#24102f").replace(/<text.*?<\/text>/,"")}</a>`).join("")}</div>
  <p class="soft small" style="margin-top:16px">Cherche ces titres sur ta plateforme de streaming, puis vérifie dans les réglages que la voix est bien en espagnol.</p>`;
function mVideos(){const n=nextLesson();
  return `<div class="two"><div><h2>Pour ta leçon en ce moment</h2><p class="lead">${esc(n.l.t)}</p><p><a class="btn" href="${yt("cours espagnol français "+n.l.t+" "+n.l.es)}">Voir des vidéos sur YouTube</a></p><p class="soft small">Le lien ouvre une recherche YouTube. Choisis une vidéo de moins de 10 minutes, puis reviens faire le quiz.</p></div>
  <div><h2>Des chaînes à suivre</h2><ul class="review">${CANALES.map(([t,u,l,d])=>`<li><p><a href="${u}"><b>${t}</b></a> · ${l}</p><p class="soft">${d}</p></li>`).join("")}</ul></div></div>
  <h2 style="margin-top:36px">Une vidéo pour chaque leçon</h2>${CH.map(c=>`<details ${c===n.c?"open":""}><summary><span class="tag" style="background:${COL[c.lv]}">${c.lv}</span> ${esc(c.t)}</summary><ul>${c.lessons.map(l=>`<li><a href="${yt("cours espagnol français "+l.t+" "+l.es)}">${esc(l.t)}</a></li>`).join("")}</ul></details>`).join("")}`}

/* ---------- Fiche ---------- */
const MOODS=["Joyeuse","Triste","Romantique","En colère","Énergique","Rêveuse"];
function vFiche(){
  const id=view.slice(1).join("-"),f=ficheOf(id);if(!f)return go("#musica");
  const r=mrec(id),song=f.kind!=="serie",les=LBY[f.les],inC=(f.w||[]).every(w=>S.cards.c[cardOf(w).k]);
  const head=`<section class="lhead band" style="background:${MCOL[f.g]||MCOL.own}"><a href="#musica${song?"":"-series"}">Musique et séries</a><h1 lang="es">${esc(f.t)}</h1><p class="lead">${esc(f.a)}${f.fr?` · « ${esc(f.fr)} »`:""}${f.lv?` · ${f.lv}`:""}</p></section>`;
  if(!f.w){put(head+`<section class="band"><p class="row"><a class="btn" href="${yt(f.t+" "+f.a)}">Écouter sur YouTube</a><a class="btn ghost" href="https://www.google.com/search?q=${encodeURIComponent("letra "+f.t+" "+f.a)}">Chercher les paroles</a><button class="btn ghost" data-a="mfav:${id}" aria-pressed="${!!r.fav}">${r.fav?"Retirer de mes favorites":"Ajouter à mes favorites"}</button><button class="btn ghost" data-a="mdel:${id}">Retirer</button></p>
   <div class="two"><div><h2>Mes mots de cette chanson</h2>${f.mw?.length?`<ul class="mots">${f.mw.map(w=>`<li>${sayBtn(w[KL])}<div><b lang="es">${esc(w[KL])}</b> <span class="soft">${esc(w.fr)}</span></div></li>`).join("")}</ul>`:"<p>Écris un mot que tu as aimé et son sens : il ira dans tes cartes.</p>"}<div class="madd2"><div><label for="mw1">Le mot</label><input type="text" id="mw1" lang="es" maxlength="50" autocomplete="off"></div><div><label for="mw2">En français</label><input type="text" id="mw2" maxlength="80" autocomplete="off"></div></div><p class="row">${accBar()}<button type="button" class="btn" data-a="mword:${id}">Ajouter à mes cartes</button></p></div>
   <div><h2>Les mots que j'ai reconnus</h2><label for="mnotes">Écoute, puis note ce que tu reconnais</label><textarea id="mnotes" lang="es" spellcheck="false" data-mnotes="${id}">${esc(r.n||"")}</textarea><div id="mknown" role="status">${knownIn(r.n)}</div></div></div></section>`);return}
  put(head+`<section class="band"><p class="row">${song?`<a class="btn" href="${yt(f.t+" "+(f.g==="violetta"?"Violetta":f.a))}">Écouter sur YouTube</a><a class="btn ghost" href="https://www.google.com/search?q=${encodeURIComponent("letra "+f.t+" "+(f.g==="violetta"?"Violetta":f.a))}">Chercher les paroles</a>`:`<a class="btn" href="${yt(f.t+" español escena")}">Voir des extraits</a>`}<button class="btn ghost" data-a="mfav:${id}" aria-pressed="${!!r.fav}">${r.fav?"Retirer de mes favorites":"Ajouter à mes favorites"}</button></p>
  ${f.x?`<p class="lead prose">${esc(f.x)}</p><p><b>Accent :</b> ${esc(f.acc)}</p>`:""}
  <div class="two mfiche"><div><h2>1. Avant ${song?"d'écouter":"de regarder"}</h2><h3 style="margin-top:0">${song?"Ce que le titre t'apprend":"À savoir"}</h3><p>${rich(f.pt)}</p><p>${sayBtn(f.ej)} <b lang="es">${esc(f.ej)}</b><br><span class="soft">${esc(f.ejfr)}</span></p>
   ${f.vos?`<div class="scroll"><table><thead><tr>${f.vos[0].map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${f.vos.slice(1).map(x=>`<tr>${x.map((c,j)=>`<td>${j<2?rich("**"+c+"**"):esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}
   ${les?`<p><a href="${lref(les.id)}">Leçon ${les.id} : ${esc(les.l.t)}</a></p>`:""}</div>
  <div><h2>Les mots du thème</h2><ul class="mots">${f.w.map(w=>`<li>${sayBtn(w.es)}<div><b lang="es">${esc(w.es)}</b> <span class="soft">${esc(w.fr)}</span></div></li>`).join("")}</ul><p style="margin-top:14px">${inC?`<span class="good-t">Ces mots sont dans tes cartes.</span>`:`<button class="btn ghost" data-a="mcards:${id}">Ajouter à mes cartes</button>`}</p></div></div></section>
  <section class="band pinkb"><h2>2. Pendant</h2><div class="two"><div><ol>${(song?["Écoute une fois sans lire. Quelle émotion entends-tu ?","Réécoute et note les mots que tu reconnais, même un seul.","Écoute avec les paroles, puis chante le refrain en imitant les sons."]:["Choisis une scène de 3 à 5 minutes et regarde-la sans pause.","Regarde-la encore et note les mots que tu reconnais.","Rejoue une réplique à voix haute, avec la même émotion."]).map(x=>`<li>${x}</li>`).join("")}</ol>
   <p style="margin-bottom:6px"><b>${song?"Cette chanson est plutôt…":"Cette scène est plutôt…"}</b></p><div class="chips wrap">${MOODS.map((m,i)=>`<button type="button" data-a="mmood:${id}:${i}" aria-pressed="${r.m===i}">${m}</button>`).join("")}</div></div>
   <div><label for="mnotes">Les mots que j'ai reconnus</label><textarea id="mnotes" lang="es" spellcheck="false" data-mnotes="${id}" placeholder="Exemple : corazón, siempre, noche">${esc(r.n||"")}</textarea><div class="row">${micOffBar()}</div><div id="mknown" role="status">${knownIn(r.n)}</div></div></div></section>
  <section class="band"><h2>3. Après</h2><div class="two"><div id="quiz"></div><div><h3 style="margin-top:0">Une phrase t'échappe ?</h3><p>Copie ici une phrase courte que tu n'as pas comprise. Le bouton l'ouvre dans Google Traduction.</p><label for="mline" class="small">La phrase</label><input type="text" id="mline" lang="es" maxlength="220" autocomplete="off"><p class="row" style="margin-top:10px"><button class="btn" data-a="mtrad">Traduire la phrase</button></p></div></div></section>`);
  quizDraw("m:"+id);
}
const micOffBar=()=>accBar();
/* Dans ses notes, les mots qu'elle a déjà vus dans les leçons ou les fiches */
const ALLW=()=>{const o={};for(const w of [...KWORDS,...PLUSW,...MWORDS,...LES.flatMap(x=>x.words)])o[noArt(bare(w.es))]=w;return o};
let allw=null;
function knownIn(t){if(!norm(t||""))return "";allw||=ALLW();
  const parts=bare(t).split(" "),got=[...new Map(parts.map(p=>allw[p]).filter(Boolean).map(w=>[w.es,w])).values()];
  return got.length?`<p><b class="good-t">${got.length>1?`Tu connais déjà ces ${got.length} mots`:"Tu connais déjà ce mot"} :</b> ${got.map(w=>`<b class="es" lang="es" role="button" tabindex="0" data-say="${esc(w.es)}">${esc(w.es)}</b> (${esc(w.fr)})`).join(", ")}</p>`:""}

/* ---------- Quiz de la fiche (même moteur que les leçons) ---------- */
function makeMusQuiz(id){
  const f=ficheOf(id),same=FICHES.filter(x=>x.id!==id&&x.fr&&x.fr!==f.fr&&(f.kind==="serie")===(x.kind==="serie")),w=shuffle(f.w),t=w.find(typable)||w[0],o=w.filter(x=>x!==t);
  const qs=[f.kind==="serie"?null:{t:"m",q:`Que veut dire le titre « ${f.t} » ?`,a:f.fr,o:shuffle([f.fr,...pick([...new Set(same.map(x=>x.fr))],3)]),e:f.pt.replace(/\*\*/g,"")},
   vocM(o[0],false,MWORDS),vocM(o[1%o.length],true,MWORDS),...(o[2]?[vocM(o[2],false,MWORDS)]:[]),vocT(t),{t:"o",q:f.ejfr,a:f.ej,o:shuffle(f.ej.split(" "))},{t:"d",q:"Écris la phrase que tu entends.",a:f.ej,e:f.ejfr}].filter(Boolean);
  if(hasVoice())qs.splice(qs.length-2,1);else qs.pop();
  return {id:"m:"+id,i:0,ans:[],qs};
}
const musQuizIntro=id=>{const r=mrec(id);return `<h3 style="margin-top:0">Mini-quiz</h3><p>Quelques questions sur le titre, les mots et la phrase d'exemple.</p>${r.q!=null?`<p>Ton meilleur score : <b>${fr1(r.q)}/20</b></p>`:""}<button class="btn" data-a="mquiz:${id}">${r.q!=null?"Refaire le quiz":"Commencer le quiz"}</button>`};
function musQuizEnd(z,box){
  const id=z.id.slice(2),good=z.qs.filter((q,k)=>judge(q,z.ans[k]).ok).length,n=Math.round(good/z.qs.length*40)/2,ok=n>=12;
  if(!z.saved){z.saved=1;const r=medit(id),first=ok&&!r.ok;if(ok)r.ok=1;r.q=Math.max(r.q??0,n);save("progress");log("e",5+good+(first?10:0))}
  const bad=z.qs.map((q,i)=>[q,z.ans[i]]).filter(([q,a])=>!judge(q,a).ok);
  box.innerHTML=`<div class="end">${solSVG(ok?"celebra":"piensa")}<p class="note">${fr1(n)}<small>/20</small></p><h2>${ok?"¡Muy bien!":"Encore un essai ?"}</h2><p class="row"><button class="btn ghost" data-a="mquiz:${id}">Refaire le quiz</button><a class="btn" href="#musica${ficheOf(id)?.kind==="serie"?"-series":""}">${ficheOf(id)?.kind==="serie"?"Autres séries":"Autres chansons"}</a></p></div>${bad.length?`<ul class="review">${bad.map(([q])=>`<li><p>${esc(q.q)}</p><p><b class="good-t">${esc(right(q))}</b></p></li>`).join("")}</ul>`:""}`;
}
/* ---------- Actions ---------- */
const MUSACT={
 mfilter:a=>{const [k,v]=a.split(":");MF[k]=MF[k]===v&&k==="lv"?"":v;$$("[data-a^='mfilter:']").forEach(b=>{const [,k2,v2]=b.dataset.a.split(":");b.setAttribute("aria-pressed",MF[k2]===v2)});mList()},
 mfav:(id,b)=>{const r=medit(id);r.fav=r.fav?0:1;save("progress");b.setAttribute("aria-pressed",!!r.fav);b.textContent=r.fav?"Retirer de mes favorites":"Ajouter à mes favorites"},
 mmood:(a,b)=>{const [id,i]=a.split(":"),r=medit(id);r.m=+i;save("progress");log("e",r.lm?0:3);r.lm=1;$$("[data-a^='mmood:']").forEach(x=>x.setAttribute("aria-pressed",x===b));toast("Noté. Maintenant, réécoute et attrape quelques mots.")},
 mcards:(id,b)=>{let n=0;ficheOf(id).w.forEach(w=>{const c=cardOf(w);if(!S.cards.c[c.k]){S.cards.c[c.k]=[0,day()];n++}});save("cards");log("v",3);b.outerHTML=`<span class="good-t">${n?`${n} mot${n>1?"s ajoutés":" ajouté"} à tes cartes.`:"Tu les avais déjà."}</span>`},
 mquiz:id=>{R.quiz=makeMusQuiz(id);quizDraw("m:"+id)},
 mdel:id=>{const m=S.progress.musica;m.own=m.own.filter(f=>f.id!==id);save("progress");go("#musica")}
};
function addSong(t,a){
  t=t.trim();if(!t){toast("Écris le titre de la chanson.");return}
  const s=slug(t);if(!s){toast("Écris le titre avec des lettres.");return}
  if(FBY[s]&&(!a.trim()||bare(FBY[s].a).includes(bare(a))||FBY[s].g===bare(a))){toast("Elle est déjà dans la liste.");go("#fiche-"+s);return}
  const id="mia-"+s,m=(S.progress.musica||={});m.own||=[];
  if(!m.own.some(f=>f.id===id)){m.own.unshift({id,t,a:a.trim()||"Artiste non précisé",g:"own",kind:"song"});save("progress")}
  go("#fiche-"+id)}
document.addEventListener("input",e=>{const t=e.target;
  if(t.matches("[data-mq]")){MF.q=t.value;mList()}
  if(t.matches("[data-mnotes]")){const r=medit(t.dataset.mnotes);if(!r.n&&t.value.trim())log("e",5);r.n=t.value.slice(0,1500);save("progress");$("#mknown").innerHTML=knownIn(r.n)}});
