'use strict';
// Besturing, camera, schermpaneel en bewaren op dit apparaat.
const OPSLAG='allconnected_wereld_v1',vraagAlles=new URLSearchParams(location.search).has('alles');
const leegSt=()=>({v:1,intro:false,klaar:{},mel:{},gesprek:{},zeker:{},advies:'',slot:{},af:false});
let st=leegSt();try{const o=JSON.parse(localStorage.getItem(OPSLAG));if(o&&o.v===1)st={...st,...o}}catch(e){}
const bewaar=()=>{try{localStorage.setItem(OPSLAG,JSON.stringify(st))}catch(e){}};
// beweging staat standaard aan; de knop zet haar uit en die keuze blijft bewaard
let rustig=false;try{const b=localStorage.getItem(OPSLAG+'_rust');if(b)rustig=b==='1'}catch(e){}
function zetRust(r,bewaren){rustig=r;document.body.classList.toggle('rustig',r);$('beweging').textContent=r?'Beweging aan':'Beweging uit';if(bewaren)try{localStorage.setItem(OPSLAG+'_rust',r?'1':'0')}catch(e){}}
let plat=!gl,plek='plein',run=0,tijd=0,geluid=true,spreker='',spreekTot=0;
// stem = profiel in sprAAk; de vragen onder 'Jij' leest sAArtje voor
const WIE={saartje:{naam:'sAArtje',kl:'#b81f68',stem:'saartje'},aadje:{naam:'AAdje',kl:'#0b6b73',stem:'aadje'},jij:{naam:'Jij',kl:'#6a2fc0',stem:'saartje'},
 ria:{naam:'Ria',kl:'#8a4b00',stem:'gast-vrouw'},yusuf:{naam:'Yusuf',kl:'#246b43',stem:'gast-man'},ineke:{naam:'Ineke',kl:'#a82f5c',stem:'gast-vrouw'},
 gerda:{naam:'Gerda',kl:'#2a6f6b',stem:'gast-vrouw'},rob:{naam:'Rob',kl:'#a04312',stem:'gast-man'},wim:{naam:'Wim',kl:'#2f5c9e',stem:'gast-man'},omar:{naam:'Omar',kl:'#a5501a',stem:'gast-man'},
 els:{naam:'Els',kl:'#6a4aa8',stem:'gast-vrouw'},bram:{naam:'Bram',kl:'#1f6e6a',stem:'gast-man'},nadia:{naam:'Nadia',kl:'#a82f5c',stem:'gast-vrouw'},karin:{naam:'Karin',kl:'#2a63a8',stem:'gast-vrouw'},joop:{naam:'Joop',kl:'#5a6b22',stem:'gast-man'},hanna:{naam:'Hanna',kl:'#4b5f86',stem:'gast-vrouw'},peter:{naam:'Peter',kl:'#4d5f50',stem:'gast-man'}};

