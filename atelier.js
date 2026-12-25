/* L'atelier de prononciation : sons, oreille, phrases, bilan. Contenu dans sons.js.
   Progression : S.progress.sons[n] = {w:{"son.mot":1|0}, h:{"son.mot":"ce qui a été compris"}, f:{phrase:1|0}, fh:{}, e:note de l'oreille sur 6, ok, ai} */
const ATS=[["sons","Les sons"],["oreille","L'oreille"],["phrases","Les phrases"],["bilan","Mon bilan"]];
const latam=()=>S.profile.variant==="latam";
const sonOf=k=>{const s=SONS[k];return latam()&&s.la?{...s,...s.la}:s};
const lines=t=>t.split("\n").map(x=>{const [es,fr]=x.split("|");return {es,fr}});
const atl=n=>({sons:ATELIERS[n].s.map(([k,w],i)=>({k,i,...sonOf(k),w:lines(w)})),f:ATELIERS[n].f.map(x=>lines(x)[0]),
  p:[...(latam()?[]:ATELIERS[n].pz||[]),...ATELIERS[n].p].map(x=>x.split("|"))});
const atRec=n=>S.progress.sons?.[n]||{w:{},h:{},f:{},fh:{}};
const atEdit=n=>{const a=(S.progress.sons||={}),r=a[n]||(a[n]={});for(const k of ["w","h","f","fh"])r[k]||={};return r};
const atelierTot=n=>ATELIERS[n].s.reduce((t,[,w])=>t+w.split("\n").length,0)+ATELIERS[n].f.length;
const atelierN=n=>{const r=atRec(n);return [...Object.values(r.w||{}),...Object.values(r.f||{})].filter(Boolean).length};
const atelierOk=n=>!!S.progress.sons?.[n]?.ok;

/* Ce qui s'entend, et non ce qui s'écrit : b = v, h muet, qu = k, ll = y… Ainsi une orthographe différente pour le même son n'est jamais comptée fausse. */
function phon(s,acc){
  let x=norm(s).replace(/ñ/g,"\u0001").replace(/ü/g,"\u0002");
  if(!acc)x=x.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  x=x.replace(/ch/g,"\u0003").replace(/h/g,"").replace(/qu/g,"k").replace(/c(?=[eiéí])/g,"z").replace(/c/g,"k").replace(/g(?=[eiéí])/g,"j").replace(/gu(?=[eiéí])/g,"g").replace(/ll/g,"y").replace(/v/g,"b").replace(/\u0002/g,"u");
  return latam()?x.replace(/z/g,"s"):x}
/* Le mot visé est-il dans ce qui a été compris ? Les espaces ne comptent pas : « a ver » = « haber ». */
function heardIn(target,heard,acc){
  const t=phon(noArt(norm(target)),acc).replace(/ /g,""),h=phon(heard,acc).split(" ").filter(Boolean);
  for(let i=0;i<h.length;i++){let s="";for(let j=i;j<h.length&&s.length<t.length;j++){s+=h[j];if(s===t)return true}}
  return false}
