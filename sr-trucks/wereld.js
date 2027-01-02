'use strict';
// Het terrein van S&R Trucks in de avond: een serverhok, een parkeerterrein met portier en een loods met vier vakken.
// Elke plek heeft een eigen assenstelsel: x = links/rechts, y = hoogte, z = naar het midden van het terrein toe.
const K={donker:'#0f1b33',blauw:'#2f80ed',licht:'#cfe7ff',diep:'#155fa8',hout:'#c0905f',houtd:'#7d5a3c',grijs:'#8b9499',zwart:'#1b2026',wit:'#ffffff',groen:'#3fa66b',geel:'#ffd166',oranje:'#e07b39',roest:'#a04312',zalm:'#7ba6d8'};
const DEC={};
function bordje(t,o={}){const w=o.w||512,h=o.h||128,c=canvas(w,h),g=c.getContext('2d');g.fillStyle=o.bg||K.donker;g.fillRect(0,0,w,h);if(o.streep){g.fillStyle=o.streep;g.fillRect(0,h-12,w,12)}g.fillStyle=o.kl||'#fff';g.textAlign='center';g.textBaseline='middle';let m=h*.55;g.font=`700 ${m}px "Segoe UI",sans-serif`;while(g.measureText(t).width>w*.9){m-=2;g.font=`700 ${m}px "Segoe UI",sans-serif`}g.fillText(t,w/2,h*.5);return c}
const hoek=(b,x,y,z,w,h)=>[[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]].map(q=>b.p(q));
const maak=(b,x,y,z,w,h,c,o)=>maakPlaat(hoek(b,x,y,z,w,h),{tex:maakTex(c),cv:c,...o});
let vlekT=null;
function vlek(x,z,w,d=w,y=.03){if(!vlekT){const c=canvas(64,64),g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(0,0,0,.5)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);vlekT=maakTex(c)}return maakPlaat([[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]],{tex:vlekT,knip:.004})}

// ---------- de zes plekken ----------
// zx, zz en zr: waar het licht aangaat als je bezig of klaar bent
const PLEKKEN={
 server:{naam:'1. Serverhok',sub:'Een server installeren',x:-15,z:-1,r:1.2,kl:'#2f80ed',taken:'P3.01 en P3.02'},
 terrein:{naam:'2. Terrein',sub:'De portier is DHCP',x:15,z:-1,r:-1.2,kl:'#e3a008',taken:'P3.03',zx:24,zz:-4.5,zr:19},
 perron:{naam:'3. Laadperron',sub:'Opslag verdelen',x:-11.2,z:-13,r:0,kl:'#3fa66b',taken:'P3.05'},
 kantoor:{naam:'4. Kantoor',sub:'Personen en apparaten',x:-4,z:-13,r:0,kl:'#9447f0',taken:'P3.04 en het beroepsproject, taak 2 tot en met 4'},
 desk:{naam:'5. Servicedesk',sub:'De eerste meldingen',x:3.2,z:-13,r:0,kl:'#d6457a',taken:'het beroepsproject, taak 5'},
 brug:{naam:'6. Werkplaatsbrug',sub:'Storing zoeken',x:10.4,z:-13,r:0,kl:'#e07b39',taken:'Storingzoeken'}};
const VOLG=Object.keys(PLEKKEN),NOK=[0,0,2];
for(const p of Object.values(PLEKKEN)){p.bh=3.55;p.sx=p.x+Math.sin(p.r)*4.7;p.sz=p.z+Math.cos(p.r)*4.7}PLEKKEN.terrein.bh=4.3;
// de server op de werktafel en de twee usb-sticks (in maten van het serverhok)
const SRV=[.35,.85,-1.2],STICK=[1.17,.85,-.82];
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

function lantaarn(b,x,z,h=6){b.cil(x,0,z,.09,h,K.zwart,0,.06,8);b.doos(x,h,z,.7,.1,.3,K.zwart);b.doos(x,h-.04,z,.6,.05,.24,'#ffeec2',2.4)}

// ---------- truck: neus naar +z, midden op 0, zes meter lang ----------
const LETTER=[[[[.5,.85],[.35,1],[.1,1],[0,.85],[0,.65],[.1,.53],[.4,.47],[.5,.35],[.5,.15],[.4,0],[.1,0],[0,.15]]],[[[.55,0],[.1,.65],[.1,.85],[.22,1],[.36,.88],[.34,.7],[.05,.35],[.05,.12],[.2,0],[.38,.05],[.55,.35]]],[[[0,0],[0,1],[.35,1],[.5,.87],[.5,.65],[.35,.52],[0,.52]],[[.25,.52],[.5,0]]]];
// S&R als lijnen; plek(u,v) zet een punt op de zijkant of het dak
function logo(b,plek,s,kl){LETTER.forEach((l,i)=>l.forEach(P=>{for(let k=1;k<P.length;k++){const q=([u,v])=>plek((u+i*.78-1.03)*s,v*s);b.buis(q(P[k-1]),q(P[k]),.06*s,kl,0,.06*s,6)}}))}
function truck(b,kl,aan){
 b.doos(0,.45,0,1.9,.24,5.8,'#23282b');
 b.doos(0,.55,2.12,2.1,1.9,1.5,kl);b.doos(0,2.45,1.75,1.9,.3,.75,kl);b.doos(0,1.45,2.88,1.84,.8,.03,'#16293d',.1);
 for(const s of[-1,1]){b.doos(s*1.055,1.5,2.35,.02,.7,.75,'#16293d',.1);b.doos(s*1.2,1.5,2.75,.14,.5,.08,K.zwart);b.doos(s*.8,.72,2.89,.34,.2,.05,aan?'#fff3c9':'#8d949b',aan?3:0);b.doos(s*.9,.8,-2.92,.24,.14,.04,aan?'#ff3a2a':'#7c2a24',aan?2:0)}
 b.doos(0,.78,2.88,1.15,.5,.03,'#1b2026');b.doos(0,.4,2.93,2.1,.26,.12,'#e9eef3');
 b.doos(0,.72,-.8,2.2,2.4,4.2,'#f4f7fb');for(const s of[-1,1]){b.doos(s*1.105,.9,-.8,.02,.3,4.2,kl);logo(b,(u,v)=>[s*1.07,1.5+v,-.8-s*u],1.15,kl)}logo(b,(u,v)=>[v-.7,3.08,-.8+u],1.4,kl);
 for(const s of[-1,1])for(const z of[2.05,-1.5,-2.4]){b.buis([s*.72,.42,z],[s*1.08,.42,z],.42,'#15181b',0,.42,16);b.buis([s*1.08,.42,z],[s*1.095,.42,z],.2,'#aeb6bd',0,.2,12)}
 // lichtvlek op de grond voor een truck met koplampen aan
 if(aan)b.vlak([-.9,.05,3.1],[.9,.05,3.1],[1.7,.05,6.6],[-1.7,.05,6.6],hex('#5d5a48'),.8)}
