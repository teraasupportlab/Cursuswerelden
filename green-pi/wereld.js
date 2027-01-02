'use strict';
// Het terrein van Green Pi Machine: vijf werkplekken in een halve cirkel, met in het midden de kas van de buurttuin.
// Elke plek heeft een eigen assenstelsel: x = links/rechts, y = hoogte, z = naar het midden van het terrein toe.
const K={donker:'#12251b',groen:'#26c373',licht:'#d3f7df',diep:'#3d6b52',fel:'#90f87b',mint:'#a6ebc7',hout:'#c0905f',houtd:'#7d5a3c',grijs:'#8b9499',zwart:'#1b2026',wit:'#ffffff',geel:'#ffd166',oranje:'#e07b39',zalm:'#3d8f63'};
const DEC={};
function bordje(t,o={}){const w=o.w||512,h=o.h||128,c=canvas(w,h),g=c.getContext('2d');g.fillStyle=o.bg||K.donker;g.fillRect(0,0,w,h);if(o.streep){g.fillStyle=o.streep;g.fillRect(0,h-12,w,12)}g.fillStyle=o.kl||'#fff';g.textAlign='center';g.textBaseline='middle';let m=h*.55;g.font=`700 ${m}px "Segoe UI",sans-serif`;while(g.measureText(t).width>w*.9){m-=2;g.font=`700 ${m}px "Segoe UI",sans-serif`}g.fillText(t,w/2,h*.5);return c}
const hoek=(b,x,y,z,w,h)=>[[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]].map(q=>b.p(q));
const maak=(b,x,y,z,w,h,c,o)=>maakPlaat(hoek(b,x,y,z,w,h),{tex:maakTex(c),cv:c,...o});
let vlekT=null;
function vlek(x,z,w,d=w,y=.03){if(!vlekT){const c=canvas(64,64),g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(0,0,0,.5)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);vlekT=maakTex(c)}return maakPlaat([[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]],{tex:vlekT,knip:.004})}

// ---------- de zes plekken ----------
// graad = plaats op de cirkel; 0 is recht vooruit. zr = hoe ver het licht komt als je klaar bent
const NOK=[0,0,2],RAND=16;
const PLEKKEN={
 inname:{naam:'1. Inname',sub:'Een laptop opknappen',graad:-100,kl:'#26c373',taken:'het beroepsproject Green Pi, een werkplek inrichten'},
 kluis:{naam:'2. Datakluis',sub:'Gegevens echt wissen',graad:-69,kl:'#7a5bd0',taken:'het beroepsproject Green Pi'},
 pi:{naam:'3. Pi-werkplek',sub:'Een Raspberry Pi klaarmaken',graad:-38,kl:'#d6457a',taken:'de ICT-route Raspberry Pi'},
 lab:{naam:'4. Sensorlab',sub:'Planten geven zelf een seintje',graad:38,kl:'#e3a008',taken:'Elektronica aansturen, Internet der dingen en het IoT-kaartspel'},
 wolk:{naam:'5. Wolkenkamer',sub:'Samenwerken in Nextcloud',graad:69,kl:'#2f80ed',taken:'Werken in de cloud, Azure AZ-900 en het beroepsproject'},
 kas:{naam:'6. De kas',sub:'Netwerk opleveren',graad:0,kl:'#e07b39',taken:'het beroepsproject Green Pi, het netwerk en de instructies',zr:13}};
const VOLG=Object.keys(PLEKKEN);
for(const p of Object.values(PLEKKEN)){const a=p.graad*Math.PI/180;p.r=-a;p.x=Math.sin(a)*RAND;p.z=NOK[2]-Math.cos(a)*RAND;p.bh=3.55;p.sx=p.x+Math.sin(p.r)*4.9;p.sz=p.z+Math.cos(p.r)*4.9}
Object.assign(PLEKKEN.kas,{z:-15,bh:7.9,sz:-8.2});
// van plek-maten naar terrein-maten
const W=(id,[x,y,z])=>{const p=PLEKKEN[id],c=Math.cos(p.r),s=Math.sin(p.r);return[p.x+x*c+z*s,y,p.z-x*s+z*c]};
function tekst(g,t,x,y,m,kl='#fff',dik=700,lijn='center'){g.fillStyle=kl;g.textAlign=lijn;g.textBaseline='middle';g.font=`${dik} ${m}px "Segoe UI",sans-serif`;g.fillText(t,x,y)}

// ---------- maten die ook in het verhaal gebruikt worden ----------
const LAPX=[-1.75,-.35,1.05],TAFEL=.74;              // de drie laptops bij de inname
const DISKX=[-.45,.12,.69],DISKZ=-.82;               // de drie schijven in de datakluis
const RP4={x:-.75,y:.82,z:-1.9,w:2.3},MM=RP4.w/85;    // de reuzen-Pi; MM = één millimeter in het echt
const PI=(mx,my,d=0)=>[RP4.x-RP4.w/2+mx*MM,RP4.y+my*MM,RP4.z+d];
const POORTEN={sd:PI(0,28,.05),stroom:PI(11.2,0,.12),hdmi:PI(26,0,.12),lan:PI(84,46,.25),usb:PI(84,18,.25)};
const LED={lang:[-.86,1.3,-1.98],kort:[-.64,1.45,-1.98],bol:[-.75,2.06,-1.98]};
const APS={tank:[-3.2,1.35,-3.3],kast:[2.55,1.5,-3.2],nok:[0,3.3,-.4]};

// ---------- losse onderdelen ----------
function lantaarn(b,x,z,h=4){b.cil(x,0,z,.07,h,K.zwart,0,.05,8);b.bol(x,h+.12,z,.2,'#fff3d0',1.1,1,0,1,14)}
// Raspberry Pi 4 als groot lesmodel, rechtop, met de pinnen boven
function reuzenPi(b){const{x,y,z,w}=RP4,h=56*MM,al='#aeb6bd',B=(mx,my,bw,bh,d,kl,r=.01,e=0)=>{const q=PI(mx,my);b.blok(q[0],q[1]-bh*MM/2,z+.03+d/2,bw*MM,bh*MM,d,kl,r,e)};
 b.blok(x,y,z,w,h,.055,'#1d7a46',.025,-1);for(const[a,c]of[[3.5,3.5],[61.5,3.5],[3.5,52.5],[61.5,52.5]]){const q=PI(a,c,.03);b.buis(q,add(q,[0,0,.012]),.06,'#d9b45a',OMG.metaal,.06,20)}
 B(32.5,52.5,51,5.2,.07,'#15181b');for(let i=0;i<20;i++)for(const k of[0,1]){const q=PI(8.4+i*2.54,51.3+k*2.5,.1);b.buis(q,add(q,[0,0,.13]),.017,'#e3c05c',OMG.metaal,.014,6)}
 B(29.5,32,15,15,.06,'#c3cad0',.012,OMG.metaal);B(46,32,11,14,.045,'#15181b');B(10,40,9,12,.05,'#c3cad0',.01,OMG.metaal);B(62,31,7,7,.04,'#15181b');
 B(11.2,2.6,9,7,.11,al,.02,OMG.metaal);B(26,2.6,7,6.5,.1,al,.015,OMG.metaal);B(39.5,2.6,7,6.5,.1,al,.015,OMG.metaal);B(54,5,7,12,.17,'#22262b',.02);
 B(77,45.8,21,16,.36,al,.02,OMG.metaal);B(78,27,18,14.5,.4,al,.02,OMG.metaal);B(78,9,18,14.5,.4,al,.02,OMG.metaal);
 for(const[my,kl]of[[27,'#3a7fe0'],[9,'#22262b']])for(const k of[.12,.3]){const q=PI(87.15,my,k);b.doos(q[0],q[1]-.14,q[2],.012,.28,.07,kl)}{const q=PI(87.7,45.8,.2);b.doos(q[0],q[1]-.13,q[2],.012,.26,.22,'#15181b')}
 for(let i=0;i<14;i++)B(20+(i*13)%42,14+(i*7)%9,1.6,1,.02,i%3?'#c9b27a':'#2b2f36',.004);
 // standaard
 for(const s of[-1,1]){b.buis([x+s*.8,y-.02,z-.02],[x+s*.95,0,z+.3],.03,K.houtd,0,.03,10);b.buis([x+s*.8,y+.3,z-.03],[x+s*.9,0,z-.28],.03,K.houtd,0,.03,10)}b.blok(x,y-.07,z,w*.85,.06,.14,K.houtd,.02)}
