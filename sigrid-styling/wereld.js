'use strict';
// De studio van Sigrid: één grote ruimte met zes plekken. Elke plek heeft een eigen assenstelsel:
// x = links/rechts, y = hoogte, z = naar het midden van de studio toe.
const K={donker:'#2b1a14',oranje:'#ff5900',zalm:'#ff996e',perzik:'#f8cbaf',roest:'#b8480f',creme:'#f6ede4',hout:'#c0905f',houtd:'#7d5a3c',glas:'#a9d5e0',grijs:'#8b9499',zwart:'#23282b',wit:'#ffffff',groen:'#3fa66b',blauw:'#3a7fd0'};
const DEC={};
function bordje(t,o={}){const w=o.w||512,h=o.h||128,c=canvas(w,h),g=c.getContext('2d');g.fillStyle=o.bg||K.donker;g.fillRect(0,0,w,h);if(o.streep){g.fillStyle=o.streep;g.fillRect(0,h-12,w,12)}g.fillStyle=o.kl||'#fff';g.textAlign='center';g.textBaseline='middle';let m=h*.55;g.font=`700 ${m}px "Segoe UI",sans-serif`;while(g.measureText(t).width>w*.9){m-=2;g.font=`700 ${m}px "Segoe UI",sans-serif`}g.fillText(t,w/2,h*.5);return c}
const hoek=(b,x,y,z,w,h)=>[[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]].map(q=>b.p(q));
const maak=(b,x,y,z,w,h,c,o)=>maakPlaat(hoek(b,x,y,z,w,h),{tex:maakTex(c),cv:c,...o});
let vlekT=null;
function vlek(x,z,w,d=w,y=.03){if(!vlekT){const c=canvas(64,64),g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(0,0,0,.5)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);vlekT=maakTex(c)}return maakPlaat([[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]],{tex:vlekT,knip:.004})}

// ---------- de zes plekken ----------
const PLEKKEN={
 ontvangst:{naam:'1. Ontvangst',sub:'Wat wil de klant?',x:-14.2,z:2.6,r:Math.PI/2,kl:'#ff5900',taken:''},
 stroom:{naam:'2. Stroomhoek',sub:'Veilig met stroom',x:-12.2,z:-7.2,r:Math.PI/4,kl:'#e3a008',taken:'P1.01 en P1.02'},
 advies:{naam:'3. Adviestafel',sub:'Een pc kiezen',x:-4.3,z:-10,r:.12,kl:'#d6457a',taken:'P1.03, P1.04 en P1.05'},
 werkbank:{naam:'4. Werkbank',sub:'Een pc uit elkaar',x:4.3,z:-10,r:-.12,kl:'#3fa66b',taken:'P1.06, P1.07 en P1.08'},
 installatie:{naam:'5. Installatie',sub:'Windows en Linux',x:12.2,z:-7.2,r:-Math.PI/4,kl:'#3a7fd0',taken:'P1.09 t/m P1.11 en P1.13 t/m P1.21'},
 oplevering:{naam:'6. Oplevering',sub:'Klaar voor Sigrid?',x:14.2,z:2.6,r:-Math.PI/2,kl:'#8b5fd0',taken:'P1.12 en het beroepsproject'}};
const VOLG=Object.keys(PLEKKEN);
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
 if(o.lang)b.doos(0,y+.48,-.12,.28,.3,.09,haar);if(o.sjaal)b.cil(0,y+.5,0,.15,.09,o.sjaal,0,.11,14);for(const s of[-1,1])b.bol(s*.056,y+.8,.15,.018,'#1c1c1c',0,1,0,1,6);if(o.bril)for(const s of[-1,1])b.doos(s*.06,y+.775,.163,.085,.05,.012,'#222222')})}