// ---------- elementen ----------
function el(t,o={},...k){const e=document.createElement(t);for(const[a,v]of Object.entries(o)){if(a==='cls')e.className=v;else if(a==='tekst')e.textContent=v;else if(a.startsWith('on'))e.addEventListener(a.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(a,v===true?'':v)}e.append(...k.filter(Boolean));return e}
const alineas=t=>t.split('\n').filter(Boolean).map(r=>el('p',{tekst:r}));
function kop(id){const c=canvas(88,88),g=c.getContext('2d');if(ROBOTS[id]){const r=ROBOTS[id];const[x,y,w,h]=GIDS[id].hoofd,k=88/Math.max(w,h);g.drawImage(r.img,x,y,w,h,(88-w*k)/2,(88-h*k)/2,w*k,h*k)}else{g.fillStyle=WIE[id].kl;g.beginPath();g.arc(44,44,42,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(44,35,14,0,7);g.fill();g.beginPath();g.ellipse(44,72,25,20,0,Math.PI,0);g.fill()}c.setAttribute('aria-hidden','true');return c}

// ---------- paneel ----------
const pan=$('paneel');
function dicht(){pan.hidden=true;document.body.classList.remove('paneel-open');pan.replaceChildren();zwijg()}
function paneel(wie,inhoud,knoppen,o={}){zwijg();const w=WIE[wie];pan.className=o.groot?'groot':'';pan.style.setProperty('--wie',w.kl);
 const luister=profielVan(wie)?'Luister':'Lees voor';pan.dataset.wie=wie;
 const lees=el('button',{cls:'lees',type:'button','aria-label':luister,title:luister,'data-rust':luister,onclick:()=>leesVoor(lees,wie,pan)});lees.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>'+luister+'</span>';
 const body=el('div',{cls:'tekst'},...inhoud);pan.replaceChildren(el('div',{cls:'kop'},kop(wie),el('strong',{tekst:w.naam}),o.stap&&el('span',{cls:'stap',tekst:o.stap}),!o.stil&&lees),body,el('div',{cls:'knoppen'+(o.kolom?' kolom':'')},...knoppen));pan.hidden=false;document.body.classList.add('paneel-open');pan.scrollTop=0;
 const txt=body.textContent;spreker=wie;spreekTot=tijd+Math.min(5,.6+txt.length*.035);(o.focus||pan).focus({preventScroll:true});if(!o.stil)praatVanzelf()}
const knop=(t,fn,cls='')=>el('button',{type:'button',cls,tekst:t,onclick:fn});
const zolang=(r,f)=>v=>{if(r===run)f(v)};
function zeg(wie,tekst,o={}){return new Promise(ok=>{const r=run,k=knop(o.knop||'Verder',zolang(r,ok),'hoofd');paneel(wie,[...alineas(tekst),o.extra],[k],{...o,focus:k})})}
function kies(wie,vraag,opties,o={}){return new Promise(ok=>{const r=run;paneel(wie,[...alineas(vraag),o.extra],opties.map((t,i)=>knop(t,zolang(r,()=>ok(i)),'optie')),{kolom:true,...o})})}
// eigen inhoud; klaar() geeft een tekst terug als er nog iets mist
// goed antwoord: het scherm blijft staan, zodat je het nog kunt nalezen. Pas met Verder ga je door
function blijf(k,mis,t,door){toon('goed');for(const i of pan.querySelectorAll('input,select,.bron button,button.opnieuw'))i.disabled=true;mis.textContent=t;mis.classList.add('goed');const v=knop('Verder',e=>{if(e.detail<2)door()},'hoofd');k.replaceWith(v);v.focus({preventScroll:true});mis.scrollIntoView({block:'nearest'})}
function vul(wie,inhoud,knopTekst,klaar,o={}){return new Promise(ok=>{const r=run,mis=el('span',{cls:'mis',role:'status'}),k=knop(knopTekst,()=>{const m=klaar();if(m)mis.textContent=m;else if(o.goed)blijf(k,mis,o.goed,zolang(r,ok));else zolang(r,ok)()},'hoofd');paneel(wie,inhoud,[k,mis],o)})}
// vraag met één goed antwoord; bij een fout antwoord komt er uitleg en mag je opnieuw
// na een fout antwoord geeft sAArtje de uitleg, want die gaat over de klant
async function vraag(wie,tekst,opties,goed,uitleg,o={}){let uit=[];for(;;){const over=opties.map((_,i)=>i).filter(i=>!uit.includes(i)),i=over[await kies(wie,tekst,over.map(i=>opties[i]),o)];if(i===goed){toon('goed');await zeg(o.juist||o.na||wie,uitleg[i],{stap:o.stap});return}uit.push(i);await zeg(o.na||(WIE[wie].stem?.startsWith('gast-')?'saartje':wie),uitleg[i],{stap:o.stap,knop:'Nog een keer kijken'})}}
const wacht=ms=>new Promise(ok=>{const r=run;setTimeout(()=>r===run&&ok(),ms)});

// ---------- voorlezen en geluid ----------
// de stemmen zelf staan in stem.js
opSpraak=aan=>{spreekTot=aan?tijd+999:0};
let ac=null;
function toon(soort){if(!geluid||plek==='stil')return; // in de stille kamer geen piepjes
 try{ac=ac||new AudioContext();ac.resume();const n=soort==='aan'?[392,494,587,784,988]:soort==='deur'?[294,370,440,587]:[587,784];n.forEach((f,i)=>{const t=ac.currentTime+i*(soort==='goed'?.09:.13),o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+(soort==='goed'?.35:.9));o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1)})}catch(e){}}

