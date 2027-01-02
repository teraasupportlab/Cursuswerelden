'use strict';
// Omgeving: afgeronde randen, materialen (hout, baksteen, stucwerk, gras), bladeren en meubels. In alle werelden gelijk.
// De materialen staan als negatief getal in de gloei-waarde; motor.js tekent ze.
const OMG={hout:-8,blad:-9,metaal:-10,baksteen:-11,stuc:-12,gras:-13,asfalt:-14,dakpan:-15,plank:-16};
const MATKL={};
for(const[m,l]of Object.entries({
 hout:['#c0905f','#7d5a3c','#b98a5a','#ead9c4','#e8dcc8','#d8c5a8','#8a6a55','#6a4b35','#5a4232','#4c3a32','#5c4a42','#b98f63','#c9b494'],
 plank:['#d9b48c','#cdb394'],
 metaal:['#4c4543','#5b666b','#4b4543','#4b5559','#aab2b6','#8b98a5','#4a5a6e','#7c878b','#c0c6c9','#aeb6bd'],
 baksteen:['#b5654a','#d9c3a0','#8f6f9e','#c98a5a','#a9b3bd','#9c5b4a','#d9774f','#9a5f4c','#7c5a4c','#c8694c','#7a4a3a'],
 stuc:['#f6ede4','#f4eef8','#f1e4d6','#dfe7ef','#c3ced9','#8fa0b3','#f1efe8','#bfe3df','#f3e6d3','#e7c9a8','#f4e7cf','#c3cbc4','#e6e8ea','#eef2f8','#c5ccd0','#d9cfc2','#b9c8c9','#cfc3bb','#4a5563','#5b5f6b','#46505a'],
 gras:['#4f6a4c','#5f7d5c','#7fae62','#5d9150'],
 asfalt:['#5b636c','#3c424a','#565d66','#8f8c95','#c9cac3','#98a1aa']}))for(const k of l)MATKL[k]=OMG[m];
const matVan=(kl,e)=>e||typeof kl!=='string'?e||0:MATKL[kl]||0;

// blok met afgeronde randen: midden x/z, onderkant y, r = straal van de rand
Bouw.prototype.blok=function(x,y,z,w,h,d,kl,r,e=0){const c=typeof kl==='string'?hex(kl):kl,H=[w/2-r,h/2-r,d/2-r],C=[x,y+h/2,z],P=(s,n)=>[0,1,2].map(i=>C[i]+s[i]*H[i]+n[i]*r),E=(i,s)=>{const n=[0,0,0];n[i]=s;return n},q=(a,b,c2,d2,na,nb,nc,nd)=>{this.t(a,b,c2,na,nb,nc,c,e);this.t(a,c2,d2,na,nc,nd,c,e)};
 if(r>=.04){const m=3,L=[];for(const s of[-1,1])for(let k=0;k<=m;k++)L.push([s,Math.tan((s<0?k-m:k)/m*.7854)]);
  for(let a=0;a<3;a++)for(const s of[-1,1]){const i=(a+1)%3,j=(a+2)%3,R=L.map(([u,tu])=>L.map(([v,tv])=>{const n=[0,0,0],k=[0,0,0];n[a]=s;n[i]=tu;n[j]=tv;k[a]=s;k[i]=u;k[j]=v;const N=norm(n);return[P(k,N),N]}));for(let x=0;x<L.length-1;x++)for(let y=0;y<L.length-1;y++){const A=R[x][y],B=R[x+1][y],D=R[x+1][y+1],F=R[x][y+1];q(A[0],B[0],D[0],F[0],A[1],B[1],D[1],F[1])}}return this}
 for(let a=0;a<3;a++){const i=(a+1)%3,j=(a+2)%3,S=(s,u,v)=>{const k=[0,0,0];k[a]=s;k[i]=u;k[j]=v;return k};
  for(const s of[-1,1]){const n=E(a,s);q(P(S(s,-1,-1),n),P(S(s,1,-1),n),P(S(s,1,1),n),P(S(s,-1,1),n),n,n,n,n)}
  // randen langs as a
  for(const u of[-1,1])for(const v of[-1,1]){const n1=E(i,u),n2=E(j,v);q(P(S(-1,u,v),n1),P(S(1,u,v),n1),P(S(1,u,v),n2),P(S(-1,u,v),n2),n1,n1,n2,n2)}}
 for(const s of[-1,1])for(const u of[-1,1])for(const v of[-1,1]){const k=[s,u,v],a=E(0,s),b=E(1,u),g=E(2,v);this.t(P(k,a),P(k,b),P(k,g),a,b,g,c,e)}return this};
{const B=Bouw.prototype,doos=B.doos,cil=B.cil,bol=B.bol,ring=B.ring;
 B.doos=function(x,y,z,w,h,d,kl,e=0){const k=Math.min(w,h,d);e=matVan(kl,e);if(e>0||k<.014)return doos.call(this,x,y,z,w,h,d,kl,e);return this.blok(x,y,z,w,h,d,kl,Math.min(.028,k*.24),e)};
 B.cil=function(x,y,z,r,h,kl,e=0,r2=r,n){n=n||(r>.06?30:16);if(r>.14)n=Math.max(n,r>.6?44:24);return cil.call(this,x,y,z,r,h,kl,matVan(kl,e),r2,n)};
 B.bol=function(x,y,z,r,kl,e=0,sy=1,van=0,tot=1,n){n=n||(r>.08?24:14);if(r>.15)n=Math.max(n,20);return bol.call(this,x,y,z,r,kl,e,sy,van,tot,n)};
 B.ring=function(x,y,z,r0,r1,kl,e=0,n=64){return ring.call(this,x,y,z,r0,r1,kl,matVan(kl,e),n)}}

