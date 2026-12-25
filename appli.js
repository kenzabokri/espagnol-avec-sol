/* La version à installer : micro du téléphone, jeux de rôle, relecture des textes, bilan, sauvegarde, installation.
   Aucun service d'IA, aucune clé, aucun compte : tout se passe dans l'appareil. Fichier identique dans les deux applis.
   Progression ajoutée : S.progress.role = {id:{q:meilleur score sur 100,n:essais}}. */
const PW=KL==="es"
 ?{id:"espagnol-avec-sol",lang:()=>esLang(),nom:"espagnol",bravo:"¡Muy bien!",presque:"Casi…",essai:"¡Hola! ¿Qué tal? Me llamo Sol.",voix:"espagnole",
   relire:["Chaque verbe va avec sa personne (yo, tú, ella…).","Les noms et les adjectifs sont accordés.","J'ai bien choisi entre ser, estar et tener.","J'ai répondu à toute la consigne."]}
 :{id:"turc-avec-ayla",lang:()=>"tr-TR",nom:"turc",bravo:"Çok iyi!",presque:"Neredeyse…",essai:"Merhaba! Nasılsın? Benim adım Ayla.",voix:"turque",
   relire:["Le verbe est à la fin de la phrase.","Les suffixes suivent l'harmonie des voyelles.","La terminaison du verbe va avec sa personne.","J'ai répondu à toute la consigne."]};