// ---------- maten van plek 3 tot en met 6 (in maten van de plek zelf) ----------
const SCHIJFX=[-1.05,.85],DOOS=(d,i)=>[SCHIJFX[d]+(i%3-1)*.49,.14+(i/3|0)*.38,-1.05];let numTex=[];
const LAPTOP=[.25,.74,-.95],BEL=[-.35,.74,-.72],SWITCH=[-2.7,1.3,-2.08];
const HASPEL=[-2.35,0,-.75],CONTACT=[1.75,1,-2.2],LAMP=[-3,0,-1.5],ADAPTER=[.65,1.02,-.72];
const TRUCKKL=['#2f80ed','#155fa8','#e07b39'];

// ---------- vertrekbord: laat zien hoe ver je bent ----------
const RIT={server:['Venlo','server'],terrein:['Antwerpen','netwerk'],perron:['Groningen','opslag'],kantoor:['Keulen','gegevens'],desk:['Breda','servicedesk'],brug:['Zwolle','werkplaats']};
function bordTekenen(st){const weg=id=>st.af&&!DEC.plein.fig['v_'+id].zicht;const p=DEC.plein?.platen.vertrek;if(!p)return;const c=p.cv,g=c.getContext('2d'),w=c.width,h=c.height;g.fillStyle='#0b1424';g.fillRect(0,0,w,h);g.fillStyle=K.blauw;g.fillRect(0,0,w,h*.2);tekst(g,st.af?'GOEDE REIS!':'VERTREK 06.00 UUR',28,h*.105,h*.13,'#fff',800,'left');tekst(g,`${VOLG.filter(k=>st.klaar[k]).length} van 6 klaar`,w-28,h*.105,h*.12,'#fff',700,'right');
 VOLG.forEach((id,i)=>{const x=(i/3|0)*w/2,y=h*(.34+(i%3)*.265),af=st.klaar[id];tekst(g,RIT[id][0],x+28,y,h*.145,'#fff',700,'left');tekst(g,weg(id)?'VERTROKKEN':af?'KLAAR':'wacht op '+RIT[id][1],x+w/2-34,y,h*(weg(id)?.115:af?.14:.105),af?'#5fe39a':'#ffd166',700,'right')});upload(p.tex,c)}

// ---------- schermen ----------
// eigen tekening op een scherm
function opBeeld(naam,f,bg='#0c2a4d'){const p=DEC.plein?.platen[naam];if(!p)return;const c=p.cv,g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);f(g,c.width,c.height);upload(p.tex,c)}
const regels=(g,w,titel,l,kies=-1)=>{tekst(g,titel,24,40,30,'#fff',700,'left');l.forEach((t,i)=>{if(i===kies){g.fillStyle='#2f80ed';g.fillRect(14,72+i*54,w-28,46)}let m=27;g.font=`600 ${m}px "Segoe UI",sans-serif`;while(g.measureText(t).width>w-60)g.font=`600 ${--m}px "Segoe UI",sans-serif`;tekst(g,t,28,96+i*54,m,'#e9f2ff',600,'left')})};
// het scherm bij de server; s = waar je bent in de installatie
function serverBeeld(s){
 if(s==='uit')return opBeeld('server',()=>{},'#07090b');
 if(s==='boot')return opBeeld('server',(g,w)=>regels(g,w,'Kies een opstartapparaat',['Schijf 0','USB: UEFI-stick 16 GB','Netwerk (PXE)']),'#101418');
 if(s==='editie')return opBeeld('server',(g,w)=>regels(g,w,'Kies het besturingssysteem',['Standard','Standard (Desktop Experience)','Datacenter','Datacenter (Desktop Experience)']));
 if(s==='schijf')return opBeeld('server',(g,w)=>regels(g,w,'Waar wil je Windows installeren?',['Schijf 0   niet-toegewezen   465 GB','Schijf 1   PLANNING   931 GB']));
 if(s==='bezig')return opBeeld('server',(g,w,h)=>{tekst(g,'Bezig met installeren',w/2,h*.36,38);g.fillStyle='#1d4a80';g.fillRect(70,h*.56,w-140,26);g.fillStyle='#78b7f3';g.fillRect(70,h*.56,(w-140)*.64,26);tekst(g,'64%',w/2,h*.76,32)});
 if(s==='naam')return opBeeld('server',(g,w)=>regels(g,w,'Instellingen',['Naam van deze pc','Netwerkkaart 1','Netwerkkaart 2']));
 opBeeld('server',(g,w,h)=>{g.fillStyle='#eef4fb';g.fillRect(0,0,w,h-40);g.fillStyle='#155fa8';g.fillRect(0,0,w,56);tekst(g,'Server Manager',24,30,28,'#fff',700,'left');[['server-4711','#2f9e57'],['192.168.1.1','#2f9e57']].forEach(([t,kl],i)=>{g.fillStyle=kl;g.fillRect(28,86+i*92,w-56,76);tekst(g,t,w/2,126+i*92,40)})})}
// ---------- schermen en dozen van plek 3 tot en met 6 ----------
const schijfBeeld=(d,a,b='')=>opBeeld('schijf'+d,(g,w,h)=>{tekst(g,a,w/2,h*(b?.33:.5),70,'#fff',800);if(b)tekst(g,b,w/2,h*.74,46,b==='kapot'?'#ff9a8c':'#9fe0b8',700)},'#0b1424');
function zetDoos(d,i,n){const S=DEC.plein;if(!S)return;S.fig[`k${d}${i}`].zicht=!!n;const p=S.platen[`k${d}${i}`];p.uit=!n;if(n)p.tex=numTex[n]}
function leegPerron(){for(const d of[0,1]){for(let i=0;i<6;i++)zetDoos(d,i,0);schijfBeeld(d,'SCHIJF '+(d+2),'niet-toegewezen')}}
// waar komt doos n? elke regel: [schijf, plek, nummer]
const LADING={achter:[1,2,3,4,5,6,7,8].map(n=>n<7?[0,n-1,n]:[1,n-7,n]),om:[1,2,3,4,5,6,7,8].map(n=>[(n-1)%2,(n-1)>>1,n]),spiegel:[1,2,3,4,5,6].flatMap(n=>[[0,n-1,n],[1,n-1,n]])};
const zetDozen=s=>{for(const q of LADING[s])zetDoos(...q)};
const kantoorBeeld=(s,l=[])=>s==='leeg'?opBeeld('kantoor',(g,w,h)=>{tekst(g,'TOPdesk',w/2,h*.42,64,'#fff',800);tekst(g,'nog geen gegevens',w/2,h*.66,32,'#9fc4ee',600)}):opBeeld('kantoor',(g,w)=>regels(g,w,s==='klaar'?'TOPdesk':s,s==='klaar'?['Ilse Kuipers   2215','Bas de Wit   2317','SRT-LT-042   laptop van Ilse']:l));
const deskBeeld=(s,l=[])=>{for(const n of['desk1','desk2'])s==='wacht'||n==='desk2'?opBeeld(n,(g,w,h)=>{tekst(g,'TOPdesk',w/2,h*.42,64,'#fff',800);tekst(g,'servicedesk',w/2,h*.66,32,'#9fc4ee',600)}):opBeeld(n,(g,w)=>regels(g,w,s,l))};
const muurBeeld=l=>opBeeld('muur',(g,w,h)=>{tekst(g,'MELDINGEN',24,40,34,'#fff',800,'left');if(!l.length)tekst(g,'Nog geen meldingen',w/2,h*.58,34,'#9fc4ee',600);l.forEach(([t,kl],i)=>{g.fillStyle=kl;g.fillRect(20,76+i*68,w-40,58);let m=30;g.font=`700 ${m}px "Segoe UI",sans-serif`;while(g.measureText(t).width>w-80)g.font=`700 ${--m}px "Segoe UI",sans-serif`;tekst(g,t,38,106+i*68,m,'#fff',700,'left')})});
const brugBeeld=s=>opBeeld('brug',(g,w,h)=>{if(s==='uit')return;const q={laag:['4%','niet aan het opladen','#ff9a8c',.04],laadt:['6%','aan het opladen','#9fe0b8',.06],vol:['100%','aangesloten','#9fe0b8',1]}[s];g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(w/2-120,70,230,104);g.fillStyle='#fff';g.fillRect(w/2+116,100,16,44);g.fillStyle=q[2];g.fillRect(w/2-110,80,Math.max(10,210*q[3]),84);tekst(g,q[0],w/2,h*.6,64,'#fff',800);tekst(g,q[1],w/2,h*.8,38,q[2],700)},s==='uit'?'#07090b':'#0c2a4d');
// het lichtbord op het portiershuisje
const scopeBord=(a,b='')=>opBeeld('scope',(g,w,h)=>{let m=88;g.font=`800 ${m}px "Segoe UI",sans-serif`;while(g.measureText(a).width>w-50)g.font=`800 ${--m}px "Segoe UI",sans-serif`;tekst(g,a,w/2,h*(b?.36:.52),m,'#ffd166',800);if(b)tekst(g,b,w/2,h*.76,44,'#cfe7ff',700)},'#0b1424');