// ---------- aanwijspunten ----------
let punten=[];
function setPunten(l){boven=null;cv.style.cursor='';$('punten').replaceChildren();punten=l.map(p=>{const q={...p},b=el('button',{type:'button',cls:'punt '+(p.soort||''),'aria-label':p.label,onclick:()=>p.fn(q)},el('i',{'aria-hidden':'true'}),el('span',{tekst:p.label}),p.sub&&el('small',{tekst:p.sub}));if(p.kl)b.style.setProperty('--kl',p.kl);$('punten').append(b);q.b=b;return q})}
function plaatsPunten(){for(const p of punten){const q=opScherm(p.pos);if(q&&plek!=='plein'){const m=Math.min(Math.max(p.b.offsetWidth,p.b.children[1].offsetWidth)/2+6,kijk.W/2),rechts=!pan.hidden&&zijMQ.matches?pan.offsetWidth+16:0;q[0]=clamp(q[0],m,Math.max(m,kijk.W-m-rechts));q[1]=clamp(q[1],70,kijk.H-70)}const uit=!q||q[0]<-20||q[0]>kijk.W+20||q[1]<10||q[1]>kijk.H;p.b.style.visibility=uit?'hidden':'';if(!uit){p.b.style.transform=`translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px) translate(-50%,-50%)`;p.b.style.zIndex=Math.round(500-q[2]*4)}}}

