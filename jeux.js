/* Les six jeux. Chaque jeu dessine dans #jeu et appelle finGame(id, score, texte) */
const GAMES=[
 {id:"memoria",t:"Memoria",d:"Retrouve les paires espagnol-français en un minimum de coups.",c:"#0f6fba",a:"v"},
 {id:"reloj",t:"Contrarreloj",d:"60 secondes pour traduire le plus de mots possible.",c:"#c01059",a:"v"},
 {id:"frases",t:"Frases en orden",d:"Remets les mots dans l'ordre pour reconstruire la phrase.",c:"#b8440f",a:"l"},
 {id:"oido",t:"Oído fino",d:"Écoute un mot et choisis ce que tu as entendu.",c:"#0c7470",a:"e"},
 {id:"conjuga",t:"Conjuga ya",d:"Trouve la bonne forme du verbe, dix fois de suite.",c:"#7a3aa8",a:"g"},
 {id:"secreta",t:"Palabra secreta",d:"Devine le mot avant que Sol perde tous ses rayons.",c:"#8a5a00",a:"v"}];
let G=null, gameT=0;
const low={memoria:true};                       /* pour la memoria, un petit score est meilleur */
function leaveGame(){clearInterval(gameT);G=null}
function finGame(id,score,txt){
  clearInterval(gameT);
  const best=S.progress.games[id], rec=best==null||(low[id]?score<best:score>best);
  if(rec){S.progress.games[id]=score;save("progress")}
  const g=GAMES.find(x=>x.id===id);log(g.a,10);log("j");
  $("#jeu").innerHTML=`<div class="end">${solSVG(rec?"celebra":"feliz")}<h2 tabindex="-1">${rec?"¡Récord!":"¡Bien hecho!"}</h2><p>${esc(txt)}</p><p>${best!=null&&!rec?`Ton record : ${best}.`:"C'est ton meilleur score."} +10 points</p><p class="row"><button class="btn" data-a="game:${id}">Rejouer</button><a class="btn ghost" href="#jeux">Autres jeux</a></p></div>`;
  $("#jeu h2").focus();
}
function startGame(id){clearInterval(gameT);G={id};({memoria,reloj,frases,oido,conjuga,secreta})[id]()}
const simpleWords=()=>{const w=knownWords().filter(x=>x.es.length<22&&x.fr.length<30);return w.length>=12?w:LES.slice(0,4).flatMap(x=>x.words)};

/* 1. Memoria */
function memoria(){
  const ws=[],seen=new Set();for(const w of shuffle(simpleWords()))if(!seen.has(w.fr)&&ws.length<6){seen.add(w.fr);ws.push(w)}
  Object.assign(G,{ws,open:[],found:0,moves:0,cards:shuffle(ws.flatMap((w,i)=>[{i,t:w.es,l:"es"},{i,t:w.fr,l:"fr"}]))});
  $("#jeu").innerHTML=`<p class="hud"><span id="mv">0 coup</span></p><div class="memo">${G.cards.map((c,i)=>`<button type="button" data-a="memo:${i}" aria-label="Carte ${i+1}, face cachée"><span>?</span></button>`).join("")}</div>`;
}
function memoClick(i){
  const c=G.cards[i],bs=$$(".memo button");if(G.lock||c.ok||G.open.includes(i))return;
  const show=(k,on)=>{const x=G.cards[k];bs[k].className=on?(x.ok?"ok ":"")+x.l:"";bs[k].innerHTML=`<span lang="${x.l}">${on?esc(x.t):"?"}</span>`;bs[k].setAttribute("aria-label",on?x.t:`Carte ${k+1}, face cachée`)};
  G.open.push(i);show(i,true);if(c.l==="es")say(c.t);
  if(G.open.length<2)return;
  G.moves++;$("#mv").textContent=G.moves+(G.moves>1?" coups":" coup");
  const [a,b]=G.open,me=G;
  if(G.cards[a].i===G.cards[b].i){G.cards[a].ok=G.cards[b].ok=true;show(a,true);show(b,true);G.open=[];
    if(++G.found===6)setTimeout(()=>G===me&&finGame("memoria",me.moves,`Six paires en ${me.moves} coups.`),700)}
  else{G.lock=true;setTimeout(()=>{if(G!==me)return;show(a,false);show(b,false);G.open=[];G.lock=false},1000)}
}