/* ---------- Micro : la reconnaissance vocale du navigateur ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function makeMic(){
  const on={p:new Set(),f:new Set(),s:new Set()},emit=(k,v)=>[...on[k]].forEach(f=>f(v)),sub=k=>f=>{on[k].add(f);return ()=>on[k].delete(f)};
  const FATAL={"not-allowed":"not_granted","service-not-allowed":"unavailable","language-not-supported":"unavailable","audio-capture":"no_mic",network:"network"};
  let r=null,again=false,waiters=[];
  return {onPartial:sub("p"),onFinal:sub("f"),onState:sub("s"),
    start:({long}={})=>new Promise((ok,ko)=>{
      again=!!long;let quiet=0,open=false;
      const finish=code=>{r=null;waiters.splice(0).forEach(f=>f());if(code&&!open)return ko({code});if(code)micSays(code);emit("s",{state:"idle"})};
      const run=()=>{let last="",bad="";
        const x=r=new SR();x.lang=PW.lang();x.interimResults=true;x.maxAlternatives=1;x.continuous=false;
        x.onstart=()=>{open=true;ok()};
        x.onresult=e=>{last=[...e.results].map(y=>y[0].transcript.trim()).join(" ").trim();if(last)emit("p",{text:last})};
        x.onerror=e=>{bad=e.error};
        x.onend=()=>{if(r!==x)return;if(last){quiet=0;emit("f",{text:" "+last})}else quiet++;
          if(FATAL[bad])return finish(FATAL[bad]);
          if(again&&quiet<2)run();else finish()};
        try{x.start()}catch{finish("unavailable")}};
      run()}),
    stop:()=>new Promise(ok=>{again=false;if(!r)return ok();waiters.push(ok);const x=r;x.stop();setTimeout(()=>{if(r===x)x.abort()},1500)})};
}
const MICMSG={not_granted:"Le micro est bloqué. Autorise-le dans les réglages de l'appli ou du navigateur, puis réessaie.",network:"Le micro a besoin d'Internet pour comprendre ta voix. Tu peux écrire en attendant.",no_mic:"Aucun micro trouvé sur cet appareil.",unavailable:"Le micro n'est pas disponible dans ce navigateur. Avec Chrome, ta voix sera reconnue."};
function micSays(code){
  if(code==="unavailable"){dic=null;document.body.classList.add("nomic")}
  if(code!=="stopped")toast(MICMSG[code]||"Le micro n'a pas démarré. Réessaie dans un instant.")}

/* ---------- Parler : jouer un rôle dans un dialogue ---------- */
const CHATKEY=KCHAT;
const roleRec=id=>S.progress.role?.[id]||{};
const roleName=id=>LBY[id].l.t;
function vSpeak(){
  const id=view.slice(1).join("-"),x=LBY[id];
  if(x?.dia)return vRole(id);
  R.role=null;
  const nl=nextLesson(),t=nextTheme(),n=Object.keys(S.progress.role||{}).length;
  const chip=i=>`<a class="lchip ${roleRec(i).q>=60?"ok":""}" href="#${CHATKEY}-${i}">${roleRec(i).q>=60?ico("ok"):""}${esc(roleName(i))}</a>`;
  put(`<section class="band"><h1>Parle, joue un rôle</h1><p class="lead">Choisis un dialogue et un personnage. L'appli lit l'autre personne, et toi tu réponds à voix haute.</p>
  <p class="row"><a class="btn" href="#${CHATKEY}-${nl.id}">Le dialogue de ma leçon</a><a class="btn ghost" href="#${CHATKEY}-${t.kid}">${esc(t.t)}</a></p>
  <p class="ifnomic soft">Le micro n'est pas disponible dans ce navigateur : dis ta réplique à voix haute, puis vérifie-la. Avec Chrome, ta voix sera reconnue.</p>${n?`<p class="soft">${n} ${plur(n,"scène")} ${n>1?"jouées":"jouée"}.</p>`:""}</section>
  <section class="band pinkb"><h2>Dans la vie quotidienne</h2><p class="lchips">${THEMES.map(k=>chip(k.kid)).join("")}</p></section>
  <section class="band"><h2>Les dialogues des leçons</h2>${CH.map(c=>`<article class="lch"><div><h3><span class="tag" style="background:${COL[c.lv]}">${c.lv}</span> ${c.n}. ${esc(c.t)}</h3></div><p class="lchips">${LES.filter(l=>l.c===c).map(l=>chip(l.id)).join("")}</p></article>`).join("")}</section>`);
}
function vRole(id){
  const x=LBY[id],who=[...new Set(x.dia.map(d=>d.who))],z=R.role?.id===id?R.role:null;
  const head=`<section class="lhead band" style="background:${COL[x.lv]}"><a href="#${CHATKEY}">Toutes les scènes</a><h1>${esc(roleName(id))}</h1><p class="lead"><span lang="${KL}">${esc(x.l[KL])}</span> · ${x.lv}</p></section>`;
  if(!z){put(`${head}<section class="band"><h2>Qui veux-tu jouer ?</h2><p>Tu verras le sens de ta réplique en français. À toi de la dire en ${PW.nom}, avec tes mots ou avec le modèle.</p>
    <p class="row">${who.map((w,i)=>`<button type="button" class="btn ${i?"ghost":""}" data-a="role:${i}:${id}">${esc(w)} <small>${x.dia.filter(d=>d.who===w).length} ${plur(x.dia.filter(d=>d.who===w).length,"réplique")}</small></button>`).join("")}</p>
    <p class="soft">Pas encore prête ? <a href="${lref(id,"dialogue")}">Relis d'abord le dialogue</a>.</p>${roleRec(id).q!=null?`<p>Ton meilleur score : <b>${roleRec(id).q} %</b></p>`:""}</section>`);return}
  put(`${head}<section class="band"><div id="role"></div></section>`);roleDraw();
}
function roleDraw(){
  const z=R.role,box=$("#role");if(!z||!box)return;
  const L=LBY[z.id].dia,mine=d=>d.who===z.who,cur=L[z.i];
  const past=L.slice(0,z.i).map((d,j)=>`<li class="${mine(d)?"b":""}">${sayBtn(d[KL])}<div><small>${mine(d)?"Toi":esc(d.who)}</small><span lang="${KL}">${esc(d[KL])}</span>${z.ok[j]===0?`<span class="soft small">à retravailler</span>`:""}</div></li>`).join("");
  if(!cur){
    const me=L.map((d,j)=>mine(d)?j:-1).filter(j=>j>=0),good=me.filter(j=>z.ok[j]).length,n=Math.round(good/me.length*100);
    if(!z.saved){z.saved=1;const r=store("role",z.id);r.q=Math.max(r.q??0,n);r.n=(r.n||0)+1;if(!z.id.startsWith("h_"))mark(z.id,"parler");save("progress");log("o",8+good*2)}
    box.innerHTML=`<div class="end">${KSVG(n>=60?"celebra":"piensa")}<p class="note">${good}<small>/${me.length}</small></p><h2>${n>=60?PW.bravo:PW.presque}</h2><p>${n>=60?"Tu as tenu la conversation. Essaie maintenant l'autre rôle.":"Réécoute les répliques à retravailler, puis rejoue la scène."}</p><p class="row"><button type="button" class="btn" data-a="rolenew:1">Changer de rôle</button><button type="button" class="btn ghost" data-a="rolenew:0">Rejouer</button><a class="btn ghost" href="#${CHATKEY}">Autres scènes</a></p></div><ul class="dia">${past}</ul>`;return}
  box.innerHTML=`<p class="hud"><span>Réplique ${z.i+1} sur ${L.length}</span></p><div class="bar" style="margin-bottom:22px"><i style="width:${z.i/L.length*100}%"></i></div><ul class="dia">${past}</ul>
  <div class="q rolenow" id="rolenow">${mine(cur)?`<p class="soft">À toi. Dis en ${PW.nom} :</p><p class="ask">${esc(cur.fr)}</p>${z.show?`<p class="lead">${sayBtn(cur[KL])} <b lang="${KL}">${esc(cur[KL])}</b></p>`:""}<p id="roleh" class="heard" role="status">${z.msg||""}</p>
    <p class="row"><button type="button" class="btn mic" data-a="rolemic">${ico("mic")} Parler</button>${z.show?"":`<button type="button" class="btn ghost" data-a="roleshow">Voir la phrase</button>`}<button type="button" class="btn ghost" data-a="roleok">${z.tries?"Continuer":"Je l'ai dit"}</button></p>`
   :`<p class="soft">${esc(cur.who)} parle…</p><p class="ask" lang="${KL}">${esc(cur[KL])}</p><p class="soft">${esc(cur.fr)}</p><p class="row"><button type="button" class="btn" data-a="rolenext">Continuer</button></p>`}</div>`;
  $("#rolenow").scrollIntoView({block:"nearest"});
}
/* L'autre personne parle, puis la scène avance toute seule */
async function rolePlay(){
  const z=R.role;if(!z)return;const d=LBY[z.id].dia[z.i];roleDraw();
  if(!d||d.who===z.who||!hasVoice())return;
  const i=z.i;await sayLines([{text:d[KL],voice:"airy"}],level()==="A1"?.85:1);
  if(R.role===z&&z.i===i&&$("#role")&&!z.hold)roleStep();
}
function roleStep(ok){const z=R.role;if(ok!=null)z.ok[z.i]=ok;z.i++;z.show=false;z.msg="";z.tries=0;rolePlay()}

