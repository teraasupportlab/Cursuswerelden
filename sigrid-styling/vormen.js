'use strict';
let FIJN=1; // groter dan 1 = grover net, voor telefoons
// Vloeiende vormen: losse bouwstenen smelten samen tot één glad oppervlak (zoals klei) en worden daarna een 3D-net.
// Materialen staan als negatief getal in de gloei-waarde van een punt; de shader in motor.js leest ze uit.
const MAT={plastic:-1,huid:-2,stof:-3,haar:-4,glas:-5,oog:-6,rubber:-7};
const V={
 // ellipsoide; p>2 geeft een bolle doos, h draait om de z-as
 ei(x,y,z,a,b,c,k=0,p=2,h=0){const m=Math.min(a,b,c),C=Math.cos(h),S=Math.sin(h),R=Math.max(a,b,c);return{k,lo:[x-R,y-R,z-R],hi:[x+R,y+R,z+R],d(X,Y,Z){let u=X-x,v=Y-y,w=Z-z;if(h){const t=u*C+v*S;v=v*C-u*S;u=t}u=Math.abs(u/a);v=Math.abs(v/b);w=Math.abs(w/c);
  if(p===2){const q=Math.sqrt(u*u+v*v+w*w);if(q<.25)return-m*.75;u/=a;v/=b;w/=c;return(q-1)*q/Math.sqrt(u*u+v*v+w*w)}
  const q=Math.pow(Math.pow(u,p)+Math.pow(v,p)+Math.pow(w,p),1/p);if(q<.25)return-m*.75;const g=Math.pow(q,1-p);u=Math.pow(u,p-1)*g/a;v=Math.pow(v,p-1)*g/b;w=Math.pow(w,p-1)*g/c;return(q-1)/Math.sqrt(u*u+v*v+w*w)}}},
 // ronde staaf van A naar B met straal r naar s
 cap(A,B,r,s=r,k=0){const[x,y,z]=A,e=B[0]-x,f=B[1]-y,g=B[2]-z,L=e*e+f*f+g*g||1e-9,R=Math.max(r,s);return{k,lo:[0,1,2].map(i=>Math.min(A[i],B[i])-R),hi:[0,1,2].map(i=>Math.max(A[i],B[i])+R),d(X,Y,Z){const u=X-x,v=Y-y,w=Z-z;let t=(u*e+v*f+w*g)/L;t=t<0?0:t>1?1:t;const a=u-e*t,b=v-f*t,c=w-g*t;return Math.sqrt(a*a+b*b+c*c)-r-(s-r)*t}}},
 // platte schijf met afgeronde rand; as 0, 1 of 2; gat = open midden
 schijf(c,as,half,r,rond=.01,k=0,gat=0){const i=(as+1)%3,j=(as+2)%3,e=[r,r,r];e[as]=half;return{k,lo:c.map((v,n)=>v-e[n]),hi:c.map((v,n)=>v+e[n]),d(X,Y,Z){const q=[X-c[0],Y-c[1],Z-c[2]],l=Math.sqrt(q[i]*q[i]+q[j]*q[j]),a=(gat?Math.abs(l-(r+gat)/2)-(r-gat)/2:l-r)+rond,b=Math.abs(q[as])-half+rond,A=Math.max(a,0),B=Math.max(b,0);return Math.sqrt(A*A+B*B)+Math.min(Math.max(a,b),0)-rond}}},
 min:(q,k=0)=>({op:1,k,d:q.d}),        // haal q eraf
 en:(d,k=0)=>({op:2,k,d}),             // houd alleen over waar d<0
 dik:v=>({op:3,k:0,v})};               // hele vorm zoveel dikker
