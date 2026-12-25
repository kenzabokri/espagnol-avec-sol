/* S'entraîner : Mes erreurs, l'histoire à suivre (histoires.js), Écouter sans lire, 10 minutes.
   Fichier identique dans les deux applis ; ce qui change selon la langue est dans PL.
   Progression : S.progress.rev = {clé d'erreur:{n:réussites, d:prochain jour, ok}}, S.progress.hist = {h_1:{s,q,ok}},
   S.progress.ecoute = {"a_1.2":{q,ok}, "d_3":{q,ok}}.
   Quiz : e_ erreurs, h_ épisode, a_ dialogue écouté, d_ dictées, t_ dix minutes. */
const PL={
 es:{hello:"¡Hola!",svg:`<path d="M0 0h340v230H0z" fill="#1c1440"/><circle cx="256" cy="64" r="38" fill="#ffe9a8"/><circle cx="270" cy="54" r="32" fill="#1c1440"/><path d="M0 160q28-14 56 0t56 0 56 0 56 0 56 0 60 0v70H0z" fill="#174a86"/><path d="M0 182q28-14 56 0t56 0 56 0 56 0 56 0 60 0v48H0z" fill="#0f6fba"/><g transform="translate(92 48) rotate(-9)"><path d="M6 6h104a8 8 0 0 1 8 8v124a8 8 0 0 1-8 8H6z" fill="#fff4d6"/><path d="M0 0h104a8 8 0 0 1 8 8v124a8 8 0 0 1-8 8H0z" fill="#2f63d8"/><path d="M0 0h16v140H0z" fill="#1f449c"/><path d="M34 34h58v26H34z" fill="#fff4d6"/><path d="M42 47q6-9 11 0t11 0 11 0 9 0" fill="none" stroke="#24102f" stroke-width="3" stroke-linecap="round"/><path d="M70 82v30a8 6 0 1 1-6-6V88l24-6v26a8 6 0 1 1-6-6V84z" fill="#ffc72e"/></g><g fill="#fff"><circle cx="40" cy="38" r="2.500"/><circle cx="312" cy="112" r="2.500"/><circle cx="210" cy="28" r="2"/><circle cx="66" cy="96" r="2"/></g>`},
 tr:{hello:"Merhaba!",svg:`<path d="M0 0h340v230H0z" fill="#06363f"/><circle cx="270" cy="56" r="28" fill="#ffc94d"/><path d="M0 132l40-22 46 18 50-30 60 34 52-20 92 24v30H0z" fill="#0d5a66"/><path d="M0 156q28-12 56 0t56 0 56 0 56 0 56 0 60 0v74H0z" fill="#0b6570"/><g transform="translate(206 124)"><path d="M0 26h104l-12 20H12z" fill="#c4302b"/><path d="M14 10h76v16H14z" fill="#fff"/><path d="M28 0h40v10H28z" fill="#fff"/><path d="M44-16h14V0H44z" fill="#ffc94d"/><path d="M22 14h8v7h-8zM38 14h8v7h-8zM54 14h8v7h-8zM70 14h8v7h-8z" fill="#0b6570"/></g><path d="M0 184q28-12 56 0t56 0 56 0 56 0 56 0 60 0v46H0z" fill="#0a4f5a"/><g transform="translate(64 40) rotate(28)" fill="#4fb6e8"><path d="M40 0a34 34 0 1 1-1 0zm0 18a16 16 0 1 0 1 0z" fill-rule="evenodd"/><path d="M33 66h14v82H33zM47 118h22v12H47zM47 136h16v12H47z"/></g><g fill="#fff"><circle cx="30" cy="30" r="2.500"/><circle cx="196" cy="34" r="2.500"/><circle cx="150" cy="70" r="2"/></g>`}}[KL];
const PSVG=`<svg viewBox="0 0 340 230" aria-hidden="true" class="cover">${PL.svg}</svg>`;
const wc=s=>s.trim().split(/\s+/).length;
const plur=(n,s)=>n>1?s+"s":s;
const store=(k,id)=>((S.progress[k]||={})[id]||={});

