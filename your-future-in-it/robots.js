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
const mesh=f=>{const b=new Bouw();f(b);return maakMesh(b)};

function bouwAadje(){const Z=RK.zilver,D=RK.donker,F={y:.22,z:.09,rx:.27,ry:.19,rz:.22};
 const delen={
  lijf:mesh(b=>{b.ei(0,.66,0,.2,.1,.15,D);b.ei(0,.87,0,.27,.25,.21,Z,0,28);b.ei(0,1.0,0,.2,.06,.16,D);
   b.buis([0,.9,.16],[0,.9,.215],.07,D,0,.07,20);b.buis([0,.9,.2],[0,.9,.222],.05,RK.cyaan,2.6,.05,20);b.buis([0,.9,.21],[0,.9,.226],.026,D,0,.026,16);
   for(const s of[-1,1])b.buis([s*.17,.78,.15],[s*.21,.95,.1],.012,RK.cyaan,2.2);b.buis([0,1.02,0],[0,1.13,0],.07,D)}),
  kop:mesh(b=>{b.ei(0,.24,0,.33,.29,.29,Z,0,34);b.ei(0,.22,.09,.27,.19,.22,RK.vizier,0,34);b.ei(0,.49,-.02,.12,.035,.1,Z);for(const s of[-1,1])oor(b,s*.3,.22,.13,Z,s);boog(b,F,-.1,.23,.05,.3,Math.PI-.3);boog(b,F,.1,.23,.05,.3,Math.PI-.3);glans(b,F)}),
  lach:mesh(b=>boog(b,F,0,.205,.065,Math.PI+.65,2*Math.PI-.65)),
  praat:mesh(b=>b.ei(0,0,0,.055,.032,.012,RK.cyaan,2.6,14))};
 const arm=s=>({boven:mesh(b=>{b.bol(0,0,0,.1,Z);b.buis([0,-.04,0],[0,-.22,0],.062,D);b.bol(0,-.25,0,.072,D)}),
  onder:mesh(b=>{b.buis([0,-.02,0],[0,-.2,0],.08,Z,0,.072);b.buis([0,-.05,.072],[0,-.17,.066],.012,RK.cyaan,2.2);b.buis([0,-.2,0],[0,-.23,0],.05,D);b.ei(0,-.29,.01,.068,.08,.055,Z);b.buis([-s*.05,-.25,.04],[-s*.07,-.31,.06],.022,Z)})});
 const been=()=>mesh(b=>{b.buis([0,0,0],[0,-.2,0],.085,D);b.bol(0,-.23,0,.08,D);b.buis([0,-.26,0],[0,-.47,0],.09,Z,0,.1);b.buis([0,-.32,.088],[0,-.44,.095],.014,RK.cyaan,2.2);b.ei(0,-.55,.04,.11,.08,.16,Z);b.ei(0,-.6,.04,.115,.032,.165,D);b.buis([-.03,-.59,.2],[.03,-.59,.2],.012,RK.cyaan,2.4)});
 return{delen,armL:arm(-1),armR:arm(1),beenL:been(),beenR:been(),nek:[0,1.1,0],schouder:[.31,.98],heup:[.13,.62],L1:.25,mond:[0,.15,vizierPunt(F,0,.15,-.002)[2]]}}