// ---------- camera ----------
let draai=0,hel=0,dDraai=0,dHel=0,cam={van:null,naar:null,t:1,d:1},loop=null;const toets=new Set();
let dichtbij=false,buiten=false; // buiten: AAdje wacht buiten de stille kamer
// staand scherm: bij een overzicht verder naar achteren, anders past de plek niet in beeld
const ruim=(z,naam)=>kijk.W<kijk.H&&['overzicht','router','usb','open'].includes(naam)?[add(z[1],mul(sub(z[0],z[1]),1.45)),z[1]]:z;
function zicht(naam,d=1.3){dichtbij=['ria','yusuf','ineke','bewoner','laptop','stekker','router','scherm','omar','huis','klant','scherm1','scherm2','usb','open','bakken'].includes(naam);const z=DEC[plek]?.zicht?.[naam];if(!z||plat)return;cam={van:[kijk.oog.slice(),cam.basis||kijk.punt.slice()],naar:ruim(z,naam),t:0,d:rustig?.01:d};}
function zetZicht(naam){dichtbij=false;const z=ruim(DEC[plek].zicht[naam],naam);cam={van:z,naar:z,t:1,d:1};dDraai=dHel=0}
function loopNaar(x,z,kx,kz,fn){const d=Math.hypot(x-kijk.oog[0],z-kijk.oog[2]);loop={van:[kijk.oog[0],kijk.oog[2]],naar:[x,z],h0:draai,h1:Math.atan2(kx-x,-(kz-z)),t:0,d:rustig?.05:clamp(d/7,.7,3.2),fn};while(loop.h1-loop.h0>Math.PI)loop.h1-=2*Math.PI;while(loop.h1-loop.h0<-Math.PI)loop.h1+=2*Math.PI}
function vrijePlek(x,z){x=clamp(x,-17,17);z=clamp(z,-12.6,12.8);for(const p of Object.values(PLEKKEN)){const c=Math.cos(p.r),s=Math.sin(p.r),a=x-p.x,b=z-p.z,lx=a*c-b*s,lz=a*s+b*c;if(Math.abs(lx)<4.1&&lz<2.6&&lz>-4){x+=s*(2.6-lz);z+=c*(2.6-lz)}}return[x,z]}
function camera(dt){
 if(plek==='plein'){let vx=0,vz=0;if(toets.has('ArrowLeft')||toets.has('q'))draai-=dt*1.6;if(toets.has('ArrowRight')||toets.has('e'))draai+=dt*1.6;if(toets.has('ArrowUp')||toets.has('w'))vz+=1;if(toets.has('ArrowDown')||toets.has('s'))vz-=1;if(toets.has('a'))vx-=1;if(toets.has('d'))vx+=1;
  if((vx||vz)&&pan.hidden){loop=null;const k=dt*6.5/Math.hypot(vx,vz),s=Math.sin(draai),c=Math.cos(draai);[kijk.oog[0],kijk.oog[2]]=vrijePlek(kijk.oog[0]+(s*vz+c*vx)*k,kijk.oog[2]+(-c*vz+s*vx)*k);stap+=dt}
  if(loop){loop.t+=dt/loop.d;const u=ease(loop.t);[kijk.oog[0],kijk.oog[2]]=[mix(loop.van[0],loop.naar[0],u),mix(loop.van[1],loop.naar[1],u)];draai=mix(loop.h0,loop.h1,ease(loop.t*1.5));stap+=dt*(1-Math.abs(u*2-1));if(loop.t>=1){const f=loop.fn;loop=null;f&&f()}}
  kijk.oog[1]=1.75+(rustig?0:Math.abs(Math.sin(stap*6))*.035);kijk.punt=[kijk.oog[0]+Math.sin(draai)*Math.cos(hel),kijk.oog[1]+Math.sin(hel),kijk.oog[2]-Math.cos(draai)*Math.cos(hel)]}
 else{cam.t=Math.min(1,cam.t+dt/cam.d);const u=ease(cam.t);kijk.oog=mix3(cam.van[0],cam.naar[0],u);cam.basis=mix3(cam.van[1],cam.naar[1],u);if(!sleep){dDraai*=Math.exp(-dt*.5);dHel*=Math.exp(-dt*.5)}const v=sub(cam.basis,kijk.oog),a=dDraai+(rustig?0:Math.sin(tijd*.31)*.008),c=Math.cos(a),s=Math.sin(a);kijk.punt=add(kijk.oog,[v[0]*c-v[2]*s,v[1]+dHel*3+(rustig?0:Math.sin(tijd*.23)*.015),v[0]*s+v[2]*c])}
 const z=zijMQ.matches,doel=pan.hidden||z?0:Math.min(.5,pan.offsetHeight/innerHeight),doelX=pan.hidden||!z?0:Math.min(.6,(pan.offsetWidth+16)/innerWidth),k=1-Math.exp(-dt*5);kijk.schuif+=(doel-kijk.schuif)*k;kijk.schuifX+=(doelX-kijk.schuifX)*k;
}
let stap=0,sleep=null;const zijMQ=matchMedia('(orientation:landscape) and (max-height:560px)');
cv.addEventListener('pointerdown',e=>{sleep={x:e.clientX,y:e.clientY,tot:0};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!sleep)return;const x=e.clientX-sleep.x,y=e.clientY-sleep.y;sleep.x=e.clientX;sleep.y=e.clientY;sleep.tot+=Math.abs(x)+Math.abs(y);if(plek==='plein'){if(!loop){draai-=x*.0042;hel=clamp(hel+y*.003,-.35,.5)}}else{dDraai=clamp(dDraai-x*.0016,-.4,.4);dHel=clamp(dHel+y*.0012,-.2,.25)}});
// kijkrichting onder de muis, en het gebouw dat daar staat (maten in het gebouw zelf: half breed, hoog, achter, voor)
const MAAT=Object.fromEntries(VOLG.map(id=>[id,[3.7,3.3,-2.4,1.6]]));
function straal(e){const A=kijk.as,r=cv.getBoundingClientRect(),nx=(e.clientX-r.left)/kijk.W*2-1,ny=1-(e.clientY-r.top)/kijk.H*2;return norm(add(add(mul(A.x,(nx+kijk.schuifX)*kijk.tan[0]),mul(A.y,(ny-kijk.schuif)*kijk.tan[1])),mul(A.z,-1)))}
function gebouw(d){const o=kijk.oog;let best=null,ver=d[1]<0?-o[1]/d[1]:1e9;for(const[id,[b,h,z0,z1]]of Object.entries(MAAT)){const p=PLEKKEN[id],c=Math.cos(p.r),s=Math.sin(p.r),x=o[0]-p.x,z=o[2]-p.z,O=[x*c-z*s,o[1],x*s+z*c],D=[d[0]*c-d[2]*s,d[1],d[0]*s+d[2]*c],lo=[-b,0,z0],hi=[b,h,z1];let a=0,e=1e9;for(let i=0;i<3;i++){if(Math.abs(D[i])<1e-6){if(O[i]<lo[i]||O[i]>hi[i])a=1e9;continue}const u=(lo[i]-O[i])/D[i],v=(hi[i]-O[i])/D[i];a=Math.max(a,Math.min(u,v));e=Math.min(e,Math.max(u,v))}if(a<=e&&a<ver+.01){ver=a;best=id}}return best}
let boven=null;
function wijs(id){if(id===boven)return;boven=id;cv.style.cursor=id?'pointer':'';for(const p of punten)if(p.id)p.b.classList.toggle('wijs',p.id===id)}
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')wijs(!sleep&&plek==='plein'&&!loop&&kijk.as?gebouw(straal(e)):null)});
cv.addEventListener('pointerleave',()=>wijs(null));
cv.addEventListener('pointerup',e=>{const s=sleep;sleep=null;if(!s||s.tot>8||plek!=='plein'||loop)return;const d=straal(e),g=gebouw(d);if(g){wijs(null);bezoek(g);return}if(!pan.hidden||d[1]>-.03)return;const k=Math.min(-kijk.oog[1]/d[1],22),[x,z]=vrijePlek(kijk.oog[0]+d[0]*k,kijk.oog[2]+d[2]*k);loopNaar(x,z,x+d[0]*5,z+d[2]*5)});
cv.addEventListener('pointercancel',()=>sleep=null);
const tk=e=>e.key.length===1?e.key.toLowerCase():e.key;
addEventListener('keydown',e=>{if(e.repeat&&(e.key==='Enter'||e.key===' ')&&e.target.matches?.('button'))e.preventDefault()},true);
addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select')||e.ctrlKey||e.altKey||e.metaKey||document.querySelector('dialog[open]'))return;const k=tk(e);if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d','q','e'].includes(k)){toets.add(k);if(k.startsWith('Arrow')&&pan.hidden)e.preventDefault()}});
addEventListener('keyup',e=>toets.delete(tk(e)));addEventListener('blur',()=>toets.clear());

