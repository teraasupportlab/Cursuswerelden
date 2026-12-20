'use strict';
// De vijf decors: plein, lokaal 2.14, huis, servicedesk en de drie deuren.
const K={donker:'#0f2b2d',teal:'#167d7a',turq:'#27c6c1',oranje:'#efa242',roze:'#e5408f',wit:'#f3f1ec',steen:'#cfd2cd',hout:'#b98a5a',houtd:'#7d5a3c',gras:'#7fae62',glas:'#9fd3dd',grijs:'#8b9499',zwart:'#23282b'};
const DEC={};
function bordje(t,o={}){const w=o.w||512,h=o.h||128,c=canvas(w,h),g=c.getContext('2d');g.fillStyle=o.bg||K.donker;g.fillRect(0,0,w,h);if(o.streep){g.fillStyle=o.streep;g.fillRect(0,h-12,w,12)}g.fillStyle=o.kl||'#fff';g.textAlign='center';g.textBaseline='middle';let m=h*.55;g.font=`700 ${m}px "Segoe UI",sans-serif`;while(g.measureText(t).width>w*.9){m-=2;g.font=`700 ${m}px "Segoe UI",sans-serif`}g.fillText(t,w/2,h*.5);return c}
const hoek=(b,x,y,z,w,h)=>[[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]].map(q=>b.p(q));
const maak=(b,x,y,z,w,h,c,o)=>maakPlaat(hoek(b,x,y,z,w,h),{tex:maakTex(c),cv:c,...o});
let vlekT=null;
function vlek(x,z,w,d=w,y=.02){if(!vlekT){const c=canvas(64,64),g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(0,0,0,.5)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);vlekT=maakTex(c)}return maakPlaat([[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]],{tex:vlekT,knip:.004})}

// ---------- losse onderdelen ----------
function persoon(b,x,z,r,o={}){const huid=o.huid||'#e2b08c',shirt=o.shirt||K.teal,broek=o.broek||'#2f3d52',haar=o.haar||'#3b2a20',zit=o.zit;b.op(x,o.y||0,z,r,b=>{const y=zit?.46:.84;
 if(zit){for(const s of[-1,1]){b.staaf([s*.1,.52,0],[s*.11,.52,.42],.15,broek);b.staaf([s*.11,.5,.42],[s*.11,.05,.44],.12,broek);b.doos(s*.11,0,.5,.12,.08,.26,'#e8e8e8')}}
 else for(const s of[-1,1]){b.cil(s*.1,.06,0,.075,.8,broek,0,.09,10);b.doos(s*.1,0,.05,.12,.08,.28,'#e8e8e8')}
 b.cil(0,y-.02,0,.17,.5,shirt,0,.215,14);b.bol(0,y+.48,0,.215,shirt,0,.45,0,.5);
 const A=o.arm||'neer';for(const s of[-1,1]){const S=[s*.23,y+.46,0];let E=[s*.28,y+.2,.03],H=[s*.26,y-.04,.1];if(zit||A==='voor'){E=[s*.27,y+.22,.1];H=[s*.15,y+.22,.4]}if(A==='hoog'&&s===1){E=[s*.4,y+.55,.12];H=[s*.36,y+.82,.18]}b.staaf(S,E,.1,shirt);b.staaf(E,H,.075,huid);b.bol(...H,.055,huid,0,1,0,1,8)}
 b.cil(0,y+.54,0,.055,.12,huid,0,.055,10);b.bol(0,y+.79,0,.16,huid,0,1.12);b.bol(0,y+.82,-.018,.178,haar,0,1.12,0,.5);b.bol(0,y+.78,-.05,.165,haar,0,1.1,.3,o.lang?1:.72);
 if(o.lang)b.doos(0,y+.48,-.12,.28,.3,.09,haar);for(const s of[-1,1])b.bol(s*.056,y+.8,.15,.018,'#1c1c1c',0,1,0,1,6);if(o.bril)for(const s of[-1,1])b.doos(s*.06,y+.775,.163,.085,.05,.012,'#222222')})}
