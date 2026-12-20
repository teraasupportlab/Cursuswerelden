'use strict';
// De twee gidsen: een zwaaiende hand en een mond die beweegt als ze praten.
const ROBOTS={};
const GIDS={
 aadje:{h:1.55,hoofd:[0,0,325,255],mond:[195,180,24],pols:[362,214],zwaai:.2,hand:[324,150,338,120,355,108,395,108,433,130,433,178,393,221,338,207]},
 saartje:{h:1.72,hoofd:[0,0,238,205],mond:[137,150,20],pols:[252,228],zwaai:.14,hand:[247,217,257,183,283,180,316,200,316,228,277,241,254,238]}};
function vorm(g,p){g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.closePath()}
function robotPose(r,t,praat){const g=r.g,G=GIDS[r.id],[mx,my,mw]=G.mond,[px,py]=G.pols;g.clearRect(0,0,r.cv.width,r.cv.height);g.drawImage(r.img,0,0);
 if(praat){const v=clamp(.15+.85*Math.abs(Math.sin(t*9.5+Math.sin(t*3.1)*1.4))),h=mw*(.2+.62*v);g.save();g.translate(mx,my);g.fillStyle='#04070a';g.beginPath();g.ellipse(0,0,mw*1.3,mw*.72,0,0,7);g.fill();g.beginPath();g.moveTo(-mw*.8,-mw*.35);g.quadraticCurveTo(0,-mw*.12,mw*.8,-mw*.35);g.bezierCurveTo(mw*.65,h,-mw*.65,h,-mw*.8,-mw*.35);g.shadowColor='#1fe0ee';g.shadowBlur=9;g.fillStyle='#35e6f2';g.fill();g.restore()}
 const a=G.zwaai*(praat?1:.35)*Math.sin((praat?5:1.6)*t);
 g.save();g.globalCompositeOperation='destination-out';vorm(g,G.hand);g.fill();g.restore();g.save();g.translate(px,py);g.rotate(a);g.translate(-px,-py);vorm(g,G.hand);g.clip();g.drawImage(r.img,0,0);g.restore()}
async function laadRobots(){for(const id of['saartje','aadje']){const img=new Image();img.src=ROBOTBEELD[id];await img.decode();const c=canvas(img.width,img.height),h=GIDS[id].h;ROBOTS[id]={id,img,cv:c,g:c.getContext('2d'),x:0,z:0,h,b:h*img.width/img.height};robotPose(ROBOTS[id],0,false)}}