// ---------- robots in beeld ----------
const RP={};
const hoekVerschil=a=>Math.atan2(Math.sin(a),Math.cos(a));
function robotsBij(dt,snap){const S=DEC[plek];S.poppen=['saartje','aadje'].map((id,i)=>{const r=ROBOTS[id];let x,z;if(plek==='plein'){const s=Math.sin(draai),c=Math.cos(draai),zij=(i?1:-1)*(kijk.W<700?.95:2.1),v=kijk.W<700?5.4:4.6;x=kijk.oog[0]+s*v+c*zij;z=kijk.oog[2]-c*v+s*zij}else{[x,z]=S.plek[i];// staand scherm: beide gidsen samen naar het midden van het beeld schuiven
  if(kijk.W<kijk.H){const[o,p]=S.zicht.overzicht,f=norm([p[0]-o[0],0,p[2]-o[2]]),rx=-f[2],rz=f[0],m=S.plek.reduce((t,q)=>t+(q[0]-o[0])*rx+(q[1]-o[2])*rz,0)/2;x-=rx*m;z-=rz*m}}
 const k=snap?1:1-Math.exp(-dt*3.2),vx=(x-r.x)*k,vz=(z-r.z)*k,v=snap?0:Math.hypot(vx,vz)/Math.max(dt,.001);r.x+=vx;r.z+=vz;r.gang=snap||rustig?0:mix(r.gang,clamp(v/2.2),.12);r.fase+=dt*Math.min(v,4)*4.5;
 const dx=kijk.oog[0]-r.x,dz=kijk.oog[2]-r.z,naarCam=Math.atan2(dx,dz),doel=r.gang>.3?Math.atan2(vx,vz):naarCam+(plek==='plein'?(i?-.25:.25):(i?-.35:.35)),w=snap?1:1-Math.exp(-dt*4);
 r.yaw+=hoekVerschil(doel-r.yaw)*w;r.kop+=(clamp(hoekVerschil(naarCam-r.yaw),-.8,.8)-r.kop)*(snap?1:1-Math.exp(-dt*6));
 const hop=rustig?0:Math.abs(Math.sin(r.fase))*.035*r.gang;zetPlaat(RP[id].v,[[r.x-.6,.045,r.z+.42],[r.x+.6,.045,r.z+.42],[r.x+.6,.045,r.z-.42],[r.x-.6,.045,r.z-.42]]);RP[id].ver=Math.hypot(dx,dz);
 return poseer(id,r,rustig?0:tijd,{praat:!pan.hidden&&(spreker==='jij'?'saartje':spreker)===id&&tijd<spreekTot,hop,rustig})});
 S.robots=[RP.saartje.v,RP.aadje.v];if(plek==='stil'&&buiten){S.poppen.length=1;S.robots.length=1}if(plek!=='plein'&&(dichtbij||(kijk.W<kijk.H&&!pan.hidden&&(!ROBOTS[spreker]||punten.length)))){S.poppen=[];S.robots=[]}}