function kleinePi(b,x,y,z,r=0){b.op(x,y,z,r,b=>{b.blok(0,0,0,.17,.012,.11,'#1d7a46',.004,-1);b.blok(.06,.012,.0,.045,.032,.09,'#aeb6bd',.005,OMG.metaal);b.blok(-.02,.012,0,.03,.008,.03,'#c3cad0',.003,OMG.metaal);b.blok(-.01,.012,-.046,.11,.016,.01,'#15181b',.002)})}
function diskje(b,x,y,z,soort,r=0){b.op(x,y,z,r,b=>{if(soort==='ssd'){b.blok(0,0,0,.2,.02,.28,'#2b333b',.008,-1);return}b.blok(0,0,0,.29,.055,.41,'#aeb6bd',.012,OMG.metaal);b.blok(0,.055,-.04,.25,.006,.28,'#c3cad0',.004,OMG.metaal)})}
function toetsen(b,x,y,z){b.blok(x,y,z,.46,.02,.16,'#e9ecee',.008);for(let j=0;j<3;j++)for(let i=0;i<11;i++)b.doos(x-.2+i*.04,y+.019,z-.045+j*.042,.032,.008,.032,'#c9d2cc');b.blok(x+.34,y,z,.07,.03,.11,'#e9ecee',.014)}
function zonnepaneel(b,x,z,w=1.5,d=1,y=3.5){const A=[x-w/2,y,z+d/2],B=[x+w/2,y,z+d/2],C=[x+w/2,y+.5,z-d/2],D=[x-w/2,y+.5,z-d/2],L=(u,v)=>add(add(mul(A,(1-u)*(1-v)),mul(B,u*(1-v))),add(mul(C,u*v),mul(D,(1-u)*v)));
 b.vlak(A,B,C,D,hex('#14304f'),-1);b.vlak(D,C,B,A,hex('#2b333b'),0);for(const[p,q]of[[A,B],[B,C],[C,D],[D,A]])b.buis(p,q,.025,'#c3cad0',OMG.metaal,.025,6);for(let i=1;i<4;i++)b.buis(add(L(i/4,0),[0,.01,0]),add(L(i/4,1),[0,.01,0]),.008,'#8fb0cc',0,.008,5);b.buis(add(L(0,.5),[0,.01,0]),add(L(1,.5),[0,.01,0]),.008,'#8fb0cc',0,.008,5);for(const s of[0,1])b.buis(L(s,1),[L(s,1)[0],y,L(s,1)[2]],.025,'#8b98a5',OMG.metaal,.025,6)}
function wiel(b,x,y,z,r){b.buis([x-.03,y,z],[x+.03,y,z],r,'#1b1f22',-7,r,30);b.buis([x-.035,y,z],[x+.035,y,z],r*.82,'#c9cac3',0,r*.82,26);b.buis([x-.05,y,z],[x+.05,y,z],r*.15,'#8b98a5',OMG.metaal,r*.15,12)}
function bakfiets(b){wiel(b,0,.36,-.95,.36);for(const s of[-1,1])wiel(b,s*.42,.28,.75,.28);b.blok(0,.34,.72,.74,.5,1.05,K.hout,.03);b.blok(0,.8,.72,.66,.05,.97,'#3a2a20',.01);b.buis([0,.4,.2],[0,.5,-.5],.03,K.groen,-1,.03,10);b.buis([0,.5,-.5],[0,.36,-.95],.025,K.groen,-1,.02,10);b.buis([0,.5,-.5],[0,.98,-.68],.025,K.groen,-1,.02,10);b.blok(0,.97,-.7,.17,.07,.26,K.zwart,.03);b.buis([0,.5,.18],[0,1.08,-.02],.025,K.groen,-1,.02,10);b.buis([-.28,1.1,-.08],[.28,1.1,-.08],.018,K.zwart,0,.018,8);
 b.blok(-.14,.85,.75,.36,.16,.26,'#aab2b6',.02,OMG.metaal);b.blok(.16,.85,.6,.2,.34,.4,'#dfe5e1',.02);b.blok(.1,.85,1,.4,.05,.28,'#2b333b',.01)}

// ---------- het grote bord boven de kas: laat zien hoe ver je bent ----------
const DOEL={inname:'Laptop',kluis:'Veilig gewist',pi:'Pi-werkplek',wolk:'Eigen cloud',lab:'Slim water',kas:'Netwerk'};
function bordTekenen(st){const p=DEC.plein?.platen.stand;if(!p)return;const c=p.cv,g=c.getContext('2d'),w=c.width,h=c.height;g.fillStyle='#12251b';g.fillRect(0,0,w,h);g.fillStyle=K.groen;g.fillRect(0,0,w,h*.27);tekst(g,st.af?'WELKOM IN DE BUURTTUIN!':'BUURTTUIN DE KRINGEL',28,h*.14,h*.16,'#0d1f15',800,'left');tekst(g,st.af?'wij zijn open':'open om 16.00 uur',w-28,h*.14,h*.13,'#0d1f15',700,'right');
 VOLG.forEach((id,i)=>{const x=(i%3)*w/3,y=h*(.47+(i/3|0)*.34),af=st.klaar[id];g.fillStyle=af?K.groen:'#33493d';g.beginPath();g.arc(x+58,y,h*.1,0,7);g.fill();if(af){g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.moveTo(x+44,y);g.lineTo(x+55,y+12);g.lineTo(x+74,y-13);g.stroke()}else tekst(g,String(i+1),x+58,y+2,h*.12,'#d3f7df');tekst(g,DOEL[id],x+104,y+2,h*.135,af?'#ffffff':'#a9c4b4',700,'left')});upload(p.tex,c)}

// ---------- schermen ----------
function opBeeld(naam,f,bg='#123524'){const p=DEC.plein?.platen[naam];if(!p)return;const c=p.cv,g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);f(g,c.width,c.height);upload(p.tex,c)}
const pas=(g,t,w,m,d=600)=>{g.font=`${d} ${m}px "Segoe UI",sans-serif`;while(g.measureText(t).width>w)g.font=`${d} ${--m}px "Segoe UI",sans-serif`;return m};
const regels=(g,w,titel,l,kies=-1)=>{tekst(g,titel,24,40,pas(g,titel,w-48,32,700),'#fff',700,'left');l.forEach((t,i)=>{if(i===kies){g.fillStyle='#1f7a4a';g.fillRect(14,72+i*54,w-28,46)}tekst(g,t,28,96+i*54,pas(g,t,w-60,27),'#e6fbee',600,'left')})};
const midden=(naam,a,b='',bg)=>opBeeld(naam,(g,w,h)=>{tekst(g,a,w/2,h*(b?.42:.5),pas(g,a,w-50,60,800),'#fff',800);if(b)tekst(g,b,w/2,h*.67,pas(g,b,w-50,32),'#a6ebc7',600)},bg);
const lijstBeeld=(naam,titel,l,kies)=>opBeeld(naam,(g,w)=>regels(g,w,titel,l,kies));
const zwart=naam=>opBeeld(naam,()=>{},'#07090b');
// inname: drie laptops
function innameBeeld(s){midden('lap0',s==='klaar'?'KLAAR':'1',s==='klaar'?'GPM-0427':'start langzaam op',s==='klaar'?'#1f7a4a':'#1d3b5c');
 opBeeld('lap1',(g,w,h)=>{tekst(g,'2',w*.3,h*.5,70,'#8fa59a',800);g.strokeStyle='#dfe9e3';for(let i=0;i<16;i++){const a=i*.41;g.lineWidth=1+i%3;g.beginPath();g.moveTo(w*.62,h*.45);g.lineTo(w*.62+Math.cos(a)*w*(.15+(i*7%5)*.07),h*.45+Math.sin(a)*w*(.13+(i*5%4)*.07));g.stroke()}},'#0b0f0d');
 opBeeld('lap2',(g,w,h)=>{tekst(g,'3',w/2,h*.4,70,'#cfd6d1',800);tekst(g,'2008, 1 GB geheugen',w/2,h*.72,30,'#cfd6d1',600)},'#33363a')}
