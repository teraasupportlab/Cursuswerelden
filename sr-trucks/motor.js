'use strict';
// Kleine eigen 3D-motor (WebGL2, zonder bibliotheken).
const $=id=>document.getElementById(id),cv=$('gl');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,u)=>a+(b-a)*u,ease=u=>{u=clamp(u);return u*u*(3-2*u)};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},mix3=(a,b,u)=>a.map((v,i)=>mix(v,b[i],u));
const hex=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);
function look(e,c){const z=norm(sub(e,c)),x=norm(cross([0,1,0],z)),y=cross(z,x);return{m:[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1],x,y,z}}
function mm(a,b){const o=Array(16).fill(0);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o}
// 4x4-matrices (kolom voor kolom), voor de bewegende delen van de gidsen
const M={I:()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],T:(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],S:(x,y,z)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],
 RY:a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},RX:a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},RZ:a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]}};
const keer=(...l)=>l.reduce((a,b)=>mm(a,b));
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};

let gl=null;try{gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'})}catch(e){}

// ---------- vormen bouwen ----------
class Bouw{
 constructor(){this.v=[];this.ox=this.oy=this.oz=0;this.r=0}
 op(x,y,z,r,fn){const s=[this.ox,this.oy,this.oz,this.r];const p=this.p([x,y,z]);[this.ox,this.oy,this.oz]=p;this.r+=r;fn(this);[this.ox,this.oy,this.oz,this.r]=s;return this}
 d(n){const c=Math.cos(this.r),s=Math.sin(this.r);return[n[0]*c+n[2]*s,n[1],-n[0]*s+n[2]*c]}
 p(a){const q=this.d(a);return[q[0]+this.ox,q[1]+this.oy,q[2]+this.oz]}
 t(a,b,c,na,nb,nc,col,e){for(const[p,n]of[[a,na],[b,nb],[c,nc]])this.v.push(...this.p(p),...this.d(n),...col,e)}
 vlak(a,b,c,d,col,e=0){const n=norm(cross(sub(b,a),sub(d,a)));this.t(a,b,c,n,n,n,col,e);this.t(a,c,d,n,n,n,col,e)}
 // doos: midden x/z, onderkant y
 doos(x,y,z,w,h,d,kl,e=0){const c=typeof kl==='string'?hex(kl):kl,a=x-w/2,b=x+w/2,f=y+h,g=z-d/2,k=z+d/2;
  this.vlak([a,y,k],[b,y,k],[b,f,k],[a,f,k],c,e);this.vlak([b,y,g],[a,y,g],[a,f,g],[b,f,g],c,e);this.vlak([b,y,k],[b,y,g],[b,f,g],[b,f,k],c,e);this.vlak([a,y,g],[a,y,k],[a,f,k],[a,f,g],c,e);this.vlak([a,f,k],[b,f,k],[b,f,g],[a,f,g],c,e);this.vlak([a,y,g],[b,y,g],[b,y,k],[a,y,k],c,e);return this}
 cil(x,y,z,r,h,kl,e=0,r2=r,n=18){const c=typeof kl==='string'?hex(kl):kl,up=[0,1,0];for(let i=0;i<n;i++){const A=i/n*6.28319,B=(i+1)/n*6.28319,a=[Math.cos(A),0,Math.sin(A)],b=[Math.cos(B),0,Math.sin(B)],P=(q,R,Y)=>[x+q[0]*R,Y,z+q[2]*R],k=(r-r2)/h,na=norm([a[0],k,a[2]]),nb=norm([b[0],k,b[2]]);
  this.t(P(a,r,y),P(b,r2,y+h),P(b,r,y),na,nb,nb,c,e);this.t(P(a,r,y),P(a,r2,y+h),P(b,r2,y+h),na,na,nb,c,e);if(r2>.001)this.t([x,y+h,z],P(b,r2,y+h),P(a,r2,y+h),up,up,up,c,e)}return this}
 bol(x,y,z,r,kl,e=0,sy=1,van=0,tot=1,n=14){const c=typeof kl==='string'?hex(kl):kl,m=Math.ceil(n/2);const P=(i,j)=>{const a=i/n*6.28319,t=mix(van,tot,j/m)*Math.PI;return[Math.sin(t)*Math.cos(a),Math.cos(t),Math.sin(t)*Math.sin(a)]},Q=q=>[x+q[0]*r,y+q[1]*r*sy,z+q[2]*r];
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=P(i,j),b=P(i+1,j),d=P(i+1,j+1),f=P(i,j+1);this.t(Q(a),Q(b),Q(d),a,b,d,c,e);this.t(Q(a),Q(d),Q(f),a,d,f,c,e)}return this}
 ring(x,y,z,r0,r1,kl,e=0,n=64){const c=hex(kl),u=[0,1,0];for(let i=0;i<n;i++){const A=i/n*6.28319,B=(i+1)/n*6.28319,P=(a,r)=>[x+Math.cos(a)*r,y,z+Math.sin(a)*r];this.t(P(A,r0),P(B,r1),P(A,r1),u,u,u,c,e);if(r0>0)this.t(P(A,r0),P(B,r0),P(B,r1),u,u,u,c,e)}return this}
 // ronde buis van a naar b (straal r1 bij a, r2 bij b), met dichte uiteinden
 buis(a,b,r1,kl,e=0,r2=r1,n=14){const c=typeof kl==='string'?hex(kl):kl,L=Math.hypot(...sub(b,a))||1,z=norm(sub(b,a)),x=norm(cross(Math.abs(z[1])>.95?[1,0,0]:[0,1,0],z)),y=cross(z,x),k=(r1-r2)/L,R=A=>add(mul(x,Math.cos(A)),mul(y,Math.sin(A))),mz=mul(z,-1);
  for(let i=0;i<n;i++){const ra=R(i/n*6.28319),rb=R((i+1)/n*6.28319),a1=add(a,mul(ra,r1)),b1=add(a,mul(rb,r1)),a2=add(b,mul(ra,r2)),b2=add(b,mul(rb,r2)),na=norm(add(ra,mul(z,k))),nb=norm(add(rb,mul(z,k)));
   this.t(a1,b1,b2,na,nb,nb,c,e);this.t(a1,b2,a2,na,nb,na,c,e);if(r2>.001)this.t(b,a2,b2,z,z,z,c,e);if(r1>.001)this.t(a,b1,a1,mz,mz,mz,c,e)}return this}
 // ellipsoide met eigen straal per as
 ei(x,y,z,rx,ry,rz,kl,e=0,n=18){const c=typeof kl==='string'?hex(kl):kl,m=Math.ceil(n/2),P=(i,j)=>{const a=i/n*6.28319,t=j/m*Math.PI;return[Math.sin(t)*Math.cos(a),Math.cos(t),Math.sin(t)*Math.sin(a)]},Q=q=>[x+q[0]*rx,y+q[1]*ry,z+q[2]*rz],N=q=>norm([q[0]/rx,q[1]/ry,q[2]/rz]);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=P(i,j),b=P(i+1,j),d=P(i+1,j+1),f=P(i,j+1);this.t(Q(a),Q(b),Q(d),N(a),N(b),N(d),c,e);this.t(Q(a),Q(d),Q(f),N(a),N(d),N(f),c,e)}return this}
 // staaf van a naar b
 staaf(a,b,w,kl,e=0){const c=typeof kl==='string'?hex(kl):kl,z=norm(sub(b,a)),x=norm(cross(Math.abs(z[1])>.95?[1,0,0]:[0,1,0],z)),y=cross(z,x),q=(p,i,j)=>add(p,add(mul(x,i*w/2),mul(y,j*w/2))),A=[q(a,-1,-1),q(a,1,-1),q(a,1,1),q(a,-1,1)],B=[q(b,-1,-1),q(b,1,-1),q(b,1,1),q(b,-1,1)];for(let i=0;i<4;i++){const j=(i+1)%4;this.vlak(A[i],A[j],B[j],B[i],c,e)}this.vlak(...B,c,e);this.vlak(A[3],A[2],A[1],A[0],c,e);return this}
}