// ---------- plaats wisselen ----------
// naar een plek: de camera loopt door. Terug naar de studio: kort donker.
async function naar(id,na){run++;const r=run,terug=id==='plein',glij=!terug&&plek==='plein'&&!rustig&&!plat;dicht();setPunten([]);loop=null;toets.clear();document.body.dataset.plek=id;
 if(!glij){$('sluier').classList.add('dicht');await new Promise(k=>setTimeout(k,rustig||plat?20:380));if(r!==run)return}
 const van=[kijk.oog.slice(),kijk.punt.slice()];plek=id;snip=null;$('plaats').textContent=terug?'Het buurthuis':PLEKKEN[id].naam;$('terug').hidden=terug;$('slotknop').hidden=true;$('balk').hidden=!terug;
 if(!plat){inrichten(st,terug?'':id);dichtbij=false;if(terug){hel=0;hubStand()}else if(glij){dDraai=dHel=0;cam={van,naar:ruim(DEC[id].zicht.overzicht,'overzicht'),t:0,d:1.2}}else zetZicht('overzicht');camera(0);robotsBij(0,!glij)}
 $('sluier').classList.remove('dicht');if(na)na()}
// terug in de studio sta je voor de plek waar je net was
let laatste='';function hubStand(){const p=PLEKKEN[laatste];if(!p)return;kijk.oog=[p.sx*.45,1.75,p.sz*.45+3];draai=Math.atan2(p.x-kijk.oog[0],-(p.z-kijk.oog[2]))}
const aantal=()=>VOLG.filter(k=>st.klaar[k]).length;
// de balie eerst, daarna vrije volgorde; de stille kamer pas na de gesprekstafel, want daar leer je doorvragen
function dichtOm(id){if(vraagAlles||id==='balie'||st.klaar[id])return'';return!st.klaar.balie?'Eerst de balie':id==='stil'&&!st.klaar.gesprek?'Eerst de gesprekstafel':''}
function balk(){document.body.classList.toggle('alles',alles());$('slotknop').hidden=!alles()||plek!=='plein';$('slotknop').textContent=st.af?'Afsluiting':'Middag afsluiten';$('uitleg').textContent='Naar een plek: klik op een bord. Lopen: klik op de vloer of gebruik de pijltjes. Rondkijken: sleep met de muis.';
 $('balk').replaceChildren(...Object.entries(PLEKKEN).map(([id,p])=>{const af=st.klaar[id],op=dichtOm(id),b=el('button',{type:'button',cls:(af?'af':'')+(op?' slot':''),onclick:()=>bezoek(id)},el('i',{'aria-hidden':'true',tekst:af?'✓':''}),el('span',{tekst:p.naam}),el('small',{tekst:af?'Klaar, mag nog een keer':op||p.sub}));b.style.setProperty('--kl',p.kl);return b}));$('teller').textContent=`${aantal()} van ${VOLG.length} plekken klaar`}
function pleinPunten(){if(plat){setPunten([]);return}setPunten(Object.entries(PLEKKEN).map(([id,p])=>({id,label:p.naam,sub:st.klaar[id]?'Klaar':dichtOm(id)||p.sub,soort:'bord'+(dichtOm(id)?' slot':''),kl:p.kl,pos:[p.x-Math.sin(p.r)*2,p.bh,p.z-Math.cos(p.r)*2],fn:()=>bezoek(id)})))}
function bezoek(id){if(!st.intro){st.intro=true;bewaar()}if(dichtOm(id)){run++;const eerst=!st.klaar.balie;zeg(eerst?'aadje':'saartje',eerst?'Ik wil ook meteen beginnen! Maar bij de balie staan al drie mensen te wachten.\nGa eerst naar plek 1.':'In de stille kamer voer je moeilijke gesprekken. Leer eerst doorvragen aan de gesprekstafel, plek 2.',{knop:'Oké'}).then(dicht);return}
 dicht();laatste=id;const p=PLEKKEN[id],start=()=>naar(id,()=>VERHAAL[id]());if(plat)start();else loopNaar(p.sx,p.sz,p.x,p.z,start)}