function plant(b,x,z,s=1,y=0){b.cil(x,y,z,.15*s,.32*s,'#e9dccf',0,.2*s,14);for(let i=0;i<9;i++){const a=i*2.4,r=(.2+.05*(i%3))*s,h=(.62+.13*(i%4))*s;b.staaf([x,y+.3*s,z],[x+Math.cos(a)*r,y+h,z+Math.sin(a)*r],.02*s,'#4d8a4a');b.bol(x+Math.cos(a)*r*1.15,y+h,z+Math.sin(a)*r*1.15,.11*s,i%2?'#5d9d55':'#77b062',0,1.5,0,1,8)}}
function tafel(b,x,z,w,d,r=0,kl='#ead9c4',h=.74){b.op(x,0,z,r,b=>{b.doos(0,h-.05,0,w,.05,d,kl);for(const i of[-1,1])for(const k of[-1,1])b.doos(i*(w/2-.07),0,k*(d/2-.07),.05,h-.05,.05,'#4c4543')})}
function stoel(b,x,z,r,kl=K.zalm){b.op(x,0,z,r,b=>{b.doos(0,.43,0,.42,.05,.42,kl);b.doos(0,.55,-.2,.4,.36,.04,kl);for(const i of[-1,1]){for(const k of[-1,1])b.doos(i*.17,0,k*.17,.035,.43,.035,'#4b4543');b.doos(i*.17,.45,-.2,.03,.2,.03,'#4b4543')}})}
function laptop(b,x,y,z,r,c,o={}){let p;b.op(x,y,z,r,b=>{const w=o.w||.46,h=w*.64;b.doos(0,0,w*.36,w,.02,w*.68,'#aab2b6');b.doos(0,.02,w*.28,w*.88,.004,w*.36,'#3a4246');b.doos(0,.02,-.02,w,h,.018,'#2b3235');if(c)p=maak(b,0,.035,-.004,w*.93,h*.9,c,{gloei:.95})});return p}
function monitor(b,x,y,z,w,c){const h=w*.6;b.doos(x,y,z,w*.3,.02,.2,K.zwart);b.doos(x,y,z-.04,.05,.25,.04,K.zwart);b.doos(x,y+.17,z-.02,w+.05,h+.05,.035,K.zwart);return maak(b,x,y+.195,z+.004,w,h,c,{gloei:.95})}
function doosje(b,x,y,z,w,h,d,r=0){b.op(x,y,z,r,b=>{b.doos(0,0,0,w,h,d,'#c8a46e');b.doos(0,h,0,w,.004,d*.14,'#e9dcb8');b.doos(0,h*.3,d/2+.003,w*.3,h*.25,.004,'#a37d4d')})}
function raam(b,x,y,z,w,h){b.doos(x,y,z,w+.18,h+.18,.08,'#5c4a42');b.doos(x,y+.09,z+.04,w,h,.05,K.glas,.7);for(const i of[-.25,0,.25])b.doos(x+i*w,y+.09,z+.07,.05,h,.03,'#5c4a42');b.doos(x,y+.09+h*.5,z+.07,w,.05,.03,'#5c4a42')}
// kledingrek en paspop: dit is een stylingstudio
const STOF=['#ff5900','#f2c14e','#d6457a','#2f7f7b','#f8cbaf','#5b4b8a','#ffffff','#b8480f'];
function rek(b,x,z,r,n=9){b.op(x,0,z,r,b=>{for(const s of[-.75,.75]){b.cil(s,.04,0,.02,1.6,K.zwart,0,.02,8);b.doos(s,0,0,.06,.05,.5,K.zwart)}b.buis([-.8,1.62,0],[.8,1.62,0],.018,K.zwart);for(let i=0;i<n;i++){const X=-.62+i*1.24/(n-1),L=.7+(i*7%4)*.11,k=STOF[i*3%8];b.doos(X,1.5-L,0,.07,L,.4,k);b.doos(X,1.5,0,.05,.04,.26,k);b.staaf([X,1.54,0],[X,1.62,0],.012,'#c0c6c9')}})}
function paspop(b,x,z,r,kl,lang){b.op(x,0,z,r,b=>{b.cil(0,0,0,.2,.03,K.zwart);b.cil(0,.03,0,.02,.9,K.zwart,0,.02,8);b.ei(0,1.22,0,.17,.27,.12,'#ead9c4');b.ei(0,1.38,0,.2,.12,.12,kl);b.ei(0,1.2,0,.175,.24,.13,kl);b.cil(0,lang?.45:.72,0,lang?.36:.3,lang?.62:.36,kl,0,.14,20);b.cil(0,1.45,0,.05,.14,'#ead9c4',0,.045,10);b.bol(0,1.6,0,.035,K.zwart)})}

// ---------- schermbeelden ----------
function tekst(g,t,x,y,m,kl='#fff',dik=700,lijn='center'){g.fillStyle=kl;g.textAlign=lijn;g.textBaseline='middle';g.font=`${dik} ${m}px "Segoe UI",sans-serif`;g.fillText(t,x,y)}
function scherm(naam,soort){const p=DEC.plein?.platen[naam];if(!p)return;const c=p.cv,g=c.getContext('2d'),w=c.width,h=c.height,L=(a,b)=>{const v=g.createLinearGradient(0,0,w,h);v.addColorStop(0,a);v.addColorStop(1,b);g.fillStyle=v;g.fillRect(0,0,w,h)},bal=k=>{g.fillStyle=k;g.fillRect(0,h*.9,w,h*.1)};
 if(soort==='uit'){g.fillStyle='#07090b';g.fillRect(0,0,w,h)}
 if(soort==='leeg'){g.fillStyle='#101418';g.fillRect(0,0,w,h);tekst(g,'Geen besturingssysteem',w/2,h*.45,h*.09,'#cfd6da',600);tekst(g,'gevonden',w/2,h*.6,h*.09,'#cfd6da',600)}
 if(soort==='windows'){L('#0b3f8a','#3aa0ea');g.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<4;i++){g.beginPath();g.ellipse(w*.62,h*.55,h*(.18+i*.1),h*(.3-i*.04),i*.8,0,7);g.fill()}bal('rgba(10,25,50,.85)');tekst(g,'Windows 11',w*.05,h*.14,h*.11,'#fff',700,'left')}
 if(soort==='linux'){L('#23412a','#7fbf5a');g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.arc(w*.68,h*.5,h*.3,0,7);g.fill();bal('rgba(20,30,22,.9)');tekst(g,'Linux Mint',w*.05,h*.14,h*.11,'#fff',700,'left')}
 if(soort==='dual'){g.fillStyle='#14181c';g.fillRect(0,0,w,h);tekst(g,'Kies een systeem',w/2,h*.2,h*.1);g.fillStyle='#e8eef0';g.fillRect(w*.14,h*.38,w*.72,h*.17);tekst(g,'Linux Mint',w/2,h*.468,h*.1,'#14181c');tekst(g,'Windows 11',w/2,h*.68,h*.1)}
 if(soort==='bios'){g.fillStyle='#0d2350';g.fillRect(0,0,w,h);tekst(g,'Alles gevonden',w/2,h*.2,h*.11);['Processor','Geheugen 16 GB','SSD 1 TB','Videokaart'].forEach((t,i)=>{tekst(g,'✓',w*.2,h*(.4+i*.14),h*.09,'#7dffa8');tekst(g,t,w*.28,h*(.4+i*.14),h*.085,'#fff',500,'left')})}
 if(soort==='geen'){g.fillStyle='#07090b';g.fillRect(0,0,w,h);tekst(g,'Geen signaal',w/2,h/2,h*.12,'#8fa0aa',600)}
 if(soort==='studio'){L('#ff5900','#ffb48f');tekst(g,'Sigrid Styling',w/2,h*.45,h*.17);bal('rgba(43,26,20,.85)')}
 if(soort==='looks'){g.fillStyle='#fff7f1';g.fillRect(0,0,w,h);for(let i=0;i<6;i++){g.fillStyle=STOF[i];g.fillRect(w*(.06+(i%3)*.31),h*(.1+(i>2)*.44),w*.27,h*.36)}}
 upload(p.tex,c)}

