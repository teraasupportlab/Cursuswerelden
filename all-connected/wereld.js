'use strict';
// Het buurthuis: één open zaal met zes plekken, met de straat eromheen. Elke plek heeft een eigen assenstelsel:
// x = links/rechts, y = hoogte, z = naar het midden van de zaal toe.
// Elke plek hoort bij twee huizen. Is de plek klaar, dan gaan daar de lampen aan en loopt er een lichtlijn naar het buurthuis.
const K={donker:'#1d1530',paars:'#9447f0',lila:'#d594ff',licht:'#e5c7fe',diep:'#5a4494',creme:'#f4eef8',hout:'#c0905f',houtd:'#7d5a3c',grijs:'#8b9499',zwart:'#23282b',wit:'#ffffff',groen:'#3fa66b',blauw:'#3a7fd0',geel:'#ffd166',oranje:'#e07b39',roest:'#a04312',zalm:'#b79be0'};
const DEC={};
function bordje(t,o={}){const w=o.w||512,h=o.h||128,c=canvas(w,h),g=c.getContext('2d');g.fillStyle=o.bg||K.donker;g.fillRect(0,0,w,h);if(o.streep){g.fillStyle=o.streep;g.fillRect(0,h-12,w,12)}g.fillStyle=o.kl||'#fff';g.textAlign='center';g.textBaseline='middle';let m=h*.55;g.font=`700 ${m}px "Segoe UI",sans-serif`;while(g.measureText(t).width>w*.9){m-=2;g.font=`700 ${m}px "Segoe UI",sans-serif`}g.fillText(t,w/2,h*.5);return c}
const hoek=(b,x,y,z,w,h)=>[[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]].map(q=>b.p(q));
const maak=(b,x,y,z,w,h,c,o)=>maakPlaat(hoek(b,x,y,z,w,h),{tex:maakTex(c),cv:c,...o});
let vlekT=null;
function vlek(x,z,w,d=w,y=.03){if(!vlekT){const c=canvas(64,64),g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(0,0,0,.5)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);vlekT=maakTex(c)}return maakPlaat([[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]],{tex:vlekT,knip:.004})}

// ---------- de zes plekken ----------
const PLEKKEN={
 balie:{naam:'1. Balie',sub:'Wie help je eerst?',x:-14.2,z:2.6,r:Math.PI/2,kl:'#9447f0',taken:'P2.05 en meldingen bijhouden'},
 gesprek:{naam:'2. Gesprekstafel',sub:'De vraag achter de vraag',x:-12.2,z:-7.2,r:Math.PI/4,kl:'#d6457a',taken:'P2.01, P2.06 en P2.17'},
 netwerk:{naam:'3. Netwerkhoek',sub:'Kabel, router en wifi',x:-4.3,z:-10,r:.12,kl:'#3a7fd0',taken:'P2.07, P2.08 en P2.19'},
 veilig:{naam:'4. Veilig online',sub:'Echt of nep?',x:4.3,z:-10,r:-.12,kl:'#3fa66b',taken:'P2.14 en P2.20'},
 reparatie:{naam:'5. Reparatietafel',sub:'Maken of hergebruiken',x:12.2,z:-7.2,r:-Math.PI/4,kl:'#e3a008',taken:'P2.02, P2.18 en P2.21'},
 stil:{naam:'6. Stille kamer',sub:'Een gevoelige vraag',x:14.2,z:2.6,r:-Math.PI/2,kl:'#2a9d9a',taken:'P2.12 en P2.13'}};
const VOLG=Object.keys(PLEKKEN),alles=()=>VOLG.every(k=>st.klaar[k]); // alles klaar: dan kan de middag worden afgesloten (st.af)
for(const p of Object.values(PLEKKEN)){p.bh=4.15;p.sx=p.x+Math.sin(p.r)*4.7;p.sz=p.z+Math.cos(p.r)*4.7}
// van plek-maten naar studio-maten
const W=(id,[x,y,z])=>{const p=PLEKKEN[id],c=Math.cos(p.r),s=Math.sin(p.r);return[p.x+x*c+z*s,y,p.z-x*s+z*c]};
// ---------- losse onderdelen ----------
function persoon(b,x,z,r,o={}){const huid=o.huid||'#e2b08c',shirt=o.shirt||K.roest,broek=o.broek||'#2f3d52',haar=o.haar||'#3b2a20',zit=o.zit;b.op(x,o.y||0,z,r,b=>{const y=zit?.46:.84;
 if(zit){for(const s of[-1,1]){b.staaf([s*.1,.52,0],[s*.11,.52,.42],.15,broek);b.staaf([s*.11,.5,.42],[s*.11,.05,.44],.12,broek);b.doos(s*.11,0,.5,.12,.08,.26,'#e8e8e8')}}
 else for(const s of[-1,1]){b.cil(s*.1,.06,0,.075,.8,broek,0,.09,10);b.doos(s*.1,0,.05,.12,.08,.28,'#e8e8e8')}
 b.cil(0,y-.02,0,.17,.5,shirt,0,.215,14);b.bol(0,y+.48,0,.215,shirt,0,.45,0,.5);
 const A=o.arm||'neer';for(const s of[-1,1]){const S=[s*.23,y+.46,0];let E=[s*.28,y+.2,.03],H=[s*.26,y-.04,.1];if(zit||A==='voor'){E=[s*.27,y+.22,.1];H=[s*.15,y+.22,.4]}if(A==='hoog'&&s===1){E=[s*.4,y+.55,.12];H=[s*.36,y+.82,.18]}b.staaf(S,E,.1,shirt);b.staaf(E,H,.075,huid);b.bol(...H,.055,huid,0,1,0,1,8)}
 b.cil(0,y+.54,0,.055,.12,huid,0,.055,10);b.bol(0,y+.79,0,.16,huid,0,1.12);b.bol(0,y+.82,-.018,.178,haar,0,1.12,0,.5);b.bol(0,y+.78,-.05,.165,haar,0,1.1,.3,o.lang?1:.72);
 if(o.lang)b.doos(0,y+.48,-.12,.28,.3,.09,haar);if(o.sjaal)b.cil(0,y+.5,0,.15,.09,o.sjaal,0,.11,14);for(const s of[-1,1])b.bol(s*.056,y+.8,.15,.018,'#1c1c1c',0,1,0,1,6);if(o.bril)for(const s of[-1,1]){const X=s*.062,Y=y+.8;for(const k of[-1,1]){b.doos(X,Y+k*.034-.004,.168,.088,.008,.01,'#4a3a5a');b.doos(X+k*.042,Y-.034,.168,.008,.07,.01,'#4a3a5a')}b.doos(s*.012,Y+.004,.172,.026,.008,.01,'#4a3a5a')}})}