/* ---------- Relire un texte sans IA ---------- */
const flat=s=>(KL==="tr"?String(s).toLocaleLowerCase("tr"):String(s).toLowerCase()).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
const minus=s=>KL==="tr"?String(s).toLocaleLowerCase("tr"):String(s).toLowerCase();
const toks=t=>String(t).match(/\p{L}+/gu)||[];
let LEXI=null;
function lexi(){
  if(LEXI)return LEXI;
  const all=new Set(),by={},add=t=>toks(t).forEach(w=>{const l=minus(w);if(l.length<2)return;all.add(l);(by[flat(l)]||=new Set()).add(l)});
  for(const x of Object.values(LBY)){x.words.forEach(w=>{add(w[KL]);add(w.ex)});x.dia.forEach(d=>add(d[KL]));(x.plus?.words||[]).forEach(w=>{add(w[KL]);add(w.ex)})}
  CH.forEach(c=>{add(c.model);add(c.read.x);c.ear.forEach(add)});
  return LEXI={all,by}}
function reread(id,txt){
  const x=LBY[id],{all,by}=lexi(),T=toks(txt),L=T.map(minus),F=L.map(flat),out=[];
  const art=w=>w.replace(/^(el|la|los|las|un|una|unos|unas) /,""),ws=[...(x?.words||[])];
  const used=ws.filter(w=>{const k=toks(art(minus(w[KL]))).map(flat);return k.length&&k.every(p=>F.some(f=>f===p||p.length>3&&f.startsWith(p.slice(0,KL==="es"?-1:undefined))))});
  const acc=[...new Map(T.map((w,i)=>{const l=L[i];if(all.has(l)||l.length<3)return null;const s=by[F[i]];return s?[l,[w,[...s][0]]]:null}).filter(Boolean)).values()].slice(0,6);
  const unk=KL!=="es"?[]:[...new Set(T.filter((w,i)=>w===L[i]&&w.length>3&&!by[F[i]]))].slice(0,6);
  if(acc.length)out.push(["ko","Orthographe à vérifier",acc.map(([a,b])=>`<span class="miss">${esc(a)}</span> → <b class="good-t" lang="${KL}">${esc(b)}</b>`).join(", ")]);
  if(KL==="es"&&/\?/.test(txt)&&(txt.match(/\?/g)||[]).length>(txt.match(/¿/g)||[]).length)out.push(["ko","Ponctuation","Une question espagnole commence aussi par « ¿ »."]);
  if(KL==="es"&&/!/.test(txt)&&(txt.match(/!/g)||[]).length>(txt.match(/¡/g)||[]).length)out.push(["ko","Ponctuation","Une exclamation espagnole commence aussi par « ¡ »."]);
  if(/(^|[.!?]\s+)\p{Ll}/u.test(txt))out.push(["ko","Majuscules","Une phrase commence par une majuscule."]);
  if(unk.length)out.push(["","Mots absents de tes leçons",`${unk.map(esc).join(", ")}. Ils sont peut-être justes : vérifie-les dans un dictionnaire.`]);
  if(x)out.push(["","Mots du cours utilisés",used.length?used.slice(0,10).map(w=>`<b lang="${KL}">${esc(w[KL])}</b>`).join(", "):"Aucun pour l'instant. Essaie d'en placer un ou deux."]);
  return {n:T.length,html:`<ul class="review">${out.map(([k,t,h])=>`<li><p><b class="${k==="ko"?"bad-t":""}">${t}.</b> ${h}</p></li>`).join("")}</ul>`,acc}}