const MENS={loes:{shirt:'#c9692f',haar:'#7a4a2b',lang:1},toon:{shirt:'#d8c02e',haar:'#8d8780',broek:'#23324a'},buur:{shirt:'#8b9499',haar:'#3b2a20',broek:'#3a3f46'},
 m1:{shirt:'#2f80ed',haar:'#171310',huid:'#9a6540'},m2:{shirt:'#155fa8',haar:'#c79a4f',lang:1},ilse:{shirt:'#7b4fb0',haar:'#2a1c16',huid:'#b98052',lang:1},jelle:{shirt:'#c9502e',haar:'#c79a4f',broek:'#33424f'},m3:{shirt:'#3a4f6b',haar:'#2a1c16',huid:'#b98052',lang:1}};
// ---------- terrein van de portier (in plek-maten) ----------
const VAK=i=>[(i-2)*2.9,-16.2];     // parkeerplek 100 + i
const POORT={2:[0,-3],1:[8.7,-8.5]}; // 2 = eigen terrein, 1 = netwerk van buiten
const SERVERVAK=[-6,-7.2];

function bouwWereld(){const b=new Bouw(),m=new Bouw(),pl={},vl=[],fig={};
 const zone=(id,f,q=b)=>{const p=PLEKKEN[id];q.op(p.x,0,p.z,p.r,f)},F=(naam,id,f,zicht=false,eigen=0)=>{const k=new Bouw(),p=PLEKKEN[id];k.op(p.x,0,p.z,p.r,f);fig[naam]={mesh:maakMesh(k),x:0,y:0,z:0,r:0,zicht,eigen}},V=(id,x,z,w,d)=>{const q=W(id,[x,0,z]);vl.push(vlek(q[0],q[2],w,d))};
 const streep=(b,x,z,w,d,kl='#dfe6ec',e=0)=>b.doos(x,.004,z,w,.012,d,kl,e);
 // ondergrond: gras, asfalt, de weg aan de voorkant en de belijning
 m.cil(0,-.45,0,95,.1,'#4f6a4c',0,95,48);b.doos(4,-.3,-1,66,.3,44,'#5b636c');
 m.doos(0,-.33,31,190,.05,9,'#3c424a');for(let i=-13;i<14;i++)m.doos(i*6,-.275,31,2.6,.01,.2,'#dfe6ec');m.doos(0,-.32,24,11,.3,8,'#565d66');
 for(const s of[-1,1])streep(b,s*4.2,8,.16,20);streep(b,0,-2,8.56,.16);
 {const c=canvas(900,420),g=c.getContext('2d');g.clearRect(0,0,900,420);tekst(g,'S&R',450,160,300,'#ffffff',800);tekst(g,'TRUCKS',450,345,110,'#78b7f3',800);pl.vloer=maakPlaat([[-3,.03,5.6],[3,.03,5.6],[3,.03,2.8],[-3,.03,2.8]],{tex:maakTex(c),cv:c,gloei:.15})}
 // buurt: bomen en verlichte bedrijven in de verte
 const huizen=new Bouw();[[-44,-30,20,9],[-18,-42,26,8],[12,-44,20,11],[40,-36,18,8],[-50,4,10,8],[-38,48,24,9],[2,50,26,7],[40,47,20,10]].forEach(([x,z,w,h],i)=>{m.doos(x,-.4,z,w,h,10,['#4a5563','#5b5f6b','#46505a'][i%3]);const s=z>0?-1:1;for(let k=0;k<Math.floor(w/3.2);k++)if((k*7+i*3)%5<3)huizen.doos(x-w/2+2+k*3.2,h*.42,z+s*5.05,1.5,1.1,.04,i%2?'#ffd98a':'#bfe0ff',1.1)});fig.ramen={mesh:maakMesh(huizen),x:0,z:0,zicht:true,eigen:.8};
 for(const[x,z,s]of[[-27,16,1.5],[-28,8,1.2],[-27,-12,1.4],[-22,-22,1.5],[-6,-24,1.4],[8,-25,1.6],[20,-25,1.3],[43,-4,1.5],[42,8,1.2],[34,20,1.4],[-16,24,1.2],[18,25,1.2]]){m.cil(x,-.3,z,.2*s,2.2*s,'#5a4232',0,.12*s,8);m.bol(x,3*s,z,1.3*s,'#3f6a47',0,1.15,0,1,10);m.bol(x+.7*s,2.4*s,z+.3,.85*s,'#4c7a52',0,1,0,1,10)}
 const la=new Bouw();for(const[x,z]of[[-9,13],[9,13],[-19,-8],[-19,10],[16,-16.5],[39,-2]])lantaarn(la,x,z);fig.lantaarns={mesh:maakMesh(la),x:0,z:0,zicht:true,eigen:.7};
 // hek om het bedrijf, met een opening naar de weg
 const hek=(x0,z0,x1,z1,q=m)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/2.6)),P=i=>[mix(x0,x1,i/n),0,mix(z0,z1,i/n)];for(let i=0;i<=n;i++)q.cil(...P(i),.045,1.9,'#8b98a5',0,.045,6);for(const y of[.25,.8,1.35,1.85])q.staaf(add(P(0),[0,y,0]),add(P(n),[0,y,0]),.035,'#8b98a5')};
 hek(-22,20,-5.5,20);hek(5.5,20,17,20);hek(-22,-20,-22,20);
 for(const s of[-1,1])m.doos(s*5.6,0,20,.5,3.4,.5,K.blauw);

 // ----- de loods met vier open vakken (plek 3 tot en met 6) -----
 b.doos(-.4,.0,-13.3,29.6,.03,8.6,'#98a1aa');b.doos(-.4,0,-17.5,29.8,5,.25,'#8fa0b3');for(const x of[-15.2,14.4])b.doos(x,0,-13.3,.25,5,8.6,'#8fa0b3');
 b.doos(-.4,5,-13.3,30.4,.28,9.2,'#2b3644');m.doos(-.4,3.95,-8.9,30,1.05,.22,K.diep);m.doos(-.4,3.86,-8.9,30,.09,.28,'#78b7f3',1.2);
 for(const x of[-14.9,-7.6,-.4,6.8,14.1])m.doos(x,0,-8.9,.28,3.95,.28,'#4a5a6e');for(const z of[-10.5,-13,-15.5])m.doos(-.4,4.75,z,29.6,.16,.16,'#4a5a6e');
 m.op(0,0,-8.9,0,q=>{pl.naam=maak(q,-11.6,5.35,.14,6.6,1.7,bordje('S&R TRUCKS',{w:900,h:232,bg:K.blauw}),{gloei:.75});const c=canvas(1400,330);pl.vertrek=maak(q,2.4,5.35,.16,15,3.5,c,{gloei:.95});q.doos(2.4,5.27,0,15.3,3.66,.24,K.zwart)});for(const x of[-13,-10,-3,2.4,8])m.doos(x,5.2,-9.1,.14,1.6,.14,K.zwart);

 // elk vak: wand, naambord en een gekleurde streep op de vloer
 for(const[id,p]of Object.entries(PLEKKEN))if(id!=='terrein')b.op(p.x,0,p.z,p.r,b=>{b.doos(0,0,-2.3,6.9,3.1,.14,'#dfe7ef');b.doos(0,3.1,-2.3,7,.1,.2,p.kl);b.doos(0,0,-2.21,6.9,.14,.04,'#55626f');streep(b,0,2.1,6.6,.16,p.kl,.3);pl['s_'+id]=maak(b,0,2.53,-2.2,3.2,.5,bordje(p.naam.toUpperCase(),{w:820,streep:p.kl,bg:K.donker}),{gloei:.45})});

 // ----- 1. serverhok -----
 zone('server',b=>{b.doos(0,0,-.2,7.1,.035,4.5,'#8c97a3');for(const s of[-1,1]){b.doos(s*3.5,0,-.35,.16,3.25,4,'#c3ced9');b.doos(s*3.5,0,1.65,.24,3.3,.24,K.diep)}b.doos(0,3.25,-.35,7.4,.18,4.3,'#33404f');b.doos(0,3.02,1.7,7.3,.26,.14,K.diep);
  for(const x of[-1.7,1.7]){b.doos(x,3.17,-.2,1.5,.06,.16,'#f1f7ff',2.2)}
  // serverkasten
  for(const[i,x]of[-2.75,-1.85].entries()){b.doos(x,0,-1.75,.82,2.25,.75,'#20262d');for(let k=0;k<8;k++){b.doos(x,.2+k*.25,-1.365,.72,.19,.02,'#0f1317');for(let j=0;j<6;j++)b.bol(x-.3+j*.06,.295+k*.25,-1.35,.012,(j+k+i)%4?'#7dffa8':'#5fb4ff',2.2,1,0,1,6)}}
  for(let i=0;i<4;i++){const x=-2.9+i*.35;b.buis([x,2.25,-1.9],[x,3.2,-2.05],.03,['#3a7fd0','#ffd166','#3a7fd0','#e07b39'][i],0,.03,6)}
  // werktafel met de nieuwe server en een beeldscherm
  tafel(b,.95,-1.15,3.7,1.05,0,'#d8c5a8',.85);
  const[x,y,z]=SRV;b.doos(x,y,z,.95,.34,.7,'#2a3139');b.doos(x,y+.34,z,.95,.012,.7,'#3c464f');for(let i=0;i<4;i++){const X=x-.3+i*.16;b.doos(X,y+.05,z+.352,.145,.24,.012,'#11161b');b.doos(X,y+.07,z+.36,.125,.2,.01,i<2?'#55616d':'#1c2228')}
  b.doos(x+.37,y+.2,z+.353,.1,.06,.01,'#11161b');b.doos(x+.37,y+.1,z+.353,.07,.035,.012,'#4a90e2');b.bol(x+.37,y+.29,z+.355,.014,'#7dffa8',2.5,1,0,1,8);
  pl.server=monitor(b,1.75,.85,-1.3,1.05,canvas(600,360));b.doos(1.75,.85,-.82,.5,.02,.17,'#e9ecee');b.doos(2.2,.85,-.8,.08,.025,.12,'#e9ecee');
  // twee usb-sticks op een lapje
  const[sx,sy,sz]=STICK;b.doos(sx,sy,sz,.58,.006,.26,'#e9eef3');
  // stoel, doos en koelkast met koffie
  stoel(b,1.5,.35,Math.PI,K.blauw);doosje(b,3.05,0,-.3,.6,.4,.5,.3);doosje(b,3.0,.4,-.32,.45,.32,.4,-.2);b.doos(2.95,0,-1.85,.8,1.05,.6,'#4b5a6b');b.doos(2.85,1.05,-1.85,.28,.36,.28,K.zwart);b.cil(3.15,1.05,-1.75,.05,.11,'#ffffff',0,.055,12)});
 {const[x,y,z]=SRV,lab=bordje('0',{w:64,h:64,bg:'#f4f7fb',kl:K.donker}),la2=bordje('1',{w:64,h:64,bg:'#ffd166',kl:K.donker});zone('server',b=>{pl.d0=maak(b,x-.3,y+.2,z+.368,.06,.06,lab,{gloei:.4});pl.d1=maak(b,x-.14,y+.2,z+.368,.06,.06,la2,{gloei:.4})});
  F('led0','server',b=>b.doos(x-.3,y+.09,z+.366,.09,.02,.006,'#3fe07f',2.6),false,1);F('led1','server',b=>b.doos(x-.14,y+.09,z+.366,.09,.02,.006,'#ffb52e',2.6),true,1);
  const stick=(b,X,Y,Z,kl)=>{b.doos(X,Y,Z,.07,.028,.15,kl);b.doos(X,Y+.005,Z-.1,.045,.016,.06,'#d5dadf')},[sx,sy,sz]=STICK;
  F('stick_blauw','server',b=>stick(b,sx-.19,sy+.006,sz,'#2f80ed'),true);F('stick_grijs','server',b=>stick(b,sx+.19,sy+.006,sz,'#7d868e'),true);
  F('stick_in','server',b=>{b.doos(x+.37,y+.103,z+.43,.06,.028,.14,'#2f80ed');b.bol(x+.37,y+.125,z+.49,.01,'#9fd0ff',2.5,1,0,1,6)});
  F('loes','server',b=>persoon(b,-.55,-.35,.25,{...MENS.loes,arm:'voor'}))}
 V('server',.95,-1.1,4.4,1.8);

 // ----- 2. terrein met de portier -----
 zone('terrein',b=>{b.doos(0,0,-11.3,17.4,.006,16.6,'#484f58');
  // parkeervakken 100 tot en met 104
  for(let i=0;i<=5;i++)streep(b,(i-2.5)*2.9,-16.2,.14,6.6);streep(b,0,-19.5,14.6,.14);
  // vaste plek van de server
  const[x,z]=SERVERVAK;for(const s of[-1,1]){streep(b,x+s*1.15,z,.1,2.4,K.geel);streep(b,x,z+s*1.15,2.4,.1,K.geel)}b.doos(x,.01,z,1.15,1.9,.85,'#20262d');for(let k=0;k<6;k++){b.doos(x,.25+k*.27,z+.43,1,.2,.02,'#0f1317');for(let j=0;j<5;j++)b.bol(x-.35+j*.09,.35+k*.27,z+.445,.022,j%2?'#7dffa8':'#5fb4ff',2.2,1,0,1,6)}b.cil(x+1,0,z+.9,.04,1.5,'#8b98a5',0,.04,8);
  // huisje van de portier, naast poort 2
  b.doos(-3.4,0,-2.2,2.4,.9,2,'#dfe7ef');for(const[a,c]of[[-4.55,-3.15],[-2.25,-3.15],[-4.55,-1.25],[-2.25,-1.25]])b.doos(a,.9,c,.1,1.35,.1,K.diep);b.doos(-3.4,.95,-3.1,2.1,1.2,.03,'#9fc0d6',.25);b.doos(-3.4,2.25,-2.2,2.8,.16,2.4,K.diep);b.doos(-3.4,2.2,-2.2,1.2,.05,.5,'#fff1cf',2);
  // de twee poorten: paal en borden
  b.doos(-1.9,0,-3,.3,1.15,.3,'#e9eef3');b.doos(1.95,0,-3,.16,1,.16,'#e9eef3')});
 zone('terrein',b=>{const[px,pz]=POORT[1];b.op(px,0,pz,-Math.PI/2,b=>{b.doos(-1.9,0,0,.3,1.15,.3,'#e9eef3');b.doos(1.95,0,0,.16,1,.16,'#e9eef3');b.doos(-3.7,0,-1.5,2,2.2,1.8,'#a9b3bd');b.doos(-3.7,1,-.58,1.5,.8,.03,'#9fc0d6',.25);b.doos(-3.7,2.2,-1.5,2.3,.14,2.1,'#5d6873')});b.doos(px+5.5,0,pz,8,.006,4.6,'#484f58')});
 {const p=PLEKKEN.terrein,H=(a,c)=>{const A=W('terrein',[a[0],0,a[1]]),C=W('terrein',[c[0],0,c[1]]);hek(A[0],A[2],C[0],C[2])};H([-8.7,-3],[-4.8,-3]);H([2.1,-3],[8.7,-3]);H([8.7,-3],[8.7,-6.4]);H([8.7,-10.6],[8.7,-19.8]);H([8.7,-19.8],[-8.7,-19.8]);H([-8.7,-19.8],[-8.7,-3]);
  // nummers op de grond: van boven te lezen
  const grond=(naam,t,x,z,w,h,o)=>{const q=[[-w/2,h/2],[w/2,h/2],[w/2,-h/2],[-w/2,-h/2]].map(([a,c])=>add(W('terrein',[x+a,0,z+c]),[0,.035,0])),c=bordje(t,{w:256,h:Math.round(256*h/w),...o});pl[naam]=maakPlaat(q,{tex:maakTex(c),cv:c,gloei:.3})};
  for(let i=0;i<5;i++)grond('n'+i,String(100+i),VAK(i)[0],-12,1.9,1.1,{bg:'#484f58'});
  zone('terrein',b=>{const[x,z]=SERVERVAK;pl.vast=maak(b,x+1,1.45,z+.95,1.5,.46,bordje('SERVER  .1',{w:420,bg:K.geel,kl:K.donker}),{gloei:.5});b.doos(x+1,1.42,z+.92,1.56,.52,.03,K.zwart);
   pl.scope=maak(b,-3.4,2.5,-1.05,3,1,canvas(600,200),{gloei:.95});b.doos(-3.4,2.45,-1.11,3.1,1.1,.08,K.zwart);
   b.doos(2.9,0,-2.9,.1,2.1,.1,'#8b98a5');b.doos(2.9,2.1,-2.9,2.3,.66,.06,K.blauw);pl.p2=maak(b,2.9,2.13,-2.86,2.2,.6,bordje('POORT 2',{w:440,h:120,bg:K.blauw}),{gloei:.5});
   b.doos(6.3,0,-15,.1,2.3,.1,'#8b98a5');b.doos(8.2,0,-5.6,.1,2.1,.1,'#8b98a5');b.doos(7.6,2.1,-5.6,2.3,.66,.06,'#5d6873');pl.p1=maak(b,7.6,2.13,-5.56,2.2,.6,bordje('POORT 1',{w:440,h:120,bg:'#5d6873'}),{gloei:.5})});
  const sb=new Bouw();for(let i=0;i<7;i++)sb.doos(.3+i*.53,-.06,0,.53,.12,.07,i%2?'#ffffff':'#d6322a',.35);const sm=maakMesh(sb);fig.boom2={mesh:sm,zicht:true,x:0,z:0};fig.boom1={mesh:sm,zicht:true,x:0,z:0,m:keer(M.T(...W('terrein',[POORT[1][0],1.05,POORT[1][1]-1.9])),M.RY(p.r-Math.PI/2))};
  F('verf','terrein',b=>{for(let i=0;i<5;i++)streep(b,VAK(i)[0],-16.2,2.5,6.3,'#1f5f9e',.35)});
  F('toon','terrein',b=>persoon(b,-1.65,-.7,-.3,{...MENS.toon}),true);F('toon2','terrein',b=>persoon(b,-1.5,-2.2,-.1,{...MENS.toon,arm:'hoog'}));F('buur','terrein',b=>persoon(b,10,-6.3,-.9,MENS.buur),true)}
 // trucks: één vorm per kleur, met de lampen uit en aan
 const TM=[0,1].map(aan=>TRUCKKL.map(k=>{const q=new Bouw();truck(q,k,aan);return maakMesh(q)}));
 const auto=(n,i,x,z,r,zicht)=>{fig[n]={mesh:TM[0][i],uit:TM[0][i],aan:TM[1][i],x,y:0,z,r,zicht,v:vlek(x,z,3.4,6.8)}};
 for(let i=0;i<4;i++)auto('t'+i,i%3,0,0,0,false);
 // de trucks die morgen vertrekken: één per plek, met de neus naar de uitgang
 VOLG.forEach((id,i)=>{const s=i<3?-1:1,k=i%3;auto('v_'+id,i%3,s*(8+k*3.2),13.6+(s>0?-k*.4:0),0,true)});

 // ----- 3. laadperron: twee pallets zijn twee schijven, elke doos is een stuk gegevens -----
 zone('perron',b=>{for(const[d,c]of SCHIJFX.entries()){b.doos(c,0,-1.05,1.6,.05,.9,'#a37d4d');b.doos(c,.09,-1.05,1.6,.05,.9,'#b98d58');for(const k of[-.7,0,.7])b.doos(c+k,.05,-1.05,.12,.05,.9,'#8a6840');
   for(const s of[-1,1])b.doos(c+s*.78,.14,-1.5,.05,1.5,.05,'#55626f');b.doos(c,1.14,-1.5,1.6,.05,.05,'#55626f');b.doos(c,1.27,-1.53,1.66,.52,.05,K.zwart);pl['schijf'+d]=maak(b,c,1.29,-1.5,1.6,.48,canvas(640,192),{gloei:.9})}
  for(let i=0;i<3;i++)doosje(b,-2.95+i*.02,i*.4,-1.7,.6,.4,.55,i*.1);b.cil(2.95,0,-1.75,.2,.7,'#55626f',0,.2,14)});
 numTex=Array.from({length:9},(_,n)=>maakTex(bordje(String(n),{w:96,h:96,bg:'#f6efdd',kl:K.donker})));
 for(const d of[0,1])for(let i=0;i<6;i++){const[x,y,z]=DOOS(d,i);F(`k${d}${i}`,'perron',b=>doosje(b,x,y,z,.45,.37,.5));zone('perron',b=>{pl[`k${d}${i}`]=maak(b,x,y+.09,z+.258,.2,.2,bordje('0',{w:8,h:8}),{gloei:.35,uit:true})})}
 F('stuk','perron',b=>{b.bol(SCHIJFX[1]+.68,1.9,-1.5,.07,'#ff3a2a',3);b.cil(SCHIJFX[1]+.68,1.79,-1.5,.06,.06,K.zwart,0,.06,10)});
 F('bas','perron',b=>persoon(b,2.55,-.75,-.45,{...MENS.m1,arm:'voor'}),true);

 // ----- 4. kantoor: beeldscherm, laptop met sticker en een printer -----
 zone('kantoor',b=>{tafel(b,-.7,-1.1,3,1,0,'#d8c5a8');pl.kantoor=monitor(b,-1.3,.74,-1.25,1.05,canvas(600,360));b.doos(-1.3,.74,-.8,.5,.02,.17,'#e9ecee');stoel(b,-1.3,-.2,Math.PI,K.blauw);
  b.doos(LAPTOP[0],LAPTOP[1],LAPTOP[2],.5,.035,.36,'#3b444d');b.doos(2.45,0,-1.8,1.3,.8,.65,'#b4bfca');for(const k of[-.33,.33])b.doos(2.45+k,.08,-1.47,.6,.64,.02,'#8fa0b3');b.doos(2.45,.8,-1.8,.7,.36,.5,'#e9eef3');b.doos(2.45,.95,-1.54,.5,.04,.02,K.zwart);b.doos(2.45,1.16,-1.8,.5,.03,.36,'#55626f');plant(b,-2.95,-1.7,1.2)});
 {const[x,y,z]=LAPTOP,c=canvas(480,300),g=c.getContext('2d');g.fillStyle='#f6f8fb';g.fillRect(0,0,480,300);g.fillStyle=K.blauw;g.fillRect(0,0,480,62);tekst(g,'EIGENDOM VAN S&R TRUCKS',240,32,30);tekst(g,'SRT-LT-042',240,132,72,K.donker,800);tekst(g,'Serienummer 7KQ2M81',240,225,37,K.donker,600);
  pl.sticker=maakPlaat([[-.16,.1],[.16,.1],[.16,-.1],[-.16,-.1]].map(([a,k])=>W('kantoor',[x+a,y+.038,z+k])),{tex:maakTex(c),cv:c,gloei:.35})}
 F('ilse','kantoor',b=>persoon(b,1.25,-.75,-.2,{...MENS.ilse,arm:'voor'}),true);

 // ----- 5. servicedesk: telefoon, meldingenbord en de switch van het kantoor -----
 zone('desk',b=>{for(const[x,n]of[[-1.05,'desk1'],[1.5,'desk2']]){tafel(b,x,-1,1.9,.9,0,'#d8c5a8');pl[n]=monitor(b,x,.74,-1.15,.85,canvas(600,360));b.doos(x,.74,-.75,.44,.02,.15,'#e9ecee');stoel(b,x,-.2,Math.PI,K.blauw)}
  b.doos(.25,1.5,-2.2,1.9,.98,.05,K.zwart);pl.muur=maak(b,.25,1.53,-2.165,1.82,.92,canvas(728,368),{gloei:.95});
  const[x,y,z]=BEL;b.doos(x,y,z,.24,.05,.22,K.zwart);b.doos(x-.08,y+.05,z,.06,.05,.22,'#39434d');b.doos(x+.04,y+.05,z,.1,.005,.14,'#8b98a5');
  const[a,c,e]=SWITCH;b.doos(a,c,e,.95,.24,.16,'#2a3139');for(let i=0;i<8;i++)b.doos(a-.38+i*.108,c+.05,e+.082,.075,.07,.01,'#0c0f12');b.doos(a+.15,c-.55,e-.04,.16,.16,.05,'#f4f7fb');b.bol(a+.15,c-.47,e-.012,.025,'#8b98a5',0,1,0,1,8);pl.swnaam=maak(b,a,c+.3,e,.95,.17,bordje('SWITCH KANTOOR',{w:600,h:108,bg:'#f4f7fb',kl:K.donker}),{gloei:.35})});
 {const[a,c,e]=SWITCH,stek=(b,y,z)=>{b.doos(a+.15,y,z,.08,.08,.09,K.zwart);b.buis([a+.15,y+.04,z+.05],[a+.38,c-.28,e+.1],.014,K.zwart,0,.014,6);b.buis([a+.38,c-.28,e+.1],[a+.38,c,e+.03],.014,K.zwart,0,.014,6)};
  F('sw_in','desk',b=>{stek(b,c-.51,e+.02);for(let i=0;i<8;i++)b.doos(a-.38+i*.108,c+.14,e+.083,.05,.022,.01,i%3?'#3fe07f':'#ffb52e',2.6)},true);F('sw_uit','desk',b=>stek(b,c-.78,e+.1));
  F('label','desk',b=>{b.doos(a-.2,c-.52,e-.03,.46,.14,.015,K.geel);b.doos(a-.2,c-.47,e-.014,.36,.012,.004,K.donker);b.doos(a-.2,c-.43,e-.014,.36,.012,.004,K.donker)})}
 F('bel','desk',b=>{b.bol(BEL[0]+.09,BEL[1]+.07,BEL[2]-.07,.028,'#ff4a3a',3);b.vlak([BEL[0]-.25,BEL[1]+.006,BEL[2]+.25],[BEL[0]+.25,BEL[1]+.006,BEL[2]+.25],[BEL[0]+.25,BEL[1]+.006,BEL[2]-.25],[BEL[0]-.25,BEL[1]+.006,BEL[2]-.25],hex('#a33a2c'),.6)});
 F('ploeg','desk',b=>persoon(b,1.5,-.25,Math.PI,{...MENS.m2,zit:1}),true);

 // ----- 6. werkplaatsbrug: een laptop op de brug, met adapter, haspel en bouwlamp -----
 zone('brug',b=>{for(const s of[-1,1]){b.cil(s*1.35,0,-1,.16,.85,'#55626f',0,.16,14);b.doos(s*.75,.85,-1,.5,.12,1.5,K.oranje)}b.doos(0,.97,-1,1.9,.05,1,'#39434d');pl.brug=laptop(b,0,1.02,-1.2,0,canvas(600,380),{w:.75});
  b.doos(2.9,0,-1.85,.9,.95,.5,'#c0392b');for(let i=0;i<3;i++)b.doos(2.9,.1+i*.28,-1.59,.82,.22,.02,'#e0604f');
  const[x,,z]=HASPEL;for(const k of[-.12,.12])b.buis([x,.3,z+k],[x,.3,z+k+.03],.28,'#e07b39',0,.28,20);b.buis([x,.3,z-.1],[x,.3,z+.12],.19,'#15181b',0,.19,18);b.buis([x,.3,z+.15],[x,.3,z+.17],.13,'#2a3139',0,.13,16);for(const k of[-.05,.05])b.bol(x+k,.3,z+.175,.022,'#8b98a5',0,1,0,1,8);for(const s of[-1,1])b.doos(x+s*.2,0,z+.01,.05,.06,.4,K.zwart);
  const[a,c,e]=CONTACT;b.doos(a,c,e,.3,.18,.04,'#f4f7fb');for(const k of[-.07,.07])b.cil(a+k,c+.065,e+.022,.03,.05,'#aeb6bd',0,.03,10);pl.contact=maak(b,a,c+.24,e-.01,.75,.15,bordje('STOPCONTACT',{w:500,h:100,bg:'#f4f7fb',kl:K.donker}),{gloei:.35});
  // bouwlamp op een standaard
  const[l,,m]=LAMP;for(const k of[0,2.1,4.2])b.staaf([l,.75,m],[l+Math.cos(k)*.25,.02,m+Math.sin(k)*.25],.03,K.zwart);b.cil(l,.7,m,.02,.45,K.zwart,0,.02,8);b.doos(l,1.15,m,.34,.25,.1,K.geel);b.doos(l,1.18,m+.055,.27,.19,.01,'#aeb6bd')});
 {const[x,,z]=HASPEL,[l,,m]=LAMP,[a,c,e]=CONTACT,[p,q,s]=ADAPTER;const blok=(b,X,aan)=>{b.doos(X,q,s,.2,.06,.11,K.zwart);b.bol(X+.06,q+.065,s,.016,aan?'#3fe07f':'#55606a',aan?3:0,1,0,1,8);b.buis([X,q+.03,s-.05],[.3,1.05,-1.1],.01,K.zwart,0,.01,5)},
   draad=(b,P,kl=K.zwart)=>{for(let i=1;i<P.length;i++)b.buis(P[i-1],P[i],.012,kl,0,.012,6)};
  F('ad_haspel','brug',b=>{blok(b,p,0);draad(b,[[p,q,s+.05],[p-.2,.04,s+.3],[x+.3,.04,z+.3],[x+.05,.3,z+.2]])},true);F('ad_muur','brug',b=>{blok(b,p,1);draad(b,[[p,q,s],[p+.3,.75,-1.8],[a-.1,c-.1,e+.1],[a-.07,c+.08,e+.05]])});
  F('ad2','brug',b=>{b.doos(p-.3,q,s+.02,.2,.06,.11,'#55626f');b.bol(p-.24,q+.065,s+.02,.016,'#55606a',0,1,0,1,8)});
  F('lampdraad','brug',b=>draad(b,[[l,.8,m],[l,.04,m+.15],[x-.3,.04,z+.35],[x-.05,.3,z+.2]]));
  F('defect','brug',b=>{b.doos(x,.62,z+.03,.5,.2,.02,'#d6322a')});zone('brug',b=>{pl.defect=maak(b,x,.63,z+.055,.48,.18,bordje('DEFECT',{w:300,h:112,bg:'#d6322a'}),{gloei:.5,uit:true})})}
 F('jelle','brug',b=>persoon(b,2.05,-.55,-.4,{...MENS.jelle}),true);

 fig.buiten={mesh:maakMesh(m),x:0,y:0,z:0,r:0,zicht:true};
 const S=DEC.plein={mesh:maakMesh(b),midden:[6,0,-2],straal:33,platen:pl,vlekken:vl,fig,zones:Array(28).fill(0),mist:.0042,dag:0,robots:[]};for(const f of Object.values(fig))if(f.v)vl.push(f.v);
 // camerastanden per plek (in plek-maten) en de staanplaatsen van de gidsen
 const O=[[0,2.05,4.4],[0,1.05,-1]],[x,y,z]=SRV,Z={
  server:{plek:[[2.6,.9],[-2.7,.6]],zicht:{overzicht:[[.2,1.95,4.1],[.1,1.2,-1]],klant:[[.1,1.65,1.6],[-.55,1.4,-.35]],sticks:[[STICK[0],1.75,.1],[STICK[0],.86,STICK[2]]],server:[[x+.1,1.45,.75],[x+.02,y+.17,z+.3]],scherm:[[1.72,1.5,.35],[1.75,1.33,-1.3]]}},
  terrein:{plek:[[-5.3,1.2],[-6.4,2]],zicht:{overzicht:[[1.5,9.5,11.5],[.4,0,-8]],klant:[[-2.5,1.7,1.9],[-1.65,1.38,-.7]],plekken:[[0,7.5,-2.5],[0,0,-14.4]],vast:[[-3.1,2.1,-3.75],[-5.6,.75,-7.2]],buiten:[[-3.5,10.5,10.5],[2.6,2.6,-9]],wacht:[[-4.6,3.3,8],[-.6,1.5,-1.4]],poorten:[[-2.5,8,7.5],[3.6,.4,-5.5]],bord:[[-2.6,2.9,2.4],[-3.1,2.7,-1.1]]}},
  perron:{plek:[[2.9,.7],[-2.8,.6]],zicht:{overzicht:O,klant:[[1.5,1.65,1.5],[2.5,1.38,-.75]],schijven:[[-.1,1.6,2.1],[-.1,.72,-1.2]]}},
  kantoor:{plek:[[2.7,.7],[-2.8,.6]],zicht:{overzicht:O,klant:[[.5,1.62,1.5],[1.2,1.36,-.75]],sticker:[[.25,1.5,-.45],[.25,.78,-.95]],scherm:[[-1.28,1.35,.3],[-1.3,1.22,-1.25]]}},
  desk:{plek:[[2.7,.7],[-2.8,.6]],zicht:{overzicht:O,telefoon:[[-.3,1.5,.5],[-.45,.95,-1]],scherm:[[-1.05,1.3,.15],[-1.05,1.15,-1.15]],muur:[[.25,1.9,.5],[.25,1.95,-2.1]],switch:[[-2.4,1.3,-.25],[-2.62,.9,-2.08]]}},
  brug:{plek:[[2.9,.9],[-2.9,.9]],zicht:{overzicht:O,klant:[[1.3,1.65,1.6],[2,1.38,-.55]],laptop:[[.15,1.7,.15],[.1,1.2,-1.1]],proef:[[-.5,1.9,2.5],[-.5,.8,-1.3]]}}};
 // de ochtend: kijken vanaf de weg, terwijl de trucks naar buiten rijden
 DEC.slot=Object.assign(Object.create(S),{plek:[[4.6,23.6],[6.2,24.2]],zicht:{overzicht:[[9.5,5.2,34],[0,2.6,3]]}});for(const id of VOLG){const f=fig['v_'+id];f.thuis=[f.x,f.z]}
 for(const[id,q]of Object.entries(Z))DEC[id]=Object.assign(Object.create(S),{plek:q.plek.map(([x,k])=>{const q=W(id,[x,0,k]);return[q[0],q[2]]}),zicht:Object.fromEntries(Object.entries(q.zicht).map(([n,[o,p]])=>[n,[W(id,o),W(id,p)]]))})}

