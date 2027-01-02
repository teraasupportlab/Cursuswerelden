'use strict';
// Personen met een echt lichaam: hoofd met gezicht, haar, handen met vingers en kleding die over het lichaam valt.
// deel = bouw maar één lichaamsdeel, sjaal, tas, leeg = handen vooruit zonder tablet
// o: v = vrouw, arm = neer/voor/hoog, zit, lang haar, kort = korte mouwen, vest = kleur veiligheidsvest, rits = jas, baard, kraag, bril
const plooi=(k=1)=>(x,y,z)=>k*(.0013*Math.sin(34*y+7*Math.sin(9*x+5*z))+.001*Math.sin(23*x+17*y-20*z));
const tint=(c,f)=>hex(c).map(v=>v*f);
function gezicht(b,o){const HK=o.huid||'#e0ab88',huid=hex(HK),haar=o.haar||'#3b2a20',v=o.v,l=[
  V.ei(0,.036,-.014,.077,.088,.095),V.ei(0,-.035,.02,v?.052:.058,.066,.064,.04),V.ei(0,-.083,.056,v?.02:.027,.019,.022,.03),
  ...[-1,1].flatMap(s=>[V.ei(s*.035,-.022,.056,.023,.022,.022,.03),V.cap([s*.05,-.062,.0],[s*.014,-.088,.05],v?.012:.016,v?.012:.016,.03)]),V.cap([-.034,.038,.072],[.034,.038,.072],v?.008:.0115,v?.008:.0115,.022),
  ...[-1,1].map(s=>V.min(V.ei(s*.033,.011,.099,.0215,.0135,.015),.013)),
  V.cap([0,.02,.082],[0,-.019,v?.0975:.1],.0058,v?.0078:.0095,.014),...[-1,1].map(s=>V.ei(s*.0098,-.0225,.0885,.007,.0062,.0085,.008)),
  V.ei(0,-.05,.068,.027,.017,.0165,.02),
  ...[-1,1].flatMap(s=>[V.ei(s*.079,.003,-.008,.01,.029,.018,.008,2,s*-.12),V.min(V.ei(s*.089,.006,-.003,.0065,.017,.01),.006)]),
  V.cap([0,-.05,-.03],[0,-.2,-.036],v?.0385:.047,v?.044:.056,.018)];
 const opZ=(x,y)=>{let z=.14;for(let i=0;i<40;i++){const d=vormVeld(l,x,y,z);if(d<.0002)break;z-=d*.8}return z};
 const wang=(x,y,z)=>{let c=huid;const w=Math.exp(-((Math.abs(x)-.04)**2+(y+.024)**2)/.0004)*(z>.03?1:0);c=[c[0]*(1+.05*w),c[1]*(1-.13*w),c[2]*(1-.1*w)];if(o.baard&&y<-.02&&y>-.125&&z>-.03){const m=ease((-.02-y-Math.max(0,.045-Math.abs(x))*.35)/.022)*ease((z+.03)/.03)*(1-.85*Math.exp(-(x*x/.0006+(y+.0495)**2/.00009)));c=mix3(c,tint2(haar,.5),.6*m)}return c};
 vorm(b,l,{cel:.0062,mat:MAT.huid,kl:wang,ao:5});
 // mond: twee lippen die over het gezicht lopen, met de hoeken iets omhoog
 const breed=v?.0225:.025,lip=mix3(huid,hex(v?'#a33442':'#8a4238'),v?.55:.35),mondY=x=>-.0495+(x/breed)**2*.0052,streep=(dy,r,kl,dz)=>{const q=[],n=8;for(let i=0;i<=n;i++){const t=i/n*2-1,x=t*breed,y=mondY(x)+dy*(1-t*t),w=r*(1-.72*t*t);q.push([[x,y,opZ(x,y)+dz-w*.45],w])}vorm(b,q.slice(1).map((p,i)=>V.cap(q[i][0],p[0],q[i][1],p[1],.002)),{cel:.0027,mat:MAT.huid,kl,ao:0})};
 streep(.0036,v?.0038:.0029,tint2(lip,.9),0);streep(-.0046,v?.0046:.0038,lip,0);streep(-.0003,.0015,tint2(huid,.22),.0011);
 // ogen, oogleden, wimpers en wenkbrauwen
 const iris=o.oog||'#4b3524',Y=.0105,Z=.072,ro=.0162;for(const s of[-1,1]){const X=s*.033;b.bol(X,Y,Z,ro,'#ece8e3',MAT.oog,1,0,1,22);const d=norm([s*-.0+.02,-.03,1]),P=k=>[X+d[0]*k,Y+d[1]*k,Z+d[2]*k];b.bol(...P(ro-.0062),.0086,iris,MAT.oog,1,0,1,18);b.bol(...P(ro-.0022),.0051,'#08080a',MAT.oog,1,0,1,14);
  b.bol(X-.004,Y+.0042,Z+ro+.0012,.0014,'#ffffff',2.2,1,0,1,6);
  const bov=x=>Y+.0066-15*(x-X)*(x-X)+(x-X)*s*.07,ond=x=>Y-.0088+13*(x-X)*(x-X);
  vorm(b,[V.ei(X,Y,Z,ro+.0019,ro+.0019,ro+.0019),V.en((x,y)=>bov(x)-y)],{cel:.0034,mat:MAT.huid,kl:tint2(huid,v?.82:.9),ao:0});
  vorm(b,[V.ei(X,Y,Z,ro+.0014,ro+.0014,ro+.0014),V.en((x,y)=>y-ond(x))],{cel:.0034,mat:MAT.huid,kl:tint2(huid,.95),ao:0});
  const R=ro+.0022;for(let i=0;i<8;i++){const q=t=>{const x=X+(t/8-.5)*.0285,y=bov(x);return[x,y,Z+Math.sqrt(Math.max(R*R-(x-X)**2-(y-Y)**2,0))]};b.buis(q(i),q(i+1),v?.0013:.0008,'#17110f',MAT.haar,v?.0013:.0008,5)}
  const w=v?.0026:.0038,br=[[-.018,.0345],[-.006,.0395],[.008,.0405],[.021,.0345]].map(([a,y])=>[X+s*a,y,opZ(X+s*a,y)+.0004]);vorm(b,br.slice(1).map((p,i)=>V.cap(br[i],p,w*[.85,1,.85][i],w*[1,.85,.4][i],.003)),{cel:.0027,mat:MAT.haar,kl:tint2(hex(haar),.7),ao:0})}
 // haar: een dikke laag met haarlijn en fijne lokken
 const lok=(x,y,z)=>{const a=Math.atan2(x,z+.03);return .0011*Math.sin(a*31+Math.sin(y*30)*1.6)+.0006*Math.sin(a*67+y*60)},kh=hex(haar),hk=(x,y,z)=>{const a=Math.atan2(x,z+.03);return tint2(kh,1+.16*Math.sin(a*31+Math.sin(y*30)*1.6)+.1*Math.sin(a*83+y*40))};
 const h=[V.ei(0,.047,-.02,.0855,.09,.101)];
 if(o.lang){h.push(V.ei(0,-.03,-.06,.08,.11,.05,.05),V.ei(0,-.118,-.062,.08,.07,.036,.05),...[-1,1].flatMap(s=>[V.cap([s*.07,.05,.014],[s*.078,-.05,.0],.02,.0225,.04),V.cap([s*.078,-.05,.0],[s*.07,-.13,-.004],.0225,.017,.03)]),V.ei(-.02,.1,.03,.055,.024,.05,.045))}
 else h.push(V.ei(.008,.104,.022,.058,.026,.05,.04),V.ei(0,-.01,-.055,.07,.065,.045,.03));
 // haarlijn: het gezicht vrijmaken, met een scheiding opzij
 h.push(V.min(o.lang?V.ei(.012,-.028,.092,.063,.092,.08):V.ei(0,-.03,.09,.069,.098,.085),.016));if(!o.lang)h.push(V.min(V.ei(0,-.085,.03,.13,.086,.072),.018));
 vorm(b,h,{cel:.0062,mat:MAT.haar,kl:hk,rim:lok,ao:5});
 if(o.bril)for(const s of[-1,1]){vorm(b,[V.schijf([s*.034,.01,.1],2,.0022,.0235,.0018,0,.0195)],{cel:.003,mat:MAT.plastic,kl:'#2b2233',ao:0});b.buis([s*.057,.014,.099],[s*.083,.016,.0],.0019,'#2b2233',MAT.plastic,.0019,6);b.buis([0,.013,.102],[s*.0115,.012,.101],.0018,'#2b2233',MAT.plastic,.0018,6)}}