const checkList=()=>`<ul class="relire">${PW.relire.map(t=>`<li><label class="skill"><input type="checkbox">${t}</label></li>`).join("")}</ul>`;
const NOTES=[[4,"À refaire"],[6,"Presque"],[8,"Bien"],[10,"Très bien"]];
function selfBox(id,k,txt){const r=reread(id,txt);
  return `<div class="panel"><h3 style="margin-top:0">Ce que l'appli a vu</h3><p class="soft">${r.n} ${plur(r.n,"mot")}. L'appli repère les accents, la ponctuation et les mots du cours, pas les fautes de grammaire.</p>${r.html}
  <h3>Relis avec cette liste</h3>${checkList()}<h3>Alors, comment était ton ${k==="o"?"oral":"texte"} ?</h3><p class="row">${NOTES.map(([n,t])=>`<button type="button" class="btn ghost" data-a="selfnote:${n}:${k}:${id}">${t}</button>`).join("")}</p>
  <p class="small"><button type="button" class="link" data-a="copytxt:${k}-${id}">Copier mon texte</button> pour le montrer à une personne qui parle ${PW.nom}.</p></div>`}
const autoCorr=(c,max)=>`<div class="panel good"><p><b>${(NOTES.find(([n])=>n===c.note)||[0,fr1(num(c.note,max)||0)+"/"+max])[1]}</b>, d'après toi.</p></div>`;

/* ---------- Examen : elle note son écrit et son oral avec des critères ---------- */
const CRIT=[[0,"Vide ou hors sujet"],[1,"Quelques mots justes"],[2,"On me comprend, avec des fautes"],[3,"Clair, presque sans faute"]];
function examSelf(c,L){
  const part=(k,t,own,cons)=>`<div><h2>${t}</h2><p class="soft">${esc(cons)}</p>${norm(own)?`<div class="panel"><p lang="${KL}" class="mytxt">${esc(own)}</p></div>${k==="w"?reread("",own).html:""}
    <div class="opts crit" role="group" aria-label="Ta note">${CRIT.map(([v,l])=>`<button type="button" data-a="exself:${c.n}:${k}:${v}" aria-pressed="${L.me?.[k]===v}"><b>${v}</b> ${l}</button>`).join("")}</div>`:`<p class="panel bad">Tu n'as rien rendu : 0 sur 3.</p>`}</div>`;
  return `<h2>À toi de corriger la fin</h2><p class="lead">Compare ton texte au modèle, puis choisis la phrase qui te ressemble. Sois juste avec toi : ni trop sévère, ni trop gentille.</p>
  <div class="panel sunb"><h3 style="margin-top:0">Un modèle pour l'écrit</h3><p lang="${KL}">${sayBtn(c.model,"Écouter le modèle")} ${esc(c.model)}</p></div>
  <div class="two">${part("w","Ton écrit",L.w,c.write)}${part("s","Ton oral",L.s,c.speak)}</div><p style="margin-top:22px"><button type="button" class="btn" data-a="exdone:${c.n}">Valider mes notes</button></p>`}