// ---------- vloerschijf met voortgang ----------
function kompasTekenen(st){if(!DEC.plein)return;const p=DEC.plein.platen.kompas,c=p.cv,g=c.getContext('2d');g.clearRect(0,0,1024,1024);g.save();g.translate(512,512);g.fillStyle='#efe3d6';g.beginPath();g.arc(0,0,505,0,7);g.fill();g.lineWidth=10;g.strokeStyle=K.donker;g.stroke();
 VOLG.forEach((id,i)=>{const a=Math.PI+i*Math.PI/5,d=Math.PI/10-.03;g.beginPath();g.arc(0,0,470,a-d,a+d);g.arc(0,0,330,a+d,a-d,true);g.closePath();g.fillStyle=st.klaar[id]?PLEKKEN[id].kl:'#cfc4b9';g.fill();tekst(g,String(i+1),Math.cos(a)*400,Math.sin(a)*400,84,st.klaar[id]?'#fff':'#7b6d63',800)});
 tekst(g,'Sigrid',0,-70,190,K.roest,800);tekst(g,'STYLING',0,80,104,K.donker,700);g.restore();upload(p.tex,c)}

// ---------- pc op de werkbank ----------
const PC={x:-.75,y:.92,z:-.75};
// onderdeel: plek in de kast, plek op de mat
const DELEN={
 kabels:{naam:'Voedingskabels',in:[0,.4,.02],mat:[1.7,.96,-.82],punt:[.16,.36,.14]},
 ssd:{naam:'SSD',in:[.28,.14,.08],mat:[1.75,.935,-.3],punt:[.28,.14,.13]},
 ram:{naam:'Werkgeheugen',in:[.2,.56,-.12],mat:[1.3,.93,-.25],punt:[.2,.66,-.06]},
 video:{naam:'Videokaart',in:[-.04,.31,-.05],mat:[.75,.96,-.22],punt:[-.16,.31,.05]},
 moederbord:{naam:'Moederbord',in:[0,.5,-.17],mat:[.75,.935,-.85],punt:[-.26,.74,-.1]}};
function zetDeel(id,uit,direct){const f=DEC.plein?.fig['d_'+id];if(!f)return;f.doelU=uit?1:0;if(direct||rustig)f.u=f.doelU;deelMatrix(id)}
function deelMatrix(id){const f=DEC.plein.fig['d_'+id],d=DELEN[id],u=ease(f.u),a=[PC.x+d.in[0],PC.y+d.in[1],PC.z+d.in[2]],p=mix3(a,d.mat,u);p[1]+=Math.sin(u*Math.PI)*.35;p[2]+=Math.sin(u*Math.PI)*.35;const w=W('werkbank',p);f.m=keer(M.T(...w),M.RY(PLEKKEN.werkbank.r),M.RX(-u*Math.PI/2))}

// ---------- stekker ----------
const DRAAD={bruin:{naam:'Bruine draad',kl:'#7a4a25',x:-.035},blauw:{naam:'Blauwe draad',kl:'#2f6fd0',x:.035},aarde:{naam:'Geel-groene draad',kl:'#8cc63f',x:0}};
const KLEM={links:{naam:'Links',pos:[-.15,.985,-.42]},midden:{naam:'Midden',pos:[0,.985,-.3]},rechts:{naam:'Rechts',pos:[.15,.985,-.42]}};