function persoon(b,x,z,r,o={}){const huid=o.huid||'#e0ab88',shirt=o.shirt||'#b8643c',broek=o.broek||'#2f3d52',zit=o.zit,v=o.v,A=o.arm||'neer',maat=o.maat||(v?.96:1);
 const doe=n=>!o.deel||o.deel===n,H=zit?.55:.92*maat,stof=plooi(),T=(a,y,c)=>[a*maat,H+y*maat,c*maat];
 b.op(x,o.y||0,z,r,b=>{
  // broek en schoenen; het gewicht rust op één been
  const pz=MAT.stof,voet=(q,w,draai)=>b.op(q[0],q[1],q[2],draai,b=>{vorm(b,[V.cap([0,.06,-.035],[0,.05,.1],.041,.039,0),V.ei(0,.047,.125,.045,.034,.06,.03),V.cap([0,.1,-.03],[0,.13,-.03],.037,.036,.03),V.en((x,y)=>.022-y)],{cel:.0085,mat:MAT.rubber,kl:o.schoen||'#2b2f36'});vorm(b,[V.cap([0,.02,-.035],[0,.02,.13],.047,.05),V.en((x,y)=>Math.abs(y-.014)-.0135)],{cel:.008,mat:MAT.rubber,kl:o.zool||'#d9dbdd',ao:0})});
  const benen=[];for(const s of[-1,1]){let h,k,e;if(zit){h=[s*.085,H-.0,-.02];k=[s*.115,H+.0,.4];e=[s*.115,.12,.4]}else{const los=s===(o.deel?0:o.los||1);h=T(s*.078,-.02,0);k=[s*(los?.118:.095)*maat,.5*maat,los?.05:.01];e=[s*(los?.135:.1)*maat,.1,los?.045:-.02]}
   if(doe('been'+s)||zit&&doe('romp')){benen.push(V.cap(h,k,(v?.077:.079)*maat,.058*maat,.04),V.cap(k,e,.059*maat,v?.046:.054,.02));voet([e[0],0,e[2]+.0],s,s*(zit?.06:.2))}}
  if(doe('romp')||benen.length)vorm(b,[...(doe('romp')?[V.ei(0,H+.01,-.005,(v?.143:.14)*maat,.1,.102*maat,.045)]:[]),...benen],{cel:.0125,mat:pz,kl:broek,rim:(x,y,z)=>stof(x,y,z)+(y<.26&&!zit?.0024*Math.sin(y*82+x*26+z*14)*ease((.26-y)/.13):0)+.0016*Math.sin(y*64+z*30)*Math.exp(-((y-.5*maat)**2)/.006)});
  // bovenlichaam
  const romp=v?[V.ei(0,H+.33*maat,-.008,.14*maat,.15*maat,.096*maat),...[-1,1].map(s=>V.ei(s*.055*maat,H+.325*maat,.058*maat,.058*maat,.058*maat,.05*maat,.045)),V.ei(0,H+.16*maat,-.002,.117*maat,.14*maat,.087*maat,.07),V.ei(0,H-.01*maat,-.003,.172*maat,.17*maat,.124*maat,.07)]
   :[V.ei(0,H+.33*maat,-.006,.165*maat,.165*maat,.108*maat),V.ei(0,H+.15*maat,.004,.147*maat,.17*maat,.104*maat,.08),V.ei(0,H-.02*maat,-.002,.17*maat,.17*maat,.125*maat,.07)];
  const sch=v?.155:.184,zoom=V.en((x,y)=>H-.055*maat-y,.008);romp.push(...[-1,1].map(s=>V.cap(T(s*.04,.475,-.022),T(s*(sch-.02),.43,-.014),.04*maat,(v?.04:.048)*maat,.05)));
  const armen=[],onder=[],handen=[];for(const s of[-1,1]){if(!doe('arm'+s))continue;const S=T(s*sch,.425,-.012);let E=T(s*(sch+.05),.155,-.035),P=T(s*(sch+.045),-.07,.05);if(zit||A==='voor'){E=T(s*(sch+.045),.17,.055);P=zit?[s*.13,.83,.33]:o.leeg?T(s*.13,.2,.33):s<0?T(-.12,.135,.2):T(.135,.31,.2)}if(A==='hoog'&&s===1){E=T(.37,.47,.08);P=T(.35,.7,.15)}
   const r0=v?.041:.05,r1=v?.034:.041,r2=v?.027:.0315;armen.push(V.cap(S,E,r0*maat,r1*maat,.035));if(!o.kort)armen.push(V.cap(E,P,r1*maat,r2*maat,.02));
   else{const m=mix3(S,E,.62);armen[armen.length-1]=V.cap(S,m,r0*maat,(r1+.01)*maat,.035);onder.push([V.cap(mix3(S,E,.5),E,r1*.92*maat,r1*.88*maat),V.cap(E,mix3(E,P,.35),r1*.88*maat,r1*.9*maat,.02),V.cap(mix3(E,P,.35),P,r1*.9*maat,.0225*maat,.02)])}
   const U=norm(sub(P,E)),hoog=A==='hoog'&&s===1,voor=zit||A==='voor';const tab=A==='voor'&&!zit&&!o.leeg,N=tab&&s<0?[.1,1,-.6]:voor?[-s*.35,-1,0]:hoog?[0,0,1]:[-s,0,.25],q=handPunten(sub(P,mul(U,.008)),tab&&s<0?[.7,.25,.62]:tab?[-.62,-.1,.5]:voor?add(U,[-s*.1,-.12,.1]):U,N,tab&&s<0?1:voor?-1:1,maat*(v?.9:1.02),hoog?.06:voor?.3:.36,hoog?.13:.045);handen.push([q,N,U,P,s])}
  const snit=o.vest?'#3a4250':shirt;
  if(doe('romp')||armen.length)vorm(b,doe('romp')?[...romp,...armen,zoom]:armen,{cel:.0125,mat:MAT.stof,kl:snit,rim:(x,y,z)=>stof(x,y,z)+.0021*Math.sin(y*58+z*40)*ease((Math.abs(x)-sch*maat)/.05)});
  // details op de kleding: kraag, rits, zoom, vest met reflecterende banden
  const laag=(d,eis,kl,mat=MAT.stof,cel=.0085)=>vorm(b,[...romp,V.dik(d),...[...eis,(x,y)=>H-.055*maat-y].map(f=>V.en(f,.008))],{cel,mat,kl,dik:d+.012,rim:stof});
  const glad=[...romp,zoom],nrm=(x,y,z)=>{const e=.004,f=(a,c,d)=>vormVeld(romp,x+a,y+c,z+d);return norm([f(e,0,0)-f(-e,0,0),f(0,e,0)-f(0,-e,0),f(0,0,e)-f(0,0,-e)])},
   mars=(x,y,dx,dz,d)=>{let q=.34;for(let i=0;i<60;i++){const v=vormVeld(romp,x+dx*q,y,dz*q)-d;if(v<.0004)break;q-=v*.7;if(q<0)return null}return[x+dx*q,y,dz*q]},
   lint=(rij,kl,mat)=>{const c=typeof kl==='string'?hex(kl):kl;for(let i=1;i<rij.length;i++){const[a,e]=rij[i-1],[g,h]=rij[i];if(!a||!e||!g||!h)continue;const na=nrm(...a),ne=nrm(...e),ng=nrm(...g),nh=nrm(...h);b.t(a,e,h,na,ne,nh,c,mat);b.t(a,h,g,na,nh,ng,c,mat)}},
   rond=(y,half,d,kl,mat,eis=()=>true)=>{const rij=[];for(let i=0;i<=72;i++){const a=i/72*6.28319,dx=Math.sin(a),dz=Math.cos(a),p=mars(0,(y-half),dx,dz,d),q=mars(0,(y+half),dx,dz,d);rij.push(p&&q&&eis(p)?[p,q]:[null,null])}lint(rij,kl,mat)},
   recht=(x,half,y0,y1,d,kl,mat,dz=1)=>{const rij=[];for(let i=0;i<=22;i++){const y=mix(y0,y1,i/22);rij.push([mars(x-half,y,0,dz,d),mars(x+half,y,0,dz,d)])}lint(rij,kl,mat)};
  if(doe('romp')){
  if(o.vest){const y1=H+.435*maat,arm=(x,y)=>Math.abs(x)-sch*maat+.012+Math.max(0,y-H-.3*maat)*.12-Math.max(0,H+.16*maat-y)*.6,hals=(x,y)=>.07*maat+Math.max(0,(H+.52*maat-y))*-.2-Math.abs(x)-(y<H+.3*maat?9:0);laag(.013,[arm,(x,y,z)=>z>0?hals(x,y):y-y1-.05],o.vest);const R='#e6ebef';for(const q of[.05,.16]){rond(H+q*maat,.021,.0155,'#c9ced2',MAT.plastic);rond(H+q*maat,.0165,.0165,R,MAT.plastic)}for(const k of[-1,1])for(const s of[-1,1])recht(s*.1*maat,.0165,H+.18*maat,H+(k>0?.44:.46)*maat,.0165,R,MAT.plastic,k);recht(0,.0035,H-.05*maat,H+.27*maat,.0172,'#2a2f36',MAT.rubber)}
  else if(o.rits){recht(0,.013,H-.05*maat,H+.47*maat,.003,tint(shirt,.5),MAT.stof);recht(0,.0042,H-.05*maat,H+.47*maat,.0055,'#c9ced4',MAT.plastic);for(const s of[-1,1])laag(.0055,[(x,y)=>Math.abs(x-s*.082*maat)-.036,(x,y)=>Math.abs(y-H-.29*maat)-.04,(x,y,z)=>-z],tint(shirt,.8))}
  else{recht(0,.0135,H+.27*maat,H+.47*maat,.0026,tint(shirt,.72),MAT.stof);recht(0,.0115,H+.275*maat,H+.47*maat,.0036,tint(shirt,1.05),MAT.stof);for(let i=0;i<3;i++){const y=.42-.05*i,zr=(v?.088:.1)*maat;let q=zr+.05;while(vormVeld(romp,0,H+y*maat,q)>.007)q-=.002;b.bol(0,H+y*maat,q,.0048,'#f0ece4',MAT.plastic,1,0,1,10)}}
  const hz=.497*maat,kr=v?.055:.064;vorm(b,[V.schijf([0,H+hz,-.016],1,.017,(kr+.011)*maat,.006,0,(kr-.006)*maat),V.min({d:(x,y,z)=>Math.abs(x)-(y-H-hz+.02)*.75+(z<0?1:0)},.004)],{cel:.0065,mat:MAT.stof,kl:tint(o.vest?'#3a4250':shirt,1.15)});
  rond(H-.036*maat,.0012,o.vest?.0142:.0022,tint(o.vest||shirt,.5),MAT.stof);
  if(o.pas!==0&&!zit){let q=.18;const y=H+.16*maat,X=.0;while(vormVeld(romp,X,y,q)>(o.vest?.021:.012))q-=.002;for(const s of[-1,1]){let w=null;for(let i=0;i<=9;i++){const t=i/9,a=mix(s*.062*maat,0,t),c=mix(H+.488*maat,y+.045,t);let d=.2;while(d>-.02&&vormVeld(romp,a,c,d)>(o.vest?.019:.009))d-=.003;if(w)b.buis(w,[a,c,d],.0032,'#155fa8',MAT.stof,.0032,5);w=[a,c,d]}}b.doos(0,y-.045,q+.002,.058,.084,.004,'#f6f8fb',MAT.plastic);b.doos(0,y+.015,q+.0045,.058,.024,.002,'#2f80ed',MAT.plastic);b.doos(0,y-.028,q+.0045,.024,.03,.002,hex(huid),MAT.plastic)}
  // sjaal: een losse lus om de hals met een uiteinde voorlangs
  if(o.sjaal)vorm(b,[V.schijf([0,H+.475*maat,.0],1,.036,.108*maat,.03,.02,.05*maat),V.schijf([.004,H+.44*maat,.014],1,.03,.118*maat,.028,.02,.06*maat),V.cap([.035,H+.43*maat,.1*maat],[.052,H+.2*maat,.125*maat],.03,.036,.03)],{cel:.0085,mat:MAT.stof,kl:o.sjaal,rim:(x,y,z)=>.0035*Math.sin(y*120+Math.atan2(x,z)*5)});
  }
  // handen, onderarmen, manchetten
  for(const[q,N,U,P]of handen){const g=maat*(v?.88:1.04),l=[];q.vingers.forEach((w,i)=>{l.push(V.cap(w[0],w[1],.0135*g,.0118*g,.012),V.cap(w[1],w[2],.0092*g,.0084*g,.005),V.cap(w[2],w[3],.0083*g,.0066*g,.003))});l.push(V.cap(q.duim[0],q.duim[1],.0145*g,.0105*g,.014),V.cap(q.duim[1],q.duim[2],.0102*g,.008*g,.004),V.cap(sub(P,mul(U,.05)),add(P,mul(U,.02)),.0225*g,.021*g,.018));vorm(b,l,{cel:.0058,mat:MAT.huid,kl:huid,ao:8});
   if(!o.kort)vorm(b,[V.cap(sub(P,mul(U,.03)),sub(P,mul(U,.004)),(v?.0295:.034)*maat,(v?.0295:.034)*maat)],{cel:.008,mat:MAT.stof,kl:tint(snit,.75)})}
  if(o.tas&&doe('arm1')){const P=handen.find(h=>h[4]===1)[3],x=P[0]+.03,y=P[1]-.085,z=P[2],W=typeof o.tas==='string'?o.tas:'#ffffff';for(const k of[-1,1])b.buis([x,y-.2,z+k*.07],[x,y+.02,z+k*.02],.005,'#3a2c26',MAT.stof,.005,6);b.doos(x,y-.46,z,.1,.28,.25,W,MAT.stof);b.doos(x+.052,y-.37,z,.004,.08,.16,W==='#ffffff'?'#ff5900':'#ffffff',MAT.stof)}
  for(const l of onder)vorm(b,l,{cel:.0085,mat:MAT.huid,kl:huid});
  if(A==='voor'&&!zit&&!o.leeg&&!o.deel){const c=T(.0,.215,.3),X=norm([1,0,.12]),Yy=norm([-.03,.62,.78]),Nn=cross(Yy,X),q=(a,e,n)=>add(c,add(add(mul(X,a),mul(Yy,e)),mul(Nn,n)));for(const[w,h,n,kl,e]of[[.125,.088,0,'#1a1e24',MAT.plastic],[.116,.079,.0052,'#8fc4ff',.85]]){const P=[q(-w,-h,n),q(w,-h,n),q(w,h,n),q(-w,h,n)],O=P.map(p=>add(p,mul(Nn,-.009)));b.vlak(...P,hex(kl),e);if(!n){b.vlak(O[3],O[2],O[1],O[0],hex(kl),e);for(let i=0;i<4;i++)b.vlak(O[i],O[(i+1)%4],P[(i+1)%4],P[i],hex(kl),e)}}}
  // hoofd, iets gedraaid zodat iemand niet als een pop staat
  if(doe('hoofd'))b.op(0,H+.668*maat,.01,o.deel?0:o.kop??.12*(o.los||1),b=>{const k=1.1*maat,w=new Bouw();gezicht(w,o);const S=b.v.length/10;for(let i=0;i<w.v.length;i+=10)b.v.push(...b.p([w.v[i]*k,w.v[i+1]*k,w.v[i+2]*k]),...b.d([w.v[i+3],w.v[i+4],w.v[i+5]]),w.v[i+6],w.v[i+7],w.v[i+8],w.v[i+9]);for(const n of w.net)(b.net||(b.net=[])).push({...n,S:n.S+S})})})}
// draaipunten van een persoon uit losse delen
const scharnier=o=>{const k=o.maat||(o.v?.96:1),H=o.zit?.55:.92*k,s=o.v?.155:.184;return{hoofd:[0,H+.5*k,-.01],arm:[s*k,H+.425*k,-.012],been:[.078*k,H-.02*k,0]}};