// ---------- shaders ----------
const KOP='#version 300 es\nprecision highp float;precision highp int;precision highp sampler2DShadow;\n';
const LICHT=`uniform vec3 uCam,uSun;uniform vec4 uZ[7];uniform float uAlles,uDag,uMist,uT,uEigen;uniform mat4 uLVP;uniform sampler2DShadow uSh;
float leven(vec3 p){float a=uAlles;if(a>.99)return 1.;for(int i=0;i<7;i++)a=max(a,1.-smoothstep(uZ[i].z-5.,uZ[i].z,distance(p.xz,uZ[i].xy)));return a;}
float golf(vec3 p){float a=0.;for(int i=0;i<7;i++)if(uZ[i].w>.002){float d=distance(p.xz,uZ[i].xy)-uZ[i].z+2.;a+=exp(-d*d*.5)*uZ[i].w;}return a;}
float schaduw(vec3 p,vec3 n){vec4 q=uLVP*vec4(p+n*.05,1.);vec3 s=q.xyz*.5+.5;if(s.x<0.||s.y<0.||s.x>1.||s.y>1.)return 1.;s.z-=.0012;float r=0.,k=1./2048.;for(int x=0;x<2;x++)for(int y=0;y<2;y++)r+=texture(uSh,vec3(s.xy+(vec2(x,y)-.5)*k*2.4,s.z));return r*.25;}
vec3 hemelkleur(vec3 d){float h=clamp(d.y,0.,1.);vec3 a=mix(vec3(.06,.085,.17),vec3(.62,.83,.92),uDag),b=mix(vec3(.006,.01,.035),vec3(.12,.42,.68),uDag);vec3 c=mix(a,b,pow(h,.55));float s=max(dot(d,uSun),0.);return c+mix(vec3(.10,.13,.22),vec3(1.,.75,.4),uDag)*(pow(s,12.)*.18+pow(s,400.)*2.5);}
vec3 toon(vec3 c){c=c*(c*2.2+.04)/(c*(c*1.95+.62)+.12);return pow(clamp(c,0.,1.),vec3(1./2.2));}
// zachte studio-weerspiegeling: donkere vloer, lichte lucht en twee lichtbakken
vec3 studio(vec3 r,vec3 K,vec3 T,float ruw){float e=mix(.04,.5,ruw);vec3 c=mix(vec3(.10,.11,.14),vec3(.62,.72,.86),smoothstep(-.25-e,.45+e,r.y));return c+vec3(1.,.95,.86)*smoothstep(.80-e,.93+e*.3,dot(r,K))*2.4*(1.-ruw*.7)+vec3(.55,.75,1.)*smoothstep(.72-e,.9+e*.3,dot(r,T))*1.5*(1.-ruw*.7);}
vec3 materiaal(vec3 col,vec3 n,vec3 p,vec3 v,float g,vec3 hemi,float sh){vec3 X=normalize(cross(vec3(0.,1.,0.),v)),K=normalize(v*.75+vec3(0.,.75,0.)-X*.85),T=normalize(-v*.75+vec3(0.,.55,0.)+X*1.);
 float huid=step(1.5,g)*step(g,2.5),stof=step(2.5,g)*step(g,3.5),haar=step(3.5,g)*step(g,4.5),glas=step(4.5,g)*step(g,5.5),oog=step(5.5,g)*step(g,6.5),rub=step(6.5,g);
 float ruw=.16+huid*.44+stof*.7+haar*.5-glas*.12-oog*.1+rub*.3,f0=.045+glas*.02,nk=dot(n,K),nv=max(dot(n,v),0.);
 vec3 dif=mix(vec3(max(nk,0.)),pow(vec3(clamp(nk*.5+.5,0.,1.)),vec3(1.35,1.65,1.8)),huid);dif=mix(dif,vec3(max((nk+.25)/1.25,0.)),stof);
 vec3 o=col*(hemi*.62+vec3(1.12,1.04,.94)*dif*.95+vec3(.45,.6,.85)*max(dot(n,T),0.)*.55+vec3(.5,.42,.34)*max(dot(n,uSun),0.)*sh);
 float fr=f0+(1.-f0)*pow(1.-nv,5.)*(1.-ruw*.75);o+=studio(reflect(-v,n),K,T,ruw)*fr*(1.-stof*.85);
 vec3 h=normalize(K+v);float gl=mix(260.,9.,sqrt(ruw));o+=vec3(1.,.96,.9)*pow(max(dot(n,h),0.),gl)*(.5*(1.-ruw)+.035)*(1.-stof);
 o+=col*haar*(pow(max(1.-abs(dot(n,normalize(h+vec3(0.,.25,0.)))-.93)*6.,0.),2.)*.35);
 o+=col*stof*pow(1.-nv,3.)*.5;o+=glas*col*1.6;return o;}
// oppervlakken van de omgeving: hout, bladeren, metaal, baksteen, stucwerk, gras, asfalt, dakpannen en planken
float rH(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*1.7+p.y*p.y);}
float rN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rH(i),rH(i+vec2(1,0)),f.x),mix(rH(i+vec2(0,1)),rH(i+vec2(1,1)),f.x),f.y);}
void oppervlak(float g,inout vec3 col,vec3 n,vec3 p,inout float gl){bool plat=abs(n.y)>.7;float d=distance(p,uCam),dicht=1.-smoothstep(5.,16.,d),mid=1.-smoothstep(16.,48.,d);vec2 q=plat?p.xz:vec2(dot(p,normalize(vec3(n.z,0.,-n.x)+vec3(1e-5))),p.y);
 if(!plat&&abs(n.y)<.5&&p.y>-.1)col*=mix(.76,1.,smoothstep(0.,.5,p.y));
 if(g<7.5)return;
 if(g<8.5||g>15.5){float w=rN(vec2(q.x*4.,q.y*.6)),f=d<16.?rN(vec2(q.x*46.+w*7.,q.y*2.1)):.5,k=rN(vec2(q.x*9.+w*3.,q.y*.7));col*=mix(1.,.78+.24*f+.2*k,max(dicht,.25*mid));gl=.5;
  if(g>15.5&&plat){float b=floor(q.x/.82),s=floor(q.y/3.4+rH(vec2(b,3.))*4.);col*=.88+.24*rH(vec2(b,s));float v=abs(fract(q.y/3.4+rH(vec2(b,3.))*4.)-.5);col*=1.-.35*dicht*smoothstep(.4975,.499,v);gl=.9;}}
 else if(g<9.5){col*=.9+.2*rN(q*9.);gl=.35;}
 else if(g<10.5){gl=1.7;}
 else if(g<11.5){vec2 b=q/vec2(.3,.1);vec2 w=fwidth(b)*1.2+.02;float r=floor(b.y);b.x+=.5*mod(r,2.);vec2 f=abs(fract(b)-.5);vec2 k=smoothstep(vec2(.5)-vec2(.035,.09)-w,vec2(.5)-vec2(.035,.09)+w*.3,f);float v=max(k.x,k.y),h=rH(vec2(floor(b.x),r));vec3 s=col*(.78+.4*h);col=mix(col,mix(s,mix(col,vec3(.62,.58,.53),.55),v*.8),mid);col*=.94+.12*rN(q*.7);gl=.06;}
 else if(g<12.5){if(d<16.)col*=mix(1.,.95+.06*rN(q*38.)+.04*rN(q*9.),dicht);col*=.96+.07*rN(q*.9);gl=.05;}
 else if(g<13.5){col*=.72+.34*rN(q*.55)+.26*rN(q*vec2(17.,13.))*mid+.12*rN(q*3.);gl=0.;}
 else if(g<14.5){col*=.9+.16*rN(q*.5)+.05*rN(q*6.)*mid+.2*(rN(q*70.)-.5)*dicht;gl=.25;}
 else{float y=p.y*1.5/.3,r=fract(y),x=fract(q.x/.28+.5*mod(floor(y),2.));col*=mix(1.,(.66+.5*r)*(.84+.22*sin(x*3.1416))*(.86+.28*rH(vec2(floor(q.x/.28+.5*mod(floor(y),2.)),floor(y)))),mid);gl=.15;}}
vec3 belicht(vec3 col,vec3 n,vec3 p,float em){float g=-em;em=max(em,0.);vec3 v=normalize(uCam-p);if(dot(n,v)<0.)n=-n;float gl0=.14;if(g<.5||g>7.5)oppervlak(g,col,n,p,gl0);float a=max(leven(p),uEigen),l=dot(col,vec3(.3,.6,.1));col=mix(mix(vec3(l)*vec3(.62,.74,.9),col,.36)*.5,col,a);
 float sh=schaduw(p,n),d=max(dot(n,uSun),0.)*sh;vec3 hemi=mix(vec3(.36,.31,.27),mix(vec3(.46,.54,.68),vec3(.56,.68,.80),uDag),n.y*.5+.5);
 hemi*=mix(.5,1.,max(uDag,a));vec3 o=col*(hemi*mix(.92,1.2,a)+mix(vec3(.20,.24,.36),vec3(1.5,1.28,1.0),max(uDag*.6,a))*d);float f=pow(1.-max(dot(n,v),0.),4.);o+=f*.05*hemi;if(g>.5&&g<7.5)o=materiaal(col,n,p,normalize(uCam-p),g,hemi,sh)*mix(.42,1.,max(a,uDag));else if(g>-.5){vec3 R=reflect(-v,n);float fr=gl0*(.05+.8*pow(1.-max(dot(n,v),0.),5.));o+=hemi*mix(.3,1.7,smoothstep(-.2,.7,R.y))*fr*mix(.45,1.,a)+vec3(1.,.9,.75)*pow(max(dot(n,normalize(v+uSun)),0.),70.)*gl0*sh*.35*max(uDag*.6,a);if(g>8.5&&g<9.5)o+=col*vec3(.9,1.,.45)*max(dot(-n,uSun),0.)*.55*sh*max(uDag*.6,a);}
 o+=col*em*mix(.08,1.,a)+vec3(.2,.55,1.)*golf(p)*.5;float m=1.-exp(-pow(distance(p,uCam)*uMist,2.));return mix(o,hemelkleur(normalize(vec3(p.x-uCam.x,0.02,p.z-uCam.z))),m);}`;
