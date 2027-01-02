'use strict';
// De twee gidsen als echte 3D-figuren. Hoofd, armen, benen en mond bewegen los van elkaar.
// Het platte beeld (robotbeeld.js) wordt alleen nog gebruikt op het startscherm en als gezichtje in het gesprek.
const ROBOTS={},POP={};
const GIDS={aadje:{h:1.55,hoofd:[0,0,325,255]},saartje:{h:1.72,hoofd:[0,0,238,205]}};
async function laadRobots(){for(const id of['saartje','aadje']){const img=new Image();img.src=ROBOTBEELD[id];await img.decode();ROBOTS[id]={id,img,x:0,z:0,h:GIDS[id].h,yaw:0,kop:0,fase:0,gang:0}}}

const RK={zilver:'#c9ced4',wit:'#f2f2f5',donker:'#262b31',vizier:'#05070a',cyaan:'#25e2f2',roze:'#e3197f'};
// boogje op het vizier (ogen, mond, wimpers); F = vizier in hoofdmaten
function vizierPunt(F,u,v,d=.004){const k=1-(u/F.rx)**2-((v-F.y)/F.ry)**2;return[u,v,F.z+F.rz*Math.sqrt(Math.max(k,0))+d]}
function boog(b,F,cu,cv,r,a0,a1,dik=.011,n=9){const P=a=>vizierPunt(F,cu+Math.cos(a)*r,cv+Math.sin(a)*r);for(let i=0;i<n;i++){const p=P(a0+(a1-a0)*i/n),q=P(a0+(a1-a0)*(i+1)/n);b.buis(p,q,dik,RK.cyaan,2.6,dik,6);b.bol(...q,dik,RK.cyaan,2.6,1,0,1,6)}b.bol(...P(a0),dik,RK.cyaan,2.6,1,0,1,6)}
// glimlicht op het glas, zodat het vizier rond lijkt
function glans(b,F){b.ei(...vizierPunt(F,-F.rx*.42,F.y+F.ry*.5,-.012),F.rx*.22,F.ry*.12,.01,'#9fb4c4',.5,12)}
function oor(b,x,y,r,kl,s){b.buis([x,y,0],[x+s*.07,y,0],r,kl,0,r*.96,20);b.buis([x+s*.06,y,0],[x+s*.085,y,0],r*.8,RK.cyaan,2.2,r*.8,20);b.buis([x+s*.07,y,0],[x+s*.09,y,0],r*.55,kl,0,r*.5,20)}
const mesh=f=>{const b=new Bouw();f(b);return netData(b)};