const zr=[0,0,0,0,0,0];
function licht(dt){const S=DEC.plein,feest=!!st.af&&plek==='plein';VOLG.forEach((id,i)=>{const d=feest?30:st.klaar[id]?9.5:plek===id?8:0,v=zr[i];zr[i]=rustig?d:d>v?Math.min(d,v+dt*(v<10?7:20)):Math.max(d,v-dt*12);const p=PLEKKEN[id];S.zones.splice(i*4,4,p.x,p.z,zr[i],st.klaar[id]&&zr[i]<d-.1&&!rustig?1:0)});S.zones.splice(24,4,0,2,11,0)}
// plek afronden: terug naar het plein, waar een stuk van de wereld aangaat
function afronden(id,wie,t){const nieuw=!st.klaar[id];st.klaar[id]=true;bewaar();naar('plein',async()=>{const p=PLEKKEN[id];if(!plat){const s=Math.sin(p.r),c=Math.cos(p.r);kijk.oog=[s*7,1.75,NOK[2]+c*7];draai=Math.atan2(p.x-kijk.oog[0],-(p.z-kijk.oog[2]));camera(0);robotsBij(0,true);if(nieuw)zr[VOLG.indexOf(id)]=0;if(!rustig&&id!=='stil')snip={t:tijd+.6,p:[p.x+s*2,.5,p.z+c*2]}}kompasTekenenAls();balk();pleinPunten();if(id!=='stil')toon('aan');await zeg(wie,t,{knop:'Verder in het buurthuis',extra:id==='stil'&&st.over?null:naarTaken(p)});dicht();if(alles()&&!st.af)afsluiten()})}
// afsluiting: kan pas als alle plekken klaar zijn
function afsluiten(){run++;dicht();VERHAAL.slot()}
function eindfeest(){naar('plein',async()=>{if(!plat){kijk.oog=[0,1.75,11.5];draai=0;hel=.04;camera(0);robotsBij(0,true);if(!rustig)snip={t:tijd+.8,p:[0,.5,1]}}kompasTekenenAls();balk();pleinPunten();toon('aan');
 await zeg('aadje','Iedereen is er nog! En kijk eens naar buiten: in alle huizen brandt licht.');
 await zeg('saartje','Dat komt door jou. Je luisterde eerst, en daarna hielp je pas. Zo raakte de hele buurt verbonden.\nOpen je meldingenlijst met de gele knop en sla hem op voor je portfolio. Daarna ben je klaar voor de echte dagtaken.',{knop:'Rondkijken',extra:el('p',{cls:'doen'},el('b',{tekst:'Nu in het echt: '}),el('a',{href:'https://teraasupportlab.github.io/Medewerker-ICT/all-connected/menu.html',target:'_blank',rel:'noopener',tekst:'Open All Connected'}))});dicht()})}
const naarTaken=p=>el('p',{cls:'doen'},el('b',{tekst:'Nu in het echt: '}),`${p.taken}. `,el('a',{href:'https://teraasupportlab.github.io/Medewerker-ICT/all-connected/menu.html',target:'_blank',rel:'noopener',tekst:'Open All Connected'}));
const kompasTekenenAls=()=>{if(!plat||DEC.plein)kompasTekenen(st)};
function plein(){naar('plein',()=>{balk();pleinPunten();kompasTekenenAls()})}

// ---------- lus ----------
let vorige=0,beeld=0,som=0,tel=0;
function lus(ms){requestAnimationFrame(lus);if(plat||document.hidden||!DEC[plek]?.lvp){vorige=ms;return}const dt=clamp((ms-vorige)/1000||.016,0,.05);som+=ms-vorige;vorige=ms;tijd+=dt;beeld++;if(++tel===60){const g=som/60;if(g>34&&g<200&&dpr>.7)dpr=Math.max(.7,dpr*.87);som=tel=0}
 camera(dt);licht(dt);robotsBij(dt);buurtleven();
 richtCamera();teken(DEC[plek],tijd);plaatsPunten()}