/* ---------- Histoire : lecture du texte source, rangée dans LBY comme une leçon ---------- */
const EPS=[];
{ let c=null;
  for(const l of (window.HIST_TXT||"").split("\n")){
    if(!l.trim())continue;
    const p=l.slice(1).split("|");
    if(l[0]==="#"){c={n:+p[0],id:"h_"+p[0],lines:[],q:[],v:[],next:"",wr:""};c[KL]=p[1];c.t=nb(p[2]);EPS.push(c)}
    else if(l[0]==="?")c.q.push(["m",p[0],p[1],p.slice(2),""]);
    else if(l[0]==="*")c.v.push(l.slice(1));
    else if(l[0]===">")c.next=l.slice(1);
    else if(l[0]==="!")c.wr=l.slice(1);
    else{const [a,fr]=l.split("|"),i=a.indexOf(": ");c.lines.push({who:a.slice(0,i),[KL]:a.slice(i+2),fr})}
  }
  EPS.forEach(e=>{const ch=CH[e.n-1];e.lv=ch.lv;
    LBY[e.id]={id:e.id,c:{n:0,t:e.t},lv:e.lv,dia:e.lines,
      words:e.v.map((l,j)=>parseW(l,`h:${e.n}:${j}`,e.n+".1")),
      l:{t:e.t,[KL]:e[KL],q:e.q,wr:e.wr,sp:e.wr,g:`Épisode ${e.n} de l'histoire « ${HIST[KL]||HIST.t} » (${HIST.p})\n`+e.lines.map(d=>(d.who==="N"?"":d.who+" : ")+d[KL]).join("\n")}};
    LBY[e.id].words.forEach(w=>{WBY[w.k]=w})});
}
const hrec=n=>S.progress.hist?.["h_"+n]||{};
const nextEp=()=>EPS.find(e=>!hrec(e.n).ok)||EPS[EPS.length-1];
const hdone=()=>EPS.filter(e=>hrec(e.n).ok).length;
const epLink=n=>`<li><a href="#histoire-${n}"><span class="dot ${hrec(n).ok?"ok":""}">${ico(hrec(n).ok?"ok":"cours")}</span><span><b>L'histoire, épisode ${n}</b><small lang="${KL}">${esc(EPS[n-1][KL])}</small></span>${hrec(n).q!=null?`<span class="end">${fr1(hrec(n).q)}/20</span>`:""}</a></li>`;

function vStories(){
  const nx=nextEp(),d=hdone();
  put(`${courseTabs("histoires")}<section class="shero band"><div><h1><span lang="${KL}">${esc(HIST.t)}</span></h1><p class="lead">${esc(HIST.p)}</p><p class="row"><a class="btn sun" href="#histoire-${nx.n}">${d?(d===EPS.length?"Relire la fin":`Continuer : épisode ${nx.n}`):"Commencer l'épisode 1"}</a></p></div>${PSVG}</section>
  <section class="band"><div class="two" style="margin-bottom:34px"><div><h2>Une histoire, 16 épisodes</h2><p>Un épisode par chapitre, écrit avec la grammaire et les mots que tu viens d'apprendre. Écoute, lis, réponds aux questions, puis imagine la suite.</p><p class="soft">${d?`${d} ${plur(d,"épisode")} sur ${EPS.length}.`:"Pour garder le suspense, lis les épisodes dans l'ordre."}</p></div>
  <div><h2>Les personnages</h2><ul class="who">${HIST.who.map(([n,r])=>`<li><b>${esc(n)}</b> : ${esc(r)}</li>`).join("")}</ul></div></div>
  <ol class="eps">${EPS.map(e=>{const r=hrec(e.n);return `<li><a href="#histoire-${e.n}" class="${e===nx?"now":""}"><b class="num" style="background:${COL[e.lv]}">${r.ok?ico("ok"):e.n}</b><span><b lang="${KL}">${esc(e[KL])}</b><small>${esc(e.t)} · ${e.lv}${r.q!=null?` · ${fr1(r.q)}/20`:""}</small></span></a></li>`}).join("")}</ol></section>`);
}
function vStory(){
  const e=EPS[+view[1]-1];if(!e)return go("#histoires");
  const x=LBY[e.id],r=hrec(e.n),nx=EPS[e.n],pv=EPS[e.n-2],cast=[...new Set(e.lines.map(d=>d.who).filter(w=>w!=="N"))];
  put(`<section class="lhead band" style="background:${COL[e.lv]}"><a href="#histoires" lang="${KL}">${esc(HIST.t)}</a><h1 lang="${KL}">${esc(e[KL])}</h1><p class="lead">Épisode ${e.n} : ${esc(e.t)} · ${e.lv}${r.q!=null?` · ${fr1(r.q)}/20`:""}</p></section>
  <section class="band">${pv?`<p class="soft prose"><b>Précédemment.</b> ${esc(pv.next)}</p>`:""}
  <p class="row"><button type="button" class="btn voz" data-a="hplay:${e.n}:1">${ico("son")} Écouter l'épisode</button><button type="button" class="btn ghost voz" data-a="hplay:${e.n}:.75">Plus lentement</button><button type="button" class="btn ghost" data-a="htr" aria-pressed="false">Montrer la traduction</button><a class="btn ghost voz" href="#ecoute-a-${e.id}">Écouter sans lire</a></p>
  <ol class="hist hidefr" id="hist">${e.lines.map((d,j)=>`<li class="${d.who==="N"?"n":"c"+cast.indexOf(d.who)%4}" id="hl${j}">${sayBtn(d[KL])}<p>${d.who==="N"?"":`<b>${esc(d.who)}</b>`}<span lang="${KL}">${esc(d[KL])}</span><span class="tr">${esc(d.fr)}</span></p></li>`).join("")}</ol>
  <p class="panel sunb prose"><b>${nx?"À suivre…":"Fin."}</b> ${esc(e.next)}</p></section>
  <section class="band pinkb"><h2>Les mots de l'épisode</h2>${wordList(x.words)}<p>${addBtn(e.id,x.words)}</p></section>
  <section class="band"><div id="quiz"></div></section>
  <section class="band sunb"><h2>${nx?"Imagine la suite":"À toi d'écrire"}</h2>${prod(e.id,"l",e.wr,"Écris sans traducteur, puis relis avec l'aide de l'appli.")}</section>
  <section class="band"><p class="row" style="justify-content:space-between">${pv?`<a href="#histoire-${pv.n}">Épisode précédent</a>`:"<span></span>"}${nx?`<a class="btn" href="#histoire-${nx.n}">Épisode suivant ${ico("go")}</a>`:`<a class="btn" href="#histoires">Tous les épisodes</a>`}</p></section>`);
  quizDraw(e.id);
}
const VOX=["airy","glassy","buttery","rounded"];
async function playStory(n,rate){
  const e=EPS[n-1],who=[...new Set(e.lines.map(d=>d.who))],mark1=j=>{$$("#hist .on").forEach(l=>l.classList.remove("on"));const l=$("#hl"+j);if(l){l.classList.add("on");const b=l.getBoundingClientRect();if(b.top<120||b.bottom>innerHeight-110)l.scrollIntoView({behavior:"smooth",block:"center"})}};
  log("e",3);
  await sayLines(e.lines.map(d=>({text:d[KL],voice:VOX[who.indexOf(d.who)%4]})),rate,mark1);
  $$("#hist .on").forEach(l=>l.classList.remove("on"));
}