// ---------- planten en bomen ----------
const zaad=s=>()=>{s=(s*16807+11)%2147483647;return s/2147483647};
const kleurMaal=(c,f)=>c.map(v=>v*f);
// gebogen blad: p = steel, r = richting, L lang, W breed, hang = hoe ver de punt zakt
function blad(b,p,r,L,W,kl,hang=.3,n=5){r=norm(r);const z=norm(cross(r,Math.abs(r[1])>.95?[1,0,0]:[0,1,0])),rij=[];for(let i=0;i<=n;i++){const t=i/n,w=W*.5*Math.pow(Math.sin(Math.PI*Math.pow(t,.72)),.8)*(i===n?0:1),m=add(add(p,mul(r,L*t)),[0,-hang*L*t*t,0]);rij.push([add(add(m,mul(z,-w)),[0,w*.35,0]),m,add(add(m,mul(z,w)),[0,w*.35,0])])}
 const N=(a,c,d)=>{const q=norm(cross(sub(c,a),sub(d,a)));return q[1]<0?mul(q,-1):q},licht=kleurMaal(kl,1.12);for(let i=0;i<n;i++)for(const s of[0,1]){const A=rij[i][s],B=rij[i][s+1],C=rij[i+1][s+1],D=rij[i+1][s],q=i===0?N(rij[0][1],C,D):i===n-1?N(A,B,rij[n][1]):N(A,B,C);b.t(A,B,C,q,q,q,s?licht:kl,OMG.blad);b.t(A,C,D,q,q,q,s?licht:kl,OMG.blad)}}