function gradeExam(n){
  const L=S.progress.exams[n].last;
  if(!norm(L.w)&&!norm(L.s)){L.ia={auto:1,ecriture:{note:0,auto:1},oral:{note:0,auto:1},bilan:"Tu n'as pas rédigé l'écrit ni l'oral. Retente l'examen avec des phrases très simples : c'est là que tu progresseras le plus."};finGrade(n)}}
function examDone(n){
  const L=S.progress.exams[n].last,me=L.me||{},need=[["w",L.w],["s",L.s]].filter(([k,t])=>norm(t)&&me[k]==null);
  if(need.length){toast(need[0][0]==="w"?"Choisis d'abord une note pour ton écrit.":"Choisis d'abord une note pour ton oral.");return}
  const a=norm(L.w)?me.w:0,b=norm(L.s)?me.s:0,P=[["la grammaire et le vocabulaire",L.p.gv/8],["l'écoute",L.p.ec/3],["la lecture",L.p.le/3],["l'écriture",a/3],["l'oral",b/3]].sort((x,y)=>x[1]-y[1]);
  L.ia={auto:1,ecriture:{note:a,auto:1},oral:{note:b,auto:1},bilan:P[0][1]>=.8?"Tout est solide dans ce chapitre. Continue comme ça.":`Ton point fort : ${P[4][0]}. À retravailler en premier : ${P[0][0]}.`};
  finGrade(n);scrollTo(0,0)}

/* ---------- Bilan de la semaine ---------- */
function weekHTML(){
  const ds=i=>Array.from({length:7},(_,j)=>addDays(day(),j-6-i*7)),sum=l=>l.reduce((a,d)=>a+(S.days.d[d]?.x||0),0),W=ds(0),now=sum(W),old=sum(ds(1)),act=W.filter(d=>S.days.d[d]?.x).length;
  const cnt=Object.keys(ACTN).map(k=>[k,W.filter(d=>S.days.d[d]?.a?.[k]).length]).sort((a,b)=>b[1]-a[1]),best=cnt[0],weak=cnt[4],due=dueCards().length,er=errDue().length,n=nextLesson();
  if(!now)return `<p>Rien encore ces sept derniers jours. Dix minutes suffisent pour repartir.</p><p><a class="btn" href="#dix">Faire mes 10 minutes</a></p>`;
  const go={g:[lref(n.id),"ouvre la prochaine leçon"],v:["#cartes","révise tes cartes"],e:["#ecoute","écoute un dialogue sans lire"],o:["#"+CHATKEY,"joue un rôle à voix haute"],l:[lref(n.id,"ecrire"),"écris un petit texte"]};
  const todo=[`<a href="${go[weak[0]][0]}">${ACTN[weak[0]]}</a> : ${weak[1]?`seulement ${weak[1]} jour${weak[1]>1?"s":""}`:"pas encore cette semaine"}, ${go[weak[0]][1]}.`];
  if(er)todo.push(`<a href="#erreurs">Mes erreurs</a> : ${er} à retravailler.`);if(due)todo.push(`<a href="#cartes">Mes cartes</a> : ${due} à revoir aujourd'hui.`);
  todo.push(`<a href="${lref(n.id)}">Leçon ${n.id}</a> : ${esc(n.l.t)}.`);
  return `<p>Tu as travaillé <b>${act} jour${act>1?"s":""} sur 7</b> et gagné <b>${now} points</b>${old?now>=old?`, soit ${now-old} de plus que la semaine d'avant`:`, contre ${old} la semaine d'avant`:""}. Ton activité préférée : ${ACTN[best[0]].toLowerCase()}.</p><h3>Pour la suite</h3><ul>${todo.slice(0,3).map(t=>`<li>${t}</li>`).join("")}</ul>`}