/* ---------- Écouter sans lire ---------- */
const erec=id=>S.progress.ecoute?.[id]||{};
const dLen=lv=>({A1:8,A2:10,B1:12,"B1+":14,B2:15})[lv]||10;
const seenQ=x=>({...x,c:1});                       /* c : question de compréhension, elle ne va pas dans le cahier d'erreurs */
function makeListen(id){
  const x=LBY[id.slice(2)],L=x.dia.filter(d=>wc(d[KL])<=18),frs=x.dia.map(d=>d.fr);
  const others=shuffle((x.id[0]==="h"?EPS.map(e=>LBY[e.id]):LES.filter(y=>y.lv===x.lv)).filter(y=>y!==x).flatMap(y=>y.dia.map(d=>d.fr))).filter(f=>!frs.includes(f));
  const opt=(a,pool)=>shuffle([a,...[...new Set(pool)].filter(f=>f!==a).slice(0,3)]),qs=[],l=shuffle(L);
  qs.push(seenQ({t:"m",q:"Laquelle de ces phrases as-tu entendue dans le dialogue ?",a:l[0].fr,o:opt(l[0].fr,others),e:l[0][KL]}));
  l.slice(1,3).forEach(d=>qs.push(seenQ({t:"m",au:d[KL],q:"Que veut dire cette phrase ?",a:d.fr,o:opt(d.fr,shuffle(frs)),e:d[KL]})));
  const p=shuffle(x.dia.map((d,i)=>i).filter(i=>x.dia[i+1]&&x.dia[i+1].who!==x.dia[i].who))[0];
  if(p!=null)qs.push(seenQ({t:"m",au:x.dia[p][KL],q:"Que vient-il juste après cette phrase ?",a:frs[p+1],o:opt(frs[p+1],shuffle(frs.filter((_,i)=>i!==p))),e:x.dia[p+1][KL]}));
  const gaps=l.slice(3).concat(l.slice(0,3)).map(d=>{const w=d[KL].split(" "),i=shuffle(w.map((_,i)=>i)).find(i=>/^[\p{L}]{3,12}[.,!?…]?$/u.test(w[i])&&(i||w.length===1));if(i==null)return null;
    const a=w[i].replace(/[^\p{L}]/gu,"");return {t:"f",au:d[KL],q:"Complète : "+w.map((y,k)=>k===i?y.replace(a,"___"):y).join(" "),a,h:"",e:d.fr}}).filter(Boolean).slice(0,2);
  return {id,i:0,ans:[],rate:.8,qs:[...qs,...gaps]};
}
function makeDict(id){
  const n=+id.slice(2),mx=dLen(CH[n-1].lv),l=LES.filter(x=>x.c.n===n).flatMap(x=>x.dia).filter(d=>wc(d[KL])>=2&&wc(d[KL])<=mx);
  return {id,i:0,ans:[],rate:erec(id).ok?1:.7,qs:pick(l,6).sort((a,b)=>a[KL].length-b[KL].length).map(d=>({t:"d",q:"Écris la phrase que tu entends.",a:d[KL],e:d.fr}))};
}
const lisName=id=>{const x=LBY[id];return x.id[0]==="h"?`Épisode ${id.slice(2)} : ${x.l.t}`:x.l.t};
function vListen(){
  if(view[1]==="d"&&CH[+view[2]-1])return vDict(+view[2]);
  if(view[1]==="a"&&LBY[view[2]]?.dia)return vBlind(view[2]);
  const nl=nextLesson(),okN=Object.values(S.progress.ecoute||{}).filter(r=>r.ok).length;
  const chip=id=>`<a class="lchip ${erec("a_"+id).ok?"ok":""}" href="#ecoute-a-${id}">${erec("a_"+id).ok?ico("ok"):""}${esc(lisName(id))}</a>`;
  put(`${courseTabs("ecoute")}<section class="band"><h1>Écouter sans lire</h1><p class="lead">Ton oreille travaille seule : d'abord lentement, puis à vitesse normale. Le texte apparaît seulement à la fin.</p>
  <div class="tip ifnovoice">${KSVG("piensa")}<p>La voix n'est pas disponible dans ce navigateur. Essaie avec Chrome ou Edge.</p></div>
  <p class="row"><a class="btn" href="#ecoute-a-${nl.id}">Le dialogue de ma leçon</a><a class="btn ghost" href="#ecoute-d-${nl.c.n}">La dictée de mon chapitre</a></p>${okN?`<p class="soft">${okN} ${plur(okN,"écoute")} ${okN>1?"réussies":"réussie"}.</p>`:""}
  ${CH.map(c=>`<article class="lch"><div><h3><span class="tag" style="background:${COL[c.lv]}">${c.lv}</span> ${c.n}. ${esc(c.t)}</h3><a class="btn ghost" href="#ecoute-d-${c.n}">${erec("d_"+c.n).ok?ico("ok"):ico("son")} Dictée${erec("d_"+c.n).q!=null?` · ${fr1(erec("d_"+c.n).q)}/20`:""}</a></div><p class="lchips">${LES.filter(x=>x.c===c).map(x=>chip(x.id)).join("")}${chip("h_"+c.n)}</p></article>`).join("")}
  <article class="lch"><div><h3>Scènes de la vie quotidienne</h3></div><p class="lchips">${THEMES.map(t=>chip(t.kid)).join("")}</p></article></section>`);
}
function vDict(n){
  const c=CH[n-1];
  put(`<section class="lhead band" style="background:${COL[c.lv]}"><a href="#ecoute">Écouter sans lire</a><h1>Dictée du chapitre ${n}</h1><p class="lead">${esc(c.t)} · ${c.lv}</p></section><section class="band"><div id="quiz"></div></section>`);
  quizDraw("d_"+n);
}
function vBlind(id){
  const x=LBY[id],back=id[0]==="h"?`#histoire-${id.slice(2)}`:lref(id,"dialogue");
  put(`<section class="lhead band" style="background:${COL[x.lv]}"><a href="#ecoute">Écouter sans lire</a><h1>${esc(lisName(id))}</h1><p class="lead"><span lang="${KL}">${esc(x.l[KL])}</span> · ${x.lv}</p></section>
  <section class="band"><h2>1. Écoute, sans le texte</h2><p>Combien de personnes parlent ? Quels mots reconnais-tu ? Ne cherche pas à tout comprendre.</p><p class="row voz"><button type="button" class="btn" data-a="blind:${id}:.75">${ico("lent")} D'abord lentement</button><button type="button" class="btn ghost" data-a="blind:${id}:1">${ico("son")} Puis vitesse normale</button></p><p class="ifnovoice soft">La voix n'est pas disponible dans ce navigateur : essaie avec Chrome ou Edge.</p></section>
  <section class="band pinkb"><h2>2. Qu'as-tu compris ?</h2><div id="quiz"></div></section>
  <section class="band"><h2>3. Vérifie avec le texte</h2><details><summary>Voir le texte et la traduction</summary><ul class="dia" style="margin-top:16px">${dia(x,d=>`<span class="tr">${esc(d.fr)}</span>`)}</ul></details><p style="margin-top:18px"><a href="${back}">${id[0]==="h"?"Ouvrir l'épisode":id[0]==="k"?"Ouvrir le thème":"Ouvrir la leçon"}</a></p></section>`);
  quizDraw("a_"+id);
}
const listenEnd=(z,box)=>{const n=xNote(z),ok=n>=12;
  if(!z.saved){z.saved=1;const r=store("ecoute",z.id),first=ok&&!r.ok;if(ok)r.ok=1;r.q=Math.max(r.q??0,n);save("progress");log("e",8+Math.round(n/2)+(first?10:0))}
  const d=z.id[0]==="d";
  xEnd(z,box,ok,n,ok?(d&&z.rate<1?"Bravo. La prochaine fois, la dictée commencera à vitesse normale.":d?"Dictée réussie à vitesse normale !":"Tu as compris sans lire. Regarde maintenant le texte pour vérifier les détails."):"Réécoute lentement, puis retente. L'oreille s'habitue vite.",`<a class="btn ${ok?"":"ghost"}" href="#ecoute">Autres écoutes</a>`)};