/* 2. Contrarreloj */
function options(w,key,pool,n=3){const o=new Set([w[key]]);for(const x of shuffle(pool)){if(o.size>n)break;o.add(x[key])}return shuffle([...o])}
function reloj(){
  Object.assign(G,{score:0,left:60,pool:simpleWords()});
  $("#jeu").innerHTML=`<p class="hud"><span id="tm">60 s</span><span id="sc">0 point</span></p><div class="bar"><i id="tb" style="width:100%"></i></div><div id="rq"></div>`;
  const me=G,end=Date.now()+60000;relojQ();
  gameT=setInterval(()=>{if(G!==me)return clearInterval(gameT);const s=Math.max(0,Math.ceil((end-Date.now())/1000));$("#tm").textContent=s+" s";$("#tb").style.width=s/60*100+"%";if(!s)finGame("reloj",me.score,`${me.score} bonnes réponses en une minute.`)},250);
}
function relojQ(){const w=pick(G.pool,1)[0];G.w=w;G.lock=false;$("#rq").innerHTML=`<p class="bigword" lang="es">${esc(w.es)}</p><div class="opts">${options(w,"fr",G.pool).map(o=>`<button type="button" data-a="reloj:${esc(o)}">${esc(o)}</button>`).join("")}</div>`}
function relojClick(v,b){if(G.lock)return;G.lock=true;const ok=v===G.w.fr,me=G;b.classList.add(ok?"good":"bad");if(ok)G.score++;else $$("#rq button").find(x=>x.textContent===G.w.fr)?.classList.add("good");
  $("#sc").textContent=G.score+(G.score>1?" points":" point");setTimeout(()=>G===me&&relojQ(),ok?250:1100)}

/* 3. Frases en orden */
function frases(){
  const ids=new Set(knownWords().map(w=>w.les));
  const from=l=>l.flatMap(x=>x.dia).filter(d=>{const n=d.es.split(" ").length;return n>=4&&n<=9});
  let pool=from(LES.filter(x=>ids.has(x.id)));if(pool.length<8)pool=from(LES.filter(x=>ids.has(x.id)||x.c.n===startCh()));
  Object.assign(G,{list:pick(pool,8),i:0,score:0});frasesQ();
}
function frasesQ(){
  if(G.i>=G.list.length)return finGame("frases",G.score,`${G.score} phrases justes du premier coup sur ${G.list.length}.`);
  const d=G.list[G.i];G.miss=false;G.out=[];G.toks=shuffle(d.es.split(" ").map((t,i)=>({t,i})));
  $("#jeu").innerHTML=`<p class="hud"><span>Phrase ${G.i+1} sur ${G.list.length}</span><span>${G.score} justes</span></p><p class="lead">${esc(d.fr)}</p><div id="ord"></div><p id="fb" class="fb" role="status"></p>`;frasesDraw();
}
function frasesDraw(){$("#ord").innerHTML=`<div class="slots" lang="es">${G.out.map(k=>`<button type="button" class="tok" data-a="fback:${k}">${esc(G.toks[k].t)}</button>`).join("")||"<span>Touche les mots dans l'ordre</span>"}</div><div class="toks" lang="es">${G.toks.map((t,k)=>`<button type="button" class="tok" data-a="fput:${k}" ${G.out.includes(k)?"disabled":""}>${esc(t.t)}</button>`).join("")}</div>`}
function frasesPut(k){
  if(G.lock)return;G.out.push(k);frasesDraw();if(G.out.length<G.toks.length)return;
  const d=G.list[G.i],ok=G.out.map(x=>G.toks[x].t).join(" ")===d.es,me=G;
  if(ok){if(!G.miss)G.score++;G.lock=true;$("#fb").className="fb good";$("#fb").textContent="¡Perfecto!";say(d.es);setTimeout(()=>{if(G!==me)return;G.lock=false;G.i++;frasesQ()},1900)}
  else if(!G.miss){G.miss=true;$("#fb").className="fb bad";$("#fb").textContent="Presque. Retire des mots en les touchant et réessaie."}
  else{G.lock=true;$("#fb").className="fb bad";$("#fb").textContent="La phrase était : "+d.es;setTimeout(()=>{if(G!==me)return;G.lock=false;G.i++;frasesQ()},3200)}
}