/* ---------- Installer ---------- */
let instEvt=null;
const isApp=()=>matchMedia("(display-mode:standalone)").matches||navigator.standalone===true;
const samsung=/SamsungBrowser/i.test(navigator.userAgent);
addEventListener("beforeinstallprompt",e=>{e.preventDefault();instEvt=e;instShow()});
addEventListener("appinstalled",()=>{instEvt=null;LS.set("inst",1);instShow();toast("L'appli est installée. Tu la trouveras avec tes autres applis.")});
function instShow(){const b=$("#install");if(b)b.hidden=isApp()}
async function install(){
  if(!instEvt){go("#appli");setTimeout(()=>$("#comment")?.scrollIntoView({block:"start"}),60);return}
  const e=instEvt;instEvt=null;e.prompt();const {outcome}=await e.userChoice.catch(()=>({}));if(outcome!=="accepted")toast("D'accord. Le bouton « Installer » reste en haut de la page.")}
const installHTML=()=>isApp()||LS.get("noinst")?"":`<section class="band sunb instb"><img src="icones/icone-192.png" width="72" height="72" alt=""><div><h2>Mets l'appli sur ton téléphone</h2><p>Une icône sur ton écran d'accueil, et les leçons même sans Internet.</p></div><p class="row"><button type="button" class="btn" data-a="install">${ico("dl")} Installer</button><button type="button" class="btn ghost" data-a="noinst">Plus tard</button></p></section>`;

/* ---------- Sauvegarde dans un fichier ---------- */
const backup=()=>new File([JSON.stringify({app:PW.id,v:1,le:day(),data:S})],`${PW.id}-${day()}.json`,{type:"application/json"});
function restore(t){
  let o;try{o=JSON.parse(t)}catch{toast("Ce fichier n'est pas une sauvegarde.");return}
  if(o?.app!==PW.id||!o.data?.profile||typeof o.data.progress!=="object"){toast(o?.app?"Cette sauvegarde vient de l'autre appli.":"Ce fichier n'est pas une sauvegarde de l'appli.");return}
  const had=S.profile.done;R.back=o;if(!had)return doRestore();
  $("#restq").innerHTML=`<div class="panel sunb"><p><b>Remplacer la progression de cet appareil ?</b> La sauvegarde du ${dateFr(o.le||day())} contient ${o.data.profile.name?`le prénom ${esc(o.data.profile.name)}, `:""}${Object.values(o.data.progress.lessons||{}).filter(l=>l.ok).length} leçon(s) validée(s) et ${Object.keys(o.data.cards?.c||{}).length} cartes.</p><p class="row"><button type="button" class="btn" data-a="restyes">Remplacer</button><button type="button" class="btn ghost" data-a="restno">Annuler</button></p></div>`;$("#restq").scrollIntoView({block:"center"})}
function doRestore(){LS.set("avant",S);S=fill(R.back.data);R={};save("profile");ownWords();toast("Ta progression est de retour.");go("#"+NAV[0][0]);render();scrollTo(0,0)}