/* ---------- Mes erreurs ---------- */
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
const errKey=e=>hash(norm(e.q)+"|"+norm(e.r));
const FREE=e=>e.q==="Dans ton texte"||e.s==="appel"||!e.q;     /* faute dans un texte (ou un ancien appel) : pas de question d'origine */
let QIDX=null,RDQ=null;
const qIndex=()=>{if(QIDX)return QIDX;QIDX=new Map();RDQ=new Set([...CH.flatMap(c=>c.read.q.map(q=>q[0])),...EPS.flatMap(e=>e.q.map(q=>q[1]))]);
  [...LES,...THEMES.map(t=>LBY[t.kid])].forEach(x=>x.l.q.forEach(q=>{const k=(q[0]==="o"?q[1]:q[1])+"|"+(q[0]==="o"?q[1]:[].concat(q[2])[0]);QIDX.set(k,[q,x.id])}));return QIDX};
/* Une fiche par faute, la plus récente d'abord ; les fautes corrigées depuis la dernière réussite reviennent (voir noteErr) */
function errList(){
  qIndex();const m=new Map();
  for(const e of S.notebook.err){if(!e.r||RDQ.has(e.q)&&e.q!==e.r||norm(e.g)===norm(e.r)&&FREE(e))continue;const k=errKey(e);if(m.has(k))m.get(k).c++;else m.set(k,{k,e,c:1,r:S.progress.rev?.[k]||{n:0}})}
  return [...m.values()];
}
const errDue=()=>errList().filter(x=>!x.r.ok&&(x.r.d||"")<=day()).sort((a,b)=>b.c-a.c||(a.r.n-b.r.n));
const errWon=()=>Object.values(S.progress.rev||{}).filter(r=>r.ok).length;
const srcLes=e=>{const o=qIndex().get(e.q+"|"+e.r);if(o)return o[1];const s=String(e.s||"").replace(/^(p_|a_)/,"");return LBY[s]?s:null};
const wordOf=e=>{const m=e.q.match(/«\s*(.+?)\s*»/)?.[1];if(!m||!/Que veut dire|Comment dit-on|en (turc|espagnol) :/.test(e.q))return null;return Object.values(WBY).find(w=>/Que veut dire/.test(e.q)?w[KL]===m&&w.fr===e.r:w.fr===m&&w[KL]===e.r)};
function retryQ({k,e,r}){
  const o=qIndex().get(e.q+"|"+e.r),w=!FREE(e)&&wordOf(e),n=wc(e.r),bad=e.g&&e.g!=="—"&&norm(e.g)!==norm(e.r)?e.g:null,more=x=>({e:e.w,...x,x:k});
  if(o)return more(mk(o[0]));
  if(w){const pool=LES.filter(x=>x.lv===(LBY[w.les]?.lv||"A1")).flatMap(x=>x.words);return more(r.n&&typable(w)?vocT(w):vocM(w,!!r.n||Math.random()<.5,pool))}
  if(/^Complète : /.test(e.q))return more({t:"f",au:e.q.slice(11).replace("___",e.r),q:e.q,a:e.r,h:""});
  if(norm(e.q)===norm(e.r)&&(n<3||n>10))return more({t:"d",q:"Écris la phrase que tu entends.",a:e.r});
  if(n>=3&&n<=10)return more({t:"o",q:FREE(e)?(bad?`la phrase juste (tu avais dit « ${e.g} »)`:"la phrase juste"):e.w||"la phrase que tu avais entendue",a:e.r,o:shuffle(e.r.split(" ")),e:FREE(e)?e.w:""});
  if(n<3)return more({t:"f",q:FREE(e)?`Corrige : « ${e.g} »`:e.q,a:e.r,h:FREE(e)?"écris la forme juste":""});
  return bad?more({t:"m",q:FREE(e)?"Quelle phrase est correcte ?":e.q,a:e.r,o:shuffle([e.r,bad])}):more({t:"d",q:"Écris la phrase que tu entends.",a:e.r});
}
/* Une autre question de la même leçon, sur le même point */
function sisterQ({k,e}){const id=srcLes(e),l=id&&LBY[id].l.q.filter(q=>(q[1]!==e.q)&&!RDQ.has(q[1]));return l?.length?{...mk(pick(l,1)[0]),x:k}:null}
function makeErr(){
  const l=errDue().slice(0,4),z={id:"e_1",i:0,ans:[],qs:l.map(retryQ),keys:l.map(x=>x.k)};
  for(const x of l){const a=sisterQ(x),b=[1,2,3,4].map(()=>sisterQ(x)).find(q=>q&&q.q!==a?.q);z.qs.push(...[a,b].filter(Boolean))}
  return z;
}
/* Trois réussites, de plus en plus espacées, et la faute est vaincue */
function grow(k,ok){const r=store("rev",k);if(!ok){r.n=0;r.d=day();delete r.ok;return r}r.n=(r.n||0)+1;if(r.n>=3){r.ok=1;delete r.d}else r.d=addDays(day(),r.n===1?1:4);return r}
const dots=r=>`<span class="dots" role="img" aria-label="${r.ok?3:r.n||0} réussite${(r.n||0)>1?"s":""} sur 3">${[0,1,2].map(i=>`<i class="${r.ok||i<(r.n||0)?"on":""}"></i>`).join("")}</span>`;
function errEnd(z,box){
  const res=z.keys.map(k=>{const q=z.qs.map((q,i)=>[q,z.ans[i]]).filter(([q])=>q.x===k);return [k,q.length>0&&q.every(([q,a])=>judge(q,a).ok)]});
  if(!z.saved){z.saved=1;res.forEach(([k,ok])=>grow(k,ok));save("progress");log("g",10+res.filter(r=>r[1]).length*4)}
  const all=new Map(errList().map(x=>[x.k,x])),good=res.filter(r=>r[1]).length,left=errDue().length;
  box.innerHTML=`<div class="end">${KSVG(good?"celebra":"piensa")}<h2>${good===res.length?"Tout est juste !":good?`${good} ${plur(good,"faute")} sur ${res.length} en progrès`:"Ces fautes résistent encore"}</h2><p>Une faute est vaincue après trois réussites, des jours différents.</p><p class="row">${left?`<button type="button" class="btn" data-a="estart">Encore 5 minutes</button>`:`<a class="btn" href="#${NAV[0][0]}">Retour au programme</a>`}<a class="btn ghost" href="#erreurs" data-a="eback">Mes erreurs</a></p></div>
  <ul class="review" style="margin-inline:auto">${res.map(([k,ok])=>{const x=all.get(k);if(!x)return "";const r=S.progress.rev[k];return `<li class="erow"><div><p><b lang="${KL}">${esc(x.e.r)}</b></p><p class="soft small">${r.ok?"Vaincue !":ok?`Revient ${r.n===1?"demain":"dans 4 jours"} avec d'autres questions.`:"À refaire : relis l'explication d'abord."}</p></div>${dots(r)}</li>`}).join("")}</ul>`;
}
const cardTabs=cur=>`<nav class="steps" aria-label="Rubriques des cartes">${[["cartes","Mes mots"],["erreurs","Mes erreurs"]].map(([h,t])=>`<a href="#${h}" ${h===cur?'aria-current="page"':""}>${t}</a>`).join("")}</nav>`;
function vErrors(){
  const all=errList(),due=errDue(),won=errWon(),later=all.filter(x=>!x.r.ok&&(x.r.d||"")>day()),z=R.quiz?.id==="e_1";
  const row=x=>{const id=srcLes(x.e);return `<li class="erow"><div>${FREE(x.e)||x.e.q===x.e.r?"":`<p>${esc(x.e.q)}</p>`}<p>${x.e.g&&x.e.g!=="—"?`<span class="miss">${esc(x.e.g)}</span> → `:""}<b class="good-t" lang="${KL}">${esc(x.e.r)}</b></p>${x.e.w?`<p class="soft small">${esc(x.e.w)}</p>`:""}<p class="small">${id?`<a href="${lref(id)}">Relire la règle</a>`:""}${x.c>1?` <span class="soft">faite ${x.c} fois</span>`:""}${x.r.d>day()?` <span class="soft">revient le ${dateFr(x.r.d)}</span>`:""}</p></div>${dots(x.r)}</li>`};
  put(`${cardTabs("erreurs")}<section class="band"><h1>Mes erreurs</h1>${z?`<div id="quiz"></div>`:`<p class="lead">Tes fautes reviennent avec d'autres questions, jusqu'à trois réussites. Compte cinq minutes.</p>
  ${all.length||won?`<ul class="stats"><li><b>${due.length}</b>à retravailler</li><li><b>${later.length}</b>en bonne voie</li><li><b>${won}</b>${plur(won,"vaincue")}</li></ul>`:""}
  ${due.length?`<p class="row"><button type="button" class="btn" data-a="estart">Commencer mes 5 minutes</button></p>`:all.length?`<p class="panel good">Rien à retravailler aujourd'hui. Les fautes en bonne voie reviendront toutes seules.</p>`:`<div class="tip">${KSVG()}<p><b>Aucune faute pour l'instant.</b> Celles de tes quiz et examens arriveront ici, avec leur correction.</p></div><p><a class="btn" href="${lref(nextLesson().id,"quiz")}">Faire un quiz</a></p>`}`}</section>
  ${!z&&due.length?`<section class="band pinkb"><h2>À retravailler</h2><ul class="review">${due.slice(0,30).map(row).join("")}</ul></section>`:""}${!z&&later.length?`<section class="band"><h2>En bonne voie</h2><ul class="review">${later.slice(0,30).map(row).join("")}</ul></section>`:""}`);
  if(z)quizDraw("e_1");
}