// ---------- hulpjes voor glanzende robotdelen ----------
const NAAD=tint2(RK.donker,.9);function tint2(c,f){return(typeof c==='string'?hex(c):c).map(v=>v*f)}
// naden: lijst van functies; waar de uitkomst bijna 0 is, komt een dunne groef
const naden=(kl,l,w=.0095)=>{const c=hex(kl),m=(x,y,z)=>{let t=0;for(const f of l){const v=Math.abs(f(x,y,z));if(v<w)t=Math.max(t,1-v/w)}return t};return{kl:(x,y,z)=>mix3(c,NAAD,ease(m(x,y,z))*.5),rim:(x,y,z)=>ease(m(x,y,z))*.0028}};
const ribbel=(x,y,z)=>.0035*Math.sin(y*190);
const schaal=(b,l,kl,o={})=>vorm(b,l,{cel:.0096,mat:MAT.plastic,kl,...o});
const donker=(b,l,o={})=>vorm(b,l,{cel:.0096,mat:MAT.rubber,kl:RK.donker,...o});
const gloei=(b,l,o={})=>{const w=new Bouw();vorm(w,l,{cel:.006,kl:RK.cyaan,ao:0,mat:2.1,...o});const S=b.v.length/10;for(const v of w.v)b.v.push(v);for(const n of w.net)(b.net||(b.net=[])).push({...n,S:n.S+S})};
// lichtstrip met een donkere rand
const strip=(b,A,B,r,N=[0,0,1])=>{donker(b,[V.cap(A,B,r*1.55)],{cel:.006});const d=mul(norm(N),r*.95);gloei(b,[V.cap(add(A,d),add(B,d),r*.95)],{cel:.005})};
// vizier: zwart glas met een gloed rond de ogen en de mond
const glas=(b,F,opening,punten)=>vorm(b,[V.ei(0,F.y,F.z,F.rx,F.ry,F.rz),V.en(opening)],{cel:.0085,mat:MAT.glas,ao:0,kl:(x,y,z)=>{let g=0;for(const[u,v,r]of punten){const d=Math.abs(Math.hypot(x-u,y-v)-r);g+=Math.exp(-d/.018)*(y>v-.01||r<.01?1:.35)}return[.004+.004*g,.006+.085*g,.009+.1*g]}});
const vak=(cx,cy,a,b,p=3.6)=>(x,y)=>{const u=Math.abs((x-cx)/a),v=Math.abs((y-cy)/b);return(Math.pow(Math.pow(u,p)+Math.pow(v,p),1/p)-1)*Math.min(a,b)};
function oorschelp(b,x,y,z,r,kl,s){schaal(b,[V.schijf([x+s*.018,y,z],0,.034,r,.016)],kl);gloei(b,[V.schijf([x+s*.05,y,z],0,.009,r*.84,.006,0,r*.6)],{cel:.0065});donker(b,[V.schijf([x+s*.046,y,z],0,.012,r*.6,.008)]);schaal(b,[V.ei(x+s*.054,y,z,.012,r*.36,r*.36)],kl)}
// robothand: losse kootjes met donkere gewrichten
function robothand(b,pols,U,N,duim,s,kl,bocht,spreid,rand){const q=handPunten(pols,U,N,duim,s,bocht,spreid),l=[],g=[],S=s*.0105;q.vingers.forEach(w=>{l.push(V.cap(mix3(w[0],w[1],.25),mix3(w[0],w[1],.9),S*1.5,S*1.35,.014*s));g.push(V.cap(mix3(w[0],w[1],.9),mix3(w[1],w[2],.25),S*.82));l.push(V.cap(mix3(w[1],w[2],.28),mix3(w[1],w[2],.78),S*1.02));g.push(V.cap(mix3(w[1],w[2],.7),mix3(w[2],w[3],.3),S*.74));l.push(V.cap(mix3(w[2],w[3],.34),w[3],S*.98,S*.84))});
 g.push(V.cap(q.duim[0],q.duim[2],S*.8));l.push(V.cap(mix3(q.duim[0],q.duim[1],.1),mix3(q.duim[0],q.duim[1],.75),S*1.35,S*1.15),V.cap(mix3(q.duim[1],q.duim[2],.22),q.duim[2],S*1.1,S*.9));vorm(b,l,{cel:.0062,mat:MAT.plastic,kl});vorm(b,g,{cel:.0062,mat:MAT.rubber,kl:rand||RK.donker})}