/* ---------- Écran « L'appli » ---------- */
const voices=()=>(synth?.getVoices()||[]).filter(v=>v.lang.toLowerCase().startsWith(KL));
function vAppli(){
  const all=synth?.getVoices()||[],v=voices();
  put(`<section class="band"><p>${S.profile.done?`<a href="#progres">Tes progrès</a>`:`<a href="#bienvenue">Retour</a>`}</p><h1>L'appli</h1><p class="lead">Installer, garder ta progression, régler la voix.</p>
  <div class="two"><div><h2>Installer sur mon téléphone</h2>${isApp()?`<p class="panel good">C'est fait : tu es dans l'appli installée.</p>`:`<p>L'appli s'ouvre depuis ton écran d'accueil et marche sans Internet.</p><p><button type="button" class="btn" data-a="install">${ico("dl")} Installer</button></p>
   <div id="comment"><h3>Si rien ne se passe, sur ton Samsung</h3><ol><li>Ouvre cette page avec <b>Chrome</b>.</li><li>Touche les trois points en haut à droite.</li><li>Choisis <b>Ajouter à l'écran d'accueil</b>, puis <b>Installer</b>.</li></ol>${samsung?`<p class="panel sunb">Tu utilises Samsung Internet. L'installation peut marcher ici aussi, mais le micro marche mieux avec Chrome.</p>`:""}</div>`}</div>
  <div><h2>La voix et le micro</h2><p>L'appli utilise la voix ${PW.voix} de ton appareil.</p><p class="row"><button type="button" class="btn ghost" data-say="${esc(PW.essai)}">${ico("son")} Écouter un essai</button></p>${all.length&&!v.length?`<p class="panel bad">Aucune voix ${PW.voix} trouvée sur cet appareil.</p>`:""}
   <details ${all.length&&!v.length?"open":""}><summary>La voix ne parle pas bien ${PW.nom} ?</summary><p>Sur un Samsung, ouvre Paramètres et cherche « Synthèse vocale ». Choisis le moteur de Google, puis installe la voix ${PW.voix}.</p></details>
   <p class="soft">Le micro a besoin d'Internet, et c'est ton navigateur qui transforme ta voix en texte. L'appli ne garde aucun son.</p></div></div></section>
  <section class="band pinkb"><h2>Ma progression</h2><p>Elle est enregistrée automatiquement sur cet appareil, et nulle part ailleurs. Si tu changes de téléphone ou si tu effaces les données du navigateur, seule une sauvegarde peut la ramener.</p>
  <p class="row"><button type="button" class="btn" data-a="savefile">Enregistrer une sauvegarde</button>${navigator.canShare?.({files:[new File(["{}"],"a.json",{type:"application/json"})]})?`<button type="button" class="btn ghost" data-a="sharefile">L'envoyer</button>`:""}<label class="btn ghost file">Ouvrir une sauvegarde<input type="file" id="restf" accept=".json,application/json,text/plain"></label></p><div id="restq" role="status"></div>${LS.get("avant")?.profile?.done?`<p class="small"><button type="button" class="link" data-a="undo">Revenir à la progression d'avant la dernière ouverture</button></p>`:""}</section>
  <section class="band"><h2>Sans IA</h2><p class="prose">Cette version ne contient pas d'intelligence artificielle : pas de compte, pas de tokens, rien à payer. L'appli corrige toute seule les quiz, les dictées et la plus grande partie des examens. Pour tes textes, elle repère les accents et la ponctuation, et tu fais la dernière relecture avec un modèle ou une liste.</p><p class="soft small">Version ${document.documentElement.dataset.v||"locale"}. <a href="#bienvenue">Changer mes réglages</a></p></section>`);
}
document.addEventListener("change",e=>{if(e.target.id==="restf"&&e.target.files[0])e.target.files[0].text().then(restore)});
if(synth)synth.onvoiceschanged=()=>{if(view[0]==="appli"&&!$("#restq")?.innerHTML)vAppli()};