function plant(b,x,z,s=1,y=0){b.cil(x,y,z,.15*s,.32*s,'#e9dccf',0,.2*s,14);for(let i=0;i<9;i++){const a=i*2.4,r=(.2+.05*(i%3))*s,h=(.62+.13*(i%4))*s;b.staaf([x,y+.3*s,z],[x+Math.cos(a)*r,y+h,z+Math.sin(a)*r],.02*s,'#4d8a4a');b.bol(x+Math.cos(a)*r*1.15,y+h,z+Math.sin(a)*r*1.15,.11*s,i%2?'#5d9d55':'#77b062',0,1.5,0,1,8)}}
function tafel(b,x,z,w,d,r=0,kl='#ead9c4',h=.74){b.op(x,0,z,r,b=>{b.doos(0,h-.05,0,w,.05,d,kl);for(const i of[-1,1])for(const k of[-1,1])b.doos(i*(w/2-.07),0,k*(d/2-.07),.05,h-.05,.05,'#4c4543')})}
function stoel(b,x,z,r,kl=K.zalm){b.op(x,0,z,r,b=>{b.doos(0,.43,0,.42,.05,.42,kl);b.doos(0,.55,-.2,.4,.36,.04,kl);for(const i of[-1,1]){for(const k of[-1,1])b.doos(i*.17,0,k*.17,.035,.43,.035,'#4b4543');b.doos(i*.17,.45,-.2,.03,.2,.03,'#4b4543')}})}
function laptop(b,x,y,z,r,c,o={}){let p;b.op(x,y,z,r,b=>{const w=o.w||.46,h=w*.64;b.doos(0,0,w*.36,w,.02,w*.68,'#aab2b6');b.doos(0,.02,w*.28,w*.88,.004,w*.36,'#3a4246');b.doos(0,.02,-.02,w,h,.018,'#2b3235');if(c)p=maak(b,0,.035,-.004,w*.93,h*.9,c,{gloei:.95})});return p}
function monitor(b,x,y,z,w,c){const h=w*.6;b.doos(x,y,z,w*.3,.02,.2,K.zwart);b.doos(x,y,z-.04,.05,.25,.04,K.zwart);b.doos(x,y+.17,z-.02,w+.05,h+.05,.035,K.zwart);return maak(b,x,y+.195,z+.004,w,h,c,{gloei:.95})}
function doosje(b,x,y,z,w,h,d,r=0){b.op(x,y,z,r,b=>{b.doos(0,0,0,w,h,d,'#c8a46e');b.doos(0,h,0,w,.004,d*.14,'#e9dcb8');b.doos(0,h*.3,d/2+.003,w*.3,h*.25,.004,'#a37d4d')})}
function tekst(g,t,x,y,m,kl='#fff',dik=700,lijn='center'){g.fillStyle=kl;g.textAlign=lijn;g.textBaseline='middle';g.font=`${dik} ${m}px "Segoe UI",sans-serif`;g.fillText(t,x,y)}

// ---------- de straat ----------
const NOK=[0,3.7,2]; // de lichtbol in het midden, waar alle lijnen samenkomen
const GEVEL=['#b5654a','#d9c3a0','#8f6f9e','#c98a5a','#a9b3bd','#9c5b4a'];
function huis(b,x,z,r,i,w=4.8){b.op(x,0,z,r,b=>{const h=6.1+(i%3)*.35,d=5,t=h+2.1,kl=GEVEL[i%6],dak=['#54404a','#6b4237','#3f4656'][i%3],W=w/2,D=d/2,c=hex(kl),k=hex(dak);b.doos(0,0,0,w,h,d,kl);
  // puntdak met de nok van voor naar achter
  b.vlak([-W,h,D],[W,h,D],[0,t,D],[0,t,D],c);b.vlak([W,h,-D],[-W,h,-D],[0,t,-D],[0,t,-D],c);b.vlak([W+.2,h-.12,D+.2],[W+.2,h-.12,-D-.2],[0,t+.1,-D-.2],[0,t+.1,D+.2],k);b.vlak([-W-.2,h-.12,-D-.2],[-W-.2,h-.12,D+.2],[0,t+.1,D+.2],[0,t+.1,-D-.2],k);
  b.doos(W*.5,h+.7,-.8,.5,1.5,.5,'#7c5a4c');b.doos(-W*.5,0,D+.03,1,2.2,.06,['#3c5a4d','#5a4494','#7a3b2e'][i%3]);
  for(const[X,Y,a,e]of RUIT(w)){b.doos(X,Y-.08,D+.03,a+.2,e+.16,.06,'#f0ebe2');b.doos(X,Y,D+.07,a,e,.03,'#26324a')}})}
// ramen: midden x, onderkant y, breed, hoog
const RUIT=w=>[[w*.2,1,1.7,1.3],[-w*.24,4.1,1.1,1.3],[w*.2,4.1,1.1,1.3]];
function verlicht(b,x,z,r,i,w=4.8){b.op(x,0,z,r,b=>{for(const[X,Y,a,e]of RUIT(w)){b.doos(X,Y,2.59,a,e,.03,i%2?'#ffd98a':'#ffc766',1.5);b.doos(X,Y,2.61,.06,e,.02,'#8a6a45');b.doos(X,Y+e*.5,2.61,a,.06,.02,'#8a6a45')}b.bol(-w*.25,2.5,2.66,.1,'#fff0c0',2.5)})}
function boom(b,x,z,s=1){b.cil(x,0,z,.16*s,2*s,'#6a4b35',0,.1*s,8);b.bol(x,2.9*s,z,1.15*s,'#4c7a52',0,1.1,0,1,10);b.bol(x+.6*s,2.4*s,z+.2,.75*s,'#5c8c5d',0,1,0,1,10)}
function lantaarn(b,x,z){b.cil(x,0,z,.07,3.6,K.zwart,0,.045,8);b.bol(x,3.75,z,.2,'#ffe2a3',2.2,1,0,1,10)}
// de huizen van een plek staan erachter: [x, z, draai]
const HUIZEN=Object.fromEntries(Object.entries(PLEKKEN).map(([id,p])=>[id,[-1,1].map(s=>[p.x-Math.sin(p.r)*9.7+Math.cos(p.r)*s*2.6,p.z-Math.cos(p.r)*9.7-Math.sin(p.r)*s*2.6,p.r])]));
// de lijn begint bij de voorgevel, net boven de ramen
const boogpunt=([x,,z,r],u)=>{const A=[x+Math.sin(r)*2.6,6,z+Math.cos(r)*2.6],C=[mix(x,0,.5),5.6,mix(z,NOK[2],.5)];return mix3(mix3(A,C,u),mix3(C,NOK,u),u)};

// ---------- vloerschijf met voortgang ----------
function kompasTekenen(st){if(!DEC.plein)return;const p=DEC.plein.platen.kompas,c=p.cv,g=c.getContext('2d');g.clearRect(0,0,1024,1024);g.save();g.translate(512,512);g.fillStyle='#f1e8fa';g.beginPath();g.arc(0,0,505,0,7);g.fill();g.lineWidth=10;g.strokeStyle=K.diep;g.stroke();
 VOLG.forEach((id,i)=>{const a=Math.PI+i*Math.PI/5,d=Math.PI/10-.03;if(st.klaar[id]){g.strokeStyle=PLEKKEN[id].kl;g.lineWidth=16;g.beginPath();g.moveTo(Math.cos(a)*335,Math.sin(a)*335);g.lineTo(Math.cos(a)*215,Math.sin(a)*215);g.stroke()}g.beginPath();g.arc(0,0,470,a-d,a+d);g.arc(0,0,330,a+d,a-d,true);g.closePath();g.fillStyle=st.klaar[id]?PLEKKEN[id].kl:'#cbbfd9';g.fill();tekst(g,String(i+1),Math.cos(a)*400,Math.sin(a)*400,84,st.klaar[id]?'#fff':'#6f6380',800)});
 tekst(g,'All',0,-70,170,K.paars,800);tekst(g,'Connected',0,80,124,K.donker,800);g.restore();upload(p.tex,c)}
function scherm(naam,soort){const p=DEC.plein?.platen[naam];if(!p)return;const c=p.cv,g=c.getContext('2d'),w=c.width,h=c.height;g.fillStyle=soort==='uit'?'#07090b':'#f6f0fc';g.fillRect(0,0,w,h);
 if(soort==='lijst'){g.fillStyle=K.diep;g.fillRect(0,0,w,h*.2);tekst(g,'Meldingen',w*.05,h*.11,h*.12,'#fff',700,'left');for(let i=0;i<5;i++){g.fillStyle=i%2?'#e9dff5':'#fff';g.fillRect(0,h*(.2+i*.16),w,h*.16);tekst(g,i<3?'0'+(42+i):'',w*.05,h*(.285+i*.16),h*.09,K.donker,700,'left');if(i<3){g.fillStyle=['#3fa66b','#e3a008','#d6322a'][i];g.fillRect(w*.3,h*(.255+i*.16),w*[.5,.42,.56][i],h*.05)}}}
 if(soort==='slot'){tekst(g,'@',w*.3,h*.52,h*.5,K.paars,800);tekst(g,'?',w*.68,h*.52,h*.5,'#d6322a',800)}
 if(soort==='inlog'||soort==='fout'){g.fillStyle='#fff';g.fillRect(0,0,w,h*.16);tekst(g,'192.168.1.1',w*.05,h*.085,h*.09,K.donker,600,'left');tekst(g,'Router: inloggen',w/2,h*.32,h*.11,K.diep);for(const y of[.45,.63]){g.fillStyle='#ded2ec';g.fillRect(w*.2,h*y,w*.6,h*.13)}tekst(g,soort==='fout'?'Wachtwoord klopt niet':'••••••••',w/2,h*.87,h*.085,soort==='fout'?'#c0281c':K.donker)}
 if(soort==='net'){g.strokeStyle=K.blauw;g.lineWidth=h*.06;for(let i=1;i<4;i++){g.beginPath();g.arc(w/2,h*.78,h*.17*i,-2.3,-.84);g.stroke()}g.fillStyle=K.blauw;g.beginPath();g.arc(w/2,h*.78,h*.05,0,7);g.fill()}
 upload(p.tex,c)}