/* ---------- 10 minutes ---------- */
const isShort=()=>!!today().c;
const shortDone=()=>!!today().cd;
function makeTen(){
  const last=[...LES].reverse().find(x=>S.progress.lessons[x.id]?.s&&Object.keys(S.progress.lessons[x.id].s).length)||nextLesson(),pool=knownWords(),due=pick(dueCards(),5);
  const w=[...due,...pick(pool.filter(x=>!due.includes(x)),5-due.length)],er=errDue().slice(0,2),ls=shuffle(last.dia).filter(d=>wc(d[KL])<=dLen(last.lv));
  const words=w.map((x,i)=>i%2&&typable(x)?vocT(x):vocM(x,Math.random()<.5,pool.length>=8?pool:last.words)),gr=pick(last.l.q,4-er.length).map(q=>({...mk(q),s:last.id}));
  return {id:"t_1",i:0,ans:[],rate:.85,t0:Date.now(),qs:[...words,...er.map(retryQ),...gr,...ls.slice(0,2).map(d=>({t:"d",q:"Écris la phrase que tu entends.",a:d[KL],e:d.fr})),{t:"s",q:"Dis cette phrase à voix haute.",a:(ls[2]||ls[0]||last.dia[0])[KL],e:(ls[2]||ls[0]||last.dia[0]).fr}]};
}
function vTen(){
  put(`<section class="lhead band" style="background:var(--btn)"><a href="#${NAV[0][0]}">Aujourd'hui</a><h1>Mes 10 minutes</h1><p class="lead">Cinq mots, quatre questions, deux dictées, une phrase à dire.</p></section><section class="band"><div id="quiz"></div></section>`);
  quizDraw("t_1");
}
function tenEnd(z,box){
  const n=xNote(z),m=Math.max(1,Math.round((Date.now()-z.t0)/6e4));
  if(!z.saved){z.saved=1;const by={};z.qs.forEach((q,i)=>{const ok=judge(q,z.ans[i]).ok;if(q.k&&ok&&S.cards.c[q.k]&&S.cards.c[q.k][1]<=day()){const b=Math.min(5,S.cards.c[q.k][0]+1);S.cards.c[q.k]=[b,addDays(day(),DECKS[b])]}if(q.x)by[q.x]=(by[q.x]??true)&&ok});
    Object.entries(by).forEach(([k,ok])=>grow(k,ok));log("g",20);["v","e","o"].forEach(a=>log(a));const d=S.days.d[day()];d.c=1;d.cd=1;save("days","cards","progress")}
  xEnd(z,box,n>=12,n,`${m} ${plur(m,"minute")}, et ta série de jours continue. ${n>=12?"C'est tout pour aujourd'hui, si tu veux.":"Les fautes t'attendent dans « Mes erreurs »."}`,`<a class="btn" href="#${NAV[0][0]}">Retour au programme</a>`);
}
const shortHTML=()=>shortDone()?`<div class="panel good"><p><b>Tes 10 minutes sont faites.</b> Ta série continue. À demain, ou reste encore un peu.</p></div><p class="row"><a class="btn" href="#histoire-${nextEp().n}">Lire un épisode</a><a class="btn ghost" href="#dix">Refaire 10 minutes</a></p>`
 :`<p>Une seule séance, sans rien choisir : tes mots à revoir, une ou deux fautes, un peu d'écoute, une phrase à voix haute. Rien de nouveau, on consolide.</p><p class="row"><a class="btn" href="#dix">Commencer mes 10 minutes</a></p>`;