function wordAdvice(n,s,w,heard){
  const twin=atl(n).p.find(([a,b])=>{const me=heardIn(a,w.es,s.acc)?a:heardIn(b,w.es,s.acc)?b:null;return me&&heardIn(me===a?b:a,heard,s.acc)});
  const g=twin&&(heardIn(twin[0],heard,s.acc)?0:1);
  return `J'ai compris « <span lang="es">${esc(heard)}</span> »${twin?`, c'est-à-dire « ${esc(twin[g+2])} »`:""}. ${rich(s.fix)}`}

/* ---------- Dessins ---------- */
const LENGUA={
 a:["M84 168C84 153 104 152 126 154C152 156 172 162 176 186C150 190 108 188 84 168Z"],
 palais:["M84 167C80 146 88 118 104 98C118 84 146 84 160 104C172 130 174 160 176 186C150 190 108 188 84 167Z",130,88],
 fond:["M84 168C84 156 104 154 122 146C142 134 154 108 172 101C186 112 184 152 176 186C150 190 108 188 84 168Z",171,101],
 pointe:["M92 174C84 152 80 122 87 101C97 103 102 132 122 141C146 146 170 150 176 186C150 190 108 188 92 174Z",87,101],
 siffle:["M92 174C84 154 82 134 90 116C100 116 106 136 124 143C146 148 170 152 176 186C150 190 108 188 92 174Z",87,105],
 dents:["M58 132C70 125 94 131 114 139C142 146 170 150 176 186C150 190 108 188 88 172C84 152 74 141 58 132Z",70,130],
 levres:["M84 168C84 153 104 152 126 154C152 156 172 162 176 186C150 190 108 188 84 168Z",52,132]};
LENGUA.vibre=LENGUA.pointe;
function bocaSVG(k){
  const [d,x,y]=LENGUA[k],shut=k==="levres";
  return `<svg class="boca" viewBox="14 16 206 206" aria-hidden="true"><rect x="14" y="16" width="206" height="206" fill="#0f6fba"/>
  <path d="M220 16H96C84 34 80 48 76 62C66 78 48 90 41 99C38 107 50 110 60 111C50 116 44 122 47 128L70 130L70 137L48 138C44 147 49 157 60 161C54 171 58 187 74 196C94 207 122 205 142 205L150 222H220Z" fill="#f4bd92"/>
  <path d="${shut?"M70 132":"M46 127L70 127"}L80 108C86 90 106 80 130 80C160 80 182 90 190 112C194 134 198 170 202 222H176C178 200 176 194 172 190C140 194 100 192 82 172L78 148L70 139${shut?"":"L46 139"}Z" fill="#5c1431"/>
  <path d="M80 108C86 90 106 80 130 80C160 80 182 90 190 112C180 100 160 91 131 91C108 91 94 98 88 112Z" fill="#e58a86"/>
  <path d="M68 108h12v17q-6 5-11 0z" fill="#fff"/><path d="M69 158v-15q6-5 11 0v15z" fill="#fff"/>
  ${shut?'<path d="M47 120q10-5 21 1l2 11l-2 13q-11 5-21-1q-6-6-2-12q-4-6 2-12z" fill="#c8385f"/><path d="M45 132h25" stroke="#7d1838" stroke-width="2.500"/>':'<path d="M47 117q10-6 20 0l1 10q-14 3-22 0q-3-5 1-10zM47 149q10 6 20 0l1-10q-14-3-22 0q-3 5 1 10z" fill="#c8385f"/>'}
  <path d="${d}" fill="#ff8fa3" stroke="#c8385f" stroke-width="2"/>
  ${k==="vibre"?'<path d="M100 92q8 5 7 15M109 86q11 7 9 20" fill="none" stroke="#ffc72e" stroke-width="3.500" stroke-linecap="round"/>':""}
  ${x?`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#ffc72e" stroke-width="4"/>`:""}</svg>`}
const strong=x=>x.split("-").map(p=>/[A-ZÁÉÍÓÚ]{2}|^[ÁÉÍÓÚ]$/.test(p)?`<b>${esc(p.toLowerCase())}</b>`:`<span>${esc(p)}</span>`).join("");
function sonViz(s){const [k,v]=s.viz;
  if(k==="boca")return bocaSVG(v);
  if(k==="silabas")return `<div class="silabas">${v.map(x=>{const [a,b]=x.split("|");return `<div><p lang="es">${strong(a)}</p>${b?`<small>${esc(b)}</small>`:""}</div>`}).join("")}</div>`;
  return `<div class="silabas">${v.map(x=>{const [a,b]=x.split("|");return `<div><svg viewBox="0 0 200 54" aria-hidden="true"><path d="${b==="sube"?"M8 42C70 42 130 40 188 10":"M8 26C40 6 70 8 100 16S160 38 188 44"}" fill="none" stroke="#ffc72e" stroke-width="6" stroke-linecap="round"/><path d="${b==="sube"?"M172 8L190 9L183 25":"M179 32L190 45L173 50"}" fill="none" stroke="#ffc72e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><p lang="es" class="tono">${esc(a)}</p><small>${b==="sube"?"La voix monte":"La voix descend"}</small></div>`}).join("")}</div>`}

/* ---------- Écran ---------- */
const selfBtns=(kind,id)=>`<span class="ifnomic self"><button type="button" data-a="sonself:${kind}:${id}:1">Réussi</button><button type="button" data-a="sonself:${kind}:${id}:0">À revoir</button></span>`;
const verdict=v=>v==null?"":v?`<b class="good-t">Réussi</b>`:`<b class="bad-t">À revoir.</b>`;
function vAtelier(){
  const n=+view[1],c=CH[n-1];if(!c||!ATELIERS[n])return go("#cours");
  const step=ATS.some(s=>s[0]===view[2])?view[2]:"sons",A=atl(n),r=atRec(n),i=ATS.findIndex(s=>s[0]===step),next=ATS[i+1];
  const done={sons:A.sons.every(s=>s.w.every((_,j)=>r.w[s.i+"."+j]!=null)),oreille:r.e!=null,phrases:A.f.every((_,j)=>r.f[j]!=null),bilan:r.ok};
  const nomic=`<p class="ifnomic soft">Le micro n'est pas disponible ici. Écoute, répète à voix haute, puis note-toi toi-même avec « Réussi » ou « À revoir ». Avec Chrome, ta voix sera vérifiée.</p>`;
  const body={
  sons:()=>`<p class="lead">Regarde le dessin, écoute le mot, puis touche le micro et répète. L'appli te montre ce qu'elle a compris et comment corriger.</p>${nomic}
   ${A.sons.map(s=>`<article class="son"><div>${sonViz(s)}<p class="small soft">${rich(s.cap)}</p></div><div><h2>${esc(s.t)}</h2><ol>${s.how.map(h=>`<li>${rich(h)}</li>`).join("")}</ol><p><b>Le piège.</b> ${rich(s.err)}</p>${s.mel?`<p class="soft small ifmic">Le micro reconnaît les mots, pas la mélodie : pour l'intonation, compare ta voix avec le modèle.</p>`:""}
   <ul class="mots">${s.w.map((w,j)=>{const id=`${n}:${s.i}:${j}`,v=r.w[s.i+"."+j],h=r.h[s.i+"."+j];return `<li>${sayBtn(w.es)}<button type="button" class="round mic" data-a="son:${id}" aria-label="Prononcer : ${esc(w.es)}">${ico("mic")}</button><div><b lang="es">${esc(w.es)}</b> <span class="soft">${esc(w.fr)}</span>${selfBtns("w",id)}<div class="retour" id="s${s.i}-${j}" role="status">${verdict(v)}${v===0&&h?` ${wordAdvice(n,s,w,h)}`:""}</div></div></li>`}).join("")}</ul></div></article>`).join("")}`,
  oreille:()=>`<div id="oido"></div>`,
  phrases:()=>`<p class="lead">Écoute une fois normalement, une fois lentement, puis dis la phrase d'un seul souffle. La dernière est un défi : c'est normal de s'y reprendre plusieurs fois.</p>${nomic}
   <ul class="mots grand">${A.f.map((w,j)=>`<li>${sayBtn(w.es)}<button type="button" class="round" data-say="${esc(w.es)}" data-rate=".7" aria-label="Écouter lentement">${ico("lent")}</button><button type="button" class="round mic" data-a="sonf:${n}:${j}" aria-label="Prononcer la phrase">${ico("mic")}</button><div>${j===A.f.length-1?`<small class="defi">Phrase défi</small>`:""}<b lang="es">${esc(w.es)}</b><span class="soft">${esc(w.fr)}</span>${selfBtns("f",`${n}:${j}`)}<div class="retour" id="f${j}" role="status">${phraseBack(A,w,r.f[j],r.fh[j])}</div></div></li>`).join("")}</ul>`,
  bilan:()=>bilanSons(n,A,r,done)}[step]();
  put(`<section class="lhead band" style="background:${COL[c.lv]}"><a href="#cours">Tous les cours</a><h1>Atelier de prononciation</h1><p class="lead">Chapitre ${n} · ${esc(ATELIERS[n].t)}</p></section>
  <nav class="steps" aria-label="Étapes de l'atelier">${ATS.map(s=>`<a href="#atelier-${n}-${s[0]}" ${s[0]===step?'aria-current="step"':""}>${done[s[0]]?ico("ok"):""}${s[1]}</a>`).join("")}</nav>
  <section class="band">${body}${next?`<p class="row" style="margin-top:28px"><a class="btn ${step==="oreille"?"ghost":""}" href="#atelier-${n}-${next[0]}">Continuer : ${next[1].toLowerCase()} ${ico("go")}</a></p>`:""}</section>`);
  if(step==="oreille")oreilleDraw(n);
}

/* ---------- L'oreille ---------- */
function oreilleDraw(n){
  const box=$("#oido");if(!box)return;
  const z=R.oreille?.n===n?R.oreille:null,best=atRec(n).e;
  if(!hasVoice()){box.innerHTML=`<p class="lead">Cet exercice a besoin de la voix, qui n'est pas disponible dans ce navigateur. Essaie avec Chrome ou Edge, ou passe aux phrases.</p>`;return}
  if(!z){box.innerHTML=`<div class="q"><h2>Lequel as-tu entendu ?</h2><p class="lead">Deux mots presque identiques, un seul est prononcé. Bien entendre la différence aide à bien la dire.</p>${best!=null?`<p>Ton meilleur score : <b>${best}/6</b></p>`:""}<button class="btn" data-a="oreille:${n}">${best!=null?"Recommencer":"Commencer"}</button></div>`;return}
  if(z.i>=z.qs.length){
    const ok=z.qs.filter((q,i)=>z.ans[i]===q.g).length;
    if(!z.saved){z.saved=1;const r=atEdit(n);r.e=Math.max(r.e??0,ok);save("progress");log("e",5+ok);atelierCheck(n)}
    box.innerHTML=`<div class="end">${solSVG(ok>=5?"celebra":"piensa")}<p class="note">${ok}<small>/6</small></p><h2>${ok===6?"Oreille parfaite":ok>=4?"Bonne oreille":"L'oreille se travaille"}</h2><p>${ok>=5?"Tu entends la différence. À toi de la dire.":"Réécoute les paires ci-dessous l'une après l'autre."}</p><p class="row"><button class="btn ghost" data-a="oreille:${n}">Recommencer</button></p></div>
    <ul class="mots">${z.qs.map((q,i)=>`<li>${sayBtn(q.p[0])}${sayBtn(q.p[1])}<div><b lang="es">${esc(q.p[0])}</b> <span class="soft">${esc(q.p[2])}</span><br><b lang="es">${esc(q.p[1])}</b> <span class="soft">${esc(q.p[3])}</span> ${z.ans[i]===q.g?"":verdict(0)}</div></li>`).join("")}</ul>`;
    return}
  const q=z.qs[z.i],a=z.ans[z.i],w=q.p[q.g];
  box.innerHTML=`<div class="q"><p class="hud"><span>Écoute ${z.i+1} sur ${z.qs.length}</span></p><div class="bar" style="margin-bottom:22px"><i style="width:${z.i/z.qs.length*100}%"></i></div>
   <p class="center"><button type="button" class="round big" data-say="${esc(w)}" aria-label="Écouter le mot">${ico("son")}</button><button type="button" class="round" data-say="${esc(w)}" data-rate=".7" aria-label="Écouter lentement">${ico("lent")}</button></p>
   <div class="opts">${[0,1].map(k=>`<button type="button" data-a="orep:${k}" ${a!=null?"disabled":""} class="${a!=null?(k===q.g?"good":k===a?"bad":""):""}"><span lang="es">${esc(q.p[k])}</span> · ${esc(q.p[k+2])}</button>`).join("")}</div>
   <div role="status">${a!=null?`<div class="panel ${a===q.g?"good":"bad"}"><p><b>${a===q.g?"¡Eso es!":"C'était l'autre."}</b> Réécoute les deux : ${sayBtn(q.p[0])} ${sayBtn(q.p[1])}</p></div><button class="btn" id="onext" data-a="onext">${z.i+1<z.qs.length?"Suivant":"Voir mon résultat"}</button>`:""}</div></div>`;
  $("#onext")?.focus({preventScroll:true});
}

/* ---------- Phrases et bilan ---------- */
/* Les mots ratés d'une phrase, reliés au son du chapitre qui les explique */
function phraseBack(A,w,v,heard){
  if(v==null)return "";
  if(!heard)return verdict(v);
  const h=phon(heard).split(" "),miss=[];
  const html=w.es.split(" ").map(x=>{const b=phon(x),i=h.indexOf(b);if(i>=0)h.splice(i,1);else if(b)miss.push(x);return `<span class="${i>=0||!b?"hit":"miss"}">${esc(x)}</span>`}).join(" ");
  let left=[...miss];const rank=s=>s.k==="rr"?0:s.k==="voc"?2:1; /* un mot n'est expliqué qu'une fois, par le son le plus précis */
  const tips=[...A.sons].sort((a,b)=>rank(a)-rank(b)).map(s=>{const m=left.filter(x=>s.re.test(bare(x)));left=left.filter(x=>!m.includes(x));return [s,m]}).filter(([,m])=>m.length).slice(0,2);
  return `<p lang="es">${html}</p><p>${v?`<b class="good-t">${miss.length?"Très bien, presque tout est compris.":"¡Perfecto! Tout est compris."}</b>`:`<b class="bad-t">On réessaie ?</b> Réécoute lentement, puis dis la phrase morceau par morceau.`}</p>${tips.map(([s,m])=>`<p><b>${m.slice(0,3).map(x=>esc(x.replace(/[¿?¡!.,;]/g,""))).join(", ")} :</b> ${rich(s.fix)}</p>`).join("")}`}
function atelierCheck(n){const r=atEdit(n),t=atelierTot(n);if(r.ok)return;
  if(atelierN(n)>=Math.ceil(t*.6)&&(r.e!=null||!hasVoice())){r.ok=1;log("o",20);save("progress");toast("Atelier validé, ¡enhorabuena!")}}
function bilanSons(n,A,r,done){
  const got=atelierN(n),tot=atelierTot(n),nx=n<CH.length,rate=s=>s.w.filter((_,j)=>r.w[s.i+"."+j]).length,seen=s=>s.w.some((_,j)=>r.w[s.i+"."+j]!=null);
  const todo=A.sons.filter(s=>seen(s)&&rate(s)/s.w.length<.75);
  return `<div class="two" style="align-items:center;margin-bottom:26px"><div class="end">${solSVG(r.ok?"celebra":"piensa")}<p class="note">${got}<small>/${tot}</small></p><h2>${r.ok?"Atelier validé":got?"Tu avances":"À toi de commencer"}</h2><p>${r.ok?"Tu peux passer l'examen, ou continuer à polir tes sons.":`Il faut ${Math.ceil(tot*.6)} mots ou phrases réussis${done.oreille||!hasVoice()?"":", et l'exercice d'oreille,"} pour valider l'atelier.`}</p></div>
  <ul class="parts">${A.sons.map(s=>`<li><span>${esc(s.t)}</span><b>${rate(s)}/${s.w.length}</b><div class="bar"><i style="width:${rate(s)/s.w.length*100}%"></i></div></li>`).join("")}<li><span>L'oreille</span><b>${r.e!=null?r.e+"/6":"à faire"}</b><div class="bar"><i style="width:${(r.e||0)/6*100}%"></i></div></li><li><span>Les phrases</span><b>${A.f.filter((_,j)=>r.f[j]).length}/${A.f.length}</b><div class="bar"><i style="width:${A.f.filter((_,j)=>r.f[j]).length/A.f.length*100}%"></i></div></li></ul></div>
  ${todo.length?`<h2>À retravailler</h2><ul class="review">${todo.map(s=>`<li><p><b>${esc(s.t)}.</b> ${rich(s.fix)}</p><p class="soft" lang="es">${s.w.filter((_,j)=>!r.w[s.i+"."+j]).map(w=>esc(w.es)).join(", ")}</p></li>`).join("")}</ul>`:""}
  <p class="row" style="margin-top:28px"><a class="btn" href="#examen-${n}">Passer l'examen du chapitre</a><a class="btn ghost" href="#atelier-${n}-sons">Retravailler les sons</a>${nx?`<a class="btn ghost" href="${lref(n+1+".1")}">Chapitre suivant</a>`:""}</p>`}

/* ---------- Actions ---------- */
function sonMic(b,box,onDone){
  if(rec){rec.stop();return}
  b.classList.add("on");stopVoice();box.textContent="Je t'écoute…";
  listen({auto:true,onText:t=>{box.textContent=t},onEnd:t=>{if(!t){box.textContent="Je n'ai rien entendu. Rapproche-toi du micro et réessaie.";return}onDone(t)}})}
const SONACT={
 son:(a,b)=>{const [n,i,j]=a.split(":").map(Number),s=atl(n).sons[i],w=s.w[j],box=$(`#s${i}-${j}`);
  sonMic(b,box,t=>{const r=atEdit(n),k=i+"."+j,ok=heardIn(w.es,t,s.acc)||w.es.split(" ").length>3&&similar(phon(w.es),phon(t))>=.8;
   r.w[k]=ok?1:0;if(ok)delete r.h[k];else r.h[k]=t.slice(0,120);save("progress");log("o",ok?2:1);
   b.fails=ok?0:(b.fails||0)+1;
   box.innerHTML=ok?`<b class="good-t">¡Perfecto!</b> Le mot est bien compris.`:`${verdict(0)} ${wordAdvice(n,s,w,t)}${b.fails>=3?" Le micro se trompe parfois sur un mot isolé : passe au suivant et reviens plus tard.":""}`;atelierCheck(n)})},
 sonf:(a,b)=>{const [n,j]=a.split(":").map(Number),A=atl(n),w=A.f[j],box=$("#f"+j);
  sonMic(b,box,t=>{const r=atEdit(n),ok=similar(phon(w.es),phon(t))>=.75;r.f[j]=ok?1:0;r.fh[j]=t.slice(0,300);save("progress");log("o",ok?4:2);box.innerHTML=phraseBack(A,w,r.f[j],t);atelierCheck(n)})},
 sonself:a=>{const p=a.split(":"),v=+p.pop(),kind=p[0],n=+p[1],r=atEdit(n);
  if(kind==="w"){r.w[p[2]+"."+p[3]]=v;delete r.h[p[2]+"."+p[3]];$(`#s${p[2]}-${p[3]}`).innerHTML=`${verdict(v)}${v?"":" "+rich(atl(n).sons[+p[2]].fix)}`}
  else{r.f[p[2]]=v;delete r.fh[p[2]];$("#f"+p[2]).innerHTML=verdict(v)}
  save("progress");log("o",1);atelierCheck(n)},
 oreille:n=>{R.oreille={n:+n,i:0,ans:[],qs:pick(atl(+n).p,6).map(p=>({p,g:Math.random()<.5?0:1}))};oreilleDraw(+n);say(R.oreille.qs[0].p[R.oreille.qs[0].g])},
 orep:k=>{const z=R.oreille;if(z.ans[z.i]!=null)return;z.ans[z.i]=+k;oreilleDraw(z.n)},
 onext:()=>{const z=R.oreille;z.i++;oreilleDraw(z.n);const q=z.qs[z.i];if(q)say(q.p[q.g])},
};
