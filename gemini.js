/* Le prof IA, facultatif : discussion et corrections avec Gemini 3.5 Flash-Lite, l'offre gratuite de Google.
   Deux façons de l'activer : un lien d'invitation (#ami-…), qui passe par le relais où la clé est cachée, ou sa propre clé Google.
   Le code ou la clé reste dans cet appareil (localStorage), hors des sauvegardes.
   Sans clé, sans Internet ou limite atteinte : l'appli marche comme avant. Fichier identique dans les deux applis. */
const GMODEL="gemini-3.5-flash-lite",GURL=`https://generativelanguage.googleapis.com/v1beta/models/${GMODEL}:`;
/* Rangement commun aux deux applis (même adresse) : la clé se colle une seule fois, et la limite du jour est partagée */
const GS={get(k){try{return JSON.parse(localStorage.getItem("gemini-"+k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem("gemini-"+k):localStorage.setItem("gemini-"+k,JSON.stringify(v))}catch{}}};
const RELAIS="https://prof-ia.sol-et-ayla.workers.dev"; /* adresse du relais, mise par fabrique.js */
const gWay=()=>GS.get("cle")?{cle:GS.get("cle")}:RELAIS&&GS.get("ami")&&GS.get("age")?{ami:GS.get("ami")}:null;
const gOn=()=>!!gWay(),gInvited=()=>!!RELAIS&&!!GS.get("ami")&&!GS.get("cle");
/* Un lien d'invitation : on range le code, puis on l'enlève de l'adresse */
function gLink(){const m=location.hash.match(/^#ami-([\w-]{16,64})$/);if(!m)return;GS.set("ami",m[1]);history.replaceState(null,"",location.pathname+location.search+"#"+(S.profile.done?KCHAT:"bienvenue"))}
addEventListener("hashchange",gLink);
/* Les limites du jour repartent à minuit, heure du Pacifique */
const gParts=()=>Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(p=>[p.type,p.value]));
const gDay=()=>{const p=gParts();return `${p.year}-${p.month}-${p.day}`};
const gUsed=()=>{const u=GS.get("jour");return u?.d===gDay()?u.n:0};
const gReset=()=>{const p=gParts(),d=new Date(Date.now()+(1440-p.hour*60-p.minute)*6e4);return d.getHours()+" h"+(d.getMinutes()?" "+String(d.getMinutes()).padStart(2,"0"):"")};

const GMSG={off:()=>`${KPROF} n'est pas encore activé${KL==="tr"?"e":""}.`,
 net:()=>`${KPROF} a besoin d'Internet. Vérifie ta connexion, puis réessaie.`,
 key:()=>"Google refuse cette clé. Vérifie que tu l'as copiée en entier. Si tu viens de la créer, attends une minute et réessaie.",
 ami:()=>"Cette invitation ne marche plus. Demande un nouveau lien à la personne qui t'a donné l'appli.",
 shared:()=>`${KPROF} est en panne : la clé partagée ne marche plus. Préviens la personne qui t'a donné l'appli.`,
 pays:()=>"Google n'autorise pas l'offre gratuite partagée dans ton pays. Le reste de l'appli marche.",
 denied:()=>"Google bloque cette clé ou ce projet. Crée une nouvelle clé dans Google AI Studio.",
 region:()=>"Google dit que Gemini n'est pas disponible depuis cette connexion.",
 minute:e=>`Trop de demandes d'un coup. Attends ${e.wait>0?e.wait+" secondes":"une minute"}, puis réessaie.`,
 day:()=>`La limite gratuite du jour est atteinte. ${KPROF} revient vers ${gReset()}. Tout le reste de l'appli marche.`,
 quota:()=>`Google dit que la limite est atteinte. Réessaie dans une minute. Si ça continue, ${KPROF} revient vers ${gReset()}.`,
 busy:()=>"Les serveurs de Google sont trop occupés en ce moment. Réessaie dans quelques minutes.",
 slow:()=>"La réponse met trop de temps à arriver. Réessaie.",
 model:()=>"Ce modèle Gemini n'existe plus. L'appli a besoin d'une mise à jour.",
 refused:()=>`${KPROF} ne peut pas répondre à ce message. Écris-le autrement.`,
 bad:()=>"La réponse est arrivée incomplète. Réessaie."};
const gErr=e=>(GMSG[e?.code]||(()=>"La demande n'a pas marché. Réessaie."))(e);
function gCode(status,err){
  const d=JSON.stringify(err?.details||"")+(err?.message||""),own={CODE:"ami",CLE:"shared",PAYS:"pays"}[err?.status];if(own)return {code:own};
  if(status===401||/API_KEY_INVALID|API key (not valid|expired)/i.test(d))return {code:"key"};
  if(status===429){const w=Math.ceil(parseFloat(d.match(/"retryDelay":"([\d.]+)s"/)?.[1])||0);return {code:/PerDay/i.test(d)?"day":/PerMinute/i.test(d)?"minute":"quota",wait:w}}
  if(/location is not supported/i.test(d))return {code:"region"};
  return {code:status===403?"denied":status===404?"model":status===504?"slow":status>=500?"busy":"other"}}

/* Serveurs occupés : on réessaie trois fois, en attendant de plus en plus */
const GWAIT=[1500,4000,8000];
/* Une demande à Gemini. schema : réponse en JSON ; onText : réponse au fil de l'eau */
async function gem({sys,msgs,schema,think="low",onText,stop,cle}){
  const way=cle?{cle}:gWay();if(!way)throw {code:"off"};
  const body=JSON.stringify({...(sys&&{systemInstruction:{parts:[{text:sys}]}}),contents:msgs.map(m=>({role:m.r==="u"?"user":"model",parts:[{text:m.x}]})),
    generationConfig:{maxOutputTokens:8192,thinkingConfig:{thinkingLevel:think},...(schema&&{responseMimeType:"application/json",responseSchema:schema})}});
  for(let turn=0;;turn++){
    const c=new AbortController(),halt=()=>c.abort();let late=false;stop?.addEventListener("abort",halt);
    const t=setTimeout(()=>{late=true;c.abort()},60000);
    try{
      const r=await fetch(way.cle?GURL+(onText?"streamGenerateContent?alt=sse":"generateContent"):RELAIS+(onText?"/flux":"/json"),{method:"POST",signal:c.signal,headers:{"Content-Type":"application/json",...(way.cle?{"x-goog-api-key":way.cle}:{"x-code":way.ami})},body});
      if(!r.ok)throw gCode(r.status,(await r.json().catch(()=>null))?.error);
      let out="",end="",block="";
      const eat=j=>{if(j.error)throw gCode(j.error.code,j.error);block||=j.promptFeedback?.blockReason||"";const k=j.candidates?.[0];end=k?.finishReason||end;for(const p of k?.content?.parts||[])if(p.text&&!p.thought)out+=p.text};
      if(onText){
        const rd=r.body.getReader(),dec=new TextDecoder();let buf="";
        for(;;){const {done,value}=await rd.read();buf+=done?dec.decode():dec.decode(value,{stream:true});const L=buf.split(/\r?\n/);buf=done?"":L.pop();
          for(const l of L)if(l.startsWith("data:")){eat(JSON.parse(l.slice(5)));onText(out)}
          if(done)break}
      }else eat(await r.json());
      GS.set("jour",{d:gDay(),n:gUsed()+1});
      if(!out.trim())throw {code:block||/SAFETY|PROHIBITED|BLOCKLIST|SPII|RECITATION/.test(end)?"refused":"bad"};
      if(!schema)return out.trim();
      if(end!=="STOP")throw {code:"bad"};
      return JSON.parse(out);
    }catch(e){
      if(stop?.aborted)throw {code:"stop"};
      const x=e?.code&&typeof e.code==="string"?e:{code:late?"slow":e instanceof SyntaxError?"bad":"net"};
      if(x.code==="busy"&&turn<GWAIT.length){
        if(turn===1)toast("Les serveurs de Google sont occupés. J'insiste encore un peu…");
        await new Promise(r=>{const k=setTimeout(r,GWAIT[turn]);stop?.addEventListener("abort",()=>{clearTimeout(k);r()},{once:true})});
        if(stop?.aborted)throw {code:"stop"};continue}
      throw x;
    }finally{clearTimeout(t);stop?.removeEventListener("abort",halt)}
  }}

/* ---------- Corriger ---------- */
const gObj=(props,order)=>({type:"OBJECT",properties:props,required:order,propertyOrdering:order}),gStr=description=>({type:"STRING",description});
const gShape=max=>gObj({
  erreurs:{type:"ARRAY",maxItems:6,description:"les fautes réelles, les plus utiles d'abord ; liste vide s'il n'y en a pas",items:gObj({faux:gStr("l'extrait fautif, recopié lettre pour lettre depuis le texte de l'élève"),juste:gStr("le même extrait, corrigé"),pourquoi:gStr("la raison, une phrase en français")},["faux","juste","pourquoi"])},
  corrige:gStr(`le texte entier corrigé, en ${PW.nom}, sans changer ce qui était juste`),bravo:gStr("ce qui est réussi, une phrase en français"),conseil:gStr("un seul conseil concret, en français"),
  note:{type:"NUMBER",description:`note de 0 à ${max}, par pas de 0.5`}},["erreurs","corrige","bravo","conseil","note"]);
const gRules=lv=>`${gradeRules(lv)}\nVérifie chaque phrase mot par mot : ${KL==="es"?"personne et temps du verbe, ser, estar ou tener, accord du genre et du nombre, article, préposition, accents":"harmonie des voyelles, terminaison de la personne, temps du verbe, cas (accusatif, datif, locatif, ablatif), singulier après un nombre, ordre des mots"}. Le texte corrigé et la liste des fautes doivent dire la même chose.\nLa liste ne contient que des fautes de langue. Si elle a oublié une partie de la consigne, dis-le dans le conseil, sans l'ajouter à la liste ni au texte corrigé. Tu lis un texte, tu n'entends pas sa voix : ne parle jamais de sa prononciation ni de son accent.`;
/* On n'affiche que les fautes qui existent vraiment dans son texte */
function gClean(c,txt,max,oral){
  const n=num(c?.note,max),net=s=>String(s||"").replace(/\*\*/g,"");if(n==null)throw {code:"bad"};
  const flatx=s=>norm(s),T=flatx(txt),same=(a,b)=>oral?bare(a)===bare(b):a.trim()===b.trim();
  const err=(Array.isArray(c.erreurs)?c.erreurs:[]).map(e=>({faux:net(e?.faux),juste:net(e?.juste),pourquoi:String(e?.pourquoi||"")})).filter(e=>e.faux.trim()&&e.juste.trim()&&!same(e.faux,e.juste)&&(T.includes(flatx(e.faux))||!flatx(e.faux)&&txt.includes(e.faux.trim()))).slice(0,6);
  return {g:1,note:n,erreurs:n?err:[],corrige:n?net(c.corrige):"",bravo:String(c.bravo||""),conseil:String(c.conseil||"")}}
const ORAL="orale, transcrite par une dictée vocale : ignore la ponctuation, les majuscules et les accents, qui ne viennent pas d'elle";
const gAsk=async({lv,titre,cons,txt,oral,max=10})=>gClean(await gem({sys:persona(),schema:gShape(max),think:"medium",msgs:[{r:"u",x:`Corrige cette production ${oral?ORAL:"écrite"}. Leçon « ${titre} », niveau ${lv}.\n${gRules(lv)}\n\nConsigne : ${cons}\n\nTexte de l'élève :\n<<<${txt.slice(0,5000)}>>>`}]}),txt,max,oral);
const gWait=t=>`<div class="tip">${KSVG("piensa")}<p><b>${KPROF} ${t}</b> Cela prend quelques secondes.</p></div>`;
const gNote=`<p class="soft small">Corrigé par une IA, qui peut se tromper. En cas de doute, compare avec ton cours.</p>`;
async function gCorrect(id,k,txt,box,b){
  const x=LBY[id],f=`${k}-${id}`,o=k==="o";b.disabled=true;box.innerHTML=gWait("lit ta réponse…");
  try{const c=await gAsk({lv:x.lv,titre:x.l.t,cons:o?x.l.sp:x.l.wr,txt,oral:o});
    S.notebook.txt=[{id:f,t:day(),x:txt.slice(0,4000),c},...S.notebook.txt.filter(t=>t.id!==f)].slice(0,30);
    c.erreurs.slice(0,4).forEach(e=>noteErr("Dans ton texte",e.faux,e.juste,e.pourquoi,id));
    save("notebook");log(k,15);mark(id,o?"parler":"ecrire");if(box.isConnected)box.innerHTML=corrHTML(c,10)}
  catch(e){if(box.isConnected)box.innerHTML=`<div class="panel bad"><p>${esc(gErr(e))}</p><p>En attendant, tu peux relire ton texte toi-même.</p></div>${selfBox(id,k,txt)}`}
  b.disabled=false}

/* ---------- Examen : l'écrit et l'oral, en une seule demande ---------- */
let gExamN=0;
const gExamBox=n=>!gOn()?"":`<div class="panel sunb gex" id="gex">${gExamN===n?gWait("corrige ta copie…"):`<p><b>${KPROF} peut corriger ton écrit et ton oral.</b> Tu peux aussi te noter toi-même plus bas.</p><p><button type="button" class="btn" data-a="gexam:${n}">Demander la correction</button></p>`}</div>`;
async function gExam(n){
  const c=CH[n-1],L=S.progress.exams[n].last,w=norm(L.w)?L.w.slice(0,5000):"",s=norm(L.s)?L.s.slice(0,5000):"",here=()=>view[0]==="examen"&&+view[1]===n&&!R.exam;
  if(gExamN||L.ia)return;gExamN=n;if(here())$("#gex").outerHTML=gExamBox(n);
  const order=["ecriture","oral","bilan"];let msg="";
  try{
    const r=await gem({sys:persona(),think:"medium",schema:gObj({ecriture:gShape(3),oral:gShape(3),bilan:gStr("3 phrases en français : points forts, priorité à retravailler dans le chapitre, encouragement précis")},order),
      msgs:[{r:"u",x:`Corrige l'écrit et l'oral d'un examen de fin de chapitre « ${c.t} », niveau ${c.lv}.\n${gRules(c.lv)}\nUne réponse vide, dans une autre langue ou hors sujet vaut 0. La production orale est ${ORAL}.\n\nConsigne écrite : ${c.write}\nCopie écrite :\n<<<${w||"(vide)"}>>>\n\nConsigne orale : ${c.speak}\nTranscription orale :\n<<<${s||"(vide)"}>>>\n\nErreurs dans la partie automatique : ${L.wrong.map(x=>`${x.q} → réponse « ${x.g} », attendu « ${x.r} »`).join(" | ").slice(0,3000)||"aucune"}`}]});
    const zero={auto:1,note:0},ia={g:1,ecriture:w?gClean(r?.ecriture,w,3):zero,oral:s?gClean(r?.oral,s,3,true):zero,bilan:String(r?.bilan||"")};
    /* L'examen a pu être repassé, ou noté à la main, pendant l'attente */
    gExamN=0;if(S.progress.exams[n]?.last!==L||L.ia)return;L.ia=ia;finGrade(n);return;
  }catch(e){msg=gErr(e)}
  gExamN=0;const b=here()&&$("#gex");if(b){b.outerHTML=gExamBox(n);$("#gex").insertAdjacentHTML("afterbegin",`<p class="bad-t" role="alert">${esc(msg)}</p>`)}}

/* ---------- Invitation : une case à cocher, pas de clé ---------- */
const gInvite=()=>`<section class="band sunb instb">${KSVG("feliz")}<div><h2>${KPROF} peut discuter avec toi</h2><p>On t'a invitée : pas de clé, rien à payer. ${KPROF} est une IA. Elle peut se tromper, et Google peut utiliser tes messages : n'écris rien de personnel.</p></div>
 <form data-f="gage"><label class="skill"><input type="checkbox" id="gage">J'ai 18 ans ou plus, comme Google le demande.</label><p class="row"><button class="btn">Activer ${KPROF}</button></p></form></section>`;
const gHome=()=>gInvited()&&!gOn()?gInvite():"";
/* ---------- Discuter ---------- */
let gCtl=null,gLive="";
const gCard=()=>gOn()?`<section class="band sunb instb">${KSVG("feliz")}<div><h2>Discute avec ${KPROF}</h2><p>Une conversation libre, avec tes phrases. ${KPROF} répond et corrige tes fautes.</p></div><p class="row"><a class="btn" href="#${KCHAT}-libre">Ouvrir la conversation</a></p></section>`
 :gInvited()?gInvite():`<section class="band sunb instb">${KSVG()}<div><h2>Envie d'une vraie conversation ?</h2><p>${KPROF} peut te répondre et corriger tes textes avec une clé Google gratuite. C'est facultatif.</p></div><p class="row"><a class="btn ghost" href="#appli" data-a="gopen">Voir comment faire</a></p></section>`;
function gChat(){
  if(!gOn()){put(`<section class="band"><p><a href="#${KCHAT}">Parler</a></p><h1>Discuter avec ${KPROF}</h1></section>${gCard()}`);return}
  const c=LBY[S.chat.ctx],nl=nextLesson();
  put(`<section class="band chat"><div><p><a href="#${KCHAT}">Parler</a></p><h1>Discute avec ${KPROF}</h1><div class="chips" aria-label="Idées pour commencer">${CHIPS.map((x,i)=>`<button type="button" data-a="gchip:${i}">${x[0]}</button>`).join("")}</div>
  <p class="row small">${c?`<span>On parle de <a href="${lref(c.id)}">${esc(c.l.t)}</a></span>`:`<button type="button" class="btn ghost gsmall" data-a="gtalk:${nl.id}">Travailler la leçon ${nl.id}</button>`}${S.chat.t.length?`<button type="button" class="btn ghost gsmall" data-a="gnew">Nouvelle conversation</button>`:""}<label class="skill voz"><input type="checkbox" id="gauto" ${S.profile.auto?"checked":""}>Lire les réponses à voix haute</label></p></div>
  <div class="msgs" id="msgs" aria-live="polite"></div>
  <div class="composer"><form data-f="chat"><textarea id="say" rows="1" lang="${KL}" spellcheck="false" maxlength="4000" aria-label="Ton message" placeholder="Écris à ${KPROF}" data-draft>${esc(draft("say"))}</textarea>${micBtn("say","Parler en "+PW.nom)}<button class="round gsend" aria-label="${gCtl?"Arrêter":"Envoyer"}">${ico(gCtl?"no":"go")}</button></form></div></section>`);
  gMsgs();
}
const gBub=(m,i)=>m.r==="u"?`<div class="msg me"><div>${esc(m.x)}</div></div>`:`<div class="msg">${KSVG(m.w?"piensa":"feliz")}<div>${md(m.x)}${m.w||m.e?"":`<p class="voz"><button type="button" class="round" data-a="gread:${i}" aria-label="Écouter la réponse">${ico("son")}</button></p>`}</div></div>`;
function gMsgs(){
  const b=$("#msgs");if(!b)return;
  const hi=KL==="es"?"**¡Hola!** Je suis Sol, ton prof IA.":"**Merhaba!** Je suis Ayla, ta prof IA.";
  b.innerHTML=(S.chat.t.length?"":gBub({r:"a",x:`${hi} Pose-moi une question, choisis une idée au-dessus, ou écris une phrase en ${PW.nom} et je te corrige. Je peux me tromper : en cas de doute, regarde ton cours. Et n'écris rien de personnel ici.`,e:1}))+S.chat.t.map(gBub).join("")+(gCtl?gBub({r:"a",x:gLive||KPROF+" réfléchit…",w:1}):"");
  if(S.chat.t.length||gCtl)gDown();
}
const gDown=()=>$$("#msgs .msg").at(-1)?.scrollIntoView({block:"end"});
/* Vérifié avec le vrai Gemini : sans cette consigne, il esquive une faute quand le temps du verbe dépasse le niveau */
const gTalk=()=>`\n\nÀ chaque message écrit en ${PW.nom}, avant de répondre, vérifie-le mot par mot : verbe et personne, temps, genre et nombre, article ou terminaison.
- S'il y a une faute, commence par la phrase entière corrigée, entre **doubles astérisques**, puis dis en une phrase courte ce qui était faux et la forme juste. Fais-le même si ce point de grammaire est au-dessus de son niveau, et garde le temps qu'elle voulait employer. Ne dis jamais qu'un passage fautif est juste.
- S'il n'y a pas de faute, dis-le en quelques mots et ne corrige rien.
Ensuite seulement, réponds à ce qu'elle a dit et relance la conversation. En français, parle d'elle au féminin (« je suis allée »).`;
const gHere=()=>view[0]===KCHAT&&view[1]==="libre";
async function gSend(text){
  text=text.trim();if(!text||gCtl)return;
  if(!gOn()){toast(gErr({code:"off"}));return}
  S.chat.t=S.chat.t.filter(m=>!m.e);const me={r:"u",x:text.slice(0,4000)},C=S.chat;C.t.push(me);save("chat");LS.set("draft-say","");
  const ctl=gCtl=new AbortController(),c=LBY[C.ctx];gLive="";if(gHere())gChat();
  const ctx=c?`\n\nLeçon qu'elle étudie : « ${c.l.t} » (${c.lv}). Contenu du cours, qui fait référence :\n${String(c.l.g||"").slice(0,3500)}\nVocabulaire : ${c.words.map(w=>w[KL]+" = "+w.fr).join(" ; ")}`:"";
  const h=C.t.slice(-24);while(h.length&&h[0].r!=="u")h.shift();
  let back="";
  try{
    const out=await gem({sys:persona()+ctx+gTalk(),msgs:h,think:"medium",stop:ctl.signal,onText:t=>{gLive=t;const l=gHere()&&$$("#msgs .msg").at(-1);if(l){$("div",l).innerHTML=md(t);gDown()}}});
    if(S.chat!==C)return;
    C.t.push({r:"a",x:out});log("o",5);if(S.profile.auto&&hasVoice()&&gHere())gSay(out);
  }catch(e){
    if(S.chat!==C)return;
    if(gLive.trim())C.t.push({r:"a",x:gLive.trim()});
    else{C.t=C.t.filter(m=>m!==me);back=me.x;LS.set("draft-say",back)}
    if(e.code!=="stop")C.t.push({r:"a",x:gErr(e)+(back?" Ton message est resté dans la case.":""),e:1});
  }finally{if(gCtl===ctl){gCtl=null;gLive=""}}
  C.t=C.t.slice(-60);save("chat");
  if(gHere()){gChat();$("#say").focus({preventScroll:true});gDown()}
}
/* Lire une réponse : le gras est dans la langue apprise, le reste en français */
function gSay(t){
  const parts=t.includes("**")?t.split("**").map((x,i)=>({text:x.replace(/[*_#]/g,"").trim(),fr:i%2===0})):[{text:t}];
  sayLines(parts.filter(p=>/\p{L}/u.test(p.text)).flatMap(p=>(p.text.match(/[^.!?…\n]+[.!?…]*/g)||[p.text]).map(s=>({text:s.trim(),...(p.fr&&{lang:"fr-FR"})}))).filter(l=>/\p{L}/u.test(l.text)),level()==="A1"?.9:1)}

/* ---------- Réglages ---------- */
function gSettings(){
  const on=gOn(),inv=gInvited(),e=KL==="tr"?"e":"";
  return `<section class="band" id="prof"><h2>${KPROF}, ${KL==="tr"?"ta":"ton"} prof IA (facultatif)</h2>
  ${on?`<p class="panel good"><b>${KPROF} est activé${e}.</b> Environ ${gUsed()} ${plur(gUsed(),"demande")} aujourd'hui, ${inv?"sur cet appareil. La limite du jour est partagée avec les autres personnes invitées":"dans tes deux applis"}. Le compteur repart vers ${gReset()}.</p>
   <p class="row"><a class="btn" href="#${KCHAT}-libre">Discuter</a><button type="button" class="btn ghost" data-a="gtest">Vérifier ses corrections</button>${inv?`<button type="button" class="btn ghost" data-a="gshare">Inviter une amie</button>`:""}<button type="button" class="btn ghost" data-a="gkeydel">${inv?"Désactiver "+KPROF:"Retirer ma clé"}</button></p>
   <p class="soft small">La vérification envoie ${GTEST.length} petits textes avec des fautes connues, donc ${GTEST.length} demandes.</p><div id="gtest" role="status"></div>`
  :inv?gInvite():`<p class="prose">Avec une clé gratuite de Google, ${KPROF} discute avec toi, corrige tes textes, et note l'écrit et l'oral de tes examens. Sans clé, tout le reste marche déjà.</p>
   <ol><li>Ouvre <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a> et connecte-toi avec ton compte Google.</li><li>Touche le bouton pour créer une clé API, puis copie-la.</li><li>N'active pas la facturation : sans elle, tu ne paies rien.</li><li>Colle la clé ici.</li></ol>
   <form data-f="gkey" class="gform"><label for="gkey">Ta clé Google</label><input type="password" id="gkey" autocomplete="off" autocapitalize="off" spellcheck="false">
   <label class="skill"><input type="checkbox" id="gage">J'ai 18 ans ou plus, comme Google le demande.</label><p class="row"><button class="btn">Activer ${KPROF}</button></p><div id="gkeym" role="status"></div></form>`}
  <details ${on?"":"open"}><summary>Ce qu'il faut savoir</summary><ul><li>Avec l'offre gratuite, Google peut utiliser tes messages et des personnes peuvent les lire. N'écris rien de personnel.</li><li>Google fixe une limite par jour et par minute. Elle peut changer.</li>${inv?"<li>Tes messages passent par le relais de cette appli, qui ne les garde pas, puis vont chez Google.</li>":"<li>Ta clé reste dans cet appareil. Elle n'est pas dans tes sauvegardes. Ne la donne à personne.</li>"}<li>Une IA peut se tromper. Le cours fait référence.</li><li>Pour l'oral, ${KPROF} lit ce que le micro a compris. Ton accent n'est pas noté.</li></ul></details>
  <p class="soft small">Version ${document.documentElement.dataset.v||"locale"}. <a href="#bienvenue">Changer mes réglages</a></p></section>`}
async function gKeySave(){
  const v=$("#gkey").value.replace(/\s+/g,""),m=$("#gkeym"),b=$("[data-f=gkey] .btn");
  const say=(t,k="bad")=>{if(m.isConnected)m.innerHTML=`<p class="panel ${k}">${esc(t)}</p>`};
  if(!/^[\x21-\x7e]{20,}$/.test(v))return say("Colle d'abord ta clé en entier.");
  if(!$("#gage").checked)return say("Google réserve cette offre aux personnes de 18 ans ou plus. Coche la case si c'est ton cas.");
  b.disabled=true;say("J'essaie la clé…","sunb");
  try{await gem({cle:v,msgs:[{r:"u",x:"Réponds seulement : ok"}],think:"minimal"});GS.set("cle",v);toast(`${KPROF} est prêt${KL==="tr"?"e":""}.`);if(view[0]==="appli"){vAppli();$("#prof").scrollIntoView({block:"start"})}}
  catch(e){
    /* Une limite atteinte prouve que la clé est bonne */
    if(["minute","day","quota"].includes(e.code)){GS.set("cle",v);if(view[0]==="appli")vAppli();toast(gErr(e))}
    else say(gErr(e));b.disabled=false}}

/* Petits textes aux fautes connues : [texte, [expression attendue dans la correction, nom de la faute]…] ; sans faute = rien à corriger */
const GTEST=KL==="es"?[
 ["Hola, yo soy veinte años y me gusta mucho las canciones.",[/tengo (veinte|20) años/,"soy → tengo"],[/me gustan/,"gusta → gustan"]],
 ["Ayer voy al cine con mis amigas y compramos una libro.",[/\bfui(mos)?\b/,"voy → fui"],[/un libro/,"una libro → un libro"]],
 ["Mi hermana es en casa porque está enferma. Ella tienes un problema.",[/está en casa/,"es en casa → está en casa"],[/\btiene un/,"tienes → tiene"]],
 ["Me llamo Sara y vivo en París. Estudio español porque me encanta la música."]]
:[["Benim adım Sara. Ben yirmi yaşında.",[/yaşındayım/,"yaşında → yaşındayım"]],
 ["Dün okula gidiyorum ve arkadaşım gördüm.",[/gittim/,"gidiyorum → gittim"],[/arkadaşımı/,"arkadaşım → arkadaşımı"]],
 ["Evde iki kediler var. Ben İstanbul'a yaşıyorum.",[/iki kedi(?!ler)/,"iki kediler → iki kedi"],[/İstanbul['’]da/,"İstanbul'a → İstanbul'da"]],
 ["Benim adım Sara. Paris'te yaşıyorum ve Türkçe öğreniyorum."]];
/* Les textes déjà vérifiés restent en mémoire : si Google s'arrête en route, on reprend avec ceux qui manquent */
let gRes=[];
async function gTest(b){
  if(gRes.filter(Boolean).length===GTEST.length)gRes=[];
  const box=$("#gtest");let stopped="";b.disabled=true;
  for(const [i,[txt,...want]] of GTEST.entries()){
    if(gRes[i])continue;
    box.innerHTML=gWait(`corrige le texte ${i+1} sur ${GTEST.length}…`);
    try{const t0=Date.now(),c=await gAsk({lv:"A1",titre:"Se présenter",cons:"Écris une ou deux phrases.",txt}),sec=fr1(Math.round((Date.now()-t0)/500)/2);
      const res=want.map(([re,n])=>[re.test(c.corrige.normalize("NFC")),n]);
      gRes[i]={all:want.length,found:res.filter(r=>r[0]).length,fake:want.length?0:c.erreurs.length,h:`<li><p lang="${KL}">${esc(txt)}</p><p>${want.length?res.map(([k,n])=>`<b class="${k?"good-t":"bad-t"}">${k?"Trouvée":"Ratée"} :</b> ${esc(n)}`).join("<br>"):c.erreurs.length?`<b class="bad-t">Fautes inventées : ${c.erreurs.length}</b>`:`<b class="good-t">Texte juste, rien d'inventé.</b>`}</p><p class="soft small">Sa correction : <span lang="${KL}">${esc(c.corrige)}</span> (${fr1(c.note)}/10, ${sec} s)</p>${c.erreurs.length?`<p class="soft small">${c.erreurs.map(e=>`${esc(e.faux)} → ${esc(e.juste)} : ${rich(e.pourquoi)}`).join("<br>")}</p>`:""}</li>`}}
    catch(e){stopped=gErr(e);if(e.code!=="busy")break}
    if(!box.isConnected)return}
  const ok=gRes.filter(Boolean),sum=k=>ok.reduce((a,r)=>a+r[k],0),found=sum("found"),all=sum("all"),fake=sum("fake"),out=ok.map(r=>r.h);
  box.innerHTML=`${stopped?`<p class="panel bad">${esc(stopped)}${out.length?` ${out.length} ${plur(out.length,"texte")} sur ${GTEST.length} ${out.length>1?"sont vérifiés":"est vérifié"}. Touche encore « Vérifier ses corrections » pour finir.`:""}</p>`:""}${out.length?`<p class="panel ${found===all&&!fake?"good":"sunb"}"><b>${found} ${plur(found,"faute")} sur ${all} ${found>1?"trouvées":"trouvée"}, ${fake||"aucune"} ${fake>1?"inventées":"inventée"}.</b></p>`:""}<ul class="review">${out.join("")}</ul>${out.length?`<p><button type="button" class="btn ghost" data-a="gcopy">Copier le résultat</button></p>`:""}`;
  b.disabled=false}

/* ---------- Actions ---------- */
Object.assign(APACT,{
 gopen:()=>{go("#appli");setTimeout(()=>$("#prof")?.scrollIntoView({block:"start"}),60)},
 gchip:i=>gSend(CHIPS[i][1]),
 gtalk:id=>{gCtl?.abort();gCtl=null;S.chat={t:[],ctx:id};save("chat");go(`#${KCHAT}-libre`);gSend(`Aide-moi à travailler « ${LBY[id].l.t} » pas à pas : une notion à la fois, avec un petit exercice à chaque étape.`)},
 gnew:()=>{gCtl?.abort();gCtl=null;gLive="";S.chat={t:[],ctx:""};save("chat");gChat()},
 gread:i=>gSay(S.chat.t[i].x),
 gexam:n=>gExam(+n),
 gtest:(_,b)=>gTest(b),
 gcopy:()=>navigator.clipboard.writeText($("#gtest").innerText).then(()=>toast("Résultat copié."),()=>toast("La copie n'a pas marché.")),
 gkeydel:()=>{gCtl?.abort();const k=!!GS.get("cle");GS.set(k?"cle":"age",null);vAppli();toast(k?"Ta clé est retirée de cet appareil, pour les deux applis.":`${KPROF} est désactivé${KL==="tr"?"e":""}.`)},
 gshare:()=>{const url=location.origin+location.pathname+"#ami-"+GS.get("ami"),copy=()=>navigator.clipboard.writeText(url).then(()=>toast("Lien copié. Envoie-le seulement à une personne de confiance."),()=>toast("La copie n'a pas marché."));
  if(navigator.share)navigator.share({title:document.title,url}).catch(e=>{if(e.name!=="AbortError")copy()});else copy()}});
document.addEventListener("submit",e=>{const f=e.target.dataset.f;if(f==="gkey")gKeySave();else if(f==="gage"){if(!$("#gage").checked){toast("Coche la case si tu as 18 ans ou plus.");return}GS.set("age",1);toast(`${KPROF} est prêt${KL==="tr"?"e":""}.`);go(`#${KCHAT}-libre`)}else if(f==="chat"){if(gCtl)gCtl.abort();else gSend($("#say").value)}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&e.target.id==="say"&&!e.isComposing){e.preventDefault();if(!gCtl)e.target.form.requestSubmit()}});
document.addEventListener("change",e=>{if(e.target.id==="gauto"){S.profile.auto=e.target.checked;save("profile")}});