const dayMode=()=>`<div class="seg" role="group" aria-label="Durée du programme"><button type="button" data-a="court:0" aria-pressed="${!isShort()}">Programme complet</button><button type="button" data-a="court:1" aria-pressed="${isShort()}">J'ai 10 minutes</button></div>`;
/* Étape orale du quiz */
const sayStep=q=>`<p class="lead" lang="${KL}"><b>${esc(q.a)}</b></p><p class="soft">${esc(q.e)}</p><p class="row">${sayBtn(q.a)}<button type="button" class="round mic" data-a="tsay" aria-label="Parler">${ico("mic")}</button><button type="button" class="btn ghost" data-a="tdone">Je l'ai dite</button></p><p id="tsay" class="soft" role="status"></p>`;

/* ---------- À faire aussi, sur l'écran d'accueil ---------- */
const PICO={h:`<path d="M24 12c-6-4-12-4-19-2v28c7-2 13-2 19 2 6-4 12-4 19-2V10c-7-2-13-2-19 2zM24 12v28"/><path d="M11 18l7 1M11 25l7 1M37 18l-7 1M37 25l-7 1"/>`,e:`<path d="M40 24a16 16 0 1 1-5-11.500"/><path d="M36 5v9h-9"/><path d="M17 24l5 5 10-10"/>`,a:`<path d="M9 28v-5a15 15 0 0 1 30 0v5"/><path d="M9 27h5a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2a3 3 0 0 1-3-3zM39 27h-5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2a3 3 0 0 0 3-3z"/>`};
const pico=k=>`<svg class="kico" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">${PICO[k]}</svg>`;
function alsoHTML(){
  const e=nextEp(),n=errDue().length,l=nextLesson(),t=nextTheme();
  return `<section class="band pinkb"><h2>Et si tu as envie de changer</h2><div class="also">${[[`#histoire-${e.n}`,pico("h"),`L'histoire, épisode ${e.n}`,e.t],["#erreurs",pico("e"),"Mes erreurs",n?`${n} à retravailler, 5 minutes`:"Rien à retravailler aujourd'hui"],[`#ecoute-a-${l.id}`,pico("a"),"Écouter sans lire",l.l.t],[`#culture-${t.id}`,kicon(t.n),"Culture et vie quotidienne",t.t]].map(([h,i,a,b])=>`<a href="${h}">${i}<span><b>${a}</b><small>${esc(b)}</small></span></a>`).join("")}</div></section>`;
}