function bouwSaartje(){const W=RK.wit,R=RK.roze,D=RK.donker,F={y:.2,z:.07,rx:.21,ry:.15,rz:.17};
 const delen={
  lijf:mesh(b=>{b.ei(0,.82,0,.155,.1,.12,R,0,24);b.buis([0,.86,0],[0,.99,0],.1,W,0,.088);b.ei(0,.93,0,.105,.025,.095,R);b.ei(0,1.1,0,.19,.16,.14,W,0,24);b.ei(0,1.2,0,.17,.05,.12,R);
   b.buis([-.06,1.12,.13],[.06,1.12,.13],.018,RK.cyaan,2.6);for(const s of[-1,1])b.buis([s*.13,.98,.1],[s*.16,1.06,.09],.01,R);b.buis([0,1.22,0],[0,1.32,0],.045,W)}),
  kop:mesh(b=>{b.ei(0,.22,0,.25,.22,.22,W,0,34);b.ei(0,.29,-.03,.22,.15,.2,R,0,30);b.ei(0,.2,.07,.21,.15,.17,RK.vizier,0,34);b.buis([-.07,.42,.11],[.07,.42,.11],.012,RK.cyaan,2.4);
   for(const s of[-1,1])oor(b,s*.23,.2,.095,R,s);
   b.ei(.05,.44,.06,.075,.055,.032,R);b.ei(.19,.46,.06,.075,.055,.032,R);b.bol(.12,.44,.07,.035,R);
   b.buis([.29,.17,.02],[.24,.07,.13],.009,D);b.buis([.24,.07,.13],[.16,.05,.17],.009,D);b.bol(.16,.05,.17,.016,RK.cyaan,2.4);
   for(const s of[-1,1]){const cu=s*.08;boog(b,F,cu,.235,.045,Math.PI+.35,2*Math.PI-.35);for(const k of[.2,.5,.8]){const a=Math.PI+.35+(Math.PI-.7)*(s>0?k:1-k),p=vizierPunt(F,cu+Math.cos(a)*.045,.235+Math.sin(a)*.045),q=vizierPunt(F,cu+Math.cos(a)*.07,.235+Math.sin(a)*.07);if(Math.abs(Math.cos(a))>.2||k===.5)b.buis(p,q,.006,RK.cyaan,2.4,.004,5)}}glans(b,F)}),
  lach:mesh(b=>boog(b,F,0,.16,.05,Math.PI+.6,2*Math.PI-.6)),
  praat:mesh(b=>b.ei(0,0,0,.045,.026,.01,RK.cyaan,2.6,14))};
 const arm=s=>({boven:mesh(b=>{b.bol(0,0,0,.075,R);b.buis([0,-.03,0],[0,-.21,0],.05,W,0,.045);b.buis([0,-.06,.048],[0,-.16,.044],.016,RK.cyaan,2.2);b.bol(0,-.235,0,.055,R)}),
  onder:mesh(b=>{b.buis([0,-.02,0],[0,-.2,0],.05,W,0,.042);b.buis([0,-.13,0],[0,-.2,0],.052,R,0,.046);b.ei(0,-.25,.0,.045,.065,.03,W);b.buis([-s*.035,-.22,.02],[-s*.05,-.27,.03],.014,W)})});
 const been=()=>mesh(b=>{b.buis([0,0,0],[0,-.31,0],.075,W,0,.06);b.buis([0,-.06,.07],[0,-.26,.058],.022,R);b.bol(0,-.34,0,.06,R);b.buis([0,-.345,.055],[0,-.345,.062],.035,RK.cyaan,2.2,.035,14);
   b.buis([0,-.38,0],[0,-.64,0],.058,W,0,.052);b.buis([0,-.44,.055],[0,-.58,.05],.016,RK.roze);b.ei(0,-.71,.05,.085,.07,.15,W);b.ei(0,-.76,.05,.09,.025,.155,R);b.buis([-.025,-.73,.19],[.025,-.73,.19],.01,RK.cyaan,2.4)});
 return{delen,armL:arm(-1),armR:arm(1),beenL:been(),beenR:been(),nek:[0,1.29,0],schouder:[.22,1.2],heup:[.095,.78],L1:.235,mond:[0,.12,vizierPunt(F,0,.12,-.002)[2]]}}

function bouwPoppen(){POP.aadje=bouwAadje();POP.saartje=bouwSaartje();for(const id of['aadje','saartje'])POP[id].lijst=['lijf','kop','lach','praat','armL.boven','armL.onder','armR.boven','armR.onder','beenL','beenR'].map(k=>{const[a,b]=k.split('.'),d=b?POP[id][a][b]:POP[id].delen[a]||POP[id][a];return{k,mesh:d,m:null}})}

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