function boom(b,x,z,s=1,t=0){const g=['#5f9a55','#74a94f','#4d8a5c','#8bb457'][t%4];b.cil(x,0,z,.16*s,1.5*s,K.houtd,0,.11*s,8);if(t%3===1){for(let i=0;i<3;i++)b.cil(x,(1+i*.95)*s,z,(1.35-i*.33)*s,1.5*s,'#4b8466',0,.01,12)}else{b.bol(x,2.5*s,z,1.2*s,g,0,.95,0,1,12);b.bol(x+.7*s,2.1*s,z+.3*s,.75*s,g,0,.9,0,1,10);b.bol(x-.6*s,2.2*s,z-.35*s,.8*s,g,0,.9,0,1,10)}}
function bank(b,x,z,r){b.op(x,0,z,r,b=>{for(let i=0;i<3;i++)b.doos(0,.44,-.18+i*.18,1.8,.05,.15,K.hout);for(const y of[.65,.83])b.doos(0,y,-.3,1.8,.13,.04,K.hout);for(const s of[-.7,.7]){b.doos(s,0,0,.07,.44,.46,K.zwart);b.doos(s,.44,-.28,.07,.5,.05,K.zwart)}})}
function lamp(b,x,z){b.cil(x,0,z,.14,.12,K.zwart);b.cil(x,.1,z,.05,3.3,K.zwart,0,.035,8);b.cil(x,3.35,z,.1,.4,'#ffe2a8',1.6,.17,12);b.cil(x,3.75,z,.24,.1,K.zwart,0,.04,12)}
function plant(b,x,z,s=1,y=0){b.cil(x,y,z,.15*s,.32*s,'#c9704a',0,.2*s,14);for(let i=0;i<9;i++){const a=i*2.4,r=(.2+.05*(i%3))*s,h=(.62+.13*(i%4))*s;b.staaf([x,y+.3*s,z],[x+Math.cos(a)*r,y+h,z+Math.sin(a)*r],.02*s,'#4d8a4a');b.bol(x+Math.cos(a)*r*1.15,y+h,z+Math.sin(a)*r*1.15,.11*s,i%2?'#5d9d55':'#77b062',0,1.5,0,1,8)}}
function tafel(b,x,z,w,d,r=0,kl='#e8dcc8',h=.74){b.op(x,0,z,r,b=>{b.doos(0,h-.04,0,w,.05,d,kl);for(const i of[-1,1])for(const k of[-1,1])b.doos(i*(w/2-.07),0,k*(d/2-.07),.05,h-.04,.05,'#5b666b')})}
function stoel(b,x,z,r,kl=K.turq){b.op(x,0,z,r,b=>{b.doos(0,.43,0,.42,.05,.42,kl);b.doos(0,.55,-.2,.4,.36,.04,kl);for(const i of[-1,1]){for(const k of[-1,1])b.doos(i*.17,0,k*.17,.035,.43,.035,'#4b5559');b.doos(i*.17,.45,-.2,.03,.2,.03,'#4b5559')}})}
// laptop: scherm kijkt naar lokale +z; geeft de schermplaat terug
function laptop(b,x,y,z,r,c,o={}){let p;b.op(x,y,z,r,b=>{const w=o.w||.46,h=w*.64;b.doos(0,0,w*.36,w,.02,w*.68,'#aab2b6');b.doos(0,.02,w*.28,w*.88,.004,w*.36,'#3a4246');b.doos(0,.02,-.02,w,h,.018,'#2b3235');if(c)p=maak(b,0,.035,-.004,w*.93,h*.9,c,{gloei:.95})});return p}
function raam(b,x,y,z,w,h,e=.5){b.doos(x,y,z,w+.16,h+.16,.06,'#ffffff');b.doos(x,y+.08,z+.03,w,h,.04,K.glas,e);b.doos(x,y+.08,z+.055,.05,h,.03,'#ffffff');b.doos(x,y+.08+h*.5,z+.055,w,.05,.03,'#ffffff')}