const P={};
function prog(n,vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,KOP+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(n+': '+gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(n+': '+gl.getProgramInfoLog(p));
 const u={};for(let i=0,k=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<k;i++){const a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a)}P[n]={p,u}}
let schT,schF,leegVao;
function startMotor(){
 const MV=`uniform mat4 uVP,uMod;vec3 zet(vec3 p){return (uMod*vec4(p,1.)).xyz;}vec3 dr(vec3 p){return mat3(uMod)*p;}`;
 prog('vorm',MV+`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in float e;out vec3 vP,vN,vC;out float vE;void main(){vP=zet(a);vN=dr(n);vC=c;vE=e;gl_Position=uVP*vec4(vP,1.);}`,LICHT+`in vec3 vP,vN,vC;in float vE;out vec4 o;void main(){o=vec4(toon(belicht(vC,normalize(vN),vP,vE)),1.);}`);
 prog('diep',`uniform mat4 uVP;layout(location=0)in vec3 a;void main(){gl_Position=uVP*vec4(a,1.);}`,`void main(){}`);
 prog('plaat',`uniform mat4 uVP;layout(location=0)in vec3 a;layout(location=1)in vec2 b;out vec3 vP;out vec2 q;void main(){vP=a;q=b;gl_Position=uVP*vec4(a,1.);}`,LICHT+`uniform sampler2D uTex;uniform vec3 uN;uniform float uGloei,uKnip;in vec3 vP;in vec2 q;out vec4 o;void main(){vec4 t=texture(uTex,q);if(t.a<uKnip)discard;vec3 c=pow(t.rgb/max(t.a,.001),vec3(2.2));vec3 r=mix(belicht(c,uN,vP,0.),c*1.25*mix(.5,1.,leven(vP)),uGloei);o=vec4(toon(r)*t.a,t.a);}`);
 prog('hemel',`out vec2 q;void main(){q=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(q,1.,1.);}`,LICHT+`uniform vec3 uX,uY,uV;uniform vec4 uTan;uniform float uKamer;in vec2 q;out vec4 o;
 float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 d=normalize(uX*(q.x+uTan.w)*uTan.x+uY*(q.y-uTan.z)*uTan.y-uV);vec3 c;if(uKamer>.5){float g=length(vec2(q.x*.8,q.y-.2));c=mix(vec3(.16,.42,.42),vec3(.02,.10,.115),smoothstep(0.,1.5,g));}else{c=hemelkleur(d);if(d.y>.015){vec2 p=d.xz/(d.y+.12)*1.1+uT*.006;float f=ns(p)*.5+ns(p*2.1)*.27+ns(p*4.3)*.15+ns(p*8.7)*.08;f=smoothstep(.5,.78,f)*smoothstep(.015,.25,d.y);c=mix(c,mix(vec3(.055,.07,.13),vec3(1.05,1.,.96),uDag),f*.75);if(d.y>.06){vec2 k=d.xz/(d.y+.35)*95.;float s=step(.988,h(floor(k)))*smoothstep(.32,.0,length(fract(k)-.5));c+=s*.9*(1.-uDag)*(1.-f)*smoothstep(.06,.3,d.y);}}}o=vec4(toon(c),1.);}`);
 prog('snipper',`uniform mat4 uVP;uniform vec3 uO,uX,uY;uniform float uS;out vec3 c;float h(float n){return fract(sin(n*91.7)*4375.5);}void main(){float i=float(gl_InstanceID);vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)-.5;float a=h(i)*6.283,r=2.+h(i+.3)*5.,s=max(uS-h(i+.7)*.5,0.);vec3 v=vec3(cos(a)*r*.6,7.+h(i+.1)*6.,sin(a)*r*.6);vec3 p=uO+v*(1.-exp(-s*1.3))/1.3-vec3(0.,1.15*s*s*.62,0.);p.x+=sin(s*3.+i)*.25;float g=s*5.+i;k*=.16;k.y*=.55+.45*cos(g);p+=uX*(k.x*cos(g*.3)-k.y*sin(g*.3))+uY*(k.x*sin(g*.3)+k.y*cos(g*.3));int m=gl_InstanceID%4;c=m==0?vec3(.94,.64,.26):m==1?vec3(.15,.78,.76):m==2?vec3(.95,.35,.6):vec3(1.);gl_Position=s<=0.?vec4(2.,2.,2.,1.):uVP*vec4(p,1.);}`,`in vec3 c;out vec4 o;uniform float uS;void main(){o=vec4(c,1.)*clamp(5.-uS,0.,1.);}`);
 schT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,schT);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,2048,2048);for(const[k,w]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,w);
 schF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,schF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,schT,0);gl.drawBuffers([gl.NONE]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);leegVao=gl.createVertexArray();
}
// eerst de gegevens (kan op de achtergrond), dan pas naar de videokaart
function netData(b){let I=null;if(b.net){const l=[];let q=0;const los=t=>{while(q<t)l.push(q++)};for(const w of b.net){los(w.S);for(const v of w.I)l.push(v+w.S);q=w.S+w.n}los(b.v.length/10);I=new Uint32Array(l)}return{v:new Float32Array(b.v),I}}
function meshVan(d){const a=gl.createVertexArray();gl.bindVertexArray(a);if(d.I){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,d.I,gl.STATIC_DRAW)}gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d.v,gl.STATIC_DRAW);[[0,3,0],[1,3,3],[2,3,6],[3,1,9]].forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,40,o*4)});gl.bindVertexArray(null);return{a,n:d.v.length/10,i:d.I?d.I.length:0}}
const maakMesh=b=>{const m=meshVan(netData(b));m.mens=b.mens;return m},LEEG={a:null,n:0,i:0};
const trek=m=>{if(!m.n)return;gl.bindVertexArray(m.a);if(m.i)gl.drawElements(gl.TRIANGLES,m.i,gl.UNSIGNED_INT,0);else gl.drawArrays(gl.TRIANGLES,0,m.n)};
function upload(t,src){gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D)}
const aniso=gl&&gl.getExtension('EXT_texture_filter_anisotropic');
function maakTex(src){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,8);upload(t,src);return t}
// Plaat met afbeelding: hoeken linksonder, rechtsonder, rechtsboven, linksboven
function maakPlaat(h,o={}){const a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(100),gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);gl.bindVertexArray(null);const p={a,b,gloei:0,knip:.02,...o};zetPlaat(p,h);return p}
function zetPlaat(p,[a,b,c,d]){p.n=norm(cross(sub(b,a),sub(d,a)));gl.bindBuffer(gl.ARRAY_BUFFER,p.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array([...a,0,1,...b,1,1,...c,1,0,...a,0,1,...c,1,0,...d,0,0]))}