// ---------- rijdende trucks en slagboom ----------
let ritten=[],boomDoel=0,boomStand=0;
const lamp=(n,aan)=>{const f=DEC.plein?.fig[n];if(f)f.mesh=aan?f.aan:f.uit};
function baan(P,u){const n=P.length-1,k=Math.min(n-1,Math.floor(u*n)),t=u*n-k,q=i=>P[clamp(i,0,n)],[a,b,c,d]=[q(k-1),q(k),q(k+1),q(k+2)];return[0,1].map(i=>.5*(2*b[i]+(c[i]-a[i])*t+(2*a[i]-5*b[i]+4*c[i]-d[i])*t*t+(3*b[i]-a[i]-3*c[i]+d[i])*t*t*t))}
function zetTruck(f,P,u){const p=baan(P,u),q=baan(P,Math.max(0,u-.01)),n=baan(P,Math.min(1,u+.01));[f.x,f.z]=p;f.r=Math.atan2(n[0]-q[0],n[1]-q[1])}
// P = punten [x,z] in de maten van het terrein; de truck rijdt zelf verder terwijl je leest
function rij(n,P,d=3.5,wacht=0){const f=DEC.plein?.fig[n];if(!f)return;ritten=ritten.filter(r=>r.f!==f);f.zicht=true;lamp(n,true);const L=P.map(([x,z])=>{const q=W('terrein',[x,0,z]);return[q[0],q[2]]});zetTruck(f,L,rustig||plat?1:0);if(!(rustig||plat))ritten.push({f,L,d,t:-wacht})}
// alle rijdende trucks meteen op hun plek
function allesGeparkeerd(){for(const r of ritten)zetTruck(r.f,r.L,1);ritten=[]}
const aankomst=[[21,4.6],[12,4.6],[5,4.2],[1,2.6],[0,.9]],naarVak=i=>{const[x,z]=VAK(i);return[[0,.9],[0,-5],[x*.55,-8.4],[x,-12],[x,z]]};
function zetBoom(){const f=DEC.plein?.fig.boom2;if(f)f.m=keer(M.T(...W('terrein',[-1.9,1.05,-3])),M.RY(PLEKKEN.terrein.r),M.RZ(boomStand*1.35))}
// 06.00 uur: de zon komt op en de trucks rijden om de beurt weg, de binnenste eerst
let dagDoel=0;
function vertrek(){dagDoel=1;if(rustig||plat)DEC.plein&&(DEC.plein.dag=1);if(!DEC.plein)return;
 const rij3=[0,1,2].flatMap(k=>[VOLG[k],VOLG[k+3]]);rij3.forEach((id,i)=>{const f=DEC.plein.fig['v_'+id],[x,z]=f.thuis,s=Math.sign(x);f.zicht=true;lamp('v_'+id,true);const L=[[x,z],[x-s*1.4,z+1.9],[x-s*(Math.abs(x)-3.4),z+3.6],[s*.9,20.5],[0,25],[-4,28.6],[-14,29.1],[-45,29.1],[-85,29.1]];if(rustig||plat){f.zicht=false;return}ritten.push({f,L,d:11,t:-2-i*2.6,weg:true})})}