// ---------- schermbeelden ----------
function bureaublad(g,w,h,leeg){const v=g.createLinearGradient(0,0,w,h);v.addColorStop(0,'#0c5f6b');v.addColorStop(1,'#2bb7a9');g.fillStyle=v;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(w*.7,h*.55,h*.5,0,7);g.fill();g.beginPath();g.arc(w*.85,h*.75,h*.4,0,7);g.fill();if(!leeg){for(let i=0;i<3;i++){g.fillStyle=['#efa242','#fff','#8fd3ff'][i];g.fillRect(w*.04,h*(.07+i*.2),w*.06,w*.06)}g.fillStyle='rgba(6,30,34,.85)';g.fillRect(0,h*.92,w,h*.08)}}
function lesdia(g,w,h){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle=K.turq;g.fillRect(0,0,w*.035,h);g.fillStyle=K.donker;g.font=`800 ${h*.15}px "Segoe UI",sans-serif`;g.textAlign='left';g.textBaseline='middle';g.fillText('Welkom!',w*.09,h*.26);g.font=`400 ${h*.085}px "Segoe UI",sans-serif`;g.fillText('Vandaag: hoe pak je',w*.09,h*.48);g.fillText('een storing aan?',w*.09,h*.6);g.fillStyle=K.oranje;g.beginPath();g.arc(w*.8,h*.5,h*.2,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=h*.035;g.lineCap='round';g.beginPath();g.moveTo(w*.755,h*.5);g.lineTo(w*.79,h*.57);g.lineTo(w*.85,h*.43);g.stroke()}
// wat de beamer laat zien: geen, les, leeg (uitbreiden) of alleen (alleen tweede scherm)
function beamerBeeld(st){if(!DEC.lokaal)return;const p=DEC.lokaal.platen.doek,c=p.cv,g=c.getContext('2d'),w=c.width,h=c.height;if(st==='les'||st==='alleen')lesdia(g,w,h);else if(st==='leeg')bureaublad(g,w,h,true);else{g.fillStyle='#16324f';g.fillRect(0,0,w,h);g.fillStyle='#cfe2f2';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.1}px "Segoe UI",sans-serif`;g.fillText('Geen signaal',w/2,h*.47);g.font=`400 ${h*.055}px "Segoe UI",sans-serif`;g.fillText('HDMI 1',w/2,h*.6)}upload(p.tex,c);
 const q=DEC.lokaal.platen.laptop,d=q.cv.getContext('2d');if(st==='alleen'){d.fillStyle='#050708';d.fillRect(0,0,q.cv.width,q.cv.height)}else lesdia(d,q.cv.width,q.cv.height);upload(q.tex,q.cv)}
function klokTijd(u,m){if(!DEC.werkdag)return;const p=DEC.werkdag.platen.klok,g=p.cv.getContext('2d');g.clearRect(0,0,256,256);g.fillStyle='#fff';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.lineCap='butt';g.lineWidth=12;g.strokeStyle=K.zwart;g.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;g.lineWidth=i%3?5:10;g.beginPath();g.moveTo(128+Math.sin(a)*98,128-Math.cos(a)*98);g.lineTo(128+Math.sin(a)*84,128-Math.cos(a)*84);g.stroke()}g.lineCap='round';for(const[a,l,w]of[[(u%12+m/60)*Math.PI/6,55,13],[m*Math.PI/30,82,8]]){g.lineWidth=w;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(a)*l,128-Math.cos(a)*l);g.stroke()}g.fillStyle=K.oranje;g.beginPath();g.arc(128,128,10,0,7);g.fill();upload(p.tex,p.cv)}

// ---------- plein ----------
const PLEKKEN={
 lokaal:{naam:'Lokaal 2.14',sub:'Een storing uitzoeken',x:-20,z:-2,kl:K.turq},
 thuis:{naam:'ICT@home',sub:'Advies geven in een huis',x:20,z:-3,kl:K.oranje},
 werkdag:{naam:'Servicedesk',sub:'Een gewone werkdag',x:-11.5,z:-21,kl:'#8b6fd6'},
 deuren:{naam:'Drie deuren',sub:'Jouw ICT-kompas',x:8,z:-23.5,kl:'#f2c14e'}};
for(const p of Object.values(PLEKKEN)){p.r=Math.atan2(-p.x,-p.z);const l=Math.hypot(p.x,p.z),k=(l-10)/l;p.sx=p.x*k;p.sz=p.z*k}
function kompasTekenen(st){if(!DEC.plein)return;const p=DEC.plein.platen.kompas,c=p.cv,g=c.getContext('2d');g.clearRect(0,0,1024,1024);g.save();g.translate(512,512);g.fillStyle='#e9e6dd';g.beginPath();g.arc(0,0,505,0,7);g.fill();g.lineWidth=12;g.strokeStyle='#5d7476';g.stroke();g.lineWidth=4;g.beginPath();g.arc(0,0,400,0,7);g.stroke();
 for(let i=0;i<72;i++){const a=i*Math.PI/36,r=i%6?448:425;g.lineWidth=i%6?3:8;g.beginPath();g.moveTo(Math.cos(a)*470,Math.sin(a)*470);g.lineTo(Math.cos(a)*r,Math.sin(a)*r);g.stroke()}
 for(const[id,q]of Object.entries(PLEKKEN)){const a=Math.atan2(q.z,q.x),aan=id==='deuren'?st.deur:st.klaar[id];g.save();g.rotate(a);for(const s of[-1,1]){g.beginPath();g.moveTo(395,0);g.lineTo(70,70*s);g.lineTo(0,0);g.closePath();g.fillStyle=aan?q.kl:s<0?'#a9b5b4':'#c3cbc8';g.fill();if(s>0&&aan){g.fillStyle='rgba(255,255,255,.28)';g.fill()}}g.restore()}
 g.fillStyle='#0f2b2d';g.beginPath();g.arc(0,0,62,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,0,22,0,7);g.fill();g.restore();upload(p.tex,c)}
function bouwPlein(){const b=new Bouw(),pl={},vl=[];
 b.ring(0,0,0,0,33,'#c9cac3');b.ring(0,-.04,0,33,130,K.gras);b.ring(0,.015,0,8.4,8.8,'#8fa3a1');b.ring(0,.015,0,15.2,15.5,'#aeb7b3');b.ring(0,.015,0,31.6,33,'#a9b0ab');
 for(let i=0;i<40;i++){const a=i/40*6.283;b.staaf([Math.cos(a)*8.9,.004,Math.sin(a)*8.9],[Math.cos(a)*31.5,.004,Math.sin(a)*31.5],.03,'#aeb3ad')}
 const kc=canvas(1024,1024);pl.kompas=maakPlaat([[-7.8,.03,7.8],[7.8,.03,7.8],[7.8,.03,-7.8],[-7.8,.03,-7.8]],{tex:maakTex(kc),cv:kc,gloei:.12});
 for(const q of Object.values(PLEKKEN)){const l=Math.hypot(q.x,q.z),n=[q.x/l,q.z/l];let i=0;for(let d=9.4;d<l-4;d+=1.1)b.op(n[0]*d,0,n[1]*d,q.r,b=>b.doos(0,0,0,2.4,.05,.95,i++%2?'#e6e2d8':'#dcd8cd'))}
 // school
 let q=PLEKKEN.lokaal;b.op(q.x,0,q.z,q.r,b=>{b.doos(0,0,-3,14,6.4,8,'#d9774f');b.doos(0,6.4,-3,14.5,.35,8.5,'#f2ede2');b.doos(0,0,1.02,14.1,.5,.1,'#7a4a3a');
  for(const y of[1,3.9])for(let i=-3;i<=3;i++)if(i||y>2)raam(b,i*1.9,y,1.03,1.25,1.55,.75);
  b.doos(0,0,1.1,2.5,2.9,.2,'#f2ede2');for(const s of[-1,1]){b.doos(s*.53,0,1.18,1,2.5,.12,K.turq,.25);b.doos(s*.1,1.1,1.28,.05,.5,.05,'#ffffff');b.cil(s*1.6,0,2.7,.07,2.95,'#f2ede2')}b.doos(0,2.95,1.9,3.6,.16,1.9,'#f2ede2');
  b.doos(0,3.1,2.8,3.3,.76,.1,K.donker);pl.s1=maak(b,0,3.12,2.87,3.2,.72,bordje('LOKAAL 2.14',{streep:K.turq}),{gloei:.5});b.cil(5.6,6.7,-1,.05,2.2,'#ffffff');b.vlak([5.6,8.2,-1],[7,8.1,-.9],[7,8.8,-.9],[5.6,8.9,-1],hex(K.turq),.3)});
 // huis
 q=PLEKKEN.thuis;b.op(q.x,0,q.z,q.r,b=>{const W=4.4,H=3.5,T=6.6,D=-6,c=hex('#f4e7cf'),d=hex('#b5533c');b.doos(0,0,-2.5,W*2,H,7,'#f4e7cf');for(const z of[1,D])b.vlak([-W,H,z],[W,H,z],[0,T,z],[0,T,z],c);
  for(const s of[-1,1]){b.vlak([s*(W+.5),H-.34,1.5],[s*(W+.5),H-.34,D-.4],[0,T+.05,D-.4],[0,T+.05,1.5],d);b.vlak([s*(W+.5),H-.5,1.5],[0,T-.12,1.5],[0,T+.05,1.5],[s*(W+.5),H-.34,1.5],hex('#ffffff'))}
  b.doos(2.2,4.6,-3.5,.8,2.4,.8,'#c8694c');b.doos(2.2,7,-3.5,.95,.15,.95,'#ffffff');raam(b,-2.6,1,1.03,1.8,1.5,.9);raam(b,2.7,1,1.03,1.5,1.5,.9);raam(b,0,4.1,1.02,1.1,1.1,.9);b.doos(0,0,1.05,1.5,2.5,.12,'#ffffff');b.doos(0,0,1.12,1.2,2.3,.1,K.oranje,.2);b.bol(.42,1.1,1.22,.06,'#ffe9b0',.4,1,0,1,8);b.doos(.95,1.25,1.08,.13,.24,.07,K.zwart);b.bol(.95,1.42,1.12,.035,'#7fe9ff',2,1,0,1,8);
  b.doos(0,0,1.9,2,.14,1.4,'#d8d4c8');for(const s of[-1,1]){b.doos(s*3,0,1.6,2.6,.45,.8,'#5d9150');for(let i=0;i<5;i++)b.bol(s*3-1+i*.5,.52,1.6,.22,['#f07f9c','#ffffff','#f2c14e'][i%3],0,.8,0,1,8)}
  pl.s2=maak(b,0,2.75,1.13,2.6,.6,bordje('ICT@home',{bg:'#fff',kl:'#7a3d12',streep:K.oranje}),{gloei:.35})});
 // servicedesk
 q=PLEKKEN.werkdag;b.op(q.x,0,q.z,q.r,b=>{b.doos(0,0,-3,10,10.2,7,'#e6e8ea');for(let v=0;v<3;v++){b.doos(0,v*3.3+.7,.55,9.4,2.2,.1,'#7fc4d6',.6);for(let i=-4;i<=4;i++)b.doos(i*1.17,v*3.3+.7,.62,.07,2.2,.06,'#ffffff');b.doos(0,v*3.3+2.95,.62,10.2,.22,.3,'#8b6fd6')}b.doos(0,0,.7,2.6,2.8,.2,'#ffffff');b.doos(0,0,.8,2.1,2.5,.12,'#bfeaf2',.8);b.doos(0,0,.88,.05,2.5,.04,'#666677');b.doos(0,10.2,-3,10.3,.3,7.3,'#8b6fd6');b.doos(-2.5,10.5,-4,2,1,1.6,'#b9c0c4');b.doos(0,3,1.5,3.8,.16,1.8,'#8b6fd6');
  b.doos(0,3.16,2.2,3.5,.8,.1,K.donker);pl.s3=maak(b,0,3.2,2.27,3.4,.72,bordje('SERVICEDESK',{streep:'#8b6fd6'}),{gloei:.5})});
 // drie deuren
 q=PLEKKEN.deuren;b.op(q.x,0,q.z,q.r,b=>{for(let i=0;i<3;i++)b.cil(0,i*.2,-1.5,5.6-i*.5,.2,'#eeeae0',0,5.6-i*.5,40);[['#2fb39a',-2.7,.35],['#f2c14e',0,0],['#e0705f',2.7,-.35]].forEach(([kl,x,r],i)=>b.op(x,.6,i===1?-2.8:-2,r,b=>{b.doos(0,0,0,1.5,2.75,.22,'#ffffff');b.doos(0,0,.08,1.16,2.5,.14,kl,.35);b.bol(.42,1.2,.2,.07,'#ffffff',.4,1,0,1,8)}));
  for(const s of[-1,1])b.cil(s*4.7,.2,0,.16,5,'#ffffff',0,.16,14);b.doos(0,5.2,0,9.9,.7,.35,K.donker);pl.s4=maak(b,0,5.22,.19,5.6,.64,bordje('WAT PAST BIJ JOU?',{w:1024,streep:'#f2c14e'}),{gloei:.5})});
 // groen en rust
 const vrij=(x,z)=>Object.values(PLEKKEN).every(p=>Math.hypot(x-p.x,z-p.z)>10);
 for(let i=0;i<26;i++){const a=i/26*6.283+.06,r=29+(i%3)*1.6,x=Math.cos(a)*r,z=Math.sin(a)*r;if(vrij(x,z))boom(b,x,z,1.15+(i%4)*.16,i)}
 for(let i=0;i<46;i++){const a=rnd()*6.283,r=39+rnd()*28;boom(b,Math.cos(a)*r,Math.sin(a)*r,1.3+rnd()*1.1,i)}
 for(const a of[.45,1.05,2.05,2.7,-1.62])bank(b,Math.cos(a)*16.8,Math.sin(a)*16.8,Math.atan2(-Math.cos(a),-Math.sin(a)));
 for(let i=0;i<10;i++){const a=i/10*6.283+.16;if(Object.values(PLEKKEN).some(p=>Math.cos(a-Math.atan2(p.z,p.x))>.965)||Math.sin(a)>.96)continue;lamp(b,Math.cos(a)*12.4,Math.sin(a)*12.4)}
 for(const[x,z]of[[12,9],[-12,9],[-1.5,-17]]){b.cil(x,0,z,1.2,.55,'#e6e2d8',0,1.3,20);b.cil(x,.5,z,1.15,.07,'#5b4433',0,1.15,20);for(let i=0;i<14;i++){const a=i*2.4,r=.28*Math.sqrt(i);b.bol(x+Math.cos(a)*r,.72,z+Math.sin(a)*r,.19,['#6aa657','#f07f9c','#ffffff','#f2c14e','#78b061'][i%5],0,1,0,1,8)}}
 // stadsrand
 for(let i=0;i<44;i++){const a=i/44*6.283+rnd()*.06,r=80+rnd()*26,x=Math.cos(a)*r,z=Math.sin(a)*r,w=7+rnd()*7,h=6+rnd()*rnd()*24;b.op(x,0,z,Math.atan2(-x,-z),b=>{b.doos(0,0,0,w,h,8,['#c5ccd0','#d9cfc2','#b9c8c9','#cfc3bb'][i%4]);for(let y=1.2;y<h-1.5;y+=2.6)b.doos(0,y,4.02,w*.84,1.1,.06,'#8fb9c6',.3)})}
 DEC.plein={mesh:maakMesh(b),midden:[0,0,-4],straal:40,platen:pl,vlekken:vl,zones:Array(16).fill(0),mist:.0085,dag:0,robots:[]}}

// ---------- lokaal 2.14 ----------
function kamerSchil(b,W,D,H,vloer,wand,wandz){b.doos(0,-.3,0,W+.5,.3,D+.5,vloer);b.doos(0,0,-D/2-.12,W+.5,H,.24,wand);b.doos(-W/2-.12,0,0,.24,H,D,wandz);b.doos(0,0,-D/2+.02,W,.12,.04,'#ffffff');b.doos(-W/2+.02,0,0,.04,.12,D,'#ffffff');b.doos(0,-1.4,0,W+.5,1.1,D+.5,'#123538')}
function bouwLokaal(){const b=new Bouw(),pl={},vl=[];kamerSchil(b,12,10,3.9,'#c9b494','#f1efe8','#bfe3df');
 for(let i=-5;i<6;i++)b.doos(i*1.09,.001,0,.02,.004,10,'#ab9474');
 for(const z of[-3,-.2,2.6])b.op(-6,0,z,Math.PI/2,b=>raam(b,0,1,.05,2,1.9,.9));
 b.doos(0,1.02,-4.96,4.7,2.72,.06,'#2a2f31');pl.doek=maak(b,0,1.1,-4.91,4.55,2.56,canvas(1024,576),{gloei:.95});
 b.doos(-4.1,1.2,-4.95,2.1,1.5,.05,'#ffffff');for(let i=0;i<3;i++)b.doos(-4.5+i*.1,2.3-i*.28,-4.91,.9-i*.1,.05,.02,[K.teal,K.oranje,K.roze][i]);b.doos(4.3,1.3,-4.95,1.5,1.9,.04,K.turq);
 const pc=canvas(350,450),pg=pc.getContext('2d');pg.fillStyle='#0f2b2d';pg.fillRect(0,0,350,450);pg.textAlign='center';['KIJKEN','VRAGEN','TESTEN'].forEach((t,i)=>{pg.fillStyle=['#27c6c1','#efa242','#ff8fc4'][i];pg.font='800 62px "Segoe UI",sans-serif';pg.fillText(t,175,130+i*120)});pl.poster=maak(b,4.3,1.35,-4.92,1.4,1.8,pc);
 // beamer aan balk
 for(const x of[-5.9,5.9])b.doos(x,0,-.6,.14,3.85,.14,'#7c878b');b.doos(0,3.75,-.6,12,.12,.14,'#7c878b');b.cil(0,3.2,-.6,.04,.55,'#7c878b');b.doos(0,2.95,-.6,.72,.26,.52,'#f6f6f4');b.doos(.18,3,-.87,.17,.17,.04,'#bfe8ff',1.4);b.bol(-.24,3.06,-.33,.035,'#45ff76',3.5,1,0,1,8);b.doos(.2,3.0,-.335,.16,.07,.02,'#222222');
 // docentbureau met laptop en kabel
 tafel(b,3.6,-2.3,2,.9,-.3,'#f6f0e2');pl.laptop=laptop(b,3.45,.74,-2.35,-.22,canvas(512,320),{w:.72});
 const kb=[[.2,3.03,-.32],[.5,3.72,-.45],[5.7,3.72,-.5],[5.7,.06,-.6],[4.5,.06,-1.6],[4.4,.78,-1.75],[3.86,.77,-2]];for(let i=1;i<kb.length;i++)b.staaf(kb[i-1],kb[i],.035,K.zwart);b.doos(3.84,.755,-2.02,.1,.04,.06,'#444444');b.cil(4.3,.74,-2.45,.05,.11,'#ffffff');
 persoon(b,5.1,-3,-.75,{shirt:'#5b4b8a',haar:'#9a9a9a',bril:1,arm:'voor'});
 [[-3.6,.4,'#d24d4d','#2b1b12','#f0c3a0'],[-1.6,.4,K.teal,'#7a4b22','#e2b08c'],[-3.6,2.7,'#f2c14e','#c79a4f','#f0c9a8',1],[-1.6,2.7,'#44515a','#231815','#c98f68']].forEach(([x,z,s,h,u,l])=>{tafel(b,x,z,1.5,.65);stoel(b,x,z+.72,Math.PI);persoon(b,x,z+.72,Math.PI,{zit:1,shirt:s,haar:h,huid:u,lang:l});laptop(b,x,.74,z-.1,0,null);vl.push(vlek(x,z+.4,2.2,1.9))});
 plant(b,-5.4,-4.4,1.5);vl.push(vlek(3.6,-2.3,2.8,1.7),vlek(-5.4,-4.4,1.2),vlek(5.1,-3,.9));
 DEC.lokaal={mesh:maakMesh(b),midden:[0,.5,0],straal:9.5,platen:pl,vlekken:vl,robots:[],plek:[[1.5,-3.2],[2.55,-3.8]],zicht:{overzicht:[[1.2,2.5,5.6],[.75,1.75,-3]],beamer:[[-.9,2.85,1.9],[.05,2.95,-.6]],laptop:[[3.0,1.65,-.05],[3.5,1.0,-2.3]],doek:[[.6,2,1.2],[.5,2.1,-5]]}};beamerBeeld('geen')}

// ---------- huis ----------
function bouwHuis(){const b=new Bouw(),pl={},vl=[];kamerSchil(b,12,8,3.7,'#b98f63','#f3e6d3','#e7c9a8');for(let i=-7;i<8;i++)b.doos(0,.001,i*.55,12,.004,.02,'#9a744d');
 b.cil(-1.2,.005,.9,2,.02,'#d9705a',0,2,40);b.cil(-1.2,.02,.9,1.7,.02,'#f2e2cf',0,1.7,40);
 // tv-hoek
 b.doos(-1.6,0,-3.65,3,.5,.5,K.houtd);b.doos(-1.6,.72,-3.88,2.1,1.2,.06,'#111111');const tc=canvas(512,288),tg=tc.getContext('2d'),tv=tg.createLinearGradient(0,0,0,288);tv.addColorStop(0,'#3a2b77');tv.addColorStop(1,'#e0705f');tg.fillStyle=tv;tg.fillRect(0,0,512,288);tg.fillStyle='#ffe08a';tg.beginPath();tg.arc(360,150,46,0,7);tg.fill();tg.fillStyle='#22183f';tg.beginPath();tg.moveTo(0,288);for(let i=0;i<=8;i++)tg.lineTo(i*64,200+(i%2)*45);tg.lineTo(512,288);tg.fill();pl.tv=maak(b,-1.6,.76,-3.84,2.02,1.12,tc,{gloei:.9});b.doos(-1.6,.5,-3.85,.5,.22,.1,'#111111');
 b.doos(-.55,.5,-3.6,.34,.09,.28,'#f4f4f4');b.doos(-.55,.53,-3.455,.3,.02,.01,K.turq,2);b.doos(-.95,.5,-3.5,.17,.05,.11,'#f4f4f4');
 // bank en salontafel met telefoon
 b.op(-1.2,0,2.35,Math.PI,b=>{b.doos(0,.12,0,2.5,.32,.9,'#2f7f7b');b.doos(0,.4,-.36,2.5,.5,.22,'#2f7f7b');for(const s of[-1.2,1.2])b.doos(s,.12,0,.24,.56,.9,'#2a716d');b.doos(-.7,.46,-.1,.5,.4,.18,K.oranje)});b.cil(-1.2,0,.75,.5,.4,K.hout,0,.55,24);
 b.doos(-1.35,.41,.75,.16,.015,.3,'#111111');b.doos(-1.35,.425,.75,.14,.004,.27,'#58d0ff',.9);
 // kast met router en boeken
 b.op(1.4,0,-3.72,0,b=>{b.doos(0,0,0,1.5,.06,.42,K.hout);for(const s of[-.72,.72])b.doos(s,0,0,.06,2.2,.42,K.hout);for(const y of[.7,1.4,2.15])b.doos(0,y,0,1.5,.05,.42,K.hout);for(let i=0;i<11;i++)b.doos(-.6+i*.115,.75,.02,.09,.36+(i%3)*.07,.28,['#c4574a','#3e6fb0','#e9c46a','#2a716d','#8b6fd6'][i%5]);for(let i=0;i<6;i++)b.doos(-.55+i*.115,.06,.02,.09,.4+(i%2)*.08,.28,['#e9c46a','#2a716d','#c4574a'][i%3]);b.doos(.15,1.45,.02,.48,.1,.26,'#1d2427');for(const s of[-.2,0,.2])b.staaf([.15+s,1.52,-.06],[.15+s*1.25,1.86,-.08],.025,'#1d2427');for(let i=0;i<4;i++)b.doos(i*.09,1.49,.155,.03,.025,.01,'#5dff8f',3)});
 plant(b,2.75,-3.45,1.3);
 const lc=canvas(128,128),lg=lc.getContext('2d');lg.fillStyle='#fff';lg.beginPath();lg.arc(64,64,60,0,7);lg.fill();lg.lineWidth=7;lg.strokeStyle='#7d5a3c';lg.stroke();lg.lineCap='round';lg.beginPath();lg.moveTo(64,64);lg.lineTo(64,26);lg.moveTo(64,64);lg.lineTo(88,74);lg.stroke();pl.klok=maak(b,.35,2.45,-3.98,.6,.6,lc);
 // werkplek
 tafel(b,4.6,-3.2,2.2,.85,0,'#f6f0e2');const dc=canvas(256,160);bureaublad(dc.getContext('2d'),256,160);pl.laptop=laptop(b,4.1,.74,-3.3,.1,dc,{w:.55});b.doos(5.2,.74,-3.25,.56,.3,.45,'#e9ecee');b.doos(5.2,.95,-3.02,.4,.02,.12,'#ffffff');b.doos(5.03,.98,-3.02,.06,.03,.02,'#5dff8f',2);stoel(b,4.2,-2.35,Math.PI,K.oranje);
 // voordeur links met deurbel
 b.op(-6,0,-1.7,Math.PI/2,b=>{b.doos(0,0,.04,1.3,2.5,.08,'#ffffff');b.doos(0,0,.08,1.08,2.35,.06,K.teal);b.bol(.4,1.1,.14,.05,'#ffe9b0',.3,1,0,1,8);b.doos(-.95,1.35,.06,.26,.42,.06,'#1d2427');b.doos(-.95,1.45,.095,.2,.24,.01,'#58d0ff',.9)});
 // raam, schilderij, lamp, eettafel
 b.op(-6,0,1.5,Math.PI/2,b=>raam(b,0,1.1,.05,2,1.5,.9));const sc=canvas(220,160),sg=sc.getContext('2d');sg.fillStyle='#f8e9cf';sg.fillRect(0,0,220,160);sg.fillStyle='#e0705f';sg.beginPath();sg.arc(80,80,42,0,7);sg.fill();sg.fillStyle='#2a716d';sg.fillRect(120,40,60,90);pl.kunst=maak(b,3.35,1.75,-3.965,1.1,.8,sc);b.doos(3.35,1.7,-3.99,1.2,.9,.03,K.houtd);
 b.cil(-3.7,0,2.2,.2,.04,K.zwart);b.cil(-3.7,0,2.2,.025,1.6,K.zwart);b.cil(-3.7,1.5,2.2,.3,.36,'#ffe2a8',1,.18,18);
 b.cil(2.6,0,.6,.85,.74,K.hout,0,.85,28);stoel(b,3.7,.9,-1.8,K.turq);stoel(b,1.9,1.55,2.5,K.turq);b.cil(2.6,.74,.5,.12,.1,'#ffffff',0,.2,16);b.bol(2.6,.88,.5,.11,'#e0705f',0,1,0,1,10);
 vl.push(vlek(-1.2,2.3,3.4,1.8),vlek(2.6,.6,2.4),vlek(4.6,-3,3,1.6),vlek(-1.6,-3.4,3.8,1.4));
 const f=new Bouw();persoon(f,0,0,0,{shirt:'#b4566e',haar:'#cfcac2',lang:1,bril:1,arm:'voor'});
 DEC.thuis={mesh:maakMesh(b),midden:[0,.5,0],straal:9.2,platen:pl,vlekken:vl,robots:[],fig:{bewoner:{mesh:maakMesh(f),x:1.5,z:-1.6,r:.1,zicht:false}},plek:[[-4.5,-2.9],[-3.6,-3.3]],zicht:{overzicht:[[.4,2.7,6.2],[.1,1.1,-2.2]],kast:[[.4,1.9,-.2],[1.5,1.5,-3.7]],bewoner:[[.2,1.75,2.2],[.1,1.35,-1.8]]}};}

// ---------- servicedesk ----------
function bouwDesk(){const b=new Bouw(),pl={},vl=[];kamerSchil(b,12,9,3.8,'#9fa9ad','#eceff0','#cfc6ee');for(let i=-3;i<4;i++)b.doos(0,.001,i*1.3,12,.004,.03,'#8c979b');
 b.doos(-.2,0,-4.38,2.4,2.8,.1,'#8b6fd6');b.doos(-.2,0,-4.32,2.0,2.6,.06,'#bfeaf2',.5);b.doos(-.2,0,-4.28,.05,2.6,.04,'#666677');
 pl.klok=maak(b,2,2.55,-4.36,.85,.85,canvas(256,256),{gloei:.2});const bc=canvas(512,384),bg=bc.getContext('2d');bg.fillStyle='#fff';bg.fillRect(0,0,512,384);bg.fillStyle='#0f2b2d';bg.font='800 44px "Segoe UI",sans-serif';bg.fillText('Meldingen',28,62);for(let i=0;i<5;i++){bg.fillStyle=['#8b6fd6','#efa242','#27c6c1','#e0705f','#f2c14e'][i];bg.fillRect(28,94+i*54,34,34);bg.fillStyle='#b9c4c6';bg.fillRect(80,104+i*54,[320,250,370,280,330][i],14)}pl.bord=maak(b,4.3,1.35,-4.34,2,1.5,bc,{gloei:.1});b.doos(4.3,1.3,-4.4,2.1,1.6,.06,'#444444');
 for(const z of[-2.6,.6])b.op(-6,0,z,Math.PI/2,b=>raam(b,0,1,.05,2.4,1.9,.9));
 // kast met laptops en printer
 b.doos(-4.4,0,-4.05,1.7,1,.6,'#f6f6f4');for(let i=0;i<4;i++)b.doos(-4.75,1+i*.045,-4.05,.5,.035,.36,i%2?'#aab2b6':'#59656a');b.doos(-4,1,-4.05,.42,.28,.4,'#e6d2b0');
 b.op(-3.2,0,-1.9,.35,b=>{b.doos(0,0,0,.85,.75,.65,'#dfe3e5');b.doos(0,.75,0,.9,.38,.7,'#3b454a');b.doos(0,.78,.36,.6,.03,.22,'#ffffff');b.doos(.25,1.13,.18,.3,.02,.2,'#ff8a5c',1.5);for(const y of[.2,.45])b.doos(0,y,.335,.7,.03,.02,'#a8b1b5')});
 // balie
 b.doos(.3,0,.1,5.6,.98,.7,'#ffffff');b.doos(.3,.98,.1,5.9,.07,.95,K.hout);
 b.doos(2.55,1.05,.15,.3,.02,.2,K.zwart);b.doos(2.55,1.05,.15,.05,.2,.04,K.zwart);b.doos(2.55,1.19,.15,.78,.46,.04,K.zwart);const mc=canvas(370,210),mg=mc.getContext('2d');mg.fillStyle='#f4f7f7';mg.fillRect(0,0,370,210);mg.fillStyle='#8b6fd6';mg.fillRect(0,0,370,34);mg.fillStyle='#cfd8da';for(let i=0;i<5;i++){mg.fillRect(16,52+i*30,60,14);mg.fillRect(90,52+i*30,180+(i%3)*30,14)}pl.mon=maak(b,2.55,1.21,.175,.74,.42,mc,{gloei:.9});b.doos(2.5,1.05,.48,.5,.02,.16,'#3a4246');
 b.cil(-2,1.05,.15,.06,.13,'#8b6fd6');b.doos(-1.4,1.05,.2,.3,.03,.4,'#ffffff');plant(b,5.2,-3.7,1.5);stoel(b,-1.9,-3.6,0,'#8b6fd6');stoel(b,-2.6,-3.6,0,'#8b6fd6');
 vl.push(vlek(.3,-.1,6.6,1.8),vlek(-3.2,-1.9,1.6),vlek(5.2,-3.7,1.3));
 const F=o=>{const f=new Bouw();persoon(f,0,0,0,o);return{mesh:maakMesh(f),x:0,z:-1.15,r:.05,zicht:false}};
 DEC.werkdag={mesh:maakMesh(b),midden:[0,.5,-.3],straal:9.2,platen:pl,vlekken:vl,robots:[],fig:{boos:F({shirt:'#b3362f',haar:'#2a1d16',arm:'hoog',broek:'#333333'}),herhaal:F({shirt:'#e9b949',haar:'#8a5a2b',lang:1,arm:'voor',huid:'#f0c3a0'}),plan:F({shirt:'#3e6fb0',haar:'#171310',huid:'#8d5a3b'}),vol:F({shirt:'#5f9a55',haar:'#6b4a2f',bril:1,arm:'voor'})},plek:[[1.75,-2.5],[2.75,-2.8]],zicht:{overzicht:[[.2,1.95,4.1],[0,1.4,-2.2]],klant:[[.3,1.75,1.75],[0,1.42,-1.6]],printer:[[-1.6,1.9,.95],[-3.2,.95,-2]],scherm:[[2.4,1.65,1.35],[2.55,1.35,.1]]}};klokTijd(8,30)}

// ---------- deuren ----------
const DEUR={ja:{kl:'#2fb39a',x:-3,r:.38,t:'Ja, dit wil ik'},twijfel:{kl:'#f2c14e',x:0,r:0,t:'Ik twijfel nog'},nee:{kl:'#e0705f',x:3,r:-.38,t:'Dit past niet bij mij'}};
function bouwDeuren(){const b=new Bouw(),pl={},fig={},vl=[];b.cil(0,-.5,0,7,.5,'#e6e0d3',0,7,60);b.cil(0,-1.4,0,6.6,.9,'#123538',0,6.9,60);b.ring(0,.012,0,5.9,6.1,K.turq,.6);b.ring(0,.012,0,1.5,1.6,K.turq,.6);
 for(const[id,d]of Object.entries(DEUR)){d.z=id==='twijfel'?-3.4:-2.6;b.op(d.x,0,d.z,d.r,b=>{b.doos(0,0,0,2.3,.1,1.1,'#ffffff');for(const s of[-1,1])b.doos(s*.84,.1,0,.22,3,.34,'#ffffff');b.doos(0,3.1,0,1.9,.24,.34,'#ffffff');b.doos(0,.1,-.14,1.46,3,.03,d.kl,2.2);b.doos(0,3.4,.05,2.4,.5,.06,K.donker);pl[id]=maak(b,0,3.42,.1,2.3,.46,bordje(d.t,{w:640,streep:d.kl}),{gloei:.5});
   const h=b.p([-.72,.1,.08]),f=new Bouw();f.doos(.72,0,0,1.44,2.98,.09,d.kl);for(const[y,k]of[[.3,1],[1.6,1.1]]){f.doos(.72,y,.05,1,k,.02,'#ffffff');f.doos(.72,y+.04,.06,.92,k-.08,.02,d.kl)}f.bol(1.28,1.35,.12,.07,'#ffffff',.2,1,0,1,10);fig[id]={mesh:maakMesh(f),x:h[0],y:h[1],z:h[2],r:d.r,r0:d.r,zicht:true}})}
 for(const s of[-1,1]){plant(b,s*5.1,-.6,1.7);vl.push(vlek(s*5.1,-.6,1.5))}
 DEC.deuren={mesh:maakMesh(b),midden:[0,.5,0],straal:9,platen:pl,vlekken:vl,robots:[],fig,plek:[[-1.5,-1.3],[1.5,-1.3]],zicht:{overzicht:[[0,2.2,5.8],[0,1.65,-2.6]],ja:[[-1.6,1.9,1.3],[-2.6,1.7,-2.6]],twijfel:[[0,1.9,1.5],[0,1.7,-3.4]],nee:[[1.6,1.9,1.3],[2.6,1.7,-2.6]]}}}
function bouwWereld(){bouwPlein();bouwLokaal();bouwHuis();bouwDesk();bouwDeuren()}