function vormVeld(l,X,Y,Z){let d=1e3;for(let i=0;i<l.length;i++){const q=l[i],k=q.k;if(q.op===3){d-=q.v;continue}let e=q.d(X,Y,Z);if(q.op){if(q.op===1)e=-e;if(k){const h=k-Math.abs(d-e);d=Math.max(d,e)+(h>0?h*h/(4*k):0)}else if(e>d)d=e}else if(k){const h=k-Math.abs(d-e);d=Math.min(d,e)-(h>0?h*h/(4*k):0)}else if(e<d)d=e}return d}
// Maakt het net. o: cel = fijnheid in meter, kl = kleur of functie(x,y,z,n,kleur), mat, rim = kleine vervorming, ao = schaduw in hoeken
function vorm(b,l,o={}){const h=(o.cel||.012)*((o.cel||1)<.005&&FIJN<2?1:FIJN),mat=o.mat??MAT.plastic,rim=o.rim,B=6,lo=[9,9,9],hi=[-9,-9,-9],ex=o.dik||.012;for(const q of l)if(!q.op)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],q.lo[i]);hi[i]=Math.max(hi[i],q.hi[i])}
 const N=[0,1,2].map(i=>Math.ceil(((hi[i]-lo[i]+2*ex)/h+3)/B)*B+1),[nx,ny,nz]=N,x0=lo[0]-ex-h,y0=lo[1]-ex-h,z0=lo[2]-ex-h,G=new Float32Array(nx*ny*nz).fill(1),ix=(i,j,k)=>i+nx*(j+ny*k),R=h*B*.87+h*2.5,act=[];
 for(let k=0;k<nz-1;k+=B)for(let j=0;j<ny-1;j+=B)for(let i=0;i<nx-1;i+=B){const X=x0+(i+B/2)*h,Y=y0+(j+B/2)*h,Z=z0+(k+B/2)*h,d=vormVeld(l,X,Y,Z);
  if(Math.abs(d)>R*1.35){if(d<0)for(let c=0;c<=B;c++)for(let e=0;e<=B;e++)for(let a=0;a<=B;a++){const q=ix(i+a,j+e,k+c);if(G[q]===1)G[q]=-1}continue}
  // alleen de bouwstenen die hier meetellen
  const m=l.filter(q=>q.op===3||(q.op?(q.op===1?q.d(X,Y,Z)<R*1.5+q.k+ex:q.d(X,Y,Z)>-R*1.5-q.k-ex):q.d(X,Y,Z)<Math.max(d,0)+R*2.6+q.k+ex));act.push([i,j,k,m])}
 for(const[i,j,k,m]of act)for(let c=0;c<=B;c++)for(let e=0;e<=B;e++)for(let a=0;a<=B;a++){const X=x0+(i+a)*h,Y=y0+(j+e)*h,Z=z0+(k+c)*h;G[ix(i+a,j+e,k+c)]=vormVeld(m,X,Y,Z)}
 const id=new Int32Array(nx*ny*nz).fill(-1),S=b.v.length/10,I=[],E=.0009,kl0=typeof o.kl==='string'?hex(o.kl):o.kl;let n=0;
 for(const[i0,j0,k0,m]of act){const f=rim?(x,y,z)=>vormVeld(m,x,y,z)+rim(x,y,z):(x,y,z)=>vormVeld(m,x,y,z);
  for(let k=k0;k<k0+B;k++)for(let j=j0;j<j0+B;j++)for(let i=i0;i<i0+B;i++){let s=0,x=0,y=0,z=0,t=0;const g=[];for(let q=0;q<8;q++){const v=G[ix(i+(q&1),j+(q>>1&1),k+(q>>2))];g.push(v);if(v<0)s++}if(!s||s===8)continue;
   for(let q=0;q<8;q++)for(const r of[1,2,4])if(!(q&r)){const A=g[q],C=g[q|r];if(A<0!==C<0){const u=A/(A-C);x+=(q&1)+(r===1?u:0);y+=(q>>1&1)+(r===2?u:0);z+=(q>>2)+(r===4?u:0);t++}}
   x=x0+(i+x/t)*h;y=y0+(j+y/t)*h;z=z0+(k+z/t)*h;let p,a,c;
   // punt precies op het oppervlak leggen; dat maakt de vorm glad
   for(let r=0;r<3;r++){const A=f(x+E,y-E,z-E),C=f(x-E,y-E,z+E),D=f(x-E,y+E,z-E),F=f(x+E,y+E,z+E);p=A-C-D+F;a=-A-C+D+F;c=-A+C-D+F;const L=Math.sqrt(p*p+a*a+c*c)||1;p/=L;a/=L;c/=L;if(r<2){const d=clamp((A+C+D+F)/4,-h*.7,h*.7);x-=p*d;y-=a*d;z-=c*d}}
   let sch=1;if(o.ao!==0){for(const q of[.02,.05])sch-=Math.max(0,q-vormVeld(l,x+p*q,y+a*q,z+c*q))*(o.ao||9)*(q<.03?1:.5);sch=clamp(sch,.25,1)}
   const kl=typeof kl0==='function'?kl0(x,y,z,[p,a,c]):kl0;b.v.push(...b.p([x,y,z]),...b.d([p,a,c]),kl[0]*sch,kl[1]*sch,kl[2]*sch,mat);id[ix(i,j,k)]=n++}}
 const quad=(a,c,d,e)=>{if(a>=0&&c>=0&&d>=0&&e>=0)I.push(a,c,d,a,d,e)};
 for(const[i0,j0,k0]of act)for(let k=Math.max(k0,1);k<k0+B;k++)for(let j=Math.max(j0,1);j<j0+B;j++)for(let i=Math.max(i0,1);i<i0+B;i++){const s=G[ix(i,j,k)]<0;
  if(s!==G[ix(i+1,j,k)]<0)quad(id[ix(i,j,k)],id[ix(i,j-1,k)],id[ix(i,j-1,k-1)],id[ix(i,j,k-1)]);
  if(s!==G[ix(i,j+1,k)]<0)quad(id[ix(i,j,k)],id[ix(i-1,j,k)],id[ix(i-1,j,k-1)],id[ix(i,j,k-1)]);
  if(s!==G[ix(i,j,k+1)]<0)quad(id[ix(i,j,k)],id[ix(i-1,j,k)],id[ix(i-1,j-1,k)],id[ix(i,j-1,k)])}
 (b.net||(b.net=[])).push({S,n,I});return b}