// datakluis: de schijf als 48 blokjes; gevuld = hier staan nog gegevens
function kluisBeeld(s,titel=''){if(s==='rust')return midden('kluis','DATAKLUIS','klaar voor gebruik');opBeeld('kluis',(g,w,h)=>{tekst(g,titel,24,34,pas(g,titel,w-48,30,700),'#fff',700,'left');for(let i=0;i<48;i++){const x=24+(i%12)*((w-48)/12),y=66+(i/12|0)*((h-86)/4);g.fillStyle=s==='vol'?'#90f87b':s==='vrij'?'#5b8f6b':s==='half'&&i>23?'#90f87b':'#22352a';g.fillRect(x+3,y+3,(w-48)/12-6,(h-86)/4-6);if(s!=='vol'&&!(s==='half'&&i>23))tekst(g,s==='vrij'?'?':'0',x+(w-48)/24,y+(h-86)/8,24,s==='vrij'?'#d3f7df':'#587564')}})}
const piBeeld=(s,l=[])=>s==='uit'?zwart('pi'):s==='klaar'?opBeeld('pi',(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#2b8a66');q.addColorStop(1,'#a6ebc7');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#12251b';g.fillRect(0,0,w,36);tekst(g,'tuin-pi-01',14,19,22,'#fff',700,'left');['Browser','Kantoor','Bestanden'].forEach((t,i)=>{g.fillStyle='#ffffffdd';g.fillRect(36+i*190,110,150,120);tekst(g,t,111+i*190,262,25,'#12251b')})}):lijstBeeld('pi',s,l);
const wolkBeeld=(s,l=[])=>s==='leeg'?midden('wolk','Nextcloud','nog niemand aangemeld','#1c3f6e'):opBeeld('wolk',(g,w)=>regels(g,w,s,l),'#1c3f6e');
function slotjes(l){['TUINPLANNING','LEDENLIJST','FOTO’S'].forEach((t,i)=>opBeeld('map'+i,(g,w,h)=>{tekst(g,t,w/2,h*.35,pas(g,t,w-30,40,800),'#12251b',800);tekst(g,l[i],w/2,h*.7,pas(g,l[i],w-30,30),'#12251b',600)},['#a6ebc7','#ffd9a0','#bcd8ff'][i]))}
const labBeeld=(s,l=[])=>s==='klaar'?midden('lab','55%','bodem is goed'):s==='uit'?midden('lab','SENSORLAB','geen sensor'):lijstBeeld('lab',s,l);
const kasBeeld=(s,l=[])=>s==='uit'?zwart('kasscherm'):s==='klaar'?midden('kasscherm','Nextcloud','verbonden','#1f7a4a'):lijstBeeld('kasscherm',s,l);

// ---------- personen ----------
const MENS={fenna:{v:1,shirt:'#2c8a58',haar:'#a5572e',lang:1,oog:'#4d6b3c',broek:'#26344c',rits:1},ruud:{shirt:'#4b3f78',haar:'#8d8780',broek:'#23262e',baard:1,bril:1,oog:'#3f6a8c'},yara:{v:1,shirt:'#c23a6b',haar:'#171310',huid:'#8d583a',lang:1,broek:'#2b323c'},sem:{shirt:'#2f6fd0',kort:1,haar:'#b98a45',broek:'#33424f',los:-1,oog:'#3f6a8c'},lotte:{v:1,shirt:'#d89a1c',haar:'#3b2a20',broek:'#2f3d52',bril:1},gijs:{shirt:'#b9692a',vest:'#3d6b52',haar:'#c9c2b6',broek:'#4a4636',baard:1,schoen:'#3a2c20',oog:'#3f6a8c'},
 g1:{v:1,shirt:'#7b4fb0',haar:'#2a1c16',huid:'#b57a50',lang:1,broek:'#23262e',arm:'hoog'},g2:{shirt:'#3f8fb0',kort:1,haar:'#3b2a20',broek:'#3a3f46'},g3:{v:1,shirt:'#e07b39',haar:'#8d8780',broek:'#33424f',sjaal:'#26c373'},g4:{shirt:'#26a866',haar:'#171310',huid:'#6b4230',kort:1,broek:'#2b323c',arm:'hoog'}};

const BAND=[];   // spullen op de ronde lopende band
function bouwWereld(){const b=new Bouw(),m=new Bouw(),pl={},vl=[],glas=[],fig={};
 const zone=(id,f,q=b)=>{const p=PLEKKEN[id];q.op(p.x,0,p.z,p.r,f)},F=(naam,id,f,zicht=false,eigen=0)=>{const k=new Bouw(),p=PLEKKEN[id];k.op(p.x,0,p.z,p.r,f);fig[naam]={mesh:maakMesh(k),x:0,y:0,z:0,r:0,zicht,eigen}},V=(id,x,z,w,d)=>{const q=W(id,[x,0,z]);vl.push(vlek(q[0],q[2],w,d,.04))};
 // iets dat kan groeien: eigen middelpunt [x,y,z] op het terrein
 const groei=(naam,pos,f)=>{const k=new Bouw();f(k);fig[naam]={mesh:maakMesh(k),pos,zicht:true,groei:0,m:M.T(...pos)}};
 // ----- ondergrond, groen en de buurt -----
 m.cil(0,-.45,0,95,.1,'#5f7d5c',0,95,48);b.cil(0,-.3,1,21.5,.3,'#8f8c95',0,21.5,72);m.doos(0,-.33,34,6,.2,28,'#8f8c95');
 {const c=canvas(1024,1024),g=c.getContext('2d');g.translate(512,512);g.strokeStyle='#26c373';g.fillStyle='#26c373';g.lineWidth=74;for(let i=0;i<3;i++){const a=i*2.0944-1.5;g.beginPath();g.arc(0,0,420,a,a+1.55);g.stroke();g.save();g.rotate(a+1.55);g.beginPath();g.moveTo(340,-4);g.lineTo(500,-4);g.lineTo(415,125);g.fill();g.restore()}
  const d=6.4;pl.kring=maakPlaat([[-d,.025,NOK[2]+d],[d,.025,NOK[2]+d],[d,.025,NOK[2]-d],[-d,.025,NOK[2]-d]],{tex:maakTex(c),cv:c,gloei:.12})}
 const ramen=new Bouw();[[-46,-30,20,8],[-24,-46,24,7],[14,-50,22,9],[42,-34,18,7],[-52,8,12,7],[52,6,12,8],[-40,46,22,7],[40,47,20,8]].forEach(([x,z,w,h],i)=>{const kl=['#b5654a','#f1e4d6','#c98a5a','#e6e8ea'][i%4];m.doos(x,-.4,z,w,h,10,kl);const t=-.4+h,X=w/2+.4;m.vlak([x-X,t,z+5.5],[x+X,t,z+5.5],[x+X,t+3.4,z],[x-X,t+3.4,z],hex('#8a4a3a'),OMG.dakpan);m.vlak([x+X,t,z-5.5],[x-X,t,z-5.5],[x-X,t+3.4,z],[x+X,t+3.4,z],hex('#8a4a3a'),OMG.dakpan);for(const s of[-1,1])m.vlak([x+s*w/2,t,z-5],[x+s*w/2,t,z+5],[x+s*w/2,t+3.1,z],[x+s*w/2,t+3.1,z],hex(kl),0);
  const s=z>0?-1:1;for(let k=0;k<Math.floor(w/3.4);k++)for(const y of[.9,h*.56])ramen.doos(x-w/2+2.2+k*3.4,y,z+s*5.05,1.5,1.3,.06,'#9fc4d6',.12)});fig.ramen={mesh:maakMesh(ramen),x:0,z:0,zicht:true};
 for(const[x,z,s]of[[-27,14,1.5],[-29,3,1.2],[-27,-10,1.5],[-20,-20,1.4],[-9,-27,1.5],[9,-27,1.4],[21,-20,1.6],[28,-9,1.3],[29,4,1.5],[27,15,1.3],[-15,25,1.3],[16,26,1.5],[-25,26,1.5],[26,28,1.3],[-36,-20,1.6],[36,-18,1.5]])m.op(0,-.3,0,0,m=>boom(m,x,z,s,Math.abs(Math.round(x))%3));
 // heg rond het terrein, open aan de kant van de weg
 for(let i=-11;i<=11;i++){const a=i*.235;m.op(Math.sin(a)*22.6,-.3,1-Math.cos(a)*22.6,-a,m=>{m.blok(0,0,0,5.5,1.5,.9,'#5d9150',.2,OMG.blad)})}
 for(const s of[-1,1]){m.op(s*4,0,20.5,0,m=>{m.blok(0,-.3,0,.7,2.3,.7,K.hout,.05);plant(m,0,0,1.1,2)})}
 m.doos(-7.6,0,20,.14,2.9,.14,K.houtd);m.doos(-4.6,0,20,.14,2.9,.14,K.houtd);pl.naam=maak(m,-6.1,1.7,20-.12,3.2,1.05,bordje('GREEN PI MACHINE',{w:900,h:296,bg:'#12251b',kl:'#90f87b',streep:K.groen}),{gloei:.4});
 // windmolen
 m.cil(-33,-.4,-31,.42,15,'#eef2f8',0,.22,20);m.blok(-33,14.3,-30.7,.7,.7,1.5,'#eef2f8',.15);{const k=new Bouw();k.bol(0,0,0,.4,'#eef2f8',0,1,0,1,14);for(let i=0;i<3;i++){const a=i*2.0944,c=Math.cos(a),s=Math.sin(a);k.buis([c*.2,s*.2,0],[c*6.2,s*6.2,0],.26,'#f4f8f5',0,.06,8)}fig.wiek={mesh:maakMesh(k),zicht:true,m:M.T(-33,14.65,-29.8)}}
 for(const[x,z]of[[-8,11.5],[8,11.5],[-11.8,-7.8],[11.8,-7.8]])lantaarn(m,x,z);
 // containers en de bakfiets, rechts vooraan
 m.op(15,0,5.6,-1.75,m=>{for(const[i,kl]of['#2f80ed','#26c373','#e3a008'].entries())m.op(-1.9+i*1.9,0,-1,0,m=>{m.blok(0,.08,0,1.6,1.25,1.15,kl,.08);m.blok(0,1.3,-.05,1.68,.13,1.28,'#20352a',.05);for(const s of[-1,1])m.buis([s*.55,.1,.45],[s*.55+.1,.1,.45],.1,K.zwart,0,.1,12)});for(const[i,t]of['PAPIER','METAAL','KABELS'].entries())pl['con'+i]=maak(m,-1.9+i*1.9,.55,-.41,1.2,.34,bordje(t,{w:360,h:102}),{gloei:.3})});
 m.op(12.2,0,9.4,-1.2,bakfiets);vl.push(vlek(12.2,9.4,2.6,2.6,.04));
 // zitbanken van oude pallets
 for(const s of[-1,1])m.op(s*9.5,0,13.6,s*-2.4,m=>{m.blok(0,0,0,2.2,.42,.8,K.hout,.03);m.blok(0,.42,-.34,2.2,.45,.12,K.hout,.03);m.blok(0,.42,.05,2.05,.1,.6,K.groen,.04,-3)});

 // ----- het midden: ronde lopende band om een bloembak -----
 {const[x,,z]=NOK;b.cil(x,0,z,3.45,.5,K.houtd,0,3.5,56);b.cil(x,.5,z,3.7,.1,'#39443d',0,3.7,64);b.ring(x,.606,z,2.45,3.55,'#22282c',0,64);for(const r of[2.45,3.6])for(let i=0;i<48;i++){const P=k=>[x+Math.cos(k/48*6.2832)*r,.66,z+Math.sin(k/48*6.2832)*r];b.buis(P(i),P(i+1),.035,K.groen,-1,.035,8)}
  b.cil(x,.5,z,2.3,.5,K.hout,0,2.35,48);b.cil(x,.98,z,2.2,.05,'#3a2a20',0,2.2,40);
  // een oude monitor als plantenbak
  b.blok(x,1.02,z,.8,.6,.7,'#d9d3c2',.08);b.blok(x,1.1,z+.33,.62,.43,.08,'#20302a',.04,-1);plant(b,x,z,.6,1.56)}
 const BK=['#e8508a','#ffd166','#7a5bd0','#f2f2f2','#e07b39','#2f80ed'];
 VOLG.forEach((id,i)=>{const a=-1.5708+PLEKKEN[id].graad*Math.PI/180;groei('bloem_'+id,[NOK[0]+Math.cos(a)*1.45,1,NOK[2]+Math.sin(a)*1.45],k=>{struik(k,0,.28,0,.4,BK[i]);struik(k,.42,.2,.25,.3,BK[i]);struik(k,-.4,.2,.2,.3,'#5f9a55')})});
 {const S=[k=>{k.blok(0,0,0,.52,.05,.36,'#aab2b6',.015,OMG.metaal)},k=>k.blok(0,0,0,.24,.5,.48,'#3b444d',.02),k=>{kleinePi(k,0,0,0);k.blok(0,0,.1,.2,.05,.1,K.mint,.01)},k=>{k.blok(0,0,0,.5,.3,.4,'#c8a46e',.01);k.doos(0,.3,0,.5,.005,.08,'#e9dcb8')},k=>{k.cil(0,0,0,.13,.02,K.zwart,0,.12,20);k.blok(0,.02,-.02,.05,.14,.03,K.zwart,.01);k.blok(0,.14,0,.56,.35,.04,K.zwart,.012);k.blok(0,.16,.021,.5,.3,.005,'#2c8a58',.002,-1)}];
  for(let i=0;i<10;i++){const k=new Bouw();S[i%5](k);fig['band'+i]={mesh:maakMesh(k),x:0,y:.61,z:0,r:0,zicht:true};BAND.push(fig['band'+i])}}

 // ----- vijf werkplekken: hout, een groen dak en een naambord -----
 VOLG.forEach((id,n)=>{if(id==='kas')return;const p=PLEKKEN[id];b.op(p.x,0,p.z,p.r,b=>{b.doos(0,0,-.2,7.1,.035,4.5,'#d9b48c');b.doos(0,0,-2.3,7,3.15,.14,'#eef2f8');for(const s of[-1,1]){b.doos(s*3.5,0,-.35,.14,3.2,4,K.houtd);b.doos(s*3.5,0,1.65,.22,3.25,.22,K.hout)}
   b.doos(0,3.18,-.3,7.5,.16,4.5,K.houtd);b.doos(0,3.0,1.72,7.3,.28,.14,p.kl);b.blok(0,3.33,-.3,7.3,.14,4.3,'#5d9150',.05,OMG.gras);b.doos(0,0,-2.21,6.9,.12,.04,K.houtd);b.doos(0,.02,1.9,6.6,.02,.14,p.kl,.3);for(const x of[-1.9,1.9])b.doos(x,3.1,-.2,1.5,.06,.16,'#f3fff1',2);
   pl['s_'+id]=maak(b,0,2.56,-2.2,3.3,.5,bordje(p.naam.toUpperCase(),{w:820,streep:p.kl}),{gloei:.45})});
  m.op(p.x,0,p.z,p.r,m=>{for(let i=0;i<5;i++)struik(m,-2.9+i*1.45,3.52,1.2-(i%2)*.4,.24,['#5f9a55','#e8508a','#74a94f','#ffd166','#4d8a5c'][(i+n)%5]);if(n%2===0){zonnepaneel(m,-1.6,-1.1);zonnepaneel(m,.1,-1.1);zonnepaneel(m,1.8,-1.1)}})});

 // ----- 1. inname -----
 zone('inname',b=>{tafel(b,-.35,-1.15,4.5,1.05,0,'#d8c5a8');for(const[i,x]of LAPX.entries())pl['lap'+i]=laptop(b,x,.74,-1.1,(1-i)*.12,canvas(480,300),{w:.62});
  // stapel oude computers, drie bakken
  for(let i=0;i<5;i++)b.blok(-3.0+(i%2)*.1,.02+(i/2|0)*.5,-1.9+(i%2)*.55,.26,.48,.5,['#c9c2ad','#3b444d','#8b949b'][i%3],.02);
  b.blok(2.82,0,-1.85,1.35,1.9,.5,K.hout,.02);for(const[i,kl]of['#26c373','#2f80ed','#e07b39'].entries()){b.blok(2.82,.1+i*.6,-1.58,1.22,.5,.04,'#20302a',.01);b.blok(2.82,.13+i*.6,-1.5,1.05,.3,.16,kl,.03)}
  for(const[i,t]of['RECYCLEN','ONDERDELEN','TWEEDE LEVEN'].entries())pl['bak'+i]=maak(b,2.82,.18+i*.6,-1.415,.9,.2,bordje(t,{w:450,h:100,bg:'#f4f8f5',kl:K.donker}),{gloei:.35});
  b.blok(-.35,.74,-.72,.3,.012,.2,'#2b6f9a',.004)});
 zone('inname',b=>{b.blok(-.6,1.45,-2.21,2.6,.85,.04,K.hout,.02);const st=['#d6322a','#e3a008','#2f80ed','#26c373'];for(let i=0;i<7;i++){const x=-1.7+i*.24,l=.2+.05*(i%3);b.buis([x,2.15,-2.16],[x,2.02,-2.16],.022,st[i%4],-1,.024,10);b.buis([x,2.02,-2.16],[x,2.02-l,-2.16],.007,'#c3cad0',OMG.metaal,.006,6)}for(const x of[-.0,.22]){for(const s of[-1,1]){b.buis([x+s*.02,1.95,-2.16],[x+s*.05,1.68,-2.16],.018,st[x<.3?0:2],-1,.014,8);b.buis([x+s*.02,1.95,-2.16],[x-s*.012,2.1,-2.16],.012,'#c3cad0',OMG.metaal,.006,6)}}for(let i=0;i<22;i++){const a=i/22*6.2832;b.buis([.5+Math.cos(a)*.11,1.82+Math.sin(a)*.11,-2.16],[.5+Math.cos(a+.3)*.11,1.82+Math.sin(a+.3)*.11,-2.16],.014,'#7a5bd0',0,.014,6)}});
 F('hdd','inname',b=>diskje(b,-2.35,.74,-.85,'hdd',.2));F('ssd','inname',b=>{diskje(b,-1.3,.74,-.72,'ssd',-.15);b.blok(-1.02,.74,-.72,.32,.012,.08,'#1d7a46',.003);for(let i=0;i<4;i++)b.blok(-1.13+i*.073,.75,-.72,.05,.01,.05,K.zwart,.002)});
 F('fenna','inname',b=>mens(b,1.72,-.4,-.25,{...MENS.fenna,arm:'voor'}),true);V('inname',-.35,-1.1,5,1.8);
 zone('inname',b=>{const c=canvas(360,220),g=c.getContext('2d');g.fillStyle='#f4f8f5';g.fillRect(0,0,360,220);g.fillStyle=K.groen;g.fillRect(0,0,360,46);tekst(g,'GREEN PI MACHINE',180,25,27,'#0d1f15',800);tekst(g,'GPM-0427',180,100,58,K.donker,800);tekst(g,'S/N 5TK8R2Q',180,170,36,K.donker,600);pl.label=maak(b,-2.33,.75,-.62,.3,.18,c,{gloei:.4,uit:true})});

 // ----- 2. datakluis -----
 zone('kluis',b=>{// ronde kluisdeur
  const x=-2.35,y=1.25,z=-2.2;b.buis([x,y,z],[x,y,z+.12],1.08,'#4b5559',OMG.metaal,1.08,48);b.buis([x,y,z+.12],[x,y,z+.3],.93,'#8b98a5',OMG.metaal,.88,48);b.buis([x,y,z+.3],[x,y,z+.34],.55,'#5b666b',OMG.metaal,.5,40);for(let i=0;i<12;i++){const a=i*.5236;b.buis([x+Math.cos(a)*.75,y+Math.sin(a)*.75,z+.28],[x+Math.cos(a)*.75,y+Math.sin(a)*.75,z+.34],.05,'#4b5559',OMG.metaal,.045,12)}
  for(let i=0;i<5;i++){const a=i*1.2566+.3;b.buis([x,y,z+.42],[x+Math.cos(a)*.42,y+Math.sin(a)*.42,z+.42],.025,'#d9b45a',OMG.metaal,.025,10);b.bol(x+Math.cos(a)*.42,y+Math.sin(a)*.42,z+.42,.05,'#d9b45a',-1,1,0,1,12)}b.buis([x,y,z+.3],[x,y,z+.46],.09,'#d9b45a',OMG.metaal,.08,18);
  tafel(b,.45,-1.1,2.7,1.05,0,'#d8c5a8');for(const[i,X]of DISKX.entries())diskje(b,X,.74,DISKZ,i===2?'ssd':'hdd');pl.kluis=monitor(b,1.25,.74,-1.3,.95,canvas(640,384));
  // vernietiger: trechter, mes en bak
  b.blok(2.75,0,-1.65,1.05,1.05,.85,'#7a5bd0',.05);b.cil(2.75,1.05,-1.65,.2,.34,'#5b666b',0,.44,28);b.blok(2.75,.12,-1.2,.78,.42,.1,'#20252b',.02);b.blok(2.75,.66,-1.215,.5,.16,.03,K.geel,.01)});
 zone('kluis',b=>{pl.mes=maak(b,2.75,.68,-1.195,.46,.12,bordje('VERNIETIGER',{w:420,h:110,bg:K.geel,kl:K.donker}),{gloei:.3})});
 {const S=['WX41-7720','WX41-7702','SS09-3316'];S.forEach((t,i)=>{const c=canvas(256,150),g=c.getContext('2d');g.fillStyle=i===2?'#dfe9ff':'#f6f8f6';g.fillRect(0,0,256,150);tekst(g,i===2?'SSD':'HARDE SCHIJF',128,36,28,K.donker,700);tekst(g,t,128,98,42,K.donker,800);const[w,h,y]=i===2?[.088,.06,.0215]:[.118,.08,.0625];pl['disk'+i]=maakPlaat([[-w,h],[w,h],[w,-h],[-w,-h]].map(([a,k])=>W('kluis',[DISKX[i]+a,.74+y,DISKZ+.02+k])),{tex:maakTex(c),cv:c,gloei:.35})})}
 F('snippers','kluis',b=>{const R=zaad(9);for(let i=0;i<70;i++)b.op(2.75+(R()-.5)*.7,.1+R()*.14*(1-Math.abs(i%7-3)/5),-1.02+R()*.26,R()*3,b=>b.doos(0,0,0,.05+.04*R(),.012,.03+.03*R(),['#aeb6bd','#c3cad0','#1d7a46','#5b666b'][i%4]))});
 F('certificaat','kluis',b=>b.blok(.45,1.62,-2.215,.68,.9,.03,K.hout,.01));zone('kluis',b=>{const c=canvas(420,560),g=c.getContext('2d');g.fillStyle='#fbfaf3';g.fillRect(0,0,420,560);g.strokeStyle=K.groen;g.lineWidth=12;g.strokeRect(16,16,388,528);tekst(g,'CERTIFICAAT',210,90,46,K.donker,800);tekst(g,'gegevens gewist',210,140,28,K.diep,600);['WX41-7702','Overschreven','Gecontroleerd'].forEach((t,i)=>tekst(g,t,210,240+i*62,36,K.donker,600));g.fillStyle=K.groen;g.beginPath();g.arc(210,470,38,0,7);g.fill();g.strokeStyle='#fff';g.beginPath();g.moveTo(192,470);g.lineTo(206,484);g.lineTo(230,454);g.stroke();pl.cert=maak(b,.45,1.65,-2.195,.62,.84,c,{gloei:.4,uit:true})});
 F('ruud','kluis',b=>mens(b,-1.2,-.5,.3,{...MENS.ruud,arm:'voor'}),true);V('kluis',.45,-1.1,3.2,1.8);

 // ----- 3. Pi-werkplek -----
 zone('pi',b=>{reuzenPi(b);tafel(b,2.1,-1.25,2,1,0,'#d8c5a8');pl.pi=monitor(b,2.05,.74,-1.4,1,canvas(600,360));toetsen(b,2.0,.74,-.95);kleinePi(b,2.85,.74,-1.1,.3);stoel(b,2.05,-.25,Math.PI,K.groen);plant(b,-3.05,-1.85,1.05)});
 {const c='#15181b',snoer=(b,P,kl=c,r=.03)=>{for(let i=1;i<P.length;i++)b.buis(P[i-1],P[i],r,kl,0,r,8)};
  F('pl_sd','pi',b=>{const q=POORTEN.sd;b.blok(q[0]-.09,q[1]-.15,q[2]-.1,.34,.3,.03,'#20252b',.01);b.blok(q[0]-.16,q[1]-.1,q[2]-.08,.14,.2,.008,'#e9eef3',.003)});
  F('pl_hdmi','pi',b=>{const q=POORTEN.hdmi;b.blok(q[0],q[1]-.3,q[2],.19,.28,.12,c,.02);snoer(b,[[q[0],q[1]-.28,q[2]],[q[0]+.1,.1,q[2]+.25],[1.2,.04,-1],[1.9,.04,-1.6],[2,.9,-1.55]])});
  F('pl_usb','pi',b=>{const q=POORTEN.usb;for(const[k,kl]of[[.24,'#d8dfda'],[-.25,'#d8dfda']]){b.blok(q[0]+.28,q[1]+k-.13,q[2],.34,.26,.12,kl,.02);snoer(b,[[q[0]+.43,q[1]+k,q[2]],[q[0]+.7,q[1]+k-.3,q[2]+.1],[1.5,.78,-1]],'#c3cad0',.022)}});
  F('pl_stroom','pi',b=>{const q=POORTEN.stroom;b.blok(q[0],q[1]-.3,q[2],.22,.28,.12,'#f2f5f3',.03);snoer(b,[[q[0],q[1]-.28,q[2]],[q[0]-.15,.05,q[2]+.25],[-2.9,.04,-1.2]],'#e9eef3')});
  F('pi_led','pi',b=>{const q=PI(4,46,.05);b.bol(q[0],q[1],q[2],.035,'#ff4a3a',3,1,0,1,10);const k=PI(4,42,.05);b.bol(k[0],k[1],k[2],.035,'#7dff6a',3,1,0,1,10)},false,1)}
 F('yara','pi',b=>mens(b,.85,-.55,-.15,{...MENS.yara,arm:'voor'}),true);V('pi',2.1,-1.2,2.6,1.7);V('pi',-.75,-1.8,2.6,1.1);

 // ----- 5. wolkenkamer -----
 zone('wolk',b=>{tafel(b,-1.5,-1.15,2.5,1,0,'#d8c5a8');pl.wolk=monitor(b,-1.5,.74,-1.3,1.1,canvas(640,384));toetsen(b,-1.55,.74,-.82);stoel(b,-1.5,-.15,Math.PI,K.groen);
  // kleine server met lampjes
  b.blok(.75,0,-1.8,.8,1.5,.7,'#20262d',.03);for(let k=0;k<5;k++){b.blok(.75,.18+k*.25,-1.44,.7,.2,.03,'#0f1317',.006);for(let j=0;j<6;j++)b.bol(.5+j*.07,.28+k*.25,-1.42,.014,(j+k)%3?'#7dffa8':'#5fb4ff',2.2,1,0,1,6)}
  // mappenkast
  b.blok(2.5,0,-1.85,1.6,1.95,.55,K.hout,.02);for(let i=0;i<3;i++)b.blok(2.5,.1+i*.6,-1.57,1.46,.54,.04,['#a6ebc7','#ffd9a0','#bcd8ff'][2-i],.015);
  // wolk aan het plafond, met lichtlijnen
  for(const[x,y,z,r]of[[.75,2.3,-1.5,.26],[.5,2.22,-1.45,.2],[1.03,2.22,-1.5,.21],[.62,2.4,-1.55,.18],[.92,2.38,-1.55,.2]])b.ei(x,y,z,r*1.15,r*.85,r,'#f4f8ff',.12,20);b.buis([.75,2.1,-1.5],[.75,1.5,-1.6],.015,'#7fd0ff',1.8,.015,6);b.buis([.45,2.2,-1.4],[-1.2,1.55,-1.3],.012,'#7fd0ff',1.8,.012,6);b.buis([1.1,2.2,-1.45],[2,1.95,-1.7],.012,'#7fd0ff',1.8,.012,6)});
 zone('wolk',b=>{for(let i=0;i<3;i++)pl['map'+i]=maak(b,2.5,.14+(2-i)*.6,-1.54,1.38,.46,canvas(460,154),{gloei:.35})});
 F('sem','wolk',b=>mens(b,.12,-.5,.1,{...MENS.sem,arm:'voor'}),true);V('wolk',-1.5,-1.1,3,1.7);

 // ----- 4. sensorlab: een grote schakeling en een plantenbak met sensor en pomp -----
 zone('lab',b=>{b.blok(-1.5,.85,-2.13,2.9,1.62,.1,'#f4f1e6',.03);for(let i=0;i<22;i++)for(let j=0;j<11;j++)b.doos(-2.82+i*.126,.97+j*.136,-2.077,.022,.022,.006,'#b9b6a8');
  for(const[y,t]of[[1.9,0],[1.06,1]]){b.blok(-2.62,y-.1,-2.04,.4,.2,.1,t?'#20252b':'#1d7a46',.02);b.buis([-2.44,y,-1.99],[-2.38,y,-1.99],.03,'#e3c05c',OMG.metaal,.03,10)}
  // weerstand met kleurringen (330 ohm)
  b.buis([-1.95,1.9,-1.98],[-1.2,1.9,-1.98],.012,'#c3cad0',OMG.metaal,.012,8);b.buis([-1.78,1.9,-1.98],[-1.38,1.9,-1.98],.075,'#d9b48c',-1,.075,20);for(const[x,kl]of[[-1.7,'#e07b39'],[-1.62,'#e07b39'],[-1.54,'#7a4a2a'],[-1.44,'#d9b45a']])b.buis([x-.015,1.9,-1.98],[x+.015,1.9,-1.98],.078,kl,-1,.078,20);
  // pootjes van de led
  b.buis([LED.lang[0]+.05,1.86,-1.98],LED.lang,.016,'#c3cad0',OMG.metaal,.016,8);b.buis([LED.kort[0]-.05,1.86,-1.98],LED.kort,.016,'#c3cad0',OMG.metaal,.016,8);
  // tafel met plantenbak, sensor, pomp en scherm
  tafel(b,1.95,-1.2,2.3,1,0,'#d8c5a8');b.blok(1.45,.74,-1.15,1,.3,.5,K.hout,.02);b.blok(1.45,1.0,-1.15,.92,.05,.42,'#3a2a20',.01);b.blok(1.14,.98,-.99,.05,.32,.02,'#1d7a46',.006);b.buis([1.14,1.28,-.99],[1.14,1.05,-.72],.01,K.zwart,0,.01,6);b.buis([1.14,1.05,-.72],[1.9,.77,-.75],.01,K.zwart,0,.01,6);
  b.blok(1.98,.74,-.78,.16,.02,.13,'#2b333b',.006);for(let i=0;i<5;i++)for(let j=0;j<5;j++)b.doos(1.95+i*.016,.76,-.81+j*.016,.008,.004,.008,(i+j)%2?'#ff5a4a':'#5a2622',(i+j)%2?2:0);
  b.cil(2.1,.74,-1.45,.09,.2,'#2f80ed',0,.09,20);b.buis([2.1,.95,-1.45],[1.75,1.5,-1.35],.018,'#7fd0ff',-1,.018,8);b.buis([1.75,1.5,-1.35],[1.55,1.42,-1.2],.018,'#7fd0ff',-1,.018,8);pl.lab=monitor(b,2.65,.74,-1.3,.75,canvas(560,336))});
 zone('lab',b=>{pl.gpio=maak(b,-2.62,2.02,-2.03,.42,.13,bordje('GPIO 17',{w:320,h:100,bg:'#f4f1e6',kl:K.donker}),{gloei:.3});pl.gnd=maak(b,-2.62,1.18,-2.03,.42,.13,bordje('GND',{w:320,h:100,bg:'#f4f1e6',kl:K.donker}),{gloei:.3});pl.ohm=maak(b,-1.58,2.03,-2.03,.5,.13,bordje('330 ohm',{w:380,h:100,bg:'#f4f1e6',kl:K.donker}),{gloei:.3})});
 {const z=-1.97,D=(b,P,kl)=>{for(let i=1;i<P.length;i++){b.buis(P[i-1],P[i],.022,kl,0,.022,8);b.bol(...P[i],.024,kl,0,1,0,1,8)}};
  F('draad0','lab',b=>D(b,[[-2.38,1.9,z],[-1.95,1.9,z]],'#d6322a'));F('draad1','lab',b=>D(b,[[-1.2,1.9,z],[-1.05,1.9,z],[-1.05,1.3,z],LED.lang],'#d6322a'));F('draad2','lab',b=>D(b,[LED.kort,[-.42,1.45,z],[-.42,1.06,z],[-2.38,1.06,z]],'#20252b'));
  const led=(b,aan)=>{const[x,y,q]=LED.bol;b.cil(x,y-.2,q,.17,.05,aan?'#8dff6a':'#3d8f4b',aan?1.5:-1,.17,26);b.cil(x,y-.15,q,.145,.14,aan?'#a4ff7d':'#4fae5c',aan?2.2:-1,.145,26);b.bol(x,y-.01,q,.145,aan?'#c4ffa0':'#4fae5c',aan?2.6:-1,1,0,.5,24)};F('led_uit','lab',b=>led(b,0),true);F('led_aan','lab',b=>{led(b,1);for(let i=0;i<8;i++){const a=i*.7854,[x,y,q]=LED.bol;b.buis([x+Math.cos(a)*.22,y+Math.sin(a)*.22,q],[x+Math.cos(a)*.3,y+Math.sin(a)*.3,q],.01,'#d6ffb0',2.5,.006,6)}},false,1);
  F('druppels','lab',b=>{for(let i=0;i<5;i++)b.ei(1.55-.01*i,1.36-i*.07,-1.2,.014,.022,.014,'#8fd6ff',.6,8)});
  const q=W('lab',[1.5,1.04,-1.2]);groei('labplant',q,k=>{for(const[x,z,s]of[[-.18,0,1],[.1,.04,1.3],[.3,-.05,.9]]){k.buis([x,0,z],[x+.02,.42*s,z],.013,'#4b7a42',OMG.blad,.008,6);for(let i=0;i<10;i++){const a=i*2.4;blad(k,[x+.01,(.06+i*.04)*s,z],[Math.cos(a),.75+i*.06,Math.sin(a)],(.27-.012*i)*s,.11*s,hex(i%2?'#4f9150':'#5b9c55'),.55)}k.bol(x+.02,.47*s,z,.045*s,'#e8508a',-1,1,0,1,12)}})}
 F('lotte','lab',b=>mens(b,.35,-.5,-.1,{...MENS.lotte,arm:'voor'}),true);V('lab',1.95,-1.15,2.8,1.7);

 // ----- 6. de kas -----
 const KW=5.4,KH=2.75,KN=4.7,KD=4;
 zone('kas',b=>{const p='#e6eeea',B=(a,c,r=.045)=>b.buis(a,c,r,p,OMG.metaal,r,8);b.doos(0,0,0,KW*2,.04,KD*2,'#98a1aa');for(const s of[-1,1]){b.doos(s*KW,0,0,.2,.55,KD*2+.2,'#b5654a')}b.doos(0,0,-KD,KW*2+.2,.55,.2,'#b5654a');for(const s of[-1,1])b.doos(s*3.75,0,KD,3.4,.55,.2,'#b5654a');
  for(let i=0;i<=5;i++){const z=-KD+i*KD*.4;for(const s of[-1,1]){B([s*KW,.55,z],[s*KW,KH,z]);B([s*KW,KH,z],[0,KN,z]);}}
  for(const s of[-1,1]){B([s*KW,KH,-KD],[s*KW,KH,KD],.06);B([s*KW,1.65,-KD],[s*KW,1.65,KD],.03);B([s*KW*.5,(KH+KN)/2,-KD],[s*KW*.5,(KH+KN)/2,KD],.03)}B([0,KN,-KD],[0,KN,KD],.07);
  for(const z of[-KD,KD])for(const x of[-3.7,-2,2,3.7])B([x,.55,z],[x,KN-(KN-KH)*Math.abs(x)/KW,z]);for(const z of[-KD,KD])B([-KW,KH,z],[KW,KH,z],.05);for(const s of[-1,1])B([s*2,0,KD],[s*2,.6,KD],.06);
  // plantenbakken
  for(const s of[-1,1]){b.blok(s*4.55,.04,-.2,1.1,.5,6.6,K.hout,.03);b.blok(s*4.55,.5,-.2,1,.06,6.5,'#3a2a20',.01)}b.blok(0,.04,-3.45,4,.5,.75,K.hout,.03);b.blok(0,.5,-3.45,3.9,.06,.66,'#3a2a20',.01);
  // watertank, netwerkkast en balie
  b.cil(APS.tank[0],.0,-3.05,.55,2.0,'#8b98a5',0,.55,40);for(const y of[.4,1,1.6])b.cil(APS.tank[0],y,-3.05,.57,.05,'#5b666b',0,.57,40);
  b.blok(2.55,.0,-3.2,.85,2,.55,'#4b5559',.03,OMG.metaal);b.blok(2.55,.1,-2.92,.72,1.8,.03,'#5b666b',.01,OMG.metaal);b.blok(2.25,1,-2.9,.03,.2,.03,K.zwart,.008);
  tafel(b,-1.55,-1.2,2.6,1,0,'#d8c5a8');pl.kasscherm=monitor(b,-1.95,.78,-1.35,1,canvas(600,360));toetsen(b,-1.95,.78,-.88);kleinePi(b,-2.65,.78,-1.05,.4);laptop(b,-.8,.78,-1.15,-.25,null,{w:.5});stoel(b,-1.9,-.25,Math.PI,K.groen);
  // hangende lampen
  for(const z of[-2,1.2])for(const s of[-1,1]){b.buis([s*2.3,3.9,z],[s*2.3,3.05,z],.01,K.zwart,0,.01,5);b.cil(s*2.3,2.9,z,.2,.16,K.groen,0,.06,24);b.bol(s*2.3,2.9,z,.08,'#fff1cf',2,1,0,1,12)}});
 zone('kas',b=>{pl.netkast=maak(b,2.55,1.55,-2.9,.6,.18,bordje('NETWERK',{w:400,h:120,bg:K.geel,kl:K.donker}),{gloei:.4});for(const s of[-1,1])b.buis([s*3.4,2.7,KD+.05],[s*3.4,5.4,KD+.05],.05,K.houtd,0,.05,8);b.blok(0,3.75,KD+.12,7.9,1.95,.14,K.houtd,.03);pl.stand=maak(b,0,3.8,KD+.2,7.75,1.85,canvas(1490,350),{gloei:.85})});
 // glas: een dunne laag die als laatste wordt getekend
 {const c=canvas(256,256),g=c.getContext('2d');g.fillStyle='rgba(205,240,232,.13)';g.fillRect(0,0,256,256);g.strokeStyle='rgba(255,255,255,.13)';for(const[x,w]of[[40,26],[90,8],[190,34]]){g.lineWidth=w;g.beginPath();g.moveTo(x,270);g.lineTo(x+110,-10);g.stroke()}const t=maakTex(c),G=(...h)=>glas.push(maakPlaat(h.map(q=>W('kas',q)),{tex:t,gloei:.55,knip:.004}));
  for(const s of[-1,1]){for(const[z0,z1]of[[-KD,0],[0,KD]]){G([s*KW,.55,z0],[s*KW,.55,z1],[s*KW,KH,z1],[s*KW,KH,z0]);G([s*KW,KH,z0],[s*KW,KH,z1],[0,KN,z1],[0,KN,z0])}G([s*2,.55,KD],[s*KW,.55,KD],[s*KW,KH,KD],[s*2,KH,KD])}G([-KW,.55,-KD],[KW,.55,-KD],[KW,KH,-KD],[-KW,KH,-KD])}
 // zes vakken met planten: bij elke plek die klaar is, groeit er een vak
 const gewas=(k,s,kl)=>{const R=zaad(s*77+5);for(const z of[-.6,0,.6])k.op((R()-.5)*.2,0,z,R()*3,k=>{const h=.75+.25*R();k.buis([0,0,0],[.03,h,.02],.016,'#4b7a42',OMG.blad,.008,6);for(let i=0;i<9;i++){const a=i*2.4,y=.12+i*.09*h;blad(k,[0,y,0],[Math.cos(a),.55,Math.sin(a)],.36-.014*i,.15,hex(i%2?'#4f9150':'#5f9a55'),.5,4)}for(let i=0;i<4;i++){const a=i*1.7+R();k.bol(Math.cos(a)*.13,.35+i*.14*h,Math.sin(a)*.13,.05,kl,-1,1,0,1,12)}})};
 [[-4.55,-2.3],[-4.55,-.2],[-4.55,1.9],[4.55,-2.3],[4.55,-.2],[4.55,1.9]].forEach(([x,z],i)=>groei('vak_'+VOLG[i],W('kas',[x,.55,z]),k=>gewas(k,i+1,['#e0452f','#7a3fa0','#f2a71b','#e0452f','#ffd166','#e07b39'][i])));
 zone('kas',b=>{for(let i=0;i<5;i++)plant(b,-1.6+i*.8,-3.45,.75,.4)});
 {const ap=(b,[x,y,z])=>{b.cil(x,y,z,.2,.05,'#f4f8f5',0,.22,30);b.bol(x,y-.005,z,.03,'#5fb4ff',3,1,0,1,10)},kring=(b,[x,y,z])=>{for(const r of[.45,.75,1.05])for(let i=0;i<30;i++){const P=k=>[x+Math.cos(k/30*6.2832)*r,y-.1,z+Math.sin(k/30*6.2832)*r];b.buis(P(i),P(i+1),.01,'#7fd0ff',1.6,.01,5)}};
  F('ap','kas',b=>{ap(b,APS.nok);b.buis([0,3.35,-.4],[0,4.6,-.4],.02,'#c3cad0',0,.02,6)});F('golven','kas',b=>kring(b,APS.nok),false,1);
  F('kabels','kas',b=>{const c=['#2f80ed','#ffd166'];for(const[i,P]of[[[2.55,1.1,-2.9],[2.2,.06,-2.5],[-.1,.06,-1.9],[-.75,.7,-1.5]],[[2.45,1.1,-2.9],[2.1,.1,-2.4],[-.2,.1,-1.75],[-2.6,.8,-1.2]]].entries())for(let k=1;k<P.length;k++)b.buis(P[k-1],P[k],.02,c[i],0,.02,7);for(let i=0;i<5;i++)b.bol(2.4+i*.07,1.35,-2.9,.018,'#7dffa8',2.5,1,0,1,8)})}
 F('gijs','kas',b=>mens(b,.55,-.9,-.05,{...MENS.gijs}),true);V('kas',-1.5,-1.1,3.1,1.7);
 // ----- de opening: bezoekers en vlaggetjes -----
 const G=(n,x,z,r)=>{const k=new Bouw();mens(k,x,z,r,MENS[n]);fig[n]={mesh:maakMesh(k),x:0,y:0,z:0,r:0,zicht:false,eigen:0}};G('g1',-3.6,-6.4,2.6);G('g2',-5,-4.9,2.3);G('g3',3.9,-6.2,-2.6);G('g4',5.3,-4.6,-2.2);
 {const k=new Bouw(),kl=['#e8508a','#ffd166','#26c373','#2f80ed','#e07b39'];for(const[A,B]of[[[-11.8,3.9,-7.8],[-8,3.9,11.5]],[[11.8,3.9,-7.8],[8,3.9,11.5]],[[-8,3.9,11.5],[8,3.9,11.5]],[[-11.8,3.9,-7.8],[-3.8,5,-10.9]],[[11.8,3.9,-7.8],[3.8,5,-10.9]]]){const n=18,P=i=>{const u=i/n,q=mix3(A,B,u);q[1]-=Math.sin(u*Math.PI)*.8;return q};for(let i=0;i<n;i++){const a=P(i),c=P(i+1),m=mul(add(a,c),.5);k.buis(a,c,.012,'#f4f8f5',0,.012,5);const x=hex(kl[i%5]),p=mix3(a,c,.15),q=mix3(a,c,.85),t=add(m,[0,-.42,0]);k.vlak(p,q,t,t,x,.15);k.vlak(q,p,t,t,x,.15)}}fig.vlaggen={mesh:maakMesh(k),x:0,y:0,z:0,r:0,zicht:false,eigen:1}}

 fig.buiten={mesh:maakMesh(m),x:0,y:0,z:0,r:0,zicht:true,eigen:.55};vl.push(...glas);
 const S=DEC.plein={mesh:maakMesh(b),midden:[0,0,-3],straal:25,platen:pl,vlekken:vl,fig,zones:Array(28).fill(0),mist:.0045,dag:1,robots:[]};
 // camerastanden per plek (in plek-maten) en de staanplaatsen van de gidsen
 const O=[[0,2.05,4.4],[0,1.15,-1]],Z={
  inname:{plek:[[2.9,1],[-2.9,.9]],zicht:{overzicht:O,klant:[[.8,1.65,1.7],[1.66,1.38,-.4]],tafel:[[-.35,1.85,1.3],[-.35,.9,-1.1]],scherm:[[-1.7,1.35,.15],[-1.75,.92,-1.1]]}},
  kluis:{plek:[[2.9,1],[-2.9,.9]],zicht:{overzicht:O,klant:[[-.2,1.65,1.5],[-1.15,1.38,-.5]],schijven:[[.12,1.72,.05],[.12,.76,-.84]],scherm:[[1.2,1.4,.3],[1.25,1.25,-1.3]],machine:[[2.2,1.6,1.1],[2.7,.75,-1.5]],cert:[[.5,1.8,.2],[.45,2.0,-2.2]]}},
  pi:{plek:[[2.9,1],[-2.9,.9]],zicht:{overzicht:O,klant:[[.1,1.65,1.5],[.85,1.36,-.5]],poorten:[[-.75,1.55,1.35],[-.75,1.5,-1.9]],scherm:[[2.05,1.4,.2],[2.05,1.26,-1.4]]}},
  wolk:{plek:[[2.9,1],[-2.9,.9]],zicht:{overzicht:O,klant:[[.75,1.65,1.6],[.16,1.4,-.5]],scherm:[[-1.5,1.4,.35],[-1.5,1.28,-1.3]],mappen:[[2.4,1.45,1.1],[2.5,1.05,-1.6]],server:[[.6,1.7,1.5],[.75,1.45,-1.7]]}},
  lab:{plek:[[2.9,1],[-2.9,.9]],zicht:{overzicht:O,klant:[[-.3,1.65,1.5],[.35,1.38,-.5]],bord:[[-1.5,1.6,.9],[-1.5,1.55,-2.1]],led:[[-.75,1.65,-.5],[-.75,1.68,-2]],plant:[[1.7,1.6,.5],[1.75,1.1,-1.2]],scherm:[[2.6,1.35,0],[2.65,1.2,-1.3]]}},
  kas:{plek:[[2.6,.9],[-3.1,1.1]],zicht:{overzicht:[[0,2.25,4.6],[0,1.35,-1.5]],klant:[[-.2,1.65,1.1],[.5,1.4,-.9]],plekken:[[.6,1.9,3.6],[-.2,1.95,-2]],scherm:[[-1.9,1.4,.25],[-1.95,1.28,-1.35]],kast:[[1.9,1.6,-.6],[2.5,1.2,-3]]}}};
 DEC.slot=Object.assign(Object.create(S),{plek:[[2.1,-4.4],[-2.1,-4.4]],zicht:{overzicht:[[4.6,4.6,11.5],[0,1.7,-9]]}});
 for(const[id,q]of Object.entries(Z))DEC[id]=Object.assign(Object.create(S),{plek:q.plek.map(([x,k])=>{const q=W(id,[x,0,k]);return[q[0],q[2]]}),zicht:Object.fromEntries(Object.entries(q.zicht).map(([n,[o,p]])=>[n,[W(id,o),W(id,p)]]))})}

// ---------- alles wat beweegt ----------
let ledRitme=null,ledKlok=0,draaiTijd=0;
// seconden aan en uit; null = uit, [1,0] = altijd aan
function zetLed(r){ledRitme=r;ledKlok=0;const f=DEC.plein?.fig;if(f){f.led_aan.zicht=!!r;f.led_uit.zicht=!r}}
const groeiDoel={};
function beweeg(dt){const f=DEC.plein.fig;if(!rustig)draaiTijd+=dt;const t=draaiTijd;
 BAND.forEach((q,i)=>{const a=t*.11+i/BAND.length*6.2832;q.x=NOK[0]+Math.cos(a)*3.02;q.z=NOK[2]+Math.sin(a)*3.02;q.r=-a});
 f.wiek.m=keer(M.T(-33,14.65,-29.8),M.RZ(t*.8));
 for(const[n,q]of Object.entries(f))if(q.pos){const d=groeiDoel[n]??.3,v=q.groei;q.groei=rustig||!v?d:v+clamp(d-v,-dt*2,dt*.35);const g=q.groei*(1+(rustig?0:Math.sin(t*1.3+q.pos[0])*.012));q.m=keer(M.T(...q.pos),M.RZ(rustig?0:Math.sin(t*.9+q.pos[2])*.015),M.S(g,g,g))}
 if(ledRitme){ledKlok+=dt;const[a,u]=ledRitme,aan=rustig||!u||ledKlok%(a+u)<a;f.led_aan.zicht=aan;f.led_uit.zicht=!aan}}
// de opening van de tuin
function feest(){const S=DEC.plein;if(!S)return;for(const n of['g1','g2','g3','g4','vlaggen','gijs'])S.fig[n].zicht=true;if(!rustig&&!plat)snip={t:tijd+.8,p:[0,2.5,-7]}}

// wat staat er, passend bij wat de student al heeft gedaan (bezig = de plek waar je nu bent)
function inrichten(st,bezig){const S=DEC.plein;if(!S)return;const f=S.fig,P=S.platen,af=id=>!!st.klaar[id]&&bezig!==id;
 for(const id of VOLG){groeiDoel['bloem_'+id]=groeiDoel['vak_'+id]=st.klaar[id]?1:.28}groeiDoel.labplant=af('lab')?1:.6;
 const a=af('inname');f.ssd.zicht=false;f.hdd.zicht=a;P.label.uit=!a;innameBeeld(a?'klaar':'');
 const k=af('kluis');f.snippers.zicht=f.certificaat.zicht=k;P.cert.uit=!k;kluisBeeld(k?'leeg':'rust',k?'WX41-7702 is leeg':'');
 const p=af('pi');for(const n of['pl_sd','pl_hdmi','pl_usb','pl_stroom','pi_led'])f[n].zicht=p;piBeeld(p?'klaar':'uit');
 const w=af('wolk');wolkBeeld(w?'Tuinmap':'leeg',['Tuinplanning','Ledenlijst','Foto’s']);slotjes(w?['bestuur en vrijwilligers','alleen bestuur','iedereen mag kijken']:['geen rechten','geen rechten','geen rechten']);
 const l=af('lab');for(const n of['draad0','draad1','draad2'])f[n].zicht=l;f.druppels.zicht=false;zetLed(l?[2,1]:null);labBeeld(l?'klaar':'uit');
 const n=af('kas');f.ap.zicht=f.golven.zicht=f.kabels.zicht=n;kasBeeld(n?'klaar':'uit');
 for(const g of['g1','g2','g3','g4','vlaggen'])f[g].zicht=!!st.af&&bezig!=='kas';f.gijs.zicht=true}