/* ---------- Branchements : quiz, actions, noms ---------- */
Object.assign(MAKE,{h:id=>{const z=makeQuiz(id),own=new Set(LBY[id].l.q.map(q=>q[1]));z.qs.forEach(q=>{if(own.has(q.q))q.c=1});return z},a:makeListen,d:makeDict,e:makeErr,t:makeTen});
const qIntro=(id,t,p,b,q)=>`<div class="q"><h2>${t}</h2><p class="lead">${p}</p>${q!=null?`<p>Ton meilleur score : <b>${fr1(q)}/20</b></p>`:""}<button type="button" class="btn" data-a="xquiz:${id}">${q!=null?"Recommencer":b}</button></div>`;
Object.assign(XQ,{
 a:{intro:id=>qIntro(id,"Prête ?","Six questions, sans le texte. Tu peux réécouter chaque phrase.","Répondre aux questions",erec(id).q),end:listenEnd},
 d:{intro:id=>qIntro(id,"Six phrases à écrire",erec(id).ok?"Cette fois, la voix est à vitesse normale. Le bouton tortue la ralentit.":"La voix commence lentement. Quand tu auras réussi, elle passera à la vitesse normale.","Commencer la dictée",erec(id).q),end:listenEnd},
 e:{intro:()=>"",end:errEnd},
 t:{intro:id=>qIntro(id,"Une seule séance",`${shortDone()?"Déjà faite aujourd'hui, mais tu peux recommencer. ":""}Réponds sans te presser : douze questions, une par une.`,"C'est parti"),end:tenEnd},
 h:{intro:id=>qIntro(id,"As-tu bien suivi ?","Des questions sur l'épisode, ses mots et une phrase à écrire.","Répondre aux questions",hrec(id.slice(2)).q),
  end:(z,box)=>{const n=xNote(z),ok=n>=12,k=+z.id.slice(2),nx=EPS[k];
   if(!z.saved){z.saved=1;const r=store("hist",z.id),first=ok&&!r.ok;r.s||={};if(ok){r.ok=1;addWords(LBY[z.id].words)}r.q=Math.max(r.q??0,n);save("progress");log("l",10+Math.round(n/2)+(first?15:0))}
   xEnd(z,box,ok,n,ok?"Épisode terminé. Ses mots sont dans tes cartes.":"Relis l'épisode avec la traduction, puis retente.",ok&&nx?`<a class="btn" href="#histoire-${nx.n}">Épisode suivant</a>`:"")}}});
