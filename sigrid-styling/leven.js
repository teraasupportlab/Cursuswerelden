'use strict';
// Als alles klaar is, gaat de studio open: klanten lopen rond en medewerkers zijn aan het werk.
// Iedereen bestaat uit losse delen (romp, hoofd, armen, benen) die elk beeld een eigen stand krijgen.
let feest=false; // tijdens het slotwoord van Sigrid zwaaien Noor en Milan nog
const isOpen=()=>VOLG.every(k=>st.klaar[k]),druk=()=>isOpen()&&!feest;
const MENSEN=[];

const UITERLIJK={
 sigrid:{shirt:'#2b1a14',haar:'#c9803f',lang:1,sjaal:K.oranje},noor:{shirt:'#2f7f7b',haar:'#1d1512',huid:'#a86f47',lang:1},milan:{shirt:'#f2c14e',haar:'#6b4a2f',bril:1},
 adviseur:{shirt:'#5b4b8a',haar:'#2a1c16',huid:'#8a5a3a',broek:'#23282b'},klant:{shirt:'#d6457a',haar:'#bdb6ac',bril:1,lang:1},monteur:{shirt:'#3fa66b',haar:'#171310',huid:'#b98052'},tester:{shirt:'#3a7fd0',haar:'#c79a4f'},
 k1:{shirt:'#d6457a',haar:'#4a2c1a',lang:1,broek:'#3a3f55',tas:K.oranje},k2:{shirt:'#3a3f55',haar:'#c79a4f',broek:'#7d5a3c'},k3:{shirt:'#ffffff',haar:'#171310',huid:'#8a5a3a',lang:1,broek:'#5b4b8a',tas:'#ffffff'},k4:{shirt:'#8fa9b5',haar:'#bdb6ac',bril:1,broek:'#2b2f33'},k5:{shirt:'#f8cbaf',haar:'#b8480f',lang:1,broek:'#2f3d52',tas:'#f2c14e'}};
// klanten: rondje langs plekken. [plek, x, z, wachttijd, kijkt naar x, z] in plek-maten; zonder plek zijn het studio-maten
const deur=x=>[[null,x,11.6],[null,x,15.4,4],[null,x,11.6]];
const ROUTES={
 k1:[['ontvangst',-.55,.35,8,0,-1.4],['ontvangst',-2.1,.9],['ontvangst',-2.7,-.95,9,-2.7,-1.75],['ontvangst',-1.8,1.6],...deur(-.9)],
 k2:[['advies',2.3,1.6],['advies',2.6,.1,8,3.2,-.9],['advies',1.6,2.4],['werkbank',.6,1.5,9,.6,-1],...deur(-.45)],
 k3:[['stroom',-1.6,1.6],['stroom',-2.5,-.1,8,-3.2,-1.1],['stroom',-.6,2.6],['installatie',-1.2,2.2],['installatie',-2.6,.35,7,-3.3,-.9],['installatie',-1,2.6],...deur(0)],
 k4:[['oplevering',2,1.8],['oplevering',2.85,.35,9,3,-.7],['oplevering',1.2,2.4],['ontvangst',.7,1.4],['ontvangst',.65,.35,7,0,-1.4],['ontvangst',.7,2.2],...deur(.45)],
 k5:[['installatie',.2,1.7,7,0,-1.3],['werkbank',1.8,3],['advies',-1.6,1.8],['advies',-2.4,-.7,8,-2.5,-1.85],['advies',-1.2,2.4],['oplevering',-.3,1.6,7,-.4,-1.1],...deur(.9)]};
// medewerkers op een vaste plaats: [plek, x, z, draai, wat ze doen]
const WERKERS={sigrid:['ontvangst',0,-1.4,0,'praat'],noor:['oplevering',-1.75,-.37,Math.PI,'typ'],milan:['oplevering',1,-.37,Math.PI,'typ'],
 klant:['advies',0,-1.5,0,'luister'],adviseur:['advies',1.3,-.75,-2.05,'praat'],monteur:['werkbank',.95,-1.5,0,'sleutel'],tester:['installatie',1.85,-.24,Math.PI,'typ']};

