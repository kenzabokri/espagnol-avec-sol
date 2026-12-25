/* Illustrations : Sol (le prof), le village andalou, les azulejos, les icônes */
function solSVG(mood="feliz", rays=12, size=""){
  const r=[];
  for(let i=0;i<12;i++) if(i<rays) r.push(`<path d="M-11-66Q0-104 11-66Z" transform="rotate(${i*30})" fill="${i%2?"#ff9d1f":"#ffc72e"}"/>`);
  const eyes={feliz:`<circle cx="-19" cy="-8" r="6.5"/><circle cx="19" cy="-8" r="6.5"/><g fill="#fff"><circle cx="-17" cy="-10.500" r="2.200"/><circle cx="21" cy="-10.500" r="2.200"/></g>`,
    celebra:`<g fill="none" stroke="#4a1d10" stroke-width="5" stroke-linecap="round"><path d="M-27-6q8-11 16 0M11-6q8-11 16 0"/></g>`,
    piensa:`<circle cx="-16" cy="-13" r="6.500"/><circle cx="22" cy="-13" r="6.500"/><path d="M9-29q12-7 24 0" fill="none" stroke="#4a1d10" stroke-width="4" stroke-linecap="round"/>`,
    triste:`<circle cx="-19" cy="-4" r="6"/><circle cx="19" cy="-4" r="6"/><g fill="none" stroke="#4a1d10" stroke-width="4" stroke-linecap="round"><path d="M-30-17l14-6M30-17l-14-6"/></g>`}[mood];
  const mouth={feliz:`<path d="M-21 13Q0 41 21 13Z" fill="#7d1f1a"/><path d="M-10 25q10-7 20 0q-9 10-20 0" fill="#ff7d6b"/>`,
    celebra:`<path d="M-25 9Q0 50 25 9Z" fill="#7d1f1a"/><path d="M-13 27q13-9 26 0q-12 13-26 0" fill="#ff7d6b"/>`,
    piensa:`<path d="M-8 23q9-7 19-2" fill="none" stroke="#4a1d10" stroke-width="5" stroke-linecap="round"/>`,
    triste:`<path d="M-14 28q14-13 28 0" fill="none" stroke="#4a1d10" stroke-width="5" stroke-linecap="round"/>`}[mood];
  return `<svg class="sol ${size}" viewBox="-108 -108 216 216" aria-hidden="true"><g class="rays">${r.join("")}</g><circle r="63" fill="#ffd34d"/><path d="M-54 32A63 63 0 0 0 63 0A63 63 0 0 0 45-44A70 70 0 0 1-54 32Z" fill="#ffb52b"/><g fill="#ff8b5e" opacity=".75"><circle cx="-38" cy="12" r="10"/><circle cx="38" cy="12" r="10"/></g><g fill="#4a1d10">${eyes}</g>${mouth}</svg>`;
}
function flores(x,y,s=1){
  const p=[[0,0,17],[20,-7,15],[-19,5,14],[10,15,15],[-8,19,13],[33,8,12],[-31,-5,11],[23,23,11]];
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-42 6q40-46 88 4q-14 42-52 34q-34-6-36-38" fill="#2b7a4b"/>${p.map(([a,b,r],i)=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${["#d0125f","#ee3a86","#b30d50"][i%3]}"/>`).join("")}${p.slice(0,5).map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3" fill="#fff3cc"/>`).join("")}</g>`;
}
function puerta(x,y,w,h,c){return `<path d="M${x} ${y}v${-h+w/2}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w/2}z" fill="#f4d9b0"/><path d="M${x+5} ${y}v${-h+w/2+4}a${w/2-5} ${w/2-5} 0 0 1 ${w-10} 0v${h-w/2-4}z" fill="${c}"/><path d="M${x+w/2} ${y}v${-h+8}" stroke="#0a3d6b" stroke-width="2"/><circle cx="${x+w/2+6}" cy="${y-h*.4}" r="2.500" fill="#ffc72e"/>`}
function ventana(x,y,c="#0f6fba"){return `<rect x="${x-4}" y="${y-4}" width="42" height="54" rx="3" fill="#f4d9b0"/><rect x="${x}" y="${y}" width="34" height="46" fill="#123a5e"/><path d="M${x} ${y}h15v46h-15zM${x+19} ${y}h15v46h-15z" fill="${c}"/><g stroke="#0a4f88" stroke-width="2"><path d="M${x+2} ${y+10}h11m-11 9h11m-11 9h11m-11 9h11M${x+21} ${y+10}h11m-11 9h11m-11 9h11m-11 9h11"/></g><path d="M${x-7} ${y+50}h48v8h-48z" fill="#c8552b"/>`}
function tejado(x,y,w){let s=`<path d="M${x-10} ${y}h${w+20}l-10-22h${-w}z" fill="#d9683a"/>`;for(let i=0;i<w/18;i++)s+=`<path d="M${x+i*18} ${y}q9 12 18 0z" fill="#b94e25"/>`;return s}
function puebloSVG(){
  return `<svg class="pueblo" viewBox="0 0 760 430" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
  <path d="M0 330Q120 236 250 292T520 250T760 270V430H0Z" class="lejos"/>
  <path d="M0 372Q180 300 360 346T760 320V430H0Z" class="cerca"/>
  <g fill="#1f6a45">${[40,74,300,330].map((x,i)=>`<path d="M${x} ${372-i*4}q-15-46 0-92q15 46 0 92"/>`).join("")}</g>
  <path d="M112 430V252h118v178z" fill="#fff"/><path d="M196 430V252h34v178z" fill="#dfe6f3"/>${tejado(112,252,118)}${ventana(134,286)}${puerta(140,430,46,82,"#0f6fba")}
  <path d="M230 430V190h54v240z" fill="#f6f2ff"/><path d="M230 190l27-34 27 34z" fill="#d9683a"/><path d="M247 250v-22a10 10 0 0 1 20 0v22z" fill="#123a5e"/><path d="M252 246q-2-14 5-15t5 15z" fill="#ffc72e"/>
  <path d="M366 430V212h176v218z" fill="#fff"/><path d="M500 430V212h42v218z" fill="#d6def0"/>${tejado(366,212,176)}${ventana(388,246,"#128a86")}${ventana(452,246,"#128a86")}${puerta(420,430,60,104,"#128a86")}
  <path d="M584 430V150h176v280z" fill="#fff"/><path d="M584 430V150h26v280z" fill="#d6def0"/>${tejado(584,150,190)}${ventana(640,186)}${ventana(706,186)}${puerta(644,430,72,128,"#0f6fba")}
  <path d="M284 430l78-60h222l-10 60z" fill="#ead9c3"/><g fill="#cdb698"><ellipse cx="400" cy="398" rx="22" ry="5"/><ellipse cx="462" cy="412" rx="26" ry="6"/><ellipse cx="530" cy="394" rx="20" ry="5"/><ellipse cx="350" cy="418" rx="22" ry="5"/></g>
  <path d="M542 262q22 14 42-8" fill="none" stroke="#7a5a3a" stroke-width="2"/><g>${[["#ffc72e",548,266],["#d0125f",560,268],["#128a86",572,262]].map(([c,x,y])=>`<path d="M${x-5} ${y}h11v15l-5.500-5-5.500 5z" fill="${c}"/>`).join("")}</g>
  ${flores(596,196,1.150)}${flores(628,262,.8)}${flores(526,226,.72)}${flores(118,276,.6)}
  <g transform="translate(600 430)"><path d="M0 0l-5-34h38l-5 34z" fill="#c8552b"/>${flores(14,-46,.55)}</g>
  <g transform="translate(486 430)"><path d="M0 0l-4-26h30l-4 26z" fill="#0f6fba"/><path d="M-1-18h24" stroke="#fff" stroke-width="3"/><path d="M11-26q-22-20-20-38q18 6 20 38q-2-34 14-46q8 22-14 46" fill="#2b7a4b"/></g>
  </svg>`;
}
function azulejo(n,c){
  const k=n%4, p=[];
  for(let i=0;i<8;i++){const a=i*45;
    p.push(k===0?`<path d="M0-8Q13-26 0-44Q-13-26 0-8" transform="rotate(${a})" fill="${i%2?"#ffc72e":"#fff"}"/>`
    :k===1?`<path d="M0-10L9-32L0-46L-9-32Z" transform="rotate(${a})" fill="${i%2?"#fff":"#ffc72e"}"/>`
    :k===2?`<path d="M0-6C22-18 12-42 0-42S-22-18 0-6" transform="rotate(${a})" fill="${i%2?"#fff":"none"}" stroke="#fff" stroke-width="2.500"/>`
    :`<circle cy="-32" r="${i%2?7:11}" transform="rotate(${a})" fill="${i%2?"#ffc72e":"#fff"}"/>`)}
  const q=`<path d="M50 50h-26a26 26 0 0 1 26-26z" fill="#fff"/><path d="M50 50h-14a14 14 0 0 1 14-14z" fill="#ffc72e"/>`;
  return `<svg class="tile" viewBox="-50 -50 100 100" aria-hidden="true"><rect x="-50" y="-50" width="100" height="100" fill="${c}"/>${[0,90,180,270].map(a=>`<g transform="rotate(${a})">${q}</g>`).join("")}${p.join("")}<circle r="15" fill="${c}"/><text y="7" text-anchor="middle" font-family="Sansita,Georgia,serif" font-weight="800" font-size="20" fill="#fff">${n}</text></svg>`;
}
const ICO={
dl:'<path d="M12 3v11m0 0l-4.500-4.500M12 14l4.500-4.500M4 17v3h16v-3"/>',
hoy:'<circle cx="12" cy="12" r="4.500"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10l2 2M19 5l-2 2M7 17l-2 2"/>',
cours:'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>',
cartes:'<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3"/>',
jeux:'<path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>',
musica:'<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',
sol:'<path d="M4 5h16v11h-8l-5 4v-4H4z"/><path d="M8.500 9.500h7M8.500 12.500h4"/>',
progres:'<path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/>',
son:'<path d="M4 9v6h4l5 4V5L8 9zm12 0q2 3 0 6m3-9q4 6 0 12"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
ok:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',
no:'<path d="M6 6l12 12M18 6L6 18"/>',
go:'<path d="M5 12h14m-6-6l6 6-6 6"/>',
lent:'<path d="M3 17h15a4 4 0 0 0 3-4h-3a7 7 0 0 0-14 0zm3 0v2m9-2v2M8 13h6"/>'};
const ico=n=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n]}</svg>`;