const PACT={
 hplay:a=>{const [n,r]=a.split(":");playStory(+n,+r)},
 htr:(_,b)=>{const h=$("#hist").classList.toggle("hidefr");b.textContent=h?"Montrer la traduction":"Cacher la traduction";b.setAttribute("aria-pressed",!h)},
 blind:a=>{const i=a.lastIndexOf(":");playDia(a.slice(0,i),+a.slice(i+1))},
 estart:()=>{if(!errDue().length)return go("#erreurs");R.quiz=makeErr();if(view[0]==="erreurs")vErrors();else go("#erreurs");scrollTo(0,0)},
 eback:()=>{R.quiz=null;vErrors();scrollTo(0,0)},
 court:v=>{const d=S.days.d[day()]||(S.days.d[day()]={x:0,a:{}});if(+v)d.c=1;else delete d.c;save("days");const y=scrollY;render();scrollTo(0,y)},
 tdone:()=>answer("fait"),
 tsay:(_,b)=>{const q=R.quiz.qs[R.quiz.i],h=$("#tsay");if(rec){rec.stop();return}b.classList.add("on");stopVoice();h.textContent="Je t'écoute…";
   listen({auto:true,onText:t=>{h.textContent=t},onEnd:t=>{if(!h.isConnected)return;if(!t){h.textContent="Je n'ai rien entendu. Réessaie, ou touche « Je l'ai dite ».";return}if(similar(q.a,t)>=.6)answer(t);else h.innerHTML=`${diffWords(q.a,t)} <b>Réécoute, puis réessaie.</b>`}})},
};