// Hand aan een pols: U = richting van de vingers, N = kant waar de vingers naartoe buigen, duim = kant van de duim (1 of -1)
function handPunten(pols,U,N,duim,s=1,bocht=.25,spreid=.1){U=norm(U);N=norm(sub(N,mul(U,dot(N,U))));const Z=mul(cross(U,N),duim),P=(a,b,c)=>add(pols,add(add(mul(U,a*s),mul(Z,b*s)),mul(N,c*s))),vingers=[];
 for(let i=0;i<4;i++){const b=.030-i*.0195,l=[.066,.075,.069,.052][i],hk=(1.5-i)*spreid,b1=bocht*(1+i*.12),b2=b1*2.3,A=P(.088-(i===3?.008:0),b,0),r=(x,h)=>add(add(mul(U,Math.cos(h)*Math.cos(hk)*x*s),mul(Z,Math.sin(hk)*x*s)),mul(N,Math.sin(h)*x*s)),B=add(A,r(l*.55,b1)),C=add(B,r(l*.5,b2));vingers.push([P(.022,b*.6,0),A,B,C])}
 return{vingers,duim:[P(.02,.022,.004),P(.058,.05,.016),P(.088,.06,.03)]}}

// ---------- bouwen op de achtergrond ----------
// taak: {soort:'aadje'|'saartje'}, {soort:'mens',o,ver} of {soort:'delen',o,ver} (losse lichaamsdelen om mee te bewegen)
const DELEN_MENS=['romp','hoofd','arm-1','arm1','been-1','been1'];
function voerUit(t){const f=FIJN,robot=t.soort==='aadje'||t.soort==='saartje';if(t.ver)FIJN=robot?1.6:2.7;let r;
 if(robot)r=t.soort==='aadje'?bouwAadje():bouwSaartje();else
 if(t.soort==='delen'){r={};for(const deel of DELEN_MENS)if(!t.o.zit||!deel.startsWith('been')){const b=new Bouw();persoon(b,0,0,0,{...t.o,deel});r[deel]=netData(b)}}
 else{const b=new Bouw();persoon(b,0,0,0,t.o);r=netData(b)}FIJN=f;return r}