function plant(b,x,z,s=1,y=0){const R=zaad(Math.round(Math.abs(x*131+z*977+s*57))+7),pot=K.turq?'#c9704a':'#e9dccf';
 b.cil(x,y,z,.14*s,.3*s,pot,0,.19*s,30);b.cil(x,y+.29*s,z,.205*s,.045*s,pot,0,.21*s,30);b.cil(x,y+.3*s,z,.175*s,.036*s,'#3a2a20',0,.175*s,24);
 const g=['#3f7d45','#4f9150','#37703f','#5b9c55'].map(k=>hex(k)),n=17;for(let i=0;i<n;i++){const a=i*2.39996+R()*.5,t=i/(n-1),hoog=(.5+.62*t+.08*R())*s,uit=(.27-.17*t+.05*R())*s,d=[Math.cos(a),0,Math.sin(a)],v=[x+d[0]*.03*s,y+.32*s,z+d[2]*.03*s],m=[x+d[0]*uit*.45,y+hoog*.72+.06*s,z+d[2]*uit*.45],e=[x+d[0]*uit,y+hoog,z+d[2]*uit];
  b.buis(v,m,.011*s,'#4b7a42',OMG.blad,.009*s,6);b.buis(m,e,.009*s,'#4b7a42',OMG.blad,.006*s,6);blad(b,e,[d[0],.55*t+.12,d[2]],(.33-.07*t+.05*R())*s,(.17-.03*t)*s,g[i%4],.42-.2*t)}}
// boomkroon van losse bladeren om een donkere kern
function kroon(b,wolken,kl,n,m,R){const c=hex(kl);for(const[x,y,z,r,sy]of wolken){b.ei(x,y,z,r*.82,r*.82*sy,r*.82,kleurMaal(c,.5),OMG.blad,12);const k=Math.round(n*r*r);
  for(let i=0;i<k;i++){const h=1-2*(i+.5)/k,q=Math.sqrt(1-h*h),a=i*2.39996+R()*.6,N=[Math.cos(a)*q,h,Math.sin(a)*q],f=r*(.8+.27*R()),p=[x+N[0]*f,y+N[1]*f*sy,z+N[2]*f];
   const t=norm(cross(N,[R()-.5,R()-.5,R()-.5])),u=cross(N,t),l=m*(.75+.5*R()),kan=(R()-.35)*.8,T=add(mul(t,l),mul(N,l*kan)),U=mul(u,l*.5),v=kleurMaal(c,(.72+.4*R())*(.8+.25*Math.max(N[1],-.4))),L=norm(add(N,mul(t,-.25*kan)));
   b.t(sub(p,T),add(p,U),add(p,T),L,L,L,v,OMG.blad);b.t(sub(p,T),add(p,T),sub(p,U),L,L,L,v,OMG.blad)}}}
function boom(b,x,z,s=1,t=0){const R=zaad(Math.round(Math.abs(x*313+z*71+t*17))+3),ver=Math.hypot(x,z)>36,bast='#6a4b35';
 if(t%3===1){b.cil(x,0,z,.13*s,1.2*s,bast,0,.09*s,14);const c=hex('#3f7557');b.cil(x,.85*s,z,1.0*s,3.4*s,kleurMaal(c,.45),OMG.blad,.01,14);const n=ver?170:520,m=(ver?.34:.2)*s;for(let i=0;i<n;i++){const k=i/n,h=(.8+3.5*k)*s,q=(1.28*(1-k)+.04)*s*(.84+.22*R())*(.86+.14*Math.cos(k*44)),a=i*2.39996,d=[Math.cos(a),0,Math.sin(a)],p=[x+d[0]*q,h,z+d[2]*q],u=[-d[2],0,d[0]],T=[d[0]*m,-m*.5,d[2]*m],v=kleurMaal(c,.7+.55*R()),N=norm([d[0],.5,d[2]]);b.t(sub(p,T),add(p,mul(u,m*.45)),add(p,T),N,N,N,v,OMG.blad);b.t(sub(p,T),add(p,T),sub(p,mul(u,m*.45)),N,N,N,v,OMG.blad)}return}
 const kl=['#5f9a55','#74a94f','#4d8a5c','#8bb457'][t%4];b.cil(x,0,z,.17*s,1.9*s,bast,0,.1*s,16);
 const W=[[x,2.75*s,z,1.02*s,.95],[x+.72*s,2.35*s,z+.3*s,.72*s,.9],[x-.66*s,2.45*s,z-.3*s,.75*s,.9],[x-.1*s,2.3*s,z+.68*s,.64*s,.88],[x+.2*s,3.3*s,z-.2*s,.66*s,.9]];
 if(!ver)for(const w of W.slice(1))b.buis([x,1.35*s,z],[mix(x,w[0],.8),w[1]-.15*s,mix(z,w[2],.8)],.065*s,bast,OMG.hout,.03*s,8);kroon(b,W,kl,(ver?75:240)/(s*s),(ver?.27:.15)*s,R)}