function bouwAadje(){const Z='#d3d6de',F={y:.225,z:0,rx:.345,ry:.275,rz:.288},open=vak(0,.222,.252,.168);
 const K0=[V.ei(0,.245,0,.338,.288,.302,0,2.35)],kopN=naden(Z,[(x,y,z)=>y>.33?Math.abs(x)-.105-(z<0?-z*.1:0):1,(x,y,z)=>y>.36&&Math.abs(x)<.105?z-.17:1,(x,y,z)=>z<.14?y-.2-.25*z:1,(x,y,z)=>Math.abs(x)<.25&&z<0?y-.12:1]);
 const rompN=naden(Z,[(x,y,z)=>z>0?y-.765-Math.abs(x)*.42:y-.8,(x,y,z)=>y>.79&&y<.985?Math.abs(x)-.165-(y-.9)*.35:1]);
 const delen={
  lijf:mesh(b=>{schaal(b,[V.ei(0,.885,0,.238,.17,.198,0,2.2),V.ei(0,.77,0,.18,.135,.155,.09)],rompN.kl,{rim:rompN.rim});donker(b,[V.ei(0,.655,0,.135,.075,.115),V.cap([-.13,.63,0],[.13,.63,0],.062,.062,.04)]);
   donker(b,[V.cap([0,1.02,0],[0,1.14,0],.075,.07)],{rim:ribbel});schaal(b,[V.schijf([0,1.045,0],1,.014,.105,.01,0,.07)],Z);
   donker(b,[V.schijf([0,.9,.19],2,.018,.072,.008)]);gloei(b,[V.schijf([0,.9,.207],2,.007,.058,.005,0,.039)]);vorm(b,[V.ei(0,.9,.2,.034,.034,.016)],{cel:.006,mat:MAT.glas,kl:'#0a2a30',ao:0});
   for(const s of[-1,1]){strip(b,[s*.172,.79,.118],[s*.196,.87,.117],.0125,[s*.6,-.1,.8]);b.ei(s*.02,1.0,.166,.008,.005,.005,'#15181c',MAT.rubber,10)}}),
  kop:mesh(b=>{schaal(b,[...K0,V.min({d:(x,y,z)=>Math.max(open(x,y),.03-z)},.016)],kopN.kl,{rim:kopN.rim,ao:6});glas(b,F,(x,y,z)=>Math.max(open(x,y)-.012,.05-z),[[-.1,.235,.055],[.1,.235,.055],[0,.18,.045]]);
   for(const s of[-1,1]){oorschelp(b,s*.325,.235,0,.125,Z,s);boog(b,F,s*.1,.235,.055,.25,Math.PI-.25,.0125,14)}}),
  lach:mesh(b=>boog(b,F,0,.19,.06,Math.PI+.6,2*Math.PI-.6,.0105,12)),
  praat:mesh(b=>b.ei(0,0,0,.05,.032,.012,RK.cyaan,2.6,18))};
 const arm=s=>({boven:mesh(b=>{schaal(b,[V.ei(s*.012,-.005,0,.1,.098,.1,0,2.3),V.en((x,y)=>-.07-y-s*x*.35)],Z);donker(b,[V.cap([0,-.03,0],[0,-.22,0],.057,.053),V.ei(0,-.25,0,.066,.062,.066,.02)],{rim:(x,y,z)=>y>-.2?ribbel(x,y,z):0})}),
  onder:mesh(b=>{const n=naden(Z,[(x,y)=>y+.07]);schaal(b,[V.ei(0,-.125,0,.088,.108,.088,0,2.6),V.min(V.ei(0,-.01,0,.07,.045,.07),.015)],n.kl,{rim:n.rim});strip(b,s>0?[s*.062,-.085,.058]:[-.062,-.085,.058],s>0?[s*.06,-.165,.056]:[-.06,-.165,.056],.0115,[s*.7,0,.7]);
   donker(b,[V.cap([0,-.2,0],[0,-.245,0],.046,.042)],{rim:ribbel});robothand(b,[0,-.235,0],[0,-1,0],s>0?[0,0,1]:[1,0,.2],s>0?-1:-1,1.35,Z,s>0?.08:.4,s>0?.17:.06)})});
 const been=s=>mesh(b=>{const t=naden(Z,[(x,y)=>y+.15]);donker(b,[V.cap([0,.03,0],[0,-.3,0],.066,.062),V.ei(0,-.245,0,.074,.06,.076,.02)]);schaal(b,[V.ei(0,-.095,0,.102,.118,.108,0,2.5),V.en((x,y)=>y-.01+s*x*.5)],t.kl,{rim:t.rim});
   const k=naden(Z,[(x,y,z)=>z>0?y+.315:1]);schaal(b,[V.ei(0,-.385,0,.103,.112,.106,0,2.5),V.min(V.ei(0,-.262,.0,.085,.045,.09),.015)],k.kl,{rim:k.rim});strip(b,[s*.066,-.345,.073],[s*.07,-.435,.073],.0115,[s*.7,0,.75]);donker(b,[V.cap([0,-.47,0],[0,-.52,0],.068)],{rim:ribbel});
   const v=naden(Z,[(x,y,z)=>y>-.56?z-.06-(y+.5)*.2:1]);schaal(b,[V.ei(0,-.555,.045,.112,.085,.162,0,2.3),V.cap([0,-.52,-.01],[0,-.53,0],.08,.085,.03),V.en((x,y)=>-.592-y)],v.kl,{rim:v.rim});donker(b,[V.ei(0,-.6,.045,.117,.05,.168,0,2.6),V.en((x,y)=>Math.abs(y+.604)-.0165)]);gloei(b,[V.cap([-.035,-.603,.211],[.035,-.603,.211],.0085)])});
 return{delen,armL:arm(-1),armR:arm(1),beenL:been(-1),beenR:been(1),nek:[0,1.1,0],schouder:[.315,.965],heup:[.118,.62],L1:.25,mond:[0,.165,vizierPunt(F,0,.165,-.002)[2]]}}

