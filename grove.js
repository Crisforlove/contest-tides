/* 画树：几千片叶子分层画在画布上，一条路线一根枝。只管画，不管数据；果子和名字是 tree.js 放的按钮。
   用法：const g=Grove(canvas,{kind:'math'|'cs',limbs:['us',…],on:'us'}); g.pick('uk'); g.at('uk',0..1) 取枝上的点（0–1 的比例坐标） */
(()=>{
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const rng=s=>()=>{s=s*16807%2147483647;return(s-1)/2147483646};
const PAL9={math:['#1D6B62','#2F8873','#55A883','#8CCB96','#CDE9AE'],cs:['#B06A22','#D6902A','#EFB53A','#F9D266','#FFEFB5']};
const BACK={math:['#2A7468','#3E8F7C'],cs:['#C98A35','#DFA544']};
/* 电脑横着长，手机竖着长 */
window.GEO=(kind,phone)=>phone?{W:600,H:kind==='cs'?660:620,X:300,cy:kind==='cs'?330:372,rx:232,ry:kind==='cs'?236:272,Y:kind==='cs'?620:584,s:.62}:{W:1180,H:776,X:590,cy:kind==='cs'?376:440,rx:452,ry:kind==='cs'?282:338,Y:712,s:1};
const at=(g,rx,ry,a)=>[g.X+rx*Math.cos(a*Math.PI/180),g.cy-ry*Math.sin(a*Math.PI/180)];
const angle=(n,i,cs)=>cs?176-i*172/(n-1):[172,145,118,90,62,35,8][i];
const curve=(g,a,i,n)=>{const lean=(n-1)/2-i,k=g.rx/452;return[[g.X-lean*4*k,g.cy+g.ry*.34],at(g,34*k,g.ry*.24,a>90?102:a<90?78:90),at(g,g.rx*.6,g.ry*.6,a+(a>90?-6:a<90?6:0)),at(g,g.rx*.97,g.ry*.97,a)]};
const bez=(P,t)=>{const u=1-t;return[0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k])};
window.limbAt=(g,n,i,cs,t)=>bez(curve(g,angle(n,i,cs),i,n),t);
function wood(c,P,w0,w1,f){const L=[],R=[];for(let q=0;q<=24;q++){const t=q/24,[x,y]=bez(P,t),[a,b]=bez(P,Math.max(0,t-.01)),[d,e]=bez(P,Math.min(1,t+.01)),h=Math.hypot(d-a,e-b)||1,w=(w0+(w1-w0)*Math.pow(t,.7))/2;L.push([x-(e-b)/h*w,y+(d-a)/h*w]);R.unshift([x+(e-b)/h*w,y-(d-a)/h*w])}
 c.beginPath();[...L,...R].forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill()}
function leaf(c,x,y,l,r,f){c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(-l*.1,-l*.72,l,0);c.quadraticCurveTo(-l*.1,l*.72,-l,0);c.fillStyle=f;c.fill();c.restore()}
/* 一团叶子：下面暗、上面亮，光从右上来 */
function clump(c,R,x,y,r,C,n,l){const A=[];for(let i=0;i<n;i++){const a=R()*6.283,d=Math.sqrt(R())*r;A.push([x+Math.cos(a)*d*1.18,y+Math.sin(a)*d*.86,(Math.cos(a)*.35-Math.sin(a))*d/r])}
 A.sort((p,q)=>p[2]-q[2]);for(const [a,b,z] of A){const k=Math.max(0,Math.min(4,Math.round((z+1)*1.75+(R()-.5)*1.5)));leaf(c,a,b,l*(.75+R()*.5),R()*6.283,C[k])}}
const TIERS=window.TIERS=g=>g.s<1?[g.Y-52,g.Y-94,g.Y-136]:[g.Y-62,g.Y-128,g.Y-194],TW=window.TW=(g,i)=>(g.s<1?[88,112,128]:[150,188,214])[i];
window.Grove=(cv,{kind,limbs,on,phone})=>{
 const g=GEO(kind,phone),cs=kind==='cs',N=limbs.length,x=cv.getContext('2d'),C=PAL9[kind],R=rng(cs?91:47),s=g.s;let S=1,raf=0,t0=0,cur=on,dim=Object.fromEntries(limbs.map(k=>[k,1])),seen=true,dead=false,last=0,gl=0;
 const layer=()=>{const e=document.createElement('canvas');e.width=Math.ceil(g.W*S);e.height=Math.ceil(g.H*S);const c=e.getContext('2d');c.scale(S,S);return[e,c]};
 let L={},back,front;
 function build(){const w=cv.clientWidth||g.W;S=Math.min(2,w/g.W*Math.min(devicePixelRatio||1,2));cv.width=Math.ceil(g.W*S);cv.height=Math.ceil(g.H*S);
  const Q=rng(cs?91:47),pts=[];for(let i=0;i<2600;i++){const a=-10+200*Q(),r=.34+.66*Math.sqrt(Q()),b=a<0||a>180?.3:1,p=[g.X+g.rx*r*Math.cos(a*Math.PI/180),g.cy-g.ry*r*Math.sin(a*Math.PI/180)*b,a,r];if(pts.every(q=>Math.hypot(p[0]-q[0],(p[1]-q[1])*1.15)>43*s))pts.push(p)}
  const [be,bc]=layer();pts.forEach(p=>{const q=rng(Math.round(p[0]*7+p[1])+11);clump(bc,q,g.X+(p[0]-g.X)*.95,g.cy+(p[1]-g.cy)*.95+8*s,46*s,[BACK[kind][0],BACK[kind][0],BACK[kind][1],BACK[kind][1],BACK[kind][1]],20,13*s)});back=be;
  const own=limbs.map((_,i)=>angle(N,i,cs)),near=a=>own.reduce((m,v,i)=>Math.abs(v-a)<Math.abs(own[m]-a)?i:m,0);
  limbs.forEach((k,i)=>{const [e,c]=layer(),P=curve(g,own[i],i,N);
   const mine=pts.filter(p=>near(p[2])===i).sort((p,q)=>p[3]-q[3]);
   wood(c,P,(cs?13:21)*s,(cs?3:5)*s,'#6B4331');
   for(const p of mine){const [a,b]=bez(P,Math.max(.25,p[3]*.82-.08));c.beginPath();c.moveTo(a,b);c.quadraticCurveTo((a+p[0])/2+(p[0]-a)*.1,(b+p[1])/2+6*s,p[0],p[1]);c.strokeStyle='#7A5240';c.lineWidth=(1.6+(1-p[3])*3)*s;c.lineCap='round';c.stroke()}
   mine.sort((p,q)=>q[3]-p[3]).forEach((p,j)=>{const q=rng(i*977+j*131+7);clump(c,q,p[0],p[1],(34+q()*12)*s,C,58,9.2*s)});
   L[k]={e,P,ph:i*1.7}});
  const [fe,fc]=layer();limbs.forEach((k,i)=>wood(fc,curve(g,own[i],i,N),(cs?13:21)*s,(cs?3:5)*s,'#6B4331'));
  {const r=g.ry,m=fc.createRadialGradient(g.X,g.cy+r*.34,r*.16,g.X,g.cy+r*.34,r*.62);m.addColorStop(0,'#0000');m.addColorStop(1,'#000');fc.globalCompositeOperation='destination-out';fc.fillStyle=m;fc.fillRect(0,0,g.W,g.H);fc.globalCompositeOperation='source-over'}
  const X=g.X,w0=(cs?46:60)*s,TT=cs?.54:.37,y0=g.cy+g.ry*.27,y1=g.Y;
  const gr=fc.createLinearGradient(X-w0,0,X+w0,0);gr.addColorStop(0,'#553426');gr.addColorStop(.5,'#6B4331');gr.addColorStop(1,'#7D503B');
  fc.beginPath();fc.moveTo(X-w0*1.7,y1+8*s);fc.bezierCurveTo(X-w0*.7,y1-12*s,X-w0*.52,y1-70*s,X-w0*.42,(y0+y1)/2);fc.bezierCurveTo(X-w0*.36,y0+50*s,X-w0*TT*.9,y0+24*s,X-w0*TT,y0);fc.lineTo(X+w0*TT,y0);fc.bezierCurveTo(X+w0*TT*.9,y0+24*s,X+w0*.3,y0+50*s,X+w0*.38,(y0+y1)/2);fc.bezierCurveTo(X+w0*.5,y1-70*s,X+w0*.8,y1-12*s,X+w0*1.8,y1+8*s);fc.quadraticCurveTo(X,y1-6*s,X-w0*1.7,y1+8*s);fc.fillStyle=gr;fc.fill();
  fc.strokeStyle='#3F241955';fc.lineWidth=2*s;for(let i=0;i<7;i++){const a=X+(i-3)*w0*.1;fc.beginPath();fc.moveTo(a,y0+18*s+i%3*14*s);fc.quadraticCurveTo(a+(i%2?5:-5)*s,(y0+y1)/2,a+(i-3)*w0*.07,y1-22*s);fc.stroke()}
  if(cs)TIERS(g).forEach((y,i)=>[-1,1].forEach(d=>{const w=TW(g,i);wood(fc,[[X,y+16*s],[X+d*w*.35,y+14*s],[X+d*w*.7,y+6*s],[X+d*w,y-12*s]],11*s,3*s,'#6B4331');[.5,.74,.98].forEach((t,j)=>clump(fc,rng(i*31+j*7+d+60),X+d*w*t,y-(2+t*12)*s,(18+j*3)*s,C,20,8.5*s))}));
  front=fe}
 const F=[...Array(phone?5:11)].map((_,i)=>({x:R(),y:R(),v:.5+R()*.6,r:R()*6,c:C[1+i%3]}));
 function ground(T){const {W,H,X,Y}=g;
  /* 远山、海、沙洲 */
  x.fillStyle=cs?'#E6DDB8':'#C6E0E3';x.beginPath();x.moveTo(-10,Y-2);x.bezierCurveTo(W*.1,Y-52*s,W*.17,Y-58*s,W*.27,Y-2);x.closePath();x.fill();x.beginPath();x.moveTo(W*.7,Y-2);x.bezierCurveTo(W*.8,Y-44*s,W*.86,Y-76*s,W*1.03,Y-2);x.closePath();x.fill();
  const q=x.createLinearGradient(0,Y-4,0,H);q.addColorStop(0,'#9CD0EE');q.addColorStop(.5,'#5FA9DC');q.addColorStop(1,'#2C79BE');x.fillStyle=q;x.fillRect(0,Y-4*s,W,H);
  x.strokeStyle='#FFFFFF';x.lineCap='round';for(let i=0;i<26;i++){const y=Y+6*s+(i*37%61)*s,k=(i*173%1000)/1000,w=(18+(i*29)%46)*s*(1+.25*Math.sin(T*1.1+i));x.globalAlpha=.25+.3*Math.abs(Math.sin(T*.8+i*1.3));x.lineWidth=2.2*s;x.beginPath();x.moveTo(k*W-w/2,y);x.lineTo(k*W+w/2,y);x.stroke()}x.globalAlpha=1;
  const z=x.createLinearGradient(0,Y-22*s,0,Y+26*s);z.addColorStop(0,'#FFF1CB');z.addColorStop(1,'#EFCF8E');x.fillStyle=z;x.beginPath();x.moveTo(X-300*s,Y+26*s);x.bezierCurveTo(X-190*s,Y-16*s,X-90*s,Y-22*s,X,Y-20*s);x.bezierCurveTo(X+110*s,Y-20*s,X+220*s,Y-8*s,X+312*s,Y+26*s);x.quadraticCurveTo(X,Y+44*s,X-300*s,Y+26*s);x.fill();
  x.fillStyle=cs?'#8A5A1E22':'#1D6B6226';x.beginPath();x.ellipse(X+6*s,Y+8*s,210*s,13*s,0,0,7);x.fill()}
 function frame(now){raf=0;if(dead)return;const T=now/1000,still=calm(),p=still?1:Math.max(0,Math.min(1,(now-t0)/1300)),e=1-Math.pow(1-p,3);
  let mv=p<1;for(const k of limbs){const z=!cur||k===cur?1:.62,d=z-dim[k];if(Math.abs(d)>.01){dim[k]+=still?d:d*.14;mv=true}else dim[k]=z}
  if(still||mv||now-last>33){last=now;const W=g.W;x.setTransform(S,0,0,S,0,0);x.clearRect(0,0,W,g.H);ground(still?0:T);x.save();
   if(p<1){x.beginPath();x.ellipse(g.X,g.cy+g.ry*.3,g.rx*1.25*e+2,g.ry*1.5*e+2,0,0,7);x.rect(g.X-120*s,g.cy+g.ry*.3,240*s,g.H);x.clip()}
   x.globalAlpha=cur?.5:.9;x.drawImage(back,0,0,W,g.H);x.globalAlpha=1;
   const put=k=>{const l=L[k],[bx,by]=l.P[0];x.save();x.translate(bx,by);x.rotate(still?0:Math.sin(T*.75+l.ph)*.006);x.translate(-bx,-by);x.globalAlpha=dim[k];x.drawImage(l.e,0,0,W,g.H);x.restore()};
   limbs.forEach(k=>k!==cur&&put(k));x.globalAlpha=1;x.drawImage(front,0,0,W,g.H);if(cur&&L[cur])put(cur);x.restore();
   if(gl&&!still){const q=(now-gl)/1100;if(q>=1)gl=0;else{mv=true;const r=g.rx*1.5*q+20,z=x.createRadialGradient(g.X,g.cy+g.ry*.3,Math.max(0,r-130*s),g.X,g.cy+g.ry*.3,r+40*s);z.addColorStop(0,'#FFF3B000');z.addColorStop(.7,'#FFF3B0');z.addColorStop(1,'#FFF3B000');x.globalCompositeOperation='source-atop';x.globalAlpha=.75*(1-q);x.fillStyle=z;x.fillRect(0,0,W,g.Y-6*s);x.globalCompositeOperation='source-over';x.globalAlpha=1}}
   if(!still)for(const f of F){f.y+=.0011*f.v;if(f.y>1){f.y=0;f.x=R()}const fx=g.X+(f.x-.5)*g.rx*1.9+Math.sin(T*f.v+f.r)*22*s,fy=g.cy+f.y*(g.Y-g.cy);x.globalAlpha=Math.min(1,f.y*6,(1-f.y)*6)*.9;leaf(x,fx,fy,8*s,T*f.v+f.r,f.c)}x.globalAlpha=1}
  if(!still&&seen&&!document.hidden||mv)raf=requestAnimationFrame(frame)}
 const kick=()=>{if(!raf&&!dead)raf=requestAnimationFrame(frame)};
 build();t0=performance.now();kick();
 const io=new IntersectionObserver(a=>{seen=a[0].isIntersecting;if(seen)kick()});io.observe(cv);const vis=()=>document.hidden||kick();document.addEventListener('visibilitychange',vis);
 let tm;const ro=new ResizeObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>{if(dead||!cv.clientWidth)return;const n=Math.min(2,cv.clientWidth/g.W*Math.min(devicePixelRatio||1,2));if(Math.abs(n-S)/S>.12){build();kick()}},160)});ro.observe(cv);
 return{g,pick(k){cur=k;kick()},glow(){gl=performance.now();kick()},stop(){dead=true;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',vis)}}};
})();