const VERSIE=document.currentScript?.src.match(/\?.*$/)?.[0]||'';
const BOUW={klaar:new Map(),n:0,wacht:[],
 start(){if(this.w)return;this.w=[];const k=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||2)-1));for(let i=0;i<k;i++)try{const w=new Worker('bouwer.js'+VERSIE);w.vrij=true;
   w.onmessage=e=>{const f=this.klaar.get(e.data.n);this.klaar.delete(e.data.n);w.vrij=true;w.nu=null;f?.ok(e.data.r);this.deel()};
   // lukt een achtergrondwerker niet (bijvoorbeeld bij dubbelklikken op het bestand), dan bouwt de pagina het zelf
   w.onerror=e=>{e.preventDefault?.();this.w=this.w.filter(x=>x!==w);if(w.nu)this.wacht.unshift(w.nu);w.nu=null;this.deel()};this.w.push(w)}catch(e){}},
 vraag(taak,voor){this.start();return new Promise(ok=>{const n=this.n++;this.klaar.set(n,{ok});this.wacht[voor?'unshift':'push']({n,taak});this.deel()})},
 deel(){if(!this.w.length){const t=this.wacht.shift();if(t)setTimeout(()=>{const f=this.klaar.get(t.n);this.klaar.delete(t.n);f?.ok(voerUit(t.taak));this.deel()},0);return}
  for(const w of this.w)if(w.vrij&&this.wacht.length){w.vrij=false;w.nu=this.wacht.shift();w.postMessage({...w.nu,fijn:FIJN})}}};

// ---------- personen in de wereld ----------
// Elk uiterlijk wordt één keer gebouwd: eerst licht (voor in de verte), en fijn zodra je dichtbij komt.
const BEELD=new Map(),laadNet=d=>d.v instanceof Float32Array?meshVan(d):Object.fromEntries(Object.entries(d).map(([k,v])=>[k,meshVan(v)]));
function figuurVan(soort,o){const s=soort+JSON.stringify(o);let w=BEELD.get(s);if(!w){w={soort,o,ver:null,fijn:null,gevraagd:false};BEELD.set(s,w);BOUW.vraag({soort,o,ver:true}).then(d=>w.ver=laadNet(d))}return w}
function kiesBeeld(w,a){if(a<11&&!w.gevraagd){w.gevraagd=true;BOUW.vraag({soort:w.soort,o:w.o},true).then(d=>w.fijn=laadNet(d))}return a<7.5&&w.fijn||w.ver||w.fijn}
// zet een persoon neer in een bouwwerk; maakMesh geeft de lijst door aan het net
function mens(b,x,z,r,o={}){const{y=0,...u}=o;b.op(x,y,z,r,b=>{(b.mens||(b.mens=[])).push({m:mm(M.T(b.ox,b.oy,b.oz),M.RY(b.r)),w:figuurVan('mens',u)})})}
function trekMensen(u,lijst,F,eigen){if(!lijst)return;for(const q of lijst){const m=F?mm(F,q.m):q.m,d=sub([m[12],m[13]+1,m[14]],kijk.oog);if(dot(d,kijk.as.z)>1.2)continue;const k=kiesBeeld(q.w,Math.hypot(...d));if(!k)continue;gl.uniform1f(u.uEigen,Math.max(eigen||0,.85));gl.uniformMatrix4fv(u.uMod,false,m);trek(k)}}