// ---------- meubels ----------
// gebogen plaat, bijvoorbeeld een rugleuning: midden x, onderkant y, voorkant z, bol = diepte van de bocht
function gebogen(b,x,y,z,w,h,bol,dik,kl,e=0){const c=hex(kl),n=10,P=(i,Y,d)=>{const u=i/n*2-1,zz=z-bol*(1-u*u)-d,k=.022*Math.pow(Math.abs(u),8);return[x+u*w/2,Y>0?y+h-k*2:y+k,zz]},N=(i,s)=>norm([-(i/n*2-1)*bol*4/w*s,0,s]);
 for(let i=0;i<n;i++){for(const[d,s]of[[0,1],[dik,-1]]){const a=P(i,0,d),q=P(i+1,0,d),r=P(i+1,1,d),t=P(i,1,d),n1=N(i,s),n2=N(i+1,s);b.t(a,q,r,n1,n2,n2,c,e);b.t(a,r,t,n1,n2,n1,c,e)}for(const Y of[0,1])b.vlak(P(i,Y,0),P(i+1,Y,0),P(i+1,Y,dik),P(i,Y,dik),c,e)}
 for(const i of[0,n])b.vlak(P(i,0,0),P(i,1,0),P(i,1,dik),P(i,0,dik),c,e)}
function stoel(b,x,z,r,kl=K.zalm||K.turq){const m='#4b4543';b.op(x,0,z,r,b=>{b.blok(0,.425,0,.43,.055,.42,kl,.024);gebogen(b,0,.58,-.165,.42,.34,.045,.026,kl);
 for(const i of[-1,1]){b.buis([i*.17,.43,.16],[i*.205,0,.2],.016,m,OMG.metaal,.011,10);b.buis([i*.17,.43,-.16],[i*.2,0,-.21],.016,m,OMG.metaal,.011,10);b.buis([i*.165,.43,-.17],[i*.165,.66,-.2],.013,m,OMG.metaal,.012,10)}b.buis([-.17,.4,.1],[.17,.4,.1],.011,m,OMG.metaal,.011,8)})}
function tafel(b,x,z,w,d,r=0,kl='#ead9c4',h=.74){const m='#4c4543';b.op(x,0,z,r,b=>{b.blok(0,h-.04,0,w,.04,d,kl,.014,matVan(kl,0));b.blok(0,h-.095,0,w-.16,.05,d-.16,m,.008,OMG.metaal);for(const i of[-1,1])for(const k of[-1,1]){b.buis([i*(w/2-.1),h-.06,k*(d/2-.1)],[i*(w/2-.06),.012,k*(d/2-.06)],.026,m,OMG.metaal,.017,12);b.cil(i*(w/2-.06),0,k*(d/2-.06),.022,.014,'#22252a',0,.022,10)}})}
// laptop: scherm kijkt naar lokale +z; geeft de schermplaat terug
function laptop(b,x,y,z,r,c,o={}){let p;b.op(x,y,z,r,b=>{const w=o.w||.46,h=w*.64,d=w*.68,al='#aab2b6';b.blok(0,0,w*.36,w,.018,d,al,.007,OMG.metaal);b.doos(0,.0172,w*.25,w*.9,.002,w*.34,'#2c3338');
 const k=w*.9/13;for(let j=0;j<4;j++)for(let i=0;i<12;i++)if(j<3||i<3||i>8){const X=-w*.45+k*(i+1)+(j%2-.5)*k*.25,Z=w*.12+j*w*.083;b.vlak([X-k*.41,.0212,Z+w*.034],[X+k*.41,.0212,Z+w*.034],[X+k*.41,.0212,Z-w*.034],[X-k*.41,.0212,Z-w*.034],[.09,.1,.11])}b.vlak([-k*2.4,.0212,w*.403],[k*2.4,.0212,w*.403],[k*2.4,.0212,w*.335],[-k*2.4,.0212,w*.335],[.09,.1,.11]);
 b.doos(0,.0172,w*.56,w*.3,.0022,w*.17,'#98a1a6');b.blok(0,.014,-.02,w,h+.006,.016,'#23292d',.006,-1);if(c)p=maak(b,0,.035,-.004,w*.93,h*.9,c,{gloei:.95})});return p}