function bouwWereld(){const b=new Bouw(),m=new Bouw(),pl={},vl=[],fig={};
 // vloer, muren en dakspanten (muren en spanten geven geen schaduw)
 b.doos(0,-.3,0,37,.3,28,'#d9b48c');for(let i=-22;i<23;i++)b.doos(i*.82,.001,0,.018,.003,28,'#b98f66');
 for(const[x,z,w,d]of[[0,-14,37,.3],[0,14,37,.3],[-18.4,0,.3,28],[18.4,0,.3,28]])m.doos(x,0,z,w,4.6,d,'#f1e4d6');
 for(const[x,z,w,d]of[[0,-13.8,37,.06],[0,13.8,37,.06],[-18.2,0,.06,28],[18.2,0,.06,28]])m.doos(x,0,z,w,.16,d,'#8a6a55');
 for(let i=-2;i<=2;i++){m.doos(0,4.75,i*6,37,.22,.16,'#4c3a32');for(const x of[-18.1,18.1])m.doos(x,0,i*6,.2,4.75,.2,'#4c3a32')}for(const x of[-12,-6,0,6,12])m.doos(x,4.97,0,.12,.14,28,'#4c3a32');
 for(const x of[-14.5,14.5,-9.4,9.4])m.op(x,0,13.85,Math.PI,b=>raam(b,0,1,.05,3.2,2.6));for(const s of[-1,1])for(const z of[8.6,-2.6])m.op(s*18.25,0,z,-s*Math.PI/2,b=>raam(b,0,1,.05,3,2.6));for(const x of[-8.6,8.6,0])m.op(x,0,-13.85,0,b=>raam(b,0,1,.05,1.6,2.5));
 // voordeur achter de start
 m.op(0,0,13.85,Math.PI,b=>{b.doos(0,0,.03,3,3,.08,'#4c3a32');b.doos(0,.02,.09,2.75,2.83,.012,'#8fb3bd',.35)});
 for(const s of[-1,1]){const k=new Bouw();k.op(0,0,13.85,Math.PI,b=>{b.doos(s*.7,.05,.1,1.38,2.8,.04,'#5c4a42');b.doos(s*.7,.15,.125,1.2,2.6,.02,K.glas,.7);b.doos(s*.12,1,.15,.05,.6,.04,K.oranje)});fig['deur'+s]={mesh:maakMesh(k),x:0,y:0,z:0,r:0,zicht:true}}
 pl.logo=maak(m,0,3.62,-13.78,6.4,.98,bordje('SIGRID STYLING',{w:1024,h:160,bg:K.donker,kl:'#ffb48f'}),{gloei:.75});
 const kc=canvas(1024,1024);pl.kompas=maakPlaat([[-3.2,.02,4.7],[3.2,.02,4.7],[3.2,.02,-1.7],[-3.2,.02,-1.7]],{tex:maakTex(kc),cv:kc,gloei:.12});
 // hanglampen aan de spanten
 for(const x of[-9,-3,3,9])for(const z of[0,6]){m.cil(x,3.75,z,.012,1,K.zwart,0,.012,6);m.cil(x,3.5,z,.3,.26,K.oranje,.1,.05,18);m.cil(x,3.48,z,.24,.03,'#fff1cf',1.6,.24,16)}
 // elke plek: tussenwand, bord en vloerkleed
 for(const[id,p]of Object.entries(PLEKKEN)){b.op(p.x,0,p.z,p.r,b=>{b.doos(0,0,-2.3,7.4,3.2,.14,K.creme,p.r<-.5?.45:0);b.doos(0,3.2,-2.3,7.5,.1,.2,p.kl);b.doos(0,0,-2.21,7.4,.12,.04,'#8a6a55');b.cil(0,.004,-.2,3.3,.012,p.kl,0,3.3,48);b.cil(0,.012,-.2,3.12,.012,'#f3e6da',0,3.12,48);pl['s_'+id]=maak(b,0,2.62,-2.2,3.2,.5,bordje(p.naam.toUpperCase(),{w:820,streep:p.kl}),{gloei:.35})})}
 const zone=(id,f)=>{const p=PLEKKEN[id];b.op(p.x,0,p.z,p.r,f)},F=(naam,id,f,zicht=false)=>{const k=new Bouw(),p=PLEKKEN[id];k.op(p.x,0,p.z,p.r,f);fig[naam]={mesh:maakMesh(k),x:0,y:0,z:0,r:0,zicht}},V=(id,x,z,w,d)=>{const q=W(id,[x,0,z]);vl.push(vlek(q[0],q[2],w,d))};

 // ----- 1. ontvangst -----
 zone('ontvangst',b=>{b.doos(0,0,-.7,2.8,1,.6,K.creme);b.doos(0,1,-.7,3,.06,.75,K.hout);b.doos(0,.2,-.39,2.5,.08,.02,K.oranje,.4);b.doos(.75,1.06,-.65,.3,.012,.4,'#ffffff');b.doos(.75,1.073,-.65,.24,.002,.3,'#e9dfd4');b.staaf([.95,1.075,-.75],[1.08,1.075,-.5],.018,K.blauw)});
 F('a_ontvangst','ontvangst',b=>{rek(b,-2.7,-1.75,0);plant(b,3.2,-1.8,1.5);b.cil(-1,1.06,-.7,.07,.2,'#ffffff');for(let i=0;i<7;i++){const a=i*2.4,r=.05+.03*(i%3);b.staaf([-1,1.24,-.7],[-1+Math.cos(a)*r*2,1.5+.04*(i%3),-.7+Math.sin(a)*r*2],.01,'#4d8a4a');b.bol(-1+Math.cos(a)*r*2,1.52+.04*(i%3),-.7+Math.sin(a)*r*2,.05,STOF[i%4],0,1,0,1,8)}});
 F('v_ontvangst','ontvangst',b=>{doosje(b,-2.9,0,-1.6,.8,.6,.6,.2);doosje(b,-2.85,.6,-1.6,.5,.4,.45,-.1);doosje(b,3.1,0,-1.7,.7,.5,.6,-.3)},true);
 F('sigrid','ontvangst',b=>persoon(b,0,-1.35,0,{shirt:'#2b1a14',haar:'#c9803f',lang:1,sjaal:K.oranje,arm:'voor'}),true);
 F('noor','ontvangst',b=>persoon(b,-1.95,-.75,.35,{shirt:'#2f7f7b',haar:'#1d1512',huid:'#a86f47',lang:1}),true);
 F('milan','ontvangst',b=>persoon(b,1.95,-.85,-.3,{shirt:'#f2c14e',haar:'#6b4a2f',bril:1}),true);
 V('ontvangst',0,-.8,3.6,2.4);

 // ----- 2. stroomhoek -----
 zone('stroom',b=>{tafel(b,0,-.35,1.5,.95,0,K.hout,.9);
  // open oefenstekker (vergroot)
  const w='#f7f5f0';b.doos(0,.9,-.34,.56,.03,.5,w);for(const s of[-1,1])b.doos(s*.27,.93,-.34,.025,.09,.5,w);b.doos(0,.93,-.58,.56,.09,.025,w);for(const s of[-1,1]){b.doos(s*.17,.93,-.1,.2,.09,.025,w);b.buis([s*.15,.975,-.59],[s*.15,.975,-.82],.034,'#c9cdd0');b.doos(s*.15,.93,-.46,.075,.055,.14,'#d9b04a');b.cil(s*.15,.985,-.46,.024,.012,'#8d8f90',0,.024,12)}
  b.doos(0,.93,-.33,.075,.055,.14,'#d9b04a');b.cil(0,.985,-.35,.024,.012,'#8d8f90',0,.024,12);
  b.buis([0,.965,.16],[0,.965,-.05],.045,'#8b9499');b.bol(0,.965,.16,.045,'#8b9499');b.buis([0,.965,.16],[0,.1,.24],.045,'#8b9499');b.doos(0,.985,-.1,.17,.035,.05,'#e8e3d8');for(const s of[-1,1])b.cil(s*.065,1.02,-.1,.014,.008,'#77797a',0,.014,10);
  // gereedschap
  b.buis([-.62,.92,-.1],[-.62,.92,-.35],.02,K.oranje);b.buis([-.62,.92,-.35],[-.62,.92,-.55],.008,'#c0c6c9');b.staaf([.55,.92,-.05],[.62,.92,-.4],.03,'#d6322a');b.staaf([.64,.92,-.05],[.6,.92,-.4],.03,'#d6322a');
  tafel(b,2.2,-1.45,1.4,.75);b.doos(2.1,.74,-1.5,.62,.07,.13,'#ffffff');for(let j=0;j<4;j++)b.cil(1.9+j*.135,.81,-1.5,.045,.004,'#2b2f33',0,.045,12);
  b.doos(1.05,.42,-2.21,.36,.36,.04,'#ffffff');b.buis([1.05,.6,-2.19],[1.05,.6,-2.12],.1,'#dcd6cc',0,.1,20);b.buis([1.05,.6,-2.12],[1.05,.6,-2.05],.075,'#33383b',0,.06,16);b.buis([1.05,.55,-2.09],[1.05,.17,-2.12],.022,'#33383b');b.doos(1.75,.12,-2.19,1.7,.08,.06,'#cfc6bb');
  });
 // onveilige situaties: verdwijnen zodra ze goed zijn beoordeeld
 F('gevaar0','stroom',b=>{b.buis([-3,.05,-.6],[-2.45,.05,.2],.022,'#333333');b.buis([-2.45,.05,.2],[-2.3,.06,.38],.012,'#e08a3c',.3);b.buis([-2.45,.065,.2],[-2.3,.075,.36],.009,'#e08a3c',.3);b.buis([-2.3,.05,.38],[-1.9,.05,.9],.022,'#333333')});
 F('gevaar1','stroom',b=>{for(const[i,x]of[[0,-2.9],[1,-2.05],[2,-1.2]]){b.doos(x,.02,-1.8,.62,.09,.15,'#fffaf0');b.doos(x,.02,-1.72,.62,.03,.012,'#d6322a');for(let j=0;j<4;j++)b.cil(x-.2+j*.135,.11,-1.8,.05,.004,'#2b2f33',0,.05,12);if(i<2){b.buis([x+.3,.06,-1.8],[x+.5,.06,-1.6],.018,'#55595c');b.buis([x+.5,.06,-1.6],[x+.65,.13,-1.8],.018,'#55595c')}}});
 F('gevaar2','stroom',b=>{b.cil(2.6,.74,-1.35,.07,.17,K.oranje,0,.08,16);b.cil(2.6,.905,-1.35,.07,.004,'#4a2c1a',0,.07,16)});
 F('gevaar3','stroom',b=>{b.buis([-.9,.045,1.55],[1.2,.045,1.1],.026,'#d6322a');b.buis([1.2,.045,1.1],[3.1,.045,1.3],.026,'#d6322a')});
 for(const[k,d]of Object.entries(DRAAD)){const ver=k==='aarde';const lijn=(b,n)=>{for(let i=1;i<n.length;i++){b.buis(n[i-1],n[i],.013,ver&&i%2?'#f2d32e':d.kl);b.bol(...n[i],.013,d.kl,0,1,0,1,8)}};
  F('los_'+k,'stroom',b=>{const x=d.x;lijn(b,[[x,.965,-.06],[x*1.3,1.0,-.13],[x*2.2,1.06,-.17],[x*3,1.12,-.19]]);b.buis([x*3,1.12,-.19],[x*3.3,1.16,-.2],.008,'#e08a3c')});
  for(const[q,t]of Object.entries(KLEM))F(`dr_${k}_${q}`,'stroom',b=>{const e=t.pos,x=d.x;lijn(b,[[x,.965,-.06],[mix(x,e[0],.35),1.0,-.15],[mix(x,e[0],.8),1.0,-.22],[e[0],.985,e[2]+.05]]);b.buis([e[0],.985,e[2]+.05],[e[0],.97,e[2]],.008,'#e08a3c')})}
 F('deksel','stroom',b=>{const w='#ffffff';b.doos(0,1.02,-.34,.57,.05,.51,w);b.cil(0,1.07,-.34,.03,.006,'#9b9d9e',0,.03,14)});
 F('a_stroom','stroom',b=>{for(let i=0;i<13;i++){const x=-3.4+i*.567,y=2.48-Math.sin(i/12*Math.PI)*.35;b.bol(x,y,-2.05,.05,'#ffd98a',2.2,1,0,1,10);if(i<12){const y2=2.48-Math.sin((i+1)/12*Math.PI)*.35;b.buis([x,y+.05,-2.05],[x+.567,y2+.05,-2.05],.008,K.zwart)}}paspop(b,-3.2,-1.1,.6,'#f2c14e',1);plant(b,3.3,-.9,1.2)});
 F('v_stroom','stroom',b=>{doosje(b,-3.2,0,-1.1,.6,.5,.5,.3)},true);V('stroom',0,-.4,2.2,1.6);V('stroom',2.2,-1.4,1.9,1.2);

 // ----- 3. adviestafel -----
 zone('advies',b=>{b.cil(0,0,-.5,.35,.05,K.zwart);b.cil(0,.05,-.5,.06,.68,K.zwart);b.cil(0,.72,-.5,.95,.05,K.hout,0,.95,36);stoel(b,0,-1.55,0);laptop(b,-.35,.77,-.35,2.7,null,{w:.4});b.doos(.4,.77,-.35,.22,.012,.3,'#ffffff');
  b.doos(-2.5,0,-1.85,1.9,.8,.5,K.creme);b.doos(-2.5,.8,-1.85,2,.05,.55,K.hout);for(const x of[-2.97,-2.03])b.doos(x,.1,-1.59,.85,.6,.02,'#e6d3bf');
  const c=canvas(420,300),g=c.getContext('2d');g.fillStyle=K.donker;g.fillRect(0,0,420,300);['1  Vraag','2  Kies','3  Leg uit'].forEach((t,i)=>tekst(g,t,50,66+i*84,56,['#ff996e','#ffd98a','#f8cbaf'][i],800,'left'));b.doos(2.4,1.05,-2.22,1.86,1.36,.03,K.hout);pl.adv=maak(b,2.4,1.1,-2.195,1.76,1.26,c)});
 [['sem',{shirt:'#3a3f55',haar:'#c79a4f'}],['karin',{shirt:'#d6457a',haar:'#bdb6ac',bril:1,lang:1}],['bilal',{shirt:'#3fa66b',haar:'#171310',huid:'#b98052'}]].forEach(([n,o],i)=>{F(n,'advies',b=>persoon(b,0,-1.5,0,{...o,zit:1}));F('pc_'+n,'advies',b=>{const x=-3.1+i*.6;b.doos(x,.85,-1.85,.24,.52,.44,['#22262a','#8fa9b5','#3a3f44'][i]);b.doos(x,.95,-1.625,.16,.3,.01,['#ff5900','#ffffff','#3fa66b'][i],i===1?0:1.2);b.bol(x+.07,1.32,-1.62,.012,'#7dffa8',3,1,0,1,8)})});
 F('a_advies','advies',b=>{paspop(b,3.2,-.9,-.5,'#d6457a',1);paspop(b,-3.3,-.5,.5,'#5b4b8a');plant(b,3.4,-1.8,1.2)});F('v_advies','advies',b=>{doosje(b,3.1,0,-1.2,.8,.5,.6,.4);doosje(b,3.05,.5,-1.2,.4,.35,.4,.1)},true);V('advies',0,-.6,2.6,2.6);V('advies',-2.5,-1.7,2.6,1.2);

 // ----- 4. werkbank -----
 zone('werkbank',b=>{tafel(b,.4,-.55,3.8,1.25,0,K.hout,.9);b.doos(.95,.9,-.5,1.9,.012,.95,'#2f6f8f');
  // lege kast, open aan de voorkant
  const{x,y,z}=PC,k='#4a5056';b.doos(x,y-.02,z-.2,.86,.98,.02,k);b.doos(x,y-.02,z,.86,.03,.42,k);b.doos(x,y+.93,z,.86,.03,.42,k);for(const s of[-1,1])b.doos(x+s*.42,y,z,.02,.94,.42,k);b.doos(x-.16,y+.015,z,.48,.2,.34,'#17191b');b.buis([x-.16,y+.115,z+.17],[x-.16,y+.115,z+.18],.08,'#3a3f44',0,.08,20);
  // polsbandje, bakje, telefoon
  b.buis([.2,.93,.0],[.45,.93,-.02],.012,K.oranje);b.cil(.12,.915,0,.06,.02,K.oranje,0,.06,16);b.doos(2.05,.9,-.05,.2,.05,.14,'#e9e5dd');for(let i=0;i<5;i++)b.bol(1.99+i*.03,.955,-.05+(i%2)*.03,.01,'#c0c6c9',0,1,0,1,6);b.doos(-.1,.915,.0,.09,.01,.17,'#17191b');
  // gereedschapsbord en testscherm
  b.doos(-2.7,1.2,-2.2,1.5,1.2,.04,'#c9a36b');for(const[i,q]of[K.oranje,K.blauw,K.groen].entries()){b.buis([-3.15+i*.25,2.2,-2.14],[-3.15+i*.25,1.95,-2.14],.028,q);b.buis([-3.15+i*.25,1.95,-2.14],[-3.15+i*.25,1.65,-2.14],.009,'#c0c6c9')}b.doos(-2.3,1.5,-2.15,.1,.7,.03,'#f2c14e');
  b.doos(2.6,1.02,-2,1.5,.05,.4,K.hout);pl.test=monitor(b,2.6,1.07,-1.98,1.05,canvas(512,307))});
 // onderdelen: middelpunt in 0,0,0, voorkant naar +z
 const D=(id,f)=>{const k=new Bouw();f(k);fig['d_'+id]={mesh:maakMesh(k),x:0,y:0,z:0,zicht:true,u:0,doelU:0}};
 D('moederbord',b=>{b.doos(0,-.32,0,.68,.62,.016,'#1f6f45');b.doos(-.1,.02,.02,.2,.2,.03,'#c9cdd0');b.buis([-.1,.12,.035],[-.1,.12,.1],.1,'#6a7075',0,.1,22);b.buis([-.1,.12,.1],[-.1,.12,.108],.035,'#2b2f33',0,.035,14);for(let i=0;i<7;i++){const a=i/7*6.28;b.staaf([-.1+Math.cos(a)*.03,.12+Math.sin(a)*.03,.105],[-.1+Math.cos(a+.5)*.09,.12+Math.sin(a+.5)*.09,.105],.022,'#2b2f33')}
  for(const x of[.185,.215])b.doos(x,-.09,.014,.02,.3,.014,'#17191b');b.doos(-.06,-.2,.014,.46,.02,.014,'#17191b');b.doos(-.3,.08,.03,.06,.2,.05,'#aab2b6');for(let i=0;i<8;i++)b.doos(-.25+(i%4)*.15,-.28+(i>3)*.035,.014,.03,.02,.012,'#d9b04a')});
 D('ram',b=>{for(const x of[-.015,.015]){b.doos(x,-.14,0,.012,.28,.05,'#2f8f5a');b.doos(x,-.14,-.026,.012,.28,.006,'#e2bf4c');b.doos(x+.007,-.1,0,.003,.2,.03,'#17191b')}});
 D('video',b=>{b.doos(0,-.06,0,.52,.12,.15,'#2b2f33');b.doos(0,-.06,.077,.5,.02,.006,K.oranje,.8);for(const x of[-.13,.13]){b.buis([x,0,.075],[x,0,.085],.052,'#8b9499',0,.052,20);b.buis([x,0,.085],[x,0,.09],.018,'#17191b',0,.018,12)}b.doos(-.27,-.08,0,.012,.17,.16,'#c9cdd0');b.doos(0,.06,-.03,.3,.02,.01,'#d9b04a')});
 D('ssd',b=>{b.doos(0,-.08,0,.2,.15,.022,'#17191b');b.doos(0,-.05,.012,.16,.08,.003,'#ffffff');b.doos(0,-.03,.014,.1,.03,.002,K.oranje)});
 D('kabels',b=>{for(const[i,k]of['#f2c14e','#d6322a','#17191b','#ff996e'].entries()){const o=i*.022;b.buis([-.05+o,-.2,.03],[.06+o,-.1,.12],.012,k);b.buis([.06+o,-.1,.12],[.26+o*.5,.05,.1],.012,k);b.bol(.06+o,-.1,.12,.012,k,0,1,0,1,8);b.bol(.26+o*.5,.05,.1,.012,k,0,1,0,1,8);b.buis([.26+o*.5,.05,.1],[.28+o*.3,.2,-.08],.012,k)}b.doos(.3,.18,-.09,.05,.16,.06,'#efe9dd')});
 F('a_werkbank','werkbank',b=>{b.doos(-3.1,0,-.9,.24,.55,.46,'#22262a');b.doos(-3.1,.1,-.665,.16,.35,.01,K.groen,1.5);plant(b,3.4,-1,1.3)});F('v_werkbank','werkbank',b=>{doosje(b,-3.1,0,-.9,.7,.5,.6,.2);doosje(b,3.3,0,-1,.6,.6,.6,-.2)},true);V('werkbank',.4,-.6,4.6,2);

 // ----- 5. installatiehoek -----
 zone('installatie',b=>{tafel(b,0,-1.1,5.4,.95,0,'#ead9c4');pl.i1=laptop(b,-1.85,.74,-1.15,.12,canvas(400,240),{w:.8});pl.i2=monitor(b,0,.74,-1.3,.92,canvas(400,240));pl.i3=monitor(b,1.85,.74,-1.3,.92,canvas(400,240));for(const x of[0,1.85]){b.doos(x,.74,-.88,.5,.02,.16,'#e9ecee');b.doos(x-.3,.0,-1.25,.2,.45,.42,x?'#22262a':'#b9b2a6');b.bol(x+.38,.745,-.86,.035,'#e9ecee',0,.6,0,.5,8)}for(const x of[-1.85,0,1.85])stoel(b,x,-.15,Math.PI);
  const N=(x,t,k)=>{b.doos(x,1.72,-2.2,1.3,.36,.03,K.hout);pl['n'+x]=maak(b,x,1.74,-2.18,1.24,.32,bordje(t,{bg:'#fff7f1',kl:K.donker,streep:k,h:132}))};N(-1.85,'Laptop Noor','#2f7f7b');N(0,'Pc Milan','#f2c14e');N(1.85,'Test-pc',K.blauw)});
 F('a_installatie','installatie',b=>{paspop(b,-3.3,-.9,.4,'#2f7f7b',1);plant(b,3.4,-1.1,1.4)});F('v_installatie','installatie',b=>{doosje(b,3.3,0,-1.2,.7,.6,.6,.3);doosje(b,-3.3,0,-1.1,.6,.4,.5,-.2)},true);V('installatie',0,-1,6.2,2);

 // ----- 6. oplevering -----
 zone('oplevering',b=>{b.cil(3,0,-.7,.2,.03,K.zwart);b.cil(3,.03,-.7,.03,.95,K.zwart,0,.03,10)});
 F('bureaus','oplevering',b=>{for(const x of[-1.75,1])tafel(b,x,-1.1,1.9,.85,0,'#ffffff');for(const x of[-1.75,1])stoel(b,x,-.3,Math.PI,K.oranje);b.doos(3,.98,-.7,.34,.03,.26,K.hout)});
 F('spullen','oplevering',b=>{for(const x of[-1.75,1]){b.doos(x,.74,-.75,.5,.02,.16,'#e9ecee');b.doos(x+.62,.74,-.9,.14,.02,.2,'#d9d2c8')}b.doos(1.8,.74,-1.2,.3,.16,.24,'#e9ecee')});
 zone('oplevering',b=>{pl.o1=laptop(b,-1.95,.74,-1.1,.12,canvas(400,240),{w:.62});pl.o2=monitor(b,1,.74,-1.15,.86,canvas(400,240));pl.o3=maak(b,3,1.03,-.56,.36,.25,canvas(300,210),{gloei:.9})});
 F('tablet','oplevering',b=>{b.doos(3,1.01,-.585,.4,.29,.02,K.zwart)});
 F('v_oplevering','oplevering',b=>{doosje(b,-2.2,0,-1.2,1.1,.8,.8,.1);doosje(b,-1.2,0,-1.3,.7,.6,.6,-.2);doosje(b,-2.1,.8,-1.2,.6,.45,.5,.3);doosje(b,1.2,0,-1.3,1.2,.7,.8,-.1);doosje(b,1.4,.7,-1.3,.6,.4,.5,.2)},true);
 F('a_oplevering','oplevering',b=>{plant(b,-3.3,-1.6,1.5);paspop(b,3.35,-1.6,-.2,K.oranje,1)});
 F('zwaai','oplevering',b=>{persoon(b,-1.1,-1.8,.1,{shirt:'#2f7f7b',haar:'#1d1512',huid:'#a86f47',lang:1,arm:'hoog'});persoon(b,.15,-1.8,0,{shirt:'#f2c14e',haar:'#6b4a2f',bril:1,arm:'hoog'})});
 F('sigrid2','oplevering',b=>persoon(b,2.1,-.6,-.15,{shirt:'#2b1a14',haar:'#c9803f',lang:1,sjaal:K.oranje,arm:'voor'}));V('oplevering',-1.75,-1.1,2.6,1.7);V('oplevering',1,-1.1,2.6,1.7);
 // wat losse aankleding langs de rand
 for(const[x,z]of[[-16.8,11],[16.8,11],[-6.2,12.6],[6.2,12.6]]){plant(b,x,z,1.7);vl.push(vlek(x,z,1.4))}for(const s of[-1,1])b.op(s*11.5,0,11.4,Math.PI,b=>{b.doos(0,.12,0,2.5,.32,.9,K.roest);b.doos(0,.4,-.36,2.5,.5,.22,K.roest);for(const k of[-1.2,1.2])b.doos(k,.12,0,.24,.56,.9,'#9c3d0c')});
 fig.muren={mesh:maakMesh(m),x:0,y:0,z:0,r:0,zicht:true};
 const S=DEC.plein={mesh:maakMesh(b),midden:[0,0,-1],straal:23,platen:pl,vlekken:vl,fig,zones:Array(24).fill(0),mist:.004,dag:.3,robots:[]};
 // camerastanden per plek (in plek-maten) en de staanplaatsen van de gidsen
 const Z={ontvangst:{plek:[[2.75,.3],[3.45,-.4]],zicht:{overzicht:[[.2,2,4.6],[.3,1.15,-1]],sigrid:[[.3,1.75,1.7],[0,1.45,-1.35]],noor:[[-1.2,1.7,1.6],[-1.95,1.4,-.75]],milan:[[1.2,1.7,1.5],[1.95,1.4,-.85]]}},
  stroom:{plek:[[1.35,.15],[2.3,-.35]],zicht:{overzicht:[[0,2.3,4.4],[0,.8,-.8]],rond:[[0,2.3,4.7],[0,.55,-.6]],stekker:[[0,1.85,.45],[0,.97,-.3]]}},
  advies:{plek:[[1.75,-.4],[2.65,-.9]],zicht:{overzicht:[[0,2,4.2],[0,1.1,-1]],klant:[[.25,1.6,1.7],[0,1.15,-1.5]],pcs:[[-1.9,1.7,.9],[-2.5,1.05,-1.85]]}},
  werkbank:{plek:[[2.8,-.35],[-2.35,-.7]],zicht:{overzicht:[[.3,2.1,4],[.2,1.1,-.9]],pc:[[.35,2.15,1.75],[.4,1.05,-.65]],kast:[[-.55,1.75,.95],[-.72,1.3,-.75]],mat:[[1.2,2.6,1.35],[1.22,.95,-.55]],test:[[2.2,1.65,.6],[2.6,1.45,-2]]}},
  installatie:{plek:[[2.9,.1],[-3.1,.1]],zicht:{overzicht:[[0,1.9,3.9],[0,1.1,-1.2]],noor:[[-1.75,1.4,.75],[-1.85,1.0,-1.2]],milan:[[0,1.4,.75],[0,1.0,-1.3]],test:[[1.85,1.4,.75],[1.85,1.0,-1.3]]}},
  oplevering:{plek:[[-3.4,-.2],[-2.75,.35]],zicht:{overzicht:[[.2,2,4.2],[.1,1.05,-1.1]],sigrid:[[1.6,1.7,1.9],[2.1,1.4,-.6]],tablet:[[2.8,1.5,.7],[3,1.1,-.6]]}}};
 for(const[id,z]of Object.entries(Z))DEC[id]=Object.assign(Object.create(S),{plek:z.plek.map(([x,k])=>{const q=W(id,[x,0,k]);return[q[0],q[2]]}),zicht:Object.fromEntries(Object.entries(z.zicht).map(([n,[o,p]])=>[n,[W(id,o),W(id,p)]]))});
 for(const id of Object.keys(DELEN))zetDeel(id,false,true)}