function bouwSaartje(){const W='#eceaf0',R=RK.roze,F={y:.2,z:0,rx:.262,ry:.212,rz:.223},open=vak(0,.192,.19,.126);
 const kopN=naden(W,[(x,y,z)=>y>.27?Math.abs(x)-.125:1,(x,y,z)=>z<.1?y-.16-.3*z:1]);
 const lijf0=[V.ei(0,1.105,0,.158,.118,.118,0,2.15),V.cap([0,1.0,0],[0,.95,0],.088,.078,.07),V.ei(0,.845,0,.142,.085,.112,.07)];
 const rompN=naden(W,[(x,y,z)=>y<1.05&&y>.84?Math.abs(x)-.05-(y-.95)*.45:1,(x,y)=>y-.925]);
 const over=(b,d,eis,kl=R,mat=MAT.plastic)=>vorm(b,[...lijf0,V.dik(d),...eis.map(f=>V.en(f,.004))],{cel:.007,mat,kl,dik:d+.012});
 const delen={
  lijf:mesh(b=>{schaal(b,lijf0,rompN.kl,{rim:rompN.rim});over(b,.007,[(x,y)=>.018-Math.abs(x)+Math.max(0,1.165-y)*9*.1,(x,y)=>1.152-y+Math.abs(x)*.25]);over(b,.006,[(x,y,z)=>.082+(y-.95)*.5-Math.abs(x),(x,y)=>y-1.06,(x,y)=>.9-y]);over(b,.007,[(x,y)=>y-.83+Math.abs(x)*-.35,(x,y)=>.79-y+Math.abs(x)*-.28]);
   donker(b,[V.ei(0,.79,0,.095,.06,.085)]);schaal(b,[V.cap([0,1.19,0],[0,1.33,0],.047,.043)],R,{rim:(x,y,z)=>.003*Math.sin(y*210)});schaal(b,[V.schijf([0,1.215,0],1,.012,.075,.008,0,.045)],W);
   donker(b,[V.cap([-.05,1.13,.116],[.05,1.13,.116],.021)],{cel:.006});gloei(b,[V.cap([-.047,1.13,.129],[.047,1.13,.129],.0135)])}),
  kop:mesh(b=>{const K0=[V.ei(0,.215,0,.256,.222,.236,0,2.3)];schaal(b,[...K0,V.min({d:(x,y,z)=>Math.max(open(x,y),.03-z)},.014)],kopN.kl,{rim:kopN.rim,ao:6,cel:.0078});
   const rand=(eis)=>vorm(b,[...K0,V.dik(.007),V.min({d:(x,y,z)=>Math.max(open(x,y)+.004,.03-z)}),...eis.map(f=>V.en(f,.004))],{cel:.0068,mat:MAT.plastic,kl:R,dik:.02});
   rand([(x,y,z)=>Math.abs(x)-.082-(y-.38)*.25,(x,y)=>.325-y,(x,y,z)=>-.03-z]);rand([(x,y,z)=>open(x,y)-.02,(x,y,z)=>.06-z,(x,y)=>y-.15]);
   glas(b,F,(x,y,z)=>Math.max(open(x,y)-.01,.04-z),[[-.08,.2,.04],[.08,.2,.04],[0,.14,.035]]);
   donker(b,[V.cap([-.035,.383,.17],[.035,.383,.17],.016)],{cel:.006});gloei(b,[V.cap([-.033,.389,.18],[.033,.389,.18],.0105)]);
   for(const s of[-1,1]){oorschelp(b,s*.245,.2,0,.098,s>0?R:W,s);boog(b,F,s*.08,.2,.042,.3,Math.PI-.3,.0092,12);
    for(const k of[.12,.3,.48]){const a=s>0?k*Math.PI*.62+.1:Math.PI-k*Math.PI*.62-.1;b.buis(vizierPunt(F,s*.08+Math.cos(a)*.044,.2+Math.sin(a)*.044),vizierPunt(F,s*.08+Math.cos(a)*.066,.2+Math.sin(a)*.064),.0052,RK.cyaan,2.4,.0025,6)}}
   // microfoonloze ronding langs de wang en de strik
   const st=(x,y,z)=>.0035*Math.sin(Math.atan2(y-.462,x-.125)*16);
   for(const s of[-1,1]){vorm(b,[V.cap([.125+s*.02,.462+s*.006,.05],[.125+s*.088,.478+s*.022,.05],.017,.047,.01),V.min(V.ei(.125+s*.118,.482+s*.026,.085,.03,.032,.035),.014)],{cel:.0062,mat:MAT.plastic,kl:R,rim:st});vorm(b,[V.cap([.125+s*.012,.45,.045],[.125+s*.058,.405,.055],.013,.022,.01)],{cel:.0062,mat:MAT.plastic,kl:tint2(R,.72)})}
   vorm(b,[V.ei(.125,.46,.056,.026,.03,.027,0,2.6)],{cel:.006,mat:MAT.plastic,kl:tint2(R,1.15)})}),
  lach:mesh(b=>boog(b,F,0,.15,.045,Math.PI+.55,2*Math.PI-.55,.0085,12)),
  praat:mesh(b=>b.ei(0,0,0,.04,.026,.01,RK.cyaan,2.6,18))};
 const arm=s=>({boven:mesh(b=>{const p=[V.ei(0,-.005,0,.07,.07,.068),V.cap([0,-.03,0],[0,-.19,0],.046,.039,.03)];schaal(b,p,W,{cel:.007});vorm(b,[...p,V.dik(.006),V.en((x,y)=>Math.abs(y+.155)-.03)],{cel:.0065,mat:MAT.plastic,kl:R,dik:.018});donker(b,[V.schijf([s*.062,0,0],0,.012,.042,.006)],{cel:.006});gloei(b,[V.schijf([s*.071,0,0],0,.007,.035,.004,0,.021)],{cel:.005});schaal(b,[V.ei(0,-.235,0,.046,.044,.046)],R,{cel:.007})}),
  onder:mesh(b=>{const p=[V.cap([0,-.03,0],[0,-.1,0],.04,.048),V.cap([0,-.1,0],[0,-.2,0],.048,.032,.03)];schaal(b,p,W,{cel:.007});vorm(b,[...p,V.dik(.006),V.en((x,y,z)=>.012-s*x+(y+.1)*.25)],{cel:.0065,mat:MAT.plastic,kl:R,dik:.018});strip(b,[0,-.085,.045],[0,-.145,.041],.0095);schaal(b,[V.schijf([0,-.205,0],1,.012,.037,.007)],R,{cel:.006});
   robothand(b,[0,-.205,0],[s>0?.12:0,-1,0],s>0?[1,0,0]:[.5,0,-.85],s>0?-1:-1,1.02,W,s>0?.14:.3,s>0?.12:.05,R)})});
 const been=s=>mesh(b=>{const p=[V.ei(0,-.02,0,.073,.07,.078),V.cap([0,-.06,0],[0,-.28,.005],.073,.051,.04)];schaal(b,p,W,{cel:.008});vorm(b,[...p,V.dik(.006),V.en((x,y,z)=>.018-s*x+(y+.1)*.18)],{cel:.007,mat:MAT.plastic,kl:R,dik:.018});strip(b,[0,-.12,.069],[0,-.2,.061],.0105);
   schaal(b,[V.ei(0,-.335,.004,.05,.048,.052)],R,{cel:.007});donker(b,[V.schijf([0,-.335,.05],2,.011,.036,.006)],{cel:.006});gloei(b,[V.schijf([0,-.335,.059],2,.007,.03,.004,0,.017)],{cel:.005});
   const q=[V.cap([0,-.39,.0],[0,-.47,-.012],.043,.056),V.cap([0,-.47,-.012],[0,-.645,0],.056,.037,.04)];schaal(b,q,W,{cel:.0075});vorm(b,[...q,V.dik(.006),V.en((x,y,z)=>.012+s*x+(y+.5)*.22)],{cel:.007,mat:MAT.plastic,kl:R,dik:.018});strip(b,[0,-.46,.043],[0,-.55,.041],.01);schaal(b,[V.schijf([0,-.652,0],1,.013,.046,.008)],R,{cel:.0065});
   const n=naden(W,[(x,y,z)=>y>-.74?z-.075:1]);schaal(b,[V.ei(0,-.715,.055,.073,.06,.138,0,2.2),V.cap([0,-.67,-.005],[0,-.7,0],.051,.06,.03),V.en((x,y)=>-.748-y)],n.kl,{rim:n.rim,cel:.0075});schaal(b,[V.ei(0,-.755,.055,.079,.05,.145,0,2.5),V.en((x,y)=>Math.abs(y+.759)-.0165)],R,{cel:.007});gloei(b,[V.schijf([s*.07,-.705,.0],0,.008,.024,.004)],{cel:.005});strip(b,[-.02,-.69,.163],[.02,-.69,.163],.0075,[0,.6,.8])});
 return{delen,armL:arm(-1),armR:arm(1),beenL:been(-1),beenR:been(1),nek:[0,1.29,0],schouder:[.212,1.165],heup:[.085,.78],L1:.235,mond:[0,.125,vizierPunt(F,0,.125,-.002)[2]]}}