function zetPlat(p,bewaren){plat=p;document.body.classList.toggle('plat',plat);$('weergave').textContent=plat?'Met 3D':'Zonder 3D';$('weergave').setAttribute('aria-pressed',plat);if(bewaren)try{localStorage.setItem(OPSLAG+'_plat',plat?1:0)}catch(e){}}
// de eerste keer kijk je meteen naar de balie
function beginStand(){kijk.oog=[0,1.75,11.5];draai=st.klaar.balie?0:-.97}
// robots, personen en wereld worden al gebouwd terwijl je het startscherm leest
let bouwt=null,loopt=false;
const bouwAlles=()=>bouwt||(bouwt=(async()=>{if(matchMedia('(pointer:coarse)').matches)FIJN=1.45;const robots=Promise.all(['aadje','saartje'].map(soort=>BOUW.vraag({soort,ver:true})));startMotor();bouwWereld();const[aadje,saartje]=await robots;bouwPoppen({aadje,saartje});for(const id of['saartje','aadje'])RP[id]={v:vlek(0,0,1)};if(FIJN===1)for(const soort of['aadje','saartje'])BOUW.vraag({soort}).then(d=>fijnePop(soort,d))})());
async function start3d(){if(loopt||!gl)return;await bouwAlles();if(loopt)return;loopt=true;schaduwKaart(DEC.plein);inrichten(st,'');beginStand();requestAnimationFrame(t=>{vorige=t;requestAnimationFrame(lus)})}
$('weergave').onclick=async()=>{const naar2d=!plat;if(naar2d||gl){zetPlat(naar2d,true);if(!plat)await start3d();plein()}};
if(!gl)$('weergave').hidden=true;
$('terug').onclick=plein;$('slotknop').onclick=afsluiten;$('beweging').onclick=()=>zetRust(!rustig,true);zetRust(rustig);$('geluid').onclick=e=>{geluid=!geluid;e.currentTarget.textContent=geluid?'Geluid uit':'Geluid aan';if(geluid)praatVanzelf();else zwijg()};
$('wis').onclick=()=>$('wisvraag').showModal();$('wisja').onclick=()=>{st=leegSt();try{localStorage.removeItem(OPSLAG)}catch(e){}zr.fill(0);laatste='';$('wisvraag').close();if(!plat)beginStand();plein();setTimeout(()=>VERHAAL.intro(),600)};
const menu=$('menu'),mk=$('menuknop'),menuDicht=()=>{menu.classList.remove('open');mk.setAttribute('aria-expanded','false')};mk.onclick=e=>{e.stopPropagation();const o=menu.classList.toggle('open');mk.setAttribute('aria-expanded',o)};menu.addEventListener('click',e=>{if(e.target.closest('button'))menuDicht()});addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,#menuknop'))menuDicht()});addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){menuDicht();mk.focus()}});
$('bonknop').onclick=()=>{$('boninhoud').replaceChildren(...bonInhoud());$('kaart').replaceChildren(...bonInhoud());$('bonmelding').textContent='';$('bondialoog').showModal();$('bondialoog').scrollTop=0};$('docent').onclick=()=>{$('docentinfo').showModal();$('docentinfo').scrollTop=0};for(const b of document.querySelectorAll('dialog [data-sluit]'))b.onclick=()=>b.closest('dialog').close();
$('bonprint').onclick=()=>print();$('bonkopie').onclick=async()=>{let t='Gekopieerd. Plak het in Excel.';try{await navigator.clipboard.writeText(lijstTekst())}catch(e){t='Kopiëren lukt niet. Gebruik printen.'}$('bonmelding').textContent=t};
$('begin').onclick=async()=>{laadStemmen();if(!plat&&!loopt){$('begin').disabled=true;$('begin').textContent='Even laden';await bouwAlles().catch(()=>{})}$('start').hidden=true;$('app').hidden=false;try{if(!plat)await start3d()}catch(e){console.error(e);zetPlat(true)}naar('plein',()=>{balk();pleinPunten();kompasTekenenAls();VERHAAL.welkom()})};
laadRobots().then(()=>{let p=null;try{p=localStorage.getItem(OPSLAG+'_plat')}catch(e){}zetPlat(!gl||p==='1'||(p==null&&innerWidth<700));for(const id of['saartje','aadje'])$('gids-'+id).src=ROBOTBEELD[id];$('begin').disabled=false;$('begin').textContent=st.intro?'Ga verder':'Begin';if(!plat)bouwAlles().catch(()=>{})});