/* 4. Oído fino */
function oido(){
  if(!hasVoice()){$("#jeu").innerHTML=`<p class="lead">Ce jeu a besoin de la voix, indisponible dans ce navigateur. Essaie Chrome ou Edge.</p>`;return}
  Object.assign(G,{pool:simpleWords(),i:0,score:0});oidoQ();
}
function oidoQ(){
  if(G.i>=10)return finGame("oido",G.score,`${G.score} mots reconnus sur 10.`);
  const w=pick(G.pool,1)[0];G.w=w;G.lock=false;
  const near=[...G.pool].filter(x=>x.es!==w.es).sort((a,b)=>similarL(b.es,w.es)-similarL(a.es,w.es)).slice(0,12);
  $("#jeu").innerHTML=`<p class="hud"><span>Mot ${G.i+1} sur 10</span><span>${G.score} justes</span></p><p class="center"><button type="button" class="round big" data-say="${esc(w.es)}" aria-label="Réécouter le mot">${ico("son")}</button><button type="button" class="round" data-say="${esc(w.es)}" data-rate=".7" aria-label="Réécouter lentement">${ico("lent")}</button></p><div class="opts" lang="es">${options(w,"es",near).map(o=>`<button type="button" data-a="oido:${esc(o)}">${esc(o)}</button>`).join("")}</div><p id="fb" class="fb" role="status"></p>`;
  say(w.es);
}
const similarL=(a,b)=>{const s=new Set(bare(a));return [...new Set(bare(b))].filter(x=>s.has(x)).length-Math.abs(a.length-b.length)*.6};
function oidoClick(v,b){if(G.lock)return;G.lock=true;const ok=v===G.w.es,me=G;b.classList.add(ok?"good":"bad");if(ok)G.score++;else $$("#jeu .opts button").find(x=>x.textContent===G.w.es)?.classList.add("good");
  $("#fb").textContent=`${G.w.es} : ${G.w.fr}`;G.i++;setTimeout(()=>G===me&&oidoQ(),ok?1300:2400)}

/* 5. Conjuga ya */
const PER=["yo","tú","él / ella","nosotros","vosotros","ellos / ellas"];
const REG={ar:{p:"o as a amos áis an",i:"é aste ó amos asteis aron",m:"aba abas aba ábamos abais aban"},er:{p:"o es e emos éis en",i:"í iste ió imos isteis ieron",m:"ía ías ía íamos íais ían"},ir:{p:"o es e imos ís en",i:"í iste ió imos isteis ieron",m:"ía ías ía íamos íais ían"}};
const IRR={
 ser:{fr:"être (identité)",p:"soy eres es somos sois son",i:"fui fuiste fue fuimos fuisteis fueron",m:"era eras era éramos erais eran"},
 estar:{fr:"être (état, lieu)",p:"estoy estás está estamos estáis están",i:"estuve estuviste estuvo estuvimos estuvisteis estuvieron"},
 tener:{fr:"avoir",p:"tengo tienes tiene tenemos tenéis tienen",i:"tuve tuviste tuvo tuvimos tuvisteis tuvieron",f:"tendr"},
 ir:{fr:"aller",p:"voy vas va vamos vais van",i:"fui fuiste fue fuimos fuisteis fueron",m:"iba ibas iba íbamos ibais iban"},
 hacer:{fr:"faire",p:"hago haces hace hacemos hacéis hacen",i:"hice hiciste hizo hicimos hicisteis hicieron",f:"har"},
 querer:{fr:"vouloir",p:"quiero quieres quiere queremos queréis quieren",i:"quise quisiste quiso quisimos quisisteis quisieron",f:"querr"},
 poder:{fr:"pouvoir",p:"puedo puedes puede podemos podéis pueden",i:"pude pudiste pudo pudimos pudisteis pudieron",f:"podr"},
 venir:{fr:"venir",p:"vengo vienes viene venimos venís vienen",i:"vine viniste vino vinimos vinisteis vinieron",f:"vendr"},
 decir:{fr:"dire",p:"digo dices dice decimos decís dicen",i:"dije dijiste dijo dijimos dijisteis dijeron",f:"dir"}};