// van dichtbij krijgt een robot fijnere delen
function fijnePop(id,d){for(const e of POP[id].lijst){const[a,b]=e.k.split('.'),n=b?d[a][b]:d.delen[a]||d[a];if(n?.v instanceof Float32Array)e.mesh.fijn=meshVan(n)}}
function bouwPoppen(d){const op=o=>{for(const[k,v]of Object.entries(o))if(v&&v.v instanceof Float32Array)o[k]=meshVan(v);else if(v&&typeof v==='object'&&!Array.isArray(v))op(v)};for(const id of['aadje','saartje']){op(d[id]);POP[id]=d[id]}for(const id of['aadje','saartje'])POP[id].lijst=['lijf','kop','lach','praat','armL.boven','armL.onder','armR.boven','armR.onder','beenL','beenR'].map(k=>{const[a,b]=k.split('.'),d=b?POP[id][a][b]:POP[id].delen[a]||POP[id][a];return{k,mesh:d,m:null}})}

// Houding van een gids: r = robot (x, z, yaw, kop, fase, gang), t = tijd, o = {praat, kijkHoek, hop, rustig}
function poseer(id,r,t,o){const P=POP[id],L={},hop=o.hop||0,root=keer(M.T(r.x,hop,r.z),M.RY(r.yaw)),g=r.gang,zw=Math.sin(r.fase)*g,rs=o.rustig?0:1,adem=rs*Math.sin(t*2.1+(id==='aadje'?0:1.3));
 const knik=o.praat&&rs?.07*Math.sin(t*4.3)+.04:.03*adem;L.kop=keer(root,M.T(...P.nek),M.RY(r.kop),M.RX(knik),M.RZ(rs*.04*Math.sin(t*.9)));
 L.lijf=keer(root,M.T(0,.004*adem,0));const v=o.praat&&rs?clamp(.35+.9*Math.abs(Math.sin(t*9.5+Math.sin(t*3.1)*1.4))):0;
 L.lach=v?null:L.kop;L.praat=v?keer(L.kop,M.T(...P.mond),M.S(1,.4+v,1)):null;
 const arm=(s,a)=>{const[sx,sy]=P.schouder,bo=keer(root,M.T(s*sx,sy,0),M.RZ(s*a[0]),M.RX(a[1]));return[bo,keer(bo,M.T(0,-P.L1,0),M.RZ(s*a[2]),M.RX(a[3]))]};
 let A,B;const loop=-.55*zw;
 if(id==='aadje'){A=[.14+.03*adem,loop,-.1,-.35];B=o.praat&&rs?[2.35,-.25,.45+.4*Math.sin(t*7),-.2]:[.14+.03*adem,-loop,-.1,-.35]}
 else{A=[.55,.1,-1.56,-.15];B=o.praat&&rs?[.4+.12*Math.sin(t*2),-.45,1.25+.25*Math.sin(t*2.6),-.5]:[.16+.03*adem,-loop,.1,-.3]}
 [L['armL.boven'],L['armL.onder']]=arm(-1,A);[L['armR.boven'],L['armR.onder']]=arm(1,B);
 const[hx,hy]=P.heup;L.beenL=keer(root,M.T(-hx,hy,0),M.RX(.6*zw));L.beenR=keer(root,M.T(hx,hy,0),M.RX(-.6*zw));
 for(const d of P.lijst)d.m=L[d.k];return P.lijst}