function bouwMens(naam,o,zit,armVoor){
 const huid=o.huid||'#e2b08c',haar=o.haar,broek=o.broek||'#2f3d52',y=zit?.46:.84,deel=(n,f)=>{const b=new Bouw();f(b);return DEC.plein.fig[`mens_${naam}_${n}`]={mesh:maakMesh(b),x:0,y:0,z:0,zicht:false,m:M.I()}};
 const d={romp:deel('romp',b=>{b.cil(0,y-.02,0,.17,.5,o.shirt,0,.215,14);b.bol(0,y+.48,0,.215,o.shirt,0,.45,0,.5);b.cil(0,y+.54,0,.055,.12,huid,0,.055,10);if(o.sjaal)b.cil(0,y+.5,0,.15,.09,o.sjaal,0,.11,14);
   if(zit)for(const s of[-1,1]){b.staaf([s*.1,.52,0],[s*.11,.52,.42],.15,broek);b.staaf([s*.11,.5,.42],[s*.11,.05,.44],.12,broek);b.doos(s*.11,0,.5,.12,.08,.26,'#e8e8e8')}}),
  hoofd:deel('hoofd',b=>{b.bol(0,.19,0,.16,huid,0,1.12);b.bol(0,.22,-.018,.178,haar,0,1.12,0,.5);b.bol(0,.18,-.05,.165,haar,0,1.1,.3,o.lang?1:.72);if(o.lang)b.doos(0,-.12,-.12,.28,.3,.09,haar);for(const s of[-1,1]){b.bol(s*.056,.2,.15,.018,'#1c1c1c',0,1,0,1,6);if(o.bril)b.doos(s*.06,.175,.163,.085,.05,.012,'#222222')}})};
 for(const s of[-1,1]){const E=armVoor?[s*.04,-.24,.1]:[s*.05,-.26,.03],H=armVoor?[-s*.08,-.24,.4]:[s*.03,-.5,.1];
  d['arm'+s]=deel('arm'+s,b=>{b.staaf([0,0,0],E,.1,o.shirt);b.staaf(E,H,.075,huid);b.bol(...H,.055,huid,0,1,0,1,8);if(o.tas&&s===1){b.staaf([H[0]-.08,H[1]-.2,H[2]],[H[0],H[1],H[2]],.014,K.donker);b.staaf([H[0]+.08,H[1]-.2,H[2]],[H[0],H[1],H[2]],.014,K.donker);b.doos(H[0],H[1]-.47,H[2],.1,.28,.25,o.tas);b.doos(H[0]+.052,H[1]-.38,H[2],.004,.08,.16,o.tas==='#ffffff'?K.oranje:'#ffffff')}});
  if(!zit)d['been'+s]=deel('been'+s,b=>{b.cil(0,-.78,0,.075,.82,broek,0,.09,10);b.doos(0,-.84,.05,.12,.08,.28,'#e8e8e8')})}
 const v=vlek(0,0,.95);v.uit=true;DEC.plein.vlekken.push(v);return{naam,d,y,zit,v,fase:MENSEN.length*1.7}}

function bouwLeven(){
 for(const[n,[id,x,z,r,doet]]of Object.entries(WERKERS)){const m=bouwMens(n,UITERLIJK[n],doet==='typ'||doet==='luister',true),p=W(id,[x,0,z]);MENSEN.push(Object.assign(m,{x:p[0],z:p[2],r:PLEKKEN[id].r+r,doet}))}
 Object.entries(ROUTES).forEach(([n,r],i)=>{const m=bouwMens(n,UITERLIJK[n],false,false),P=(id,x,z)=>{if(!id)return[x,z];const q=W(id,[x,0,z]);return[q[0],q[2]]};
  m.route=r.map(([id,x,z,w,kx,kz])=>({p:P(id,x,z),wacht:w||0,kijk:kx==null?null:P(id,kx,kz)}));
  // iedereen begint bij een plek waar iets te zien is, zodat de studio meteen gevuld is
  const stops=m.route.map((s,j)=>s.kijk?j:-1).filter(j=>j>=0);m.stap=stops[i%stops.length];const s=m.route[m.stap];m.px=s.p[0];m.pz=s.p[1];m.rust=1.5+i*1.6;m.r=Math.atan2(s.kijk[0]-m.px,s.kijk[1]-m.pz);m.gang=0;m.rx=0;m.rz=1;m.wx=m.wz=0;m.x=m.px;m.z=m.pz;m.tempo=.95+i*.06;MENSEN.push(m)})}

const zij=m=>[m.rz,-m.rx];
// opzij stappen voor wie in de weg staat: de bezoeker, de gidsen en andere klanten
function wijk(m){const S=zij(m);let w=0;const o=[[kijk.oog[0],kijk.oog[2],1.9],...Object.values(ROBOTS).map(r=>[r.x,r.z,1.05]),...MENSEN.filter(q=>q.route&&q!==m).map(q=>[q.px,q.pz,.95])];
 for(const[x,z,R]of o){const dx=x-m.px,dz=z-m.pz,langs=dx*m.rx+dz*m.rz;if(Math.abs(langs)>R*2.4)continue;const opzij=dx*S[0]+dz*S[1],nodig=R*(.5+.5*Math.cos(langs/(R*2.4)*Math.PI));if(Math.abs(opzij)<nodig){const k=(opzij>=0?-1:1)*(nodig-Math.abs(opzij));if(Math.abs(k)>Math.abs(w))w=k}}
 return clamp(w,-1.9,1.9)}