// eigen tekening op een scherm
function opBeeld(naam,f,bg='#f6f0fc'){const p=DEC.plein?.platen[naam];if(!p)return;const c=p.cv,g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);f(g,c.width,c.height);upload(p.tex,c)}
// bericht met een gekleurde balk en regels tekst
const bericht=(naam,soort,regels,kl=K.diep)=>opBeeld(naam,(g,w,h)=>{g.fillStyle=kl;g.fillRect(0,0,w,62);tekst(g,soort,24,33,32,'#fff',700,'left');regels.forEach((t,i)=>{let m=32;g.font=`600 ${m}px "Segoe UI",sans-serif`;while(g.measureText(t).width>w-48)g.font=`600 ${--m}px "Segoe UI",sans-serif`;tekst(g,t,24,110+i*52,m,K.donker,600,'left')})});
// bureaublad met n reclamevensters
const reclame=(naam,n)=>opBeeld(naam,(g,w,h)=>{g.fillStyle='#21304d';g.fillRect(0,h-34,w,34);for(let i=0;i<4;i++){g.fillStyle=STIFT[i];g.fillRect(16,18+i*62,36,36)}if(!n)tekst(g,'✓',w/2,h*.44,150,'#ffffff',800);[['GRATIS!',90,24,'#d6457a'],['U WINT!',300,62,'#e3a008'],['SNELLE PC?',150,150,'#3fa66b'],['KLIK HIER',350,190,'#9447f0']].slice(4-n).forEach(([t,x,y,kl])=>{g.fillStyle='#fff';g.fillRect(x-4,y-4,228,118);g.fillStyle=kl;g.fillRect(x,y,220,110);tekst(g,t,x+110,y+62,36,'#fff',800);tekst(g,'×',x+204,y+16,28,'#fff',800)})},'#6f95c4');
const wolkBeeld=naam=>opBeeld(naam,(g,w,h)=>{g.fillStyle='#fff';for(const[x,y,r]of[[230,150,62],[310,115,80],[385,155,58]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.fillRect(230,150,155,62);for(let i=0;i<3;i++){g.fillStyle=STIFT[i];g.fillRect(235+i*50,140,40,40)}g.fillStyle=K.donker;g.fillRect(270,250,64,98);g.fillStyle='#d8ecff';g.fillRect(276,258,52,76)},'#9cc4e8');
// schermen op de reparatietafel
const repBeeld=(naam,s)=>opBeeld(naam,(g,w,h)=>{g.fillStyle='#21304d';g.fillRect(0,h-34,w,34);if(!s)return;g.fillStyle='#fff';g.fillRect(70,46,460,250);g.fillStyle=K.diep;g.fillRect(70,46,460,44);
 if(s==='format'){tekst(g,'Schijf E:',90,69,26,'#fff',700,'left');tekst(g,'Formatteer de schijf',300,135,34,K.donker,700);tekst(g,'voordat u hem gebruikt.',300,178,34,K.donker,700);g.fillStyle='#d6322a';g.fillRect(110,222,190,50);g.fillStyle='#ded2ec';g.fillRect(320,222,170,50);tekst(g,'Formatteren',205,248,28,'#fff');tekst(g,'Annuleren',405,248,28,K.donker)}
 if(s==='herstel'){tekst(g,'Foto’s terughalen',90,69,26,'#fff',700,'left');for(let i=0;i<8;i++){const x=100+i%4*105,y=110+(i>>2)*88;g.fillStyle=['#7fb7d6','#e9b872','#86b37a','#d68f8f'][i%4];g.fillRect(x,y,90,68);g.fillStyle='#fff8';g.beginPath();g.arc(x+45,y+40,16,0,7);g.fill()}}
 if(s==='traag'||s==='snel'){const v=s==='traag'?[12,48,100]:[9,41,6];tekst(g,'Taakbeheer',90,69,26,'#fff',700,'left');['Processor','Geheugen','Schijf'].forEach((n,i)=>{const y=130+i*56;tekst(g,n,90,y,27,K.donker,600,'left');g.fillStyle='#e5dcf0';g.fillRect(240,y-15,190,30);g.fillStyle=v[i]>90?'#d6322a':'#3fa66b';g.fillRect(240,y-15,1.9*v[i],30);tekst(g,v[i]+'%',510,y,27,K.donker,700,'right')})}},'#6f95c4');
const ding=k=>{const f=DEC.plein?.fig;if(f)for(const n in f)if(n.startsWith('ding_'))f[n].zicht=n==='ding_'+k};
const stick=k=>{const f=DEC.plein?.fig;if(f)for(const n of['links','rechts','ander'])f['stick_'+n].zicht=n===k};

// ---------- netwerkhoek ----------
const STEK={x:-1.25,y:.85,s:.064},ROUT=[.3,.85,-1.1],HUIS=[-2.5,.74,.15];
const ADER={wo:{naam:'Wit/oranje',kl:'#e8500a',wit:1},o:{naam:'Oranje',kl:'#e8500a'},wg:{naam:'Wit/groen',kl:'#2f9e57',wit:1},b:{naam:'Blauw',kl:'#2f6fd0'},wb:{naam:'Wit/blauw',kl:'#2f6fd0',wit:1},g:{naam:'Groen',kl:'#2f9e57'},wr:{naam:'Wit/bruin',kl:'#7a4a25',wit:1},r:{naam:'Bruin',kl:'#7a4a25'}};
const T568B=Object.keys(ADER); // de juiste volgorde, van 1 naar 8
// kamers in de maquette: links, rechts, achter, voor; routerplekken: x, z, hoogte, op een kastje
const KAMER={hal:[-.6,-.3,0,.45],woon:[-.3,.6,0,.45],keuken:[-.6,0,-.45,0],werk:[0,.6,-.45,0]};
const ROUTERPLEK={kast:[-.53,.38,.13],tv:[.5,.3,0],midden:[-.06,.08,.17,1]};
const SIGNAAL={kast:{hal:2,woon:1,keuken:1,werk:0},tv:{hal:1,woon:2,keuken:0,werk:1},midden:{hal:2,woon:2,keuken:2,werk:2}};
const opPlek=(id,p)=>keer(M.T(...W(id,p)),M.RY(PLEKKEN[id].r));
function zetDraden(l){const f=DEC.plein?.fig;if(!f)return;for(const k of T568B){const i=l.indexOf(k);f['ader_'+k].zicht=i>=0;if(i>=0)f['ader_'+k].m=opPlek('netwerk',[STEK.x+(i-3.5)*STEK.s,STEK.y+.052,-.98])}}
// l = per pin 'g' (goed), 'r' (fout) of niets
function zetLampen(l){const f=DEC.plein?.fig;if(f)for(let i=0;i<8;i++)for(const n of['g','r'])f[`lamp_${n}_${i}`].zicht=l[i]===n}
// kamers: {kamer: 0 slecht, 1 matig, 2 goed}; plek = waar de router staat
function zetWifi(plek,kamers){const f=DEC.plein?.fig;if(!f)return;for(const k of Object.keys(ROUTERPLEK))f['rt_'+k].zicht=k===plek;for(const k of Object.keys(KAMER))for(let i=0;i<3;i++)f[`sig_${k}_${i}`].zicht=kamers[k]===i}

// ---------- reparatietafel: laptops (a en b), open laptop (o) en de bakken ----------
const REP={a:-.55,b:.35,o:1.5,m:-.12};
const BAK={maken:{x:-3.15,bord:'Maken',kl:'#e3a008'},opnieuw:{x:-2.4,bord:'Opnieuw',kl:'#3fa66b'},inleveren:{x:-1.65,bord:'Inleveren',kl:'#8b9499'}};

const MENS={ria:{shirt:'#c98a2e',haar:'#dcd6cf',bril:1},yusuf:{shirt:'#3fa66b',haar:'#171310',huid:'#b98052'},ineke:{shirt:'#a82f5c',haar:'#7a4a2b',lang:1},
 gerda:{shirt:'#2f7f7b',haar:'#cfc9c2',bril:1,lang:1},rob:{shirt:'#c9692f',haar:'#8d8780'},wim:{shirt:'#2f5c9e',haar:'#e4dfd8',bril:1},omar:{shirt:'#e07b39',haar:'#171310',huid:'#9a6540'},
 els:{shirt:'#7a5ab5',haar:'#b9a48c',bril:1},bram:{shirt:'#2f8f8a',haar:'#a8683a'},nadia:{shirt:'#c23b6b',haar:'#1d1512',huid:'#b98052',lang:1},
 karin:{shirt:'#3a7fd0',haar:'#c79a4f',lang:1},joop:{shirt:'#7a8f3a',haar:'#d7d2cb'},hanna:{shirt:'#4b5f86',haar:'#dcd6cf'},peter:{shirt:'#5f6f62',haar:'#5a4636',bril:1},
 k1:{shirt:'#d6457a',haar:'#2a1c16',huid:'#8a5a3a',lang:1},k2:{shirt:'#5b4b8a',haar:'#c79a4f'}};

function bouwWereld(){const b=new Bouw(),m=new Bouw(),pl={},vl=[],fig={};
 // buiten: gras, stoep, huizen, bomen en lantaarns
 m.cil(0,-.42,0,70,.1,'#5f7d5c',0,70,48);m.doos(0,-.32,0,46,.05,38,'#8f8c95');
 let n=0;for(const[id,l]of Object.entries(HUIZEN)){const lk=new Bouw(),ln=new Bouw();l.forEach(([x,z,r],j)=>{huis(m,x,z,r,n);verlicht(lk,x,z,r,n);n++;const q=u=>boogpunt([x,0,z,r],u);for(let i=0;i<22;i++)ln.buis(q(i/22),q((i+1)/22),.045,PLEKKEN[id].kl,2.4,.045,6);for(const k of[0,.5])fig[`puls_${id}_${j}_${k}`]={mesh:null,x:0,y:0,z:0,zicht:false,eigen:1,huis:[x,0,z,r],u:k,plek:id}});
  fig['licht_'+id]={mesh:maakMesh(lk),x:0,z:0,zicht:false,eigen:1};fig['lijn_'+id]={mesh:maakMesh(ln),x:0,z:0,zicht:false,eigen:1}}
 const pm=new Bouw();pm.bol(0,0,0,.15,'#ffffff',3,1,0,1,10);const pulsMesh=maakMesh(pm);for(const f of Object.values(fig))if(!f.mesh)f.mesh=pulsMesh;
 // de overkant van de straat, achter de voordeur: daar brandt al wat licht
 const zl=new Bouw();[-15,-9.6,-4.2,4.2,9.6,15].forEach((x,i)=>{huis(m,x,25,Math.PI,i+1);if(i%2)verlicht(zl,x,25,Math.PI,i)});fig.overkant={mesh:maakMesh(zl),x:0,z:0,zicht:true,eigen:1};
 for(const[x,z,s]of[[-21,12,1.2],[21,12,1.2],[-20,17,1],[20,17,1],[0,-17.5,1.1],[-13.2,-19.5,1.2],[13.2,-19.5,1.2],[-22.5,-5.6,1],[22.5,-5.6,1]])boom(m,x,z,s);
 const la=new Bouw();for(const[x,z]of[[-7,18],[7,18],[-20,9],[20,9],[-11,-16],[11,-16]])lantaarn(la,x,z);fig.lantaarns={mesh:maakMesh(la),x:0,z:0,zicht:true,eigen:.6};
 // de zaal: vloer, lage muur en slanke houten kolommen, zodat je de buurt ziet
 b.doos(0,-.3,0,37,.3,28,'#cdb394');for(let i=-22;i<23;i++)b.doos(i*.82,.001,0,.018,.003,28,'#b3977a');
 for(const[x,z,w,d]of[[0,-14,37,.25],[-10.2,14,16.6,.25],[10.2,14,16.6,.25],[-18.4,0,.25,28],[18.4,0,.25,28]]){m.doos(x,0,z,w,.95,d,'#9a5f4c');m.doos(x,.95,z,w+.05,.07,d+.12,'#e9e0d2')}
 for(const z of[-14,14]){for(let x=-18;x<=18;x+=4.5)if(z<0||Math.abs(x)>1)m.doos(x,0,z,.16,4.6,.16,K.houtd);m.doos(0,4.6,z,37.2,.2,.22,K.houtd)}for(const x of[-18.4,18.4]){for(let z=-9.3;z<=9.4;z+=4.66)m.doos(x,0,z,.16,4.6,.16,K.houtd);m.doos(x,4.6,0,.22,.2,28,K.houtd)}
 m.doos(0,4.72,2,.14,.14,24,K.houtd);m.doos(0,4.72,2,37,.14,.14,K.houtd);
 // de open voordeur met naambord
 for(const s of[-1,1]){m.doos(s*1.85,0,14,.2,3,.3,K.diep);m.op(s*1.8,0,14,-s*1.2,b=>{b.doos(-s*.8,.05,0,1.6,2.75,.06,K.diep);b.doos(-s*.8,.9,.04,1.2,1.6,.03,'#9fc0cf',.3)})}m.doos(0,3,14,4,.7,.3,K.diep);
 m.op(0,0,13.83,Math.PI,b=>{pl.deur=maak(b,0,3.07,0,3.6,.56,bordje('BUURTHUIS',{w:820,bg:K.diep}),{gloei:.5})});
 const kc=canvas(1024,1024);pl.kompas=maakPlaat([[-3.2,.02,5.2],[3.2,.02,5.2],[3.2,.02,-1.2],[-3.2,.02,-1.2]],{tex:maakTex(kc),cv:kc,gloei:.12});
 // de lichtbol in het midden
 const nb=new Bouw();nb.cil(NOK[0],NOK[1],NOK[2],.02,1.05,K.zwart,0,.02,6);nb.bol(...NOK,.34,'#e5c7fe',1.3,1,0,1,20);for(const a of[0,1,2])nb.op(NOK[0],NOK[1],NOK[2],a*1.05,b=>{for(let i=0;i<20;i++){const q=i=>[Math.cos(i*.314)*.46,Math.sin(i*.314)*.46,0];b.buis(q(i),q(i+1),.014,K.paars,1.4,.014,5)}});fig.nok={mesh:maakMesh(nb),x:0,z:0,zicht:true,eigen:1};
 for(const x of[-9,-4.5,4.5,9]){m.cil(x,3.6,2,.012,1.12,K.zwart,0,.012,6);m.cil(x,3.4,2,.3,.24,K.diep,.1,.06,18);m.cil(x,3.38,2,.24,.03,'#fff1cf',1.6,.24,16)}
 // elke plek: tussenwand, bord en vloerkleed
 for(const[id,p]of Object.entries(PLEKKEN)){b.op(p.x,0,p.z,p.r,b=>{b.doos(0,0,-2.3,7.4,3.1,.14,K.creme);b.doos(0,3.1,-2.3,7.5,.1,.2,p.kl);b.doos(0,0,-2.21,7.4,.12,.04,'#8a6a55');b.cil(0,.004,-.2,3.3,.012,p.kl,0,3.3,48);b.cil(0,.012,-.2,3.12,.012,'#ece2f4',0,3.12,48);pl['s_'+id]=maak(b,0,2.53,-2.2,3.2,.5,bordje(p.naam.toUpperCase(),{w:820,streep:p.kl}),{gloei:.35})})}
 const zone=(id,f)=>{const p=PLEKKEN[id];b.op(p.x,0,p.z,p.r,f)},F=(naam,id,f,zicht=false)=>{const k=new Bouw(),p=PLEKKEN[id];k.op(p.x,0,p.z,p.r,f);fig[naam]={mesh:maakMesh(k),x:0,y:0,z:0,r:0,zicht}},V=(id,x,z,w,d)=>{const q=W(id,[x,0,z]);vl.push(vlek(q[0],q[2],w,d))};
 const mok=(b,x,y,z,k='#ffffff')=>{b.cil(x,y,z,.045,.1,k,0,.05,12);b.cil(x,y+.098,z,.04,.003,'#4a2c1a',0,.04,12)};
 const poster=(id,x,y,w,h,regels,kl)=>{const c=canvas(420,Math.round(420*h/w)),g=c.getContext('2d');g.fillStyle=K.donker;g.fillRect(0,0,420,c.height);regels.forEach((t,i)=>{let m=50;g.font=`800 ${m}px "Segoe UI",sans-serif`;while(g.measureText(t).width>350)g.font=`800 ${--m}px "Segoe UI",sans-serif`;tekst(g,t,38,c.height*(i+.75)/(regels.length+.5),m,['#d594ff','#ffd166','#f1e3ff'][i%3],800,'left')});zone(id,b=>{b.doos(x,y-.05,-2.22,w+.1,h+.1,.03,K.hout);pl['p_'+id]=maak(b,x,y,-2.195,w,h,c)})};

 // ----- 1. balie: jij staat aan deze kant, de bewoners aan de andere kant -----
 zone('balie',b=>{b.doos(0,0,-.35,3.6,.96,.6,K.creme);b.doos(0,.96,-.35,3.8,.06,.75,K.hout);b.doos(0,.2,-.04,3.3,.08,.02,K.paars,.5);pl.balie=laptop(b,-1.25,1.02,-.35,.25,canvas(400,250),{w:.5});b.doos(.55,1.02,-.3,.3,.012,.4,'#ffffff');b.staaf([.75,1.035,-.4],[.86,1.035,-.2],.018,K.paars);b.cil(1.5,1.02,-.4,.07,.13,K.lila);for(let i=0;i<4;i++)b.staaf([1.5,1.1,-.4],[1.47+i*.03,1.27,-.42+i*.02],.012,STIFT[i]);
  // koffietafel tegen de wand
  b.doos(2.75,0,-1.85,1.4,.85,.55,K.hout);b.doos(2.45,.85,-1.9,.34,.45,.32,K.zwart);b.bol(2.45,1.15,-1.73,.025,'#7dffa8',2.5,1,0,1,8);for(let i=0;i<4;i++)mok(b,2.85+i*.14,.85,-1.75,STIFT[i]);plant(b,-3.25,-1.75,1.4)});
 poster('balie',-1.95,1.0,1.5,1.1,['Inloop','14 tot 17 uur','Welkom!']);
 F('ria','balie',b=>{persoon(b,-1.15,-1.35,.1,MENS.ria);b.doos(-1.05,1.03,-.96,.26,.19,.02,K.zwart)},true);F('yusuf','balie',b=>{persoon(b,0,-1.4,0,{...MENS.yusuf,arm:'hoog'})},true);F('ineke','balie',b=>persoon(b,1.15,-1.35,-.1,{...MENS.ineke,arm:'voor'}),true);
 F('a_balie','balie',b=>{for(const[i,n]of['ria','ineke'].entries()){stoel(b,-2.7+i*.9,-1.35+i*.1,.5,K.lila);persoon(b,-2.66+i*.9,-1.32+i*.1,.5,{...MENS[n],zit:1})}for(let i=0;i<11;i++){const x=-3.3+i*.66,y=2.42-Math.sin(i/10*3.14)*.3;b.vlak([x,y,-2.1],[x+.3,y,-2.1],[x+.15,y-.34,-2.1],[x+.15,y-.34,-2.1],hex(STIFT[i%5]),.3)}});
 V('balie',0,-.5,4.4,1.8);

 // ----- 2. gesprekstafel -----
 zone('gesprek',b=>{b.cil(0,0,-.55,.35,.05,K.zwart);b.cil(0,.05,-.55,.06,.68,K.zwart);b.cil(0,.72,-.55,1,.05,K.hout,0,1,36);stoel(b,0,-1.65,0,K.lila);stoel(b,-1.35,-.6,1.4,K.lila);b.doos(.3,.77,-.3,.24,.012,.32,'#ffffff');b.staaf([.46,.785,-.4],[.56,.785,-.2],.016,K.paars);mok(b,-.45,.77,-.75,K.lila);mok(b,-.3,.77,-.1,'#ffffff');
  for(const s of[-1,1])plant(b,s*3.2,-1.75,1.4);b.cil(2.35,0,-1.7,.18,.03,K.zwart);b.cil(2.35,.03,-1.7,.02,1.75,K.zwart,0,.02,8);b.cil(2.35,1.65,-1.7,.26,.3,'#ffe2a3',1.1,.16,18)});
 poster('gesprek',-2.0,1.0,1.6,1.25,['1 Vraag door','2 Vat samen','3 Leg uit']);
 const spul={gerda:b=>laptop(b,.1,.77,-.95,Math.PI,null,{w:.4}),rob:b=>{b.doos(.1,.77,-.9,.1,.012,.19,K.zwart);for(let i=0;i<4;i++)b.doos(-.25+i*.07,.77+i*.004,-.95+i*.03,.16,.004,.11,['#7fb7d6','#e9b872','#86b37a','#d68f8f'][i])},wim:b=>{b.doos(.05,.77,-.9,.5,.03,.34,'#f7f2e6');for(let i=0;i<5;i++)b.doos(.05,.802,-1.02+i*.05,.42,.002,.008,'#222222')}};
 for(const n of['gerda','rob','wim'])F(n,'gesprek',b=>{persoon(b,0,-1.6,0,{...MENS[n],zit:1});spul[n](b)});
 F('k1','gesprek',b=>persoon(b,0,-1.6,0,{...MENS.k1,zit:1}));F('k2','gesprek',b=>persoon(b,-1.3,-.6,1.4,{...MENS.k2,zit:1}));V('gesprek',0,-.7,3,3);

 // ----- 3. netwerkhoek: vergrote stekker met tester, achterkant van de router en een maquette van een huis -----
 zone('netwerk',b=>{tafel(b,0,-1,3.7,.95,0,K.hout,.85);pl.net=monitor(b,1.35,.85,-1.25,.8,canvas(480,288));b.doos(1.35,.85,-.82,.44,.02,.15,'#e9ecee');
  b.doos(-2.75,0,-1.95,.85,2,.45,'#3a3f46');for(let i=0;i<6;i++){b.doos(-2.75,.2+i*.3,-1.71,.76,.2,.02,'#1d2024');for(let j=0;j<5;j++)b.bol(-3.05+j*.08,.3+i*.3,-1.69,.013,j%2?'#7dffa8':'#5fb4ff',2.2,1,0,1,6)}plant(b,3.25,-1.7,1.3);
  // open netwerkstekker: acht gleuven met een gouden pin achterin
  const X=STEK.x,y=STEK.y;b.doos(X,y,-1.0,.58,.03,.42,'#cfdde6');for(let i=0;i<9;i++)b.doos(X+(i-4)*STEK.s,y+.03,-1.06,.008,.04,.3,'#eaf2f7');for(let i=0;i<8;i++)b.doos(X+(i-3.5)*STEK.s,y+.03,-1.17,.03,.05,.07,'#d9a62e');
  b.buis([X,y+.06,-.72],[X,y+.06,-.5],.1,'#8fa0b5',0,.1,20);b.buis([X,y+.06,-.5],[X,.2,-.38],.1,'#8fa0b5');b.doos(X,y+.03,-.78,.5,.06,.1,'#a9b8ca');
  b.doos(X,y,-1.34,.66,.25,.1,'#2b2f3a');
  // krimptang
  b.buis([-.62,y+.03,-.62],[-.72,y+.03,-.92],.022,'#d6322a');b.buis([-.52,y+.03,-.62],[-.68,y+.03,-.92],.022,'#d6322a');b.doos(-.71,y+.01,-1,.12,.05,.16,'#9aa3aa');
  // router, met de achterkant naar je toe
  const[x,Y,z]=ROUT;b.doos(x,Y,z,.95,.26,.3,'#f3f3f8');for(const s of[-1,1])b.staaf([x+s*.42,Y+.24,z-.1],[x+s*.5,Y+.72,z-.12],.03,'#dcdce6');b.doos(x-.28,Y+.06,z+.151,.11,.09,.006,'#3a7fd0');b.doos(x-.28,Y+.07,z+.155,.08,.06,.006,'#10141c');for(let i=0;i<4;i++){b.doos(x-.06+i*.125,Y+.06,z+.151,.1,.09,.006,'#f2c14e');b.doos(x-.06+i*.125,Y+.07,z+.155,.075,.06,.006,'#10141c')}b.buis([x-.415,Y+.1,z+.15],[x-.415,Y+.1,z+.158],.014,'#10141c',0,.014,12);
  // maquette
  const[hx,hy,hz]=HUIS;tafel(b,hx,hz,1.45,1.15,0,K.hout,hy-.03);b.doos(hx,hy-.03,hz,1.3,.03,1,'#d8cfe2');for(const[a,c,w,d]of[[0,-.45,1.22,.02],[0,.45,1.22,.02],[-.6,0,.02,.9],[.6,0,.02,.9],[-.42,0,.34,.02],[.28,0,.62,.02],[0,-.34,.02,.22],[0,-.05,.02,.1],[-.3,.1,.02,.2],[-.3,.4,.02,.1]])b.doos(hx+a,hy,hz+c,w,.15,d,'#fbf9fd');
  b.doos(hx+.4,hy,hz-.34,.3,.07,.12,K.hout);b.doos(hx+.4,hy+.07,hz-.37,.1,.07,.01,K.zwart);b.doos(hx+.1,hy,hz+.36,.34,.07,.1,K.paars);b.doos(hx+.5,hy,hz+.38,.1,.11,.06,K.zwart);b.doos(hx-.3,hy,hz-.39,.5,.08,.08,'#c9cdd6');b.doos(hx-.53,hy,hz+.38,.1,.13,.1,'#6b6f78')});
 {const c=canvas(480,80),g=c.getContext('2d');g.fillStyle='#2b2f3a';g.fillRect(0,0,480,80);for(let i=0;i<8;i++)tekst(g,String(i+1),240+(i-3.5)*STEK.s*800,42,50,'#fff');zone('netwerk',b=>pl.cijfers=maak(b,STEK.x,STEK.y+.03,-1.288,.6,.1,c,{gloei:.5}));
  const r=canvas(720,90),q=r.getContext('2d');q.fillStyle='#f3f3f8';q.fillRect(0,0,720,90);tekst(q,'reset',42,45,25,K.donker);tekst(q,'INTERNET',150,45,29,'#2a63a8');for(let i=0;i<4;i++)tekst(q,String(i+1),326+i*95,45,48,'#7a5a00');zone('netwerk',b=>pl.poorten=maak(b,ROUT[0],ROUT[1]+.16,ROUT[2]+.152,.94,.085,r))}
 poster('netwerk',-.75,1.35,1.5,.85,['1 Meet','2 Denk','3 Test']);
 // losse draden en lampjes: één vorm per kleur, de plek komt uit zetDraden en zetLampen
 for(const[k,d]of Object.entries(ADER)){const q=new Bouw();for(let i=0;i<9;i++)q.buis([0,0,.2-i*.04],[0,0,.16-i*.04],.022,d.wit&&i%2===0?'#ffffff':d.kl);q.buis([0,0,-.16],[0,0,-.19],.01,'#e08a3c');fig['ader_'+k]={mesh:maakMesh(q),zicht:false,x:0,z:0}}
 for(const[n,kl]of[['g','#12c24a'],['r','#e01010']]){const q=new Bouw();q.bol(0,0,0,.022,kl,1.1,1,0,1,10);const me=maakMesh(q);for(let i=0;i<8;i++)fig[`lamp_${n}_${i}`]={mesh:me,zicht:false,x:0,z:0,eigen:1,m:opPlek('netwerk',[STEK.x+(i-3.5)*STEK.s,STEK.y+.19,-1.28])}}
 {const[x,Y,z]=ROUT,snoer=(b,a,kl)=>{const P=[[a,Y+.1,z+.15],[a,Y+.09,z+.3],[a+.03,Y+.03,z+.42],[a+.06,Y-.1,z+.63],[a+.08,.1,z+.68]];b.doos(a,Y+.07,z+.19,.07,.055,.09,'#dfe8ee');for(let i=1;i<P.length;i++){b.buis(P[i-1],P[i],.022,kl);b.bol(...P[i],.022,kl,0,1,0,1,8)}};F('snoer_net','netwerk',b=>snoer(b,x-.28,'#3a7fd0'));F('snoer_lap','netwerk',b=>snoer(b,x-.06,'#f2c14e'))}
 for(const[k,[x0,x1,z0,z1]]of Object.entries(KAMER))for(const[i,kl]of['#e0453a','#f2b632','#45b873'].entries())F(`sig_${k}_${i}`,'netwerk',b=>b.doos(HUIS[0]+(x0+x1)/2,HUIS[1],HUIS[2]+(z0+z1)/2,x1-x0-.02,.008,z1-z0-.02,kl,.25));
 for(const[k,p]of Object.entries(ROUTERPLEK))F('rt_'+k,'netwerk',b=>{const x=HUIS[0]+p[0],z=HUIS[2]+p[1],y=HUIS[1]+p[2];if(p[3])b.doos(x,HUIS[1],z,.12,p[2],.08,K.houtd);b.doos(x,y,z,.11,.035,.07,'#ffffff');for(const s of[-1,1])b.staaf([x+s*.04,y+.03,z],[x+s*.05,y+.12,z],.01,'#ffffff');b.bol(x,y+.035,z+.03,.01,'#9447f0',3,1,0,1,6)});
 F('omar','netwerk',b=>persoon(b,HUIS[0]+.05,-1.05,0,{...MENS.omar,arm:'voor'}));V('netwerk',0,-1,4.4,1.8);V('netwerk',HUIS[0],HUIS[2],1.9,1.6);
 // ----- 4. veilig online: twee computers, de bewoner staat ertussen -----
 zone('veilig',b=>{for(const[i,x]of[[0,-1.3],[1,1.3]]){tafel(b,x,-1.1,2,.9,0,'#ece5f2');pl['v'+i]=monitor(b,x,.74,-1.25,1,canvas(600,360));b.doos(x,.74,-.85,.5,.02,.16,'#e9ecee');stoel(b,x,-.2,Math.PI,K.lila)}plant(b,-3.2,-1.6,1.4);b.doos(-1.95,.74,-.95,.2,.012,.28,K.zwart);b.doos(-1.95,.752,-.95,.17,.003,.24,'#9fc7e8',.4)});V('veilig',0,-1.1,5.4,1.9);
 poster('veilig',2.85,1.3,1.3,1,['1 Stop','2 Check','3 Klik']);
 for(const n of['els','bram','nadia'])F(n,'veilig',b=>persoon(b,0,-1.2,0,{...MENS[n],arm:'voor'}));
 F('a_veilig','veilig',b=>{persoon(b,-1.3,-.25,Math.PI,{...MENS.els,zit:1});persoon(b,1.3,-.25,Math.PI,{...MENS.nadia,zit:1})});
 // ----- 5. reparatietafel: twee laptops, een opengemaakte laptop en drie bakken -----
 zone('reparatie',b=>{const T=REP;tafel(b,.6,-.95,3.5,1.1,0,K.hout,.9);b.doos(1.5,.9,-.88,.95,.012,.75,'#2f6f8f');
  pl.rep=laptop(b,T.a,.9,-1.1,0,canvas(600,360),{w:.6});pl.rep2=laptop(b,T.b,.9,-1.1,0,canvas(600,360),{w:.5});
  for(const[x,w]of[[T.a-.3,1],[T.a+.3,-1],[T.b-.25,1]])b.doos(x-w*.002,.904,-.88,.006,.012,.04,'#10141c');
  // onderkant van de open laptop
  const x=T.o,y=.912;b.doos(x,y,-.88,.74,.02,.5,'#aab2b6');b.doos(x,y+.02,-.88,.7,.004,.46,'#3b4348');b.doos(x,y+.024,-.72,.56,.022,.12,'#15181b');b.doos(x,y+.046,-.72,.2,.001,.05,'#e9ecee');
  b.cil(x-.22,y+.024,-.96,.085,.018,'#1d2226',0,.085,22);for(let i=0;i<8;i++)b.op(x-.22,y+.043,-.96,i*Math.PI/4,b=>b.doos(.042,0,0,.06,.003,.012,'#8b9499'));b.cil(x-.22,y+.043,-.96,.02,.005,'#8b9499',0,.02,12);b.doos(x+.02,y+.024,-.98,.17,.012,.07,'#2f8a4b');for(let i=0;i<4;i++)b.doos(x-.04+i*.04,y+.036,-.98,.028,.006,.04,'#15181b');
  b.staaf([2.1,.93,-.7],[2.12,.93,-.85],.03,'#d6322a');b.staaf([2.12,.93,-.85],[2.135,.93,-.98],.01,'#9aa3aa');
  b.doos(2.6,1.3,-2.2,1.4,1,.04,'#c9a36b');for(let i=0;i<5;i++)b.buis([2.1+i*.25,2.1,-2.15],[2.1+i*.25,1.6,-2.15],.02,STIFT[i]);
  // bakken: maken, opnieuw gebruiken, inleveren
  for(const[i,k]of Object.keys(BAK).entries()){const X=BAK[k].x;for(const s of[-1,1]){b.doos(X+s*.31,0,-1.75,.03,.55,.55,BAK[k].kl);b.doos(X,0,-1.75+s*.26,.62,.55,.03,BAK[k].kl)}b.doos(X,.02,-1.75,.6,.02,.5,'#2b2f33');pl['bak'+i]=maak(b,X,.2,-1.471,.58,.2,bordje(BAK[k].bord,{w:464,h:160,bg:'#ffffff',kl:K.donker}))}
  tafel(b,BAK.opnieuw.x,-.6,.8,.5,0,'#ead9c4',.5)});V('reparatie',.6,-.95,4.4,2);V('reparatie',-2.4,-1.3,2.6,2);
 poster('reparatie',-.15,1.5,1.5,.85,['1 Zoek uit','2 Maak','3 Gebruik opnieuw']);
 for(const[k,[x,s]]of Object.entries({links:[REP.a-.3,-1],rechts:[REP.a+.3,1],ander:[REP.b-.25,-1]}))F('stick_'+k,'reparatie',b=>{b.doos(x+s*.02,.903,-.88,.04,.014,.03,'#cfd6da');b.doos(x+s*.085,.9,-.88,.095,.022,.045,K.paars,.2)});
 F('schijf_oud','reparatie',b=>{b.doos(REP.o+.23,.936,-.96,.15,.02,.13,'#c3cace');b.cil(REP.o+.23,.956,-.96,.045,.002,'#8b9499',0,.045,18)});F('schijf_nieuw','reparatie',b=>{b.doos(REP.o+.23,.936,-.96,.15,.02,.13,K.paars,.35);b.doos(REP.o+.23,.956,-.96,.1,.001,.05,'#ffffff',.3)});
 for(const n of['karin','joop'])F(n,'reparatie',b=>persoon(b,1.15,-1.8,0,{...MENS[n],arm:'voor'}));
 {const X=BAK.opnieuw.x,D=(k,f)=>F('ding_'+k,'reparatie',b=>b.op(X,.5,-.6,0,f));
  D('laptop',b=>laptop(b,0,0,-.12,0,null,{w:.42}));D('telefoon',b=>{b.doos(0,0,0,.2,.02,.38,K.zwart);b.doos(0,.02,0,.18,.003,.34,'#5d7f9a');for(const[a,c]of[[[-.08,.026,-.15],[.03,.026,.02]],[[.03,.026,.02],[-.02,.026,.15]],[[.03,.026,.02],[.08,.026,-.06]]])b.staaf(a,c,.006,'#ffffff')});
  D('accu',b=>{b.doos(0,.03,0,.4,.05,.2,'#15181b');b.bol(0,.08,0,.16,'#23282b',0,.4,0,1,16);b.doos(.12,.081,.09,.1,.002,.03,K.geel)});D('kabels',b=>{for(let i=0;i<4;i++)for(let j=0;j<16;j++){const q=j=>[Math.cos(j*.3927)*(.11+i*.018)+(i-1.5)*.05,.03+i*.022,Math.sin(j*.3927)*(.1+i*.012)];b.buis(q(j),q(j+1),.012,STIFT[i],0,.012,6)}});
  D('printer',b=>{b.doos(0,0,0,.5,.22,.36,'#d5d8dc');b.doos(0,.22,-.05,.44,.04,.24,'#8b9499');b.doos(0,.08,.185,.36,.03,.02,K.zwart);b.doos(.04,.06,.24,.26,.004,.14,'#ffffff')})}
 F('a_reparatie','reparatie',b=>{persoon(b,1.15,-1.8,0,{...MENS.joop,arm:'voor'});b.op(BAK.opnieuw.x,.3,-1.75,.4,b=>laptop(b,0,0,-.1,0,null,{w:.36}));b.doos(BAK.maken.x,.3,-1.75,.18,.02,.34,K.zwart)});
 // ----- 6. stille kamer: bank, twee stoelen en zacht licht -----
 zone('stil',b=>{b.doos(0,.12,-1.5,2.4,.32,.85,K.diep);b.doos(0,.4,-1.85,2.4,.5,.2,K.diep);for(const s of[-1,1])b.doos(s*1.2,.12,-1.5,.22,.55,.85,'#4a3780');for(const s of[-1,1]){b.op(s*2.1,0,-.1,-s*1.1,b=>{b.doos(0,.12,0,.9,.32,.8,K.lila);b.doos(0,.4,-.33,.9,.5,.18,K.lila)})}b.cil(0,0,-.3,.06,.42,K.houtd);b.cil(0,.42,-.3,.5,.04,K.hout,0,.5,28);b.doos(.2,.46,-.3,.22,.08,.12,'#ffffff');b.doos(.2,.54,-.3,.09,.05,.03,'#f4eef8');mok(b,-.24,.46,-.2,K.lila);b.cil(-2.6,0,-1.8,.18,.03,K.zwart);b.cil(-2.6,.03,-1.8,.02,1.6,K.zwart,0,.02,8);b.cil(-2.6,1.5,-1.8,.26,.3,'#ffe2a3',1.1,.16,18);plant(b,2.9,-1.8,1.5);b.doos(1.5,1.25,-2.21,1.15,.8,.03,K.hout);b.doos(1.5,1.3,-2.19,1.05,.7,.01,'#9cc4d6');b.doos(1.5,1.3,-2.184,1.05,.26,.006,'#5d8f6b');b.cil(1.75,1.72,-2.186,.1,.008,'#ffe2a3',0,.1,8)});V('stil',0,-1.3,3.4,1.9);
 F('hanna','stil',b=>{persoon(b,0,-1.38,0,{...MENS.hanna,zit:1});b.doos(-.02,.46,-.42,.2,.02,.05,K.houtd);b.vlak([-.11,.47,-.42],[.07,.47,-.42],[.07,.7,-.47],[-.11,.7,-.47],hex(K.houtd));b.vlak([-.09,.49,-.415],[.05,.49,-.415],[.05,.68,-.46],[-.09,.68,-.46],hex('#c9d8e2'))});
 F('peter','stil',b=>{persoon(b,0,-1.38,0,{...MENS.peter,zit:1});b.doos(-.02,.46,-.42,.09,.012,.18,K.zwart)});
 // hier laten we later geen bewoners zien: alleen een kaars
 F('a_stil','stil',b=>{b.cil(-.02,.46,-.42,.045,.13,'#fff6e2',0,.045,14);b.bol(-.02,.63,-.42,.022,'#ffc766',3,1.7,0,1,8)});
 F('a_netwerk','netwerk',b=>{for(let i=0;i<13;i++){const x=-3.4+i*.567,y=k=>2.42-Math.sin(k/12*3.14)*.2;b.bol(x,y(i),-2.1,.045,STIFT[i%5],2,1,0,1,8);if(i<12)b.buis([x,y(i)+.04,-2.1],[x+.567,y(i+1)+.04,-2.1],.008,K.zwart)}});F('a_gesprek','gesprek',b=>{persoon(b,0,-1.6,0,{...MENS.gerda,zit:1});persoon(b,-1.3,-.6,1.4,{...MENS.wim,zit:1});mok(b,.1,.77,-.95,'#ffffff')});
 // afsluiting: de bewoners staan in een boog om het midden, met lichtjes boven de zaal. Wie in de stille kamer was, staat er niet bij.
 {const k=new Bouw(),G=['ria','yusuf','gerda','rob','omar','els','bram','wim','nadia','karin','joop'];G.forEach((n,i)=>{const a=Math.PI*(1-i/(G.length-1)),x=Math.cos(a)*4.6,z=1.2-Math.sin(a)*3.4;persoon(k,x,z,Math.atan2(-x,2.5-z),{...MENS[n],arm:i%3===1?'hoog':i%3?'voor':'neer'})});
  for(const[x,z]of[[-17,-12],[17,-12],[-17,12],[17,12],[0,-13],[-18,2],[18,2]])for(let i=1;i<16;i++){const u=i/16;k.bol(x*u,4.55-Math.sin(u*Math.PI)*.45,2+(z-2)*u,.055,STIFT[i%5],2.4,1,0,1,8)}fig.feest={mesh:maakMesh(k),x:0,y:0,z:0,zicht:false}}
 // langs de rand
 for(const[x,z]of[[-16.8,11.6],[16.8,11.6],[-5.6,12.8],[5.6,12.8]]){plant(b,x,z,1.6);vl.push(vlek(x,z,1.4))}for(const s of[-1,1])b.op(s*11.5,0,11.8,Math.PI,b=>{b.doos(0,.12,0,2.5,.32,.9,K.diep);b.doos(0,.4,-.36,2.5,.5,.22,K.diep)});
 fig.buiten={mesh:maakMesh(m),x:0,y:0,z:0,r:0,zicht:true};
 const S=DEC.plein={mesh:maakMesh(b),midden:[0,0,-1],straal:23,platen:pl,vlekken:vl,fig,zones:Array(28).fill(0),mist:.0045,dag:.1,robots:[]};
 // camerastanden per plek (in plek-maten) en de staanplaatsen van de gidsen
 const O=[[0,2.05,4.4],[0,1.05,-1]],Z={
  balie:{plek:[[2.75,.5],[3.4,-.2]],zicht:{overzicht:[[.1,2,3.9],[.1,1.2,-1]],ria:[[-.5,1.75,1.3],[-1.15,1.45,-1.35]],yusuf:[[0,1.75,1.3],[0,1.45,-1.4]],ineke:[[.5,1.75,1.3],[1.15,1.45,-1.35]],laptop:[[-.9,1.8,.75],[-1.22,1.2,-.35]]}},
  gesprek:{plek:[[1.75,.35],[2.95,-.55]],zicht:{overzicht:[[0,2,4.2],[0,1.1,-1]],bewoner:[[.25,1.65,1.55],[0,1.1,-1.6]]}},
  netwerk:{plek:[[2.3,.5],[3.2,-.3]],zicht:{overzicht:[[-.2,2.1,4.3],[-.35,1,-.9]],stekker:[[STEK.x,1.95,-.05],[STEK.x,.98,-1.08]],router:[[ROUT[0],1.5,.35],[ROUT[0],.98,-1]],scherm:[[1.2,1.55,.5],[1.33,1.28,-1.25]],omar:[[-2.2,1.7,1.9],[-2.45,1.3,-.9]],huis:[[HUIS[0],1.95,1.35],[HUIS[0],.75,.1]]}},
  veilig:{plek:[[2.6,.5],[-2.6,.5]],zicht:{overzicht:O,klant:[[.1,1.7,1],[0,1.42,-1.2]],scherm1:[[-1.3,1.5,.1],[-1.3,1.22,-1.25]],scherm2:[[1.3,1.5,.1],[1.3,1.22,-1.25]]}},
  reparatie:{plek:[[2.5,.4],[3.3,-.3]],zicht:{overzicht:[[-.3,2.1,4.4],[-.3,1,-1]],klant:[[.9,1.75,.9],[1.1,1.42,-1.8]],usb:[[REP.m,1.7,.25],[REP.m,1.05,-1]],laptop:[[REP.a,1.55,.05],[REP.a,1.1,-1.05]],open:[[REP.o,1.75,-.1],[REP.o,.92,-.9]],bakken:[[BAK.opnieuw.x,2,1.45],[BAK.opnieuw.x,.5,-1.2]]}},
  stil:{plek:[[2.7,1.1],[-2.9,1]],zicht:{overzicht:O,klant:[[.3,1.45,1.3],[0,.98,-1.38]]}}};
 for(const[id,z]of Object.entries(Z))DEC[id]=Object.assign(Object.create(S),{plek:z.plek.map(([x,k])=>{const q=W(id,[x,0,k]);return[q[0],q[2]]}),zicht:Object.fromEntries(Object.entries(z.zicht).map(([n,[o,p]])=>[n,[W(id,o),W(id,p)]]))})}
const STIFT=['#9447f0','#ffd166','#d6457a','#3fa66b','#3a7fd0'];

// wat staat er, passend bij wat de student al heeft gedaan (bezig = de plek waar je nu bent)
function inrichten(st,bezig){const S=DEC.plein;if(!S)return;const f=S.fig,k=st.klaar;
 const klaar=!!st.af&&!bezig;f.feest.zicht=klaar;
 for(const id of VOLG){const af=!!k[id];f['a_'+id].zicht=af&&bezig!==id&&(!klaar||id==='netwerk'||id==='stil');f['licht_'+id].zicht=f['lijn_'+id].zicht=af}
 for(const n of['ria','yusuf','ineke'])f[n].zicht=!k.balie||bezig==='balie';for(const n of['gerda','rob','wim','k1','k2'])f[n].zicht=false;if(!k.gesprek&&bezig!=='gesprek')f.gerda.zicht=true;
 scherm('balie','lijst');{const n=!!k.netwerk&&bezig!=='netwerk';zetDraden(n?T568B:[]);zetLampen(n?Array(8).fill('g'):[]);zetWifi(n?'midden':'kast',n?SIGNAAL.midden:{});f.snoer_net.zicht=f.snoer_lap.zicht=n;f.omar.zicht=false;scherm('net',n?'net':'uit')}scherm('v0','slot');scherm('v1','slot');
 for(const n of['els','bram','nadia','karin','joop','hanna','peter'])f[n].zicht=false;ding('');stick('');f.schijf_oud.zicht=!k.reparatie||bezig==='reparatie';f.schijf_nieuw.zicht=!f.schijf_oud.zicht;repBeeld('rep','');repBeeld('rep2','')}
// lichtpuntjes lopen van de huizen naar het buurthuis
function buurtleven(){for(const f of Object.values(DEC.plein.fig))if(f.huis){f.zicht=!!st.klaar[f.plek]&&!rustig;if(f.zicht)f.m=M.T(...boogpunt(f.huis,(f.u+tijd*.11)%1))}}