// ---------- tekenen ----------
const ZON=norm([.48,.78,.52]);
const kijk={oog:[0,1.65,22],punt:[0,1.6,0],fov:.95,schuif:0,schuifX:0,W:1,H:1,VP:null,as:null};
let dpr=Math.min(devicePixelRatio||1,1.5),snip=null;
function schaduwKaart(s){const c=s.midden,r=s.straal,L=look(add(c,mul(ZON,r*2)),c),o=[1/r,0,0,0,0,1/r,0,0,0,0,-2/(r*4),0,0,0,-1,1];s.lvp=mm(o,L.m);gl.bindFramebuffer(gl.FRAMEBUFFER,schF);gl.viewport(0,0,2048,2048);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(P.diep.p);gl.uniformMatrix4fv(P.diep.u.uVP,false,s.lvp);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,3);trek(s.mesh);gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
function stel(n,s,t){const{p,u}=P[n];gl.useProgram(p);gl.uniformMatrix4fv(u.uVP,false,kijk.VP);gl.uniform3fv(u.uCam,kijk.oog);gl.uniform3fv(u.uSun,ZON);gl.uniform4fv(u.uZ,s.zones||Array(28).fill(0));gl.uniform1f(u.uAlles,s.zones?0:1);gl.uniform1f(u.uDag,s.dag??1);gl.uniform1f(u.uMist,s.mist||0);gl.uniform1f(u.uT,t);gl.uniformMatrix4fv(u.uLVP,false,s.lvp);gl.uniform1i(u.uSh,1);return u}
function richtCamera(){const w=cv.clientWidth,h=cv.clientHeight,W=Math.round(w*dpr),H=Math.round(h*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}kijk.W=w;kijk.H=h;const asp=w/h,fov=asp<1?Math.min(1.35,kijk.fov*1.35):kijk.fov,T=1/Math.tan(fov/2),n=.1,f=260,s=kijk.schuif,sx=kijk.schuifX,L=look(kijk.oog,kijk.punt);kijk.as=L;kijk.tan=[asp/T,1/T];kijk.VP=mm([T/asp,0,0,0,0,T,0,0,sx,-s,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0],L.m)}
// staat iets helemaal achter of naast het beeld? (d = plek gezien vanaf het oog)
const buitenBeeld=d=>{const diep=-dot(d,kijk.as.z);return diep<-1.2||Math.abs(dot(d,kijk.as.x)-Math.max(diep,0)*kijk.tan[0]*kijk.schuifX)>Math.max(diep,0)*kijk.tan[0]+1.6};
function teken(s,t){
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,schT);gl.activeTexture(gl.TEXTURE0);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);
 // van voor naar achter: robots, figuren, wereld en als laatste de lucht, alleen waar die te zien is
 gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);let u=stel('vorm',s,t);
 gl.uniform1f(u.uEigen,1);for(const pop of s.poppen||[])for(const d of pop)if(d.m){gl.uniformMatrix4fv(u.uMod,false,d.m);trek(d.mesh.fijn&&Math.hypot(d.m[12]-kijk.oog[0],d.m[13]-kijk.oog[1],d.m[14]-kijk.oog[2])<3.2?d.mesh.fijn:d.mesh)}
 for(const f of Object.values(s.fig||{}))if(f.zicht&&(f.mesh.n||f.mesh.mens)&&!(f.mid&&buitenBeeld(sub(f.mid,kijk.oog)))){const F=f.m||mm(M.T(f.x,f.y||0,f.z),M.RY(f.r||0));gl.uniform1f(u.uEigen,f.eigen||0);gl.uniformMatrix4fv(u.uMod,false,F);trek(f.mesh);trekMensen(u,f.mesh.mens,F,f.eigen)}
 gl.uniform1f(u.uEigen,0);gl.uniformMatrix4fv(u.uMod,false,M.I());trek(s.mesh);trekMensen(u,s.mesh.mens,null,0);
 gl.depthFunc(gl.LEQUAL);u=stel('hemel',s,t);gl.uniform3fv(u.uX,kijk.as.x);gl.uniform3fv(u.uY,kijk.as.y);gl.uniform3fv(u.uV,kijk.as.z);gl.uniform4f(u.uTan,kijk.tan[0],kijk.tan[1],kijk.schuif,kijk.schuifX);gl.uniform1f(u.uKamer,s.zones?0:1);gl.bindVertexArray(leegVao);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthFunc(gl.LESS);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);u=stel('plaat',s,t);gl.uniform1i(u.uTex,0);
 const toonPlaat=p=>{if(p.uit)return;gl.uniform3fv(u.uN,p.n);gl.uniform1f(u.uGloei,p.gloei);gl.uniform1f(u.uKnip,p.knip);gl.bindTexture(gl.TEXTURE_2D,p.tex);gl.bindVertexArray(p.a);gl.drawArrays(gl.TRIANGLES,0,6)};
 for(const p of Object.values(s.platen))toonPlaat(p);gl.depthMask(false);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-1,-4);for(const p of s.vlekken||[])toonPlaat(p);/* schaduwvlekken net voor de vloer, anders flikkeren ze */gl.depthMask(true);for(const p of s.robots||[])toonPlaat(p);gl.disable(gl.POLYGON_OFFSET_FILL);
 if(snip){const a=t-snip.t;if(a>5)snip=null;else{gl.useProgram(P.snipper.p);u=P.snipper.u;gl.uniformMatrix4fv(u.uVP,false,kijk.VP);gl.uniform3fv(u.uO,snip.p);gl.uniform3fv(u.uX,kijk.as.x);gl.uniform3fv(u.uY,kijk.as.y);gl.uniform1f(u.uS,a);gl.bindVertexArray(leegVao);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,420)}}
}
function opScherm(p){const m=kijk.VP,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];if(w<.15)return null;return[((m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5)*kijk.W,(.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5)*kijk.H,w]}