/* ---------- Actions ---------- */
const APACT={
 role:a=>{const i=a.indexOf(":"),id=a.slice(i+1);R.role={id,who:[...new Set(LBY[id].dia.map(d=>d.who))][+a.slice(0,i)],i:0,ok:{},show:false,tries:0};vRole(id);scrollTo(0,0);rolePlay()},
 rolenew:o=>{const z=R.role,w=[...new Set(LBY[z.id].dia.map(d=>d.who))],k=w.indexOf(z.who);APACT.role(`${+o?(k+1)%w.length:k}:${z.id}`)},
 rolenext:()=>{stopVoice();roleStep()},
 roleshow:()=>{R.role.show=true;roleDraw();say(LBY[R.role.id].dia[R.role.i][KL])},
 roleok:()=>{const z=R.role;roleStep(z.tries?0:1)},
 rolemic:(_,b)=>{const z=R.role,d=LBY[z.id].dia[z.i],h=$("#roleh");if(rec){rec.stop();return}b.classList.add("on");stopVoice();h.textContent="Je t'écoute…";
  listen({auto:true,onText:t=>{h.textContent=t},onEnd:t=>{if(R.role!==z||!h.isConnected)return;if(!t){h.textContent="Je n'ai rien entendu. Rapproche-toi du micro et réessaie.";return}
   if(similar(d[KL],t)>=.6){toast(PW.bravo);return roleStep(z.tries>1?0:1)}
   z.tries++;z.show=true;z.msg=`${diffWords(d[KL],t)} <b>${z.tries>1?"Encore un essai, ou continue.":"Presque. Réécoute, puis réessaie."}</b>`;roleDraw()}})},
 correct:a=>{const i=a.lastIndexOf(":"),id=a.slice(0,i),k=a.slice(i+1),f=`${k}-${id}`,txt=$("#"+CSS.escape(f)).value.trim();
  if(txt.split(/\s+/).length<3){toast("Écris au moins une phrase, même toute simple.");return}
  const box=$("#corr-"+CSS.escape(f));box.innerHTML=selfBox(id,k,txt);box.scrollIntoView({block:"nearest",behavior:"smooth"})},
 selfnote:a=>{const [n,k,...r]=a.split(":"),id=r.join(":"),f=`${k}-${id}`,x=$("#"+CSS.escape(f)).value.trim(),c={auto:1,note:+n};
  S.notebook.txt=[{id:f,t:day(),x:x.slice(0,4000),c},...S.notebook.txt.filter(t=>t.id!==f)].slice(0,30);
  reread(id,x).acc.slice(0,4).forEach(([g,r])=>noteErr("Dans ton texte",g,r,"Regarde bien l'orthographe et les accents.",id));
  save("notebook");log(k,15);mark(id,k==="o"?"parler":"ecrire");$("#corr-"+CSS.escape(f)).innerHTML=autoCorr(c,10);toast("C'est noté dans « Mes textes ».")},
 copytxt:f=>navigator.clipboard.writeText($("#"+CSS.escape(f)).value).then(()=>toast("Texte copié."),()=>toast("La copie n'a pas marché. Sélectionne le texte à la main.")),
 exself:(a,b)=>{const [n,k,v]=a.split(":"),L=S.progress.exams[n].last;(L.me||={})[k]=+v;save("progress");$$("button",b.parentNode).forEach(x=>x.setAttribute("aria-pressed",x===b))},
 exdone:n=>examDone(+n),
 install,noinst:()=>{LS.set("noinst",1);$(".instb")?.remove();toast("Tu peux toujours l'installer avec le bouton en haut.")},
 savefile:()=>{const f=backup(),u=URL.createObjectURL(f),a=document.createElement("a");a.href=u;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);toast("Sauvegarde enregistrée dans tes téléchargements.")},
 sharefile:()=>navigator.share({files:[backup()],title:document.title}).catch(e=>{if(e.name!=="AbortError")toast("L'envoi n'a pas marché. Utilise « Enregistrer une sauvegarde ».")}),
 restyes:()=>doRestore(),restno:()=>{R.back=null;$("#restq").innerHTML="";$("#restf").value=""},
 undo:()=>{const p=LS.get("avant");LS.set("avant",S);S=fill(p);R={};save("profile");go("#"+NAV[0][0]);render();toast("Progression d'avant rétablie.")},
 maj:()=>{swWait?.postMessage("maj")},
 mtrad:()=>{const t=$("#mline").value.trim();if(t.length<3){toast("Copie d'abord une phrase courte.");return}open(`https://translate.google.com/?sl=${KL}&tl=fr&op=translate&text=${encodeURIComponent(t)}`,"_blank","noopener")},
 mword:id=>{const a=$("#mw1").value.trim(),b=$("#mw2").value.trim(),f=ficheOf(id);if(!a||!b){toast("Écris le mot et sa traduction.");return}
  f.mw||=[];const w={...mword(id,"p"+f.mw.length,a.slice(0,50),b.slice(0,80),"")};w.ex=w[KL];f.mw.push(w);WBY[w.k]=w;S.cards.c[w.k]=[0,day()];save("progress","cards");log("v",2);render();$("#mw1")?.focus();toast("Mot ajouté à tes cartes.")}
};

/* ---------- Hors connexion et nouvelles versions ---------- */
let swWait=null;
if("serviceWorker" in navigator&&location.protocol!=="file:")addEventListener("load",()=>{
  let had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had)location.reload();had=true});
  const ready=w=>{swWait=w;const s=$("#status");s.hidden=false;s.innerHTML=`Une nouvelle version est prête. <button type="button" class="link" data-a="maj">Mettre à jour</button>`};
  navigator.serviceWorker.register("sw.js").then(r=>{
    if(r.waiting&&navigator.serviceWorker.controller)ready(r.waiting);
    r.addEventListener("updatefound",()=>{const w=r.installing;w?.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)ready(w)})});
    document.addEventListener("visibilitychange",()=>{if(!document.hidden)r.update().catch(()=>{})});
  }).catch(()=>{});
  navigator.storage?.persist?.().catch(()=>{});
});