const RV={hablar:"parler",trabajar:"travailler",estudiar:"étudier",comprar:"acheter",cantar:"chanter",comer:"manger",beber:"boire",aprender:"apprendre",vivir:"vivre",escribir:"écrire",abrir:"ouvrir"};
const TNS={p:"présent",i:"indefinido (passé)",m:"imparfait",f:"futur"};
function conj(v,t,p){const x=IRR[v],e=v.slice(-2),st=v.slice(0,-2);
  if(t==="f")return (x?.f||v)+"é ás á emos éis án".split(" ")[p];
  return x?.[t]?x[t].split(" ")[p]:st+REG[e][t].split(" ")[p]}
function conjuga(){const n=nextLesson().c.n;G.tns=n>=10?["p","i","m","f"]:n>=8?["p","i","m"]:["p"];G.i=0;G.score=0;conjugaQ()}
function conjugaQ(){
  if(G.i>=10)return finGame("conjuga",G.score,`${G.score} formes justes sur 10.`);
  const v=pick([...Object.keys(IRR),...Object.keys(RV)],1)[0],t=pick(G.tns,1)[0],p=pick(S.profile.variant==="latam"?[0,1,2,3,5]:[0,1,2,3,4,5],1)[0],good=conj(v,t,p);
  const o=new Set([good]);for(const q of shuffle([0,1,2,3,4,5]))if(o.size<4)o.add(conj(v,t,q));for(const u of shuffle(["p","i","m"]))if(o.size<4)o.add(conj(v,u,p));
  G.good=good;G.lock=false;G.per=PER[p];
  $("#jeu").innerHTML=`<p class="hud"><span>Verbe ${G.i+1} sur 10</span><span>${G.score} justes</span></p><p class="bigword" lang="es">${esc(PER[p])} … <small>${v}</small></p><p class="center">${esc(IRR[v]?.fr||RV[v])}, au ${TNS[t]}</p><div class="opts" lang="es">${shuffle([...o]).map(x=>`<button type="button" data-a="conj:${x}">${x}</button>`).join("")}</div>`;
}
function conjClick(v,b){if(G.lock)return;G.lock=true;const ok=v===G.good,me=G;b.classList.add(ok?"good":"bad");if(ok)G.score++;else $$("#jeu .opts button").find(x=>x.textContent===G.good)?.classList.add("good");say(G.per.split(" / ")[0]+" "+G.good);G.i++;setTimeout(()=>G===me&&conjugaQ(),ok?1000:2200)}

/* 6. Palabra secreta */
function secreta(){
  const pool=simpleWords().map(w=>({w,s:w.es.replace(/^(el|la|los|las) /i,"").split(" / ")[0]})).filter(x=>/^[a-záéíóúüñ]{4,12}$/i.test(x.s));
  Object.assign(G,pick(pool,1)[0],{hit:new Set(),bad:[]});secretaDraw();
}
function secretaDraw(){
  const L=[...bare(G.s)],R=[...G.s.toLowerCase()],win=L.every(c=>G.hit.has(c)),lost=G.bad.length>=6;
  $("#jeu").innerHTML=`<div class="secret">${solSVG(lost?"triste":win?"celebra":G.bad.length>3?"piensa":"feliz",12-G.bad.length*2)}<div><p class="lead">Indice : ${esc(G.w.fr)}</p><p class="letters" lang="es" aria-label="Mot à trouver">${L.map((c,i)=>`<span>${G.hit.has(c)||lost?esc(R[i]):"&nbsp;"}</span>`).join("")}</p><p>${lost||win?"":`Encore ${6-G.bad.length} erreur${6-G.bad.length>1?"s":""} possible${6-G.bad.length>1?"s":""}`}</p></div></div>
  ${win||lost?"":`<div class="keys">${[..."abcdefghijklmnñopqrstuvwxyz"].map(c=>`<button type="button" data-a="key:${c}" ${G.hit.has(c)||G.bad.includes(c)?"disabled":""}>${c}</button>`).join("")}</div>`}`;
  const me=G;
  if(win){say(G.w.es);setTimeout(()=>G===me&&finGame("secreta",6-me.bad.length,`« ${me.w.es} » : ${me.w.fr}. Il restait ${6-me.bad.length} essais.`),1400)}
  else if(lost)setTimeout(()=>G===me&&finGame("secreta",0,`Le mot était « ${me.w.es} » : ${me.w.fr}. Tu l'auras la prochaine fois.`),2000);
}
function secretaKey(c){if(!G.s||G.bad.length>=6)return;if(bare(G.s).includes(c))G.hit.add(c);else if(!G.bad.includes(c))G.bad.push(c);secretaDraw()}