function verkeer(dt){{const S=DEC.plein;S.dag=rustig?dagDoel:S.dag+clamp(dagDoel-S.dag,-dt/2,dt/14)}for(const r of ritten){r.t+=dt;zetTruck(r.f,r.L,ease(clamp(r.t/r.d)))}ritten=ritten.filter(r=>{if(r.t>=r.d&&r.weg){r.f.zicht=false;bordBij()}return r.t<r.d});boomStand=rustig?boomDoel:boomStand+(boomDoel-boomStand)*(1-Math.exp(-dt*3));zetBoom();
 for(const f of Object.values(DEC.plein.fig))if(f.v){f.v.uit=!f.zicht;if(f.zicht){const c=Math.cos(f.r),s=Math.sin(f.r),q=(a,b)=>[f.x+a*c+b*s,.045,f.z-a*s+b*c];zetPlaat(f.v,[q(-1.7,3.5),q(1.7,3.5),q(1.7,-3.5),q(-1.7,-3.5)])}}}

// wat staat er, passend bij wat de student al heeft gedaan (bezig = de plek waar je nu bent)
function inrichten(st,bezig){const S=DEC.plein;if(!S)return;const f=S.fig,k=st.klaar,net=!!k.terrein&&bezig!=='terrein',srv=!!k.server&&bezig!=='server';
 ritten=[];boomDoel=0;const ochtend=!!st.af&&bezig!=='slot';dagDoel=S.dag=ochtend?1:0;for(const id of VOLG){const t=f['v_'+id];lamp('v_'+id,!!k[id]);t.zicht=!ochtend;[t.x,t.z]=t.thuis;t.r=0}
 // plek 3 tot en met 6
 leegPerron();if(k.perron&&bezig!=='perron'){zetDozen('spiegel');schijfBeeld(0,'SCHIJF 2','mirrored');schijfBeeld(1,'SCHIJF 3','mirrored')}f.stuk.zicht=false;
 f.label.zicht=!!k.desk&&bezig!=='desk';f.sw_in.zicht=true;f.sw_uit.zicht=f.bel.zicht=false;kantoorBeeld(k.kantoor&&bezig!=='kantoor'?'klaar':'leeg');deskBeeld('wacht');muurBeeld(k.desk&&bezig!=='desk'?[['Alles afgehandeld','#2f9e57']]:[]);
 const heel=!!k.brug&&bezig!=='brug';f.ad_haspel.zicht=!heel;f.ad_muur.zicht=heel;f.ad2.zicht=f.lampdraad.zicht=false;f.defect.zicht=heel;S.platen.defect.uit=!heel;brugBeeld(heel?'vol':'uit');
 f.stick_in.zicht=false;f.stick_blauw.zicht=f.stick_grijs.zicht=true;f.led0.zicht=srv;f.led1.zicht=true;f.loes.zicht=!srv;serverBeeld(srv?'klaar':'uit');
 f.toon.zicht=!net;f.toon2.zicht=f.verf.zicht=net;for(let i=0;i<4;i++){const t=f['t'+i];t.zicht=net&&i<3;lamp('t'+i,false);if(t.zicht){const q=W('terrein',[VAK(i)[0],0,VAK(i)[1]]);t.x=q[0];t.z=q[2];t.r=PLEKKEN.terrein.r+Math.PI}}
 if(net)scopeBord('PLEK 100 - 199','DHCP staat aan');else scopeBord('GEEN PORTIER')}