// wat staat er, passend bij wat de student al heeft gedaan (bezig = de plek waar je nu bent)
function inrichten(st,bezig){const S=DEC.plein;if(!S)return;const f=S.fig,k=st.klaar;for(const id of VOLG){f['a_'+id].zicht=!!k[id];f['v_'+id].zicht=!k[id]}
 const op=k.oplevering,werk=k.installatie||op||bezig==='oplevering';f.v_oplevering.zicht=!werk;for(const n of['bureaus','spullen','tablet'])f[n].zicht=!!werk;for(const n of['o1','o2','o3'])S.platen[n].uit=!werk;f.sigrid.zicht=!(op||bezig==='oplevering');f.sigrid2.zicht=!f.sigrid.zicht&&!druk();f.zwaai.zicht=!!op&&!druk();f.noor.zicht=f.milan.zicht=!op;
 for(const n of['sem','karin','bilal']){f[n].zicht=false;f['pc_'+n].zicht=!!k.advies}
 for(let i=0;i<4;i++)f['gevaar'+i].zicht=!k.stroom;
 draden(k.stroom?{bruin:'links',blauw:'rechts',aarde:'midden'}:{},k.stroom);for(const id of Object.keys(DELEN))zetDeel(id,false,true);
 scherm('test',k.werkbank?'bios':'uit');scherm('i1',k.installatie?'windows':'leeg');scherm('i2',k.installatie?'linux':'leeg');scherm('i3',k.installatie?'dual':'leeg');scherm('o1',werk?'studio':'uit');scherm('o2',werk?'studio':'uit');scherm('o3',werk?'looks':'uit')}
// v = {kleur: klem}; dicht = deksel erop
function draden(v,dicht){const f=DEC.plein?.fig;if(!f)return;for(const k of Object.keys(DRAAD)){f['los_'+k].zicht=!v[k];for(const q of Object.keys(KLEM))f[`dr_${k}_${q}`].zicht=v[k]===q}f.deksel.zicht=!!dicht}