function monitor(b,x,y,z,w,c){const h=w*.6;b.cil(x,y,z-.02,w*.16,.014,K.zwart,0,w*.15,30);b.blok(x,y,z-.06,.055,.3,.022,K.zwart,.008,OMG.metaal);b.blok(x,y+.165,z-.02,w+.045,h+.055,.034,K.zwart,.012,-1);b.blok(x,y+.24,z-.05,w*.6,h*.6,.04,K.zwart,.014);return maak(b,x,y+.195,z+.004,w,h,c,{gloei:.95})}
// zitbank of fauteuil met losse kussens: n = aantal kussens, arm = kleur van de leuningen (leeg = geen leuningen)
function zitbank(b,x,z,w,d,kl,arm,n=2){const st=-3,k=(w-(arm?.24:.02))/n;b.blok(x,.09,z,w-.02,.2,d-.04,kl,.05,st);b.blok(x,.2,z-d/2+.1,w-.04,.66,.17,kl,.07,st);
 for(let i=0;i<n;i++){const X=x+(i-(n-1)/2)*k;b.blok(X,.27,z+.06,k-.012,.17,d-.14,kl,.065,st);b.blok(X,.4,z-d/2+.24,k-.02,.44,.17,kl,.075,st)}
 if(arm)for(const s of[-1,1])b.blok(x+s*w/2,.09,z,.21,.55,d,arm,.085,st);for(const s of[-1,1])for(const t of[-1,1])b.cil(x+s*(w/2-.12),0,z+t*(d/2-.12),.022,.1,'#4b4543',0,.03,12)}
// struikje met bloemen; een groene kleur geeft alleen blad
function struik(b,x,y,z,r,kl){const R=zaad(Math.round(Math.abs(x*719+z*337))+5),c=hex(kl),groen=c[1]>c[0]&&c[1]>c[2];kroon(b,[[x,y,z,r,.85]],groen?kl:'#5f9a55',95/(r*r),r*.3,R);if(groen)return;
 for(let i=0;i<9;i++){const h=.95-.75*(i+.5)/9,q=Math.sqrt(1-h*h),a=i*2.39996+R(),N=[Math.cos(a)*q,h,Math.sin(a)*q],p=[x+N[0]*r*1.1,y+h*r*.98,z+N[2]*r*1.1],t=norm(cross(N,[.3,.2,1])),u=cross(N,t),L=r*(.26+.08*R());
  for(let k=0;k<6;k++){const g=k*1.0472,P=w=>add(mul(t,Math.cos(g+w)),mul(u,Math.sin(g+w))),top=add(add(p,mul(P(0),L)),mul(N,L*.25));b.t(p,add(p,mul(P(-.5),L*.75)),top,N,N,N,kleurMaal(c,.9),OMG.blad);b.t(p,top,add(p,mul(P(.5),L*.75)),N,N,N,c,OMG.blad)}b.bol(p[0]+N[0]*.005,p[1]+N[1]*.005,p[2]+N[2]*.005,L*.24,'#f2c14e',0,1,0,1,6)}}