function leven(dt){
 const aan=druk();if(!MENSEN.length)return;if(aan!==leven.aan){leven.aan=aan;for(const m of MENSEN){m.v.uit=!aan;for(const f of Object.values(m.d))f.zicht=aan}}if(!aan){for(const s of[-1,1])DEC.plein.fig['deur'+s].x=0;leven.deur=0;return}
 // de schuifdeur gaat open voor wie eraan komt
 const f=DEC.plein.fig,open=!rustig&&MENSEN.some(m=>m.route&&m.z>11.9&&m.z<14.9);leven.deur=clamp((leven.deur||0)+(open?dt:-dt)*1.6);for(const s of[-1,1])f['deur'+s].x=-s*1.25*ease(leven.deur);
 const zacht=k=>1-Math.exp(-dt*k),T=rustig?0:tijd;
 for(const m of MENSEN){let zwaai=0,hoofdY=0,hoofdX=0,a1=0,a2=0,hup=0,x=m.x,z=m.z;const t=T+m.fase;
  if(m.route){
   const s=m.route[m.stap];let loopt=false,doel=m.r;
   if(!rustig){if(m.rust>0){m.rust-=dt;if(m.rust<=0)m.stap=(m.stap+1)%m.route.length}
    else{const dx=s.p[0]-m.px,dz=s.p[1]-m.pz,l=Math.hypot(dx,dz),v=m.tempo*dt;if(l<=v){m.px=s.p[0];m.pz=s.p[1];if(s.wacht)m.rust=s.wacht;else m.stap=(m.stap+1)%m.route.length}else{m.px+=dx/l*v;m.pz+=dz/l*v}if(l>.001){const k=zacht(5);m.rx=mix(m.rx,dx/l,k);m.rz=mix(m.rz,dz/l,k);const n=Math.hypot(m.rx,m.rz)||1;m.rx/=n;m.rz/=n}loopt=true}}
   {const S=zij(m),w=wijk(m);let ex=S[0]*w,ez=S[1]*w;
    // blijf ook van elkaar af als je dezelfde kant op loopt
    for(const q of MENSEN)if(q.route&&q!==m&&q.x!=null){const dx=m.x-q.x,dz=m.z-q.z,l=Math.hypot(dx,dz)||.01;if(l<1){ex+=dx/l*(1-l)*1.5;ez+=dz/l*(1-l)*1.5}}
    {const dx=m.px+m.wx-kijk.oog[0],dz=m.pz+m.wz-kijk.oog[2],l=Math.hypot(dx,dz)||.01;if(l<1.7){ex+=dx/l*(1.7-l)*2;ez+=dz/l*(1.7-l)*2}}
    const vx=ex-m.wx,vz=ez-m.wz,l=Math.hypot(vx,vz)||1,k=rustig?1:Math.min(zacht(4),1.2*dt/l);m.wx+=vx*k;m.wz+=vz*k}
   x=m.px+m.wx;z=m.pz+m.wz;m.x=x;m.z=z;
   const nu=m.route[m.stap];doel=loopt?Math.atan2(m.rx,m.rz):nu.kijk&&(m.rust>0||rustig)?Math.atan2(nu.kijk[0]-x,nu.kijk[1]-z):m.r;m.r+=hoekVerschil(doel-m.r)*(rustig?1:zacht(5));
   m.gang+=((loopt?1:0)-m.gang)*(rustig?1:zacht(7));m.pas=(m.pas||0)+dt*m.tempo*6.2;zwaai=Math.sin(m.pas)*.5*m.gang;a1=-zwaai*.75;a2=zwaai*.75*(UITERLIJK[m.naam].tas?.3:1);hup=Math.abs(Math.cos(m.pas))*.025*m.gang;
   hoofdY=Math.sin(t*.7)*.35*(1-m.gang);hoofdX=(1-m.gang)*(.12+Math.sin(t*.5)*.08);
  }else if(m.doet==='typ'){a1=-.2+Math.sin(t*9)*.035;a2=-.2+Math.sin(t*9+2)*.035;hoofdX=.1+Math.sin(t*.6)*.05;hoofdY=Math.sin(t*.35)*.18
  }else if(m.doet==='sleutel'){a1=-.1+Math.sin(t*2.3)*.16;a2=-.1+Math.sin(t*1.7+1)*.2;hoofdX=.32;hoofdY=Math.sin(t*.8)*.25
  }else if(m.doet==='praat'){a1=-.15+Math.sin(t*2.1)*.22;a2=Math.max(0,Math.sin(t*.9))*Math.sin(t*3)*-.2;hoofdX=Math.sin(t*2.6)*.05;hoofdY=Math.sin(t*.55)*.4;if(m.naam==='adviseur')hoofdY*=.3
  }else{a1=-.12;a2=-.12;hoofdX=Math.max(0,Math.sin(t*.8))*Math.sin(t*5)*.09;hoofdY=.35+Math.sin(t*.4)*.12}
  const B=keer(M.T(x,hup,z),M.RY(m.r)),L=(px,py,h)=>keer(B,M.T(px,py,0),M.RX(h));
  m.d.romp.m=B;m.d.hoofd.m=keer(B,M.T(0,m.y+.6,0),M.RY(hoofdY),M.RX(hoofdX));m.d['arm-1'].m=L(-.23,m.y+.46,a2);m.d.arm1.m=L(.23,m.y+.46,a1);if(!m.zit){m.d['been-1'].m=L(-.1,.84,zwaai);m.d.been1.m=L(.1,.84,-zwaai)}
  zetPlaat(m.v,[[x-.5,.028,z+.4],[x+.5,.028,z+.4],[x+.5,.028,z-.4],[x-.5,.028,z-.4]])}}
