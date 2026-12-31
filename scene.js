/* 海面：拖动、键盘、点潮位都能换月。收帆、换字、变色都跟着手走。 */
(()=>{
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),P=PAL.map(p=>p.map(hex));
const mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t))})`,ss=t=>t*t*(3-2*t),cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const VARS=['sky','num','h1','h2','wave','deep','ink'];
let S=null,T=0;
window.paint=(el,m)=>VARS.forEach((v,i)=>el.style.setProperty('--'+v,PAL[m-1][i]));
window.stopSea=()=>{if(S){cancelAnimationFrame(S.raf);S.off.abort();S=null}};
window.sailTo=m=>{if(!S)return;S.tgt=cl(m-1,0,S.max);wake()};
/* 收帆，换内容，再张开 */
window.refit=cb=>{if(!S||calm.matches)return cb();S.fl={t:0,cb};wake()};
window.seaMonth=()=>S?Math.round(S.tgt)+1:1;
/* tide：12 个 0–1 的水位；onMonth(m) 换内容 */
window.startSea=(root,{month,tide,max,onMonth})=>{stopSea();const q=s=>root.querySelector(s),off=new AbortController();
 S={root,pos:month-1,tgt:month-1,max,cur:-1,v:0,tide,onMonth,t:T,last:0,off,drag:null,
  sail:q('.s2'),boat:q('.rig'),by:[...root.querySelectorAll('.by')],info:q('.swap'),opts:q('.fleet'),nums:[...root.querySelectorAll('.big i')],w:[...root.querySelectorAll('.wv path')],mark:q('.mark'),sky:[...root.querySelectorAll('.air svg')],g:0,fl:null};
 const st=q('.stage'),o={signal:off.signal};
 st.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button,a,input'))return;S.drag={x:e.clientX,p:S.pos,id:e.pointerId,on:false,t:e.timeStamp,lx:e.clientX,vx:0}},o);
 st.addEventListener('pointermove',e=>{const d=S?.drag;if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x;if(!d.on&&Math.abs(dx)<7)return;if(!d.on){d.on=true;st.setPointerCapture(d.id);st.classList.add('hold')}
  const dt=Math.max(1,e.timeStamp-d.t);d.vx=d.vx*.6+(e.clientX-d.lx)/dt*.4;d.t=e.timeStamp;d.lx=e.clientX;
  let p=d.p-dx/(st.clientWidth*(st.clientWidth>820?.42:.72));if(p<0)p*=.3;if(p>S.max)p=S.max+(p-S.max)*.3;S.pos=S.tgt=p;wake()},o);
 const up=e=>{const d=S?.drag;if(!d)return;S.drag=null;st.classList.remove('hold');if(!d.on){const b=S.boat.getBoundingClientRect();if(e.clientX>b.left&&e.clientX<b.right&&e.clientY>b.top&&e.clientY<b.bottom&&!calm.matches){S.g=1;wake()}}if(d.on){const fl=Math.abs(d.vx)>.35?-Math.sign(d.vx)*.5:0;S.tgt=cl(Math.round(S.pos+fl),0,S.max);wake()}};
 st.addEventListener('pointerup',up,o);st.addEventListener('pointercancel',up,o);
 /* 抓住小船沿航线开：手在哪，船就在哪，松手靠到最近的月 */
 const tb=q('.tide'),cv=q('.cv');if(tb){let d=null,skip=0;const at=e=>{const b=cv.getBoundingClientRect();return cl((e.clientX-b.left)/b.width*12-.5,0,S.max)};
  tb.addEventListener('pointerdown',e=>{if(!e.button)d={x:e.clientX,id:e.pointerId}},o);
  tb.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id||!S)return;if(!d.on){if(Math.abs(e.clientX-d.x)<6)return;d.on=true;tb.setPointerCapture(d.id);tb.classList.add('hold')}S.tgt=at(e);wake()},o);
  const end=()=>{if(d&&d.on&&S){S.tgt=Math.round(S.tgt);skip=performance.now();tb.classList.remove('hold');wake()}d=null};tb.addEventListener('pointerup',end,o);tb.addEventListener('pointercancel',end,o);
  tb.addEventListener('click',e=>{if(performance.now()-skip<120&&skip){e.stopPropagation();e.preventDefault()}},{...o,capture:true})}
 let wx=0,lock=0;st.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();if(e.timeStamp<lock)return;wx+=e.deltaX;if(Math.abs(wx)>50){S.tgt=cl(Math.round(S.tgt)+Math.sign(wx),0,S.max);wx=0;lock=e.timeStamp+420;wake()}},{...o,passive:false});
 addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||/INPUT|SELECT/.test(e.target.tagName))return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&max){e.preventDefault();sailTo(cl(Math.round(S.tgt)+d,0,S.max)+1)}},o);
 addEventListener('resize',()=>wake(),o);document.addEventListener('visibilitychange',()=>wake(),o);
 S.see=true;const io=new IntersectionObserver(([x])=>{if(S){S.see=x.isIntersecting;wake()}});io.observe(st);off.signal.addEventListener('abort',()=>io.disconnect());
 frame(performance.now())};
const wake=()=>{if(S&&!S.raf)S.raf=requestAnimationFrame(frame)};
function frame(now){if(!S)return;S.raf=0;const dt=Math.min(.05,(now-(S.last||now))/1000);S.last=now;if(!calm.matches)T=S.t+=dt;
 const old=S.pos;if(!S.drag){S.pos+=(S.tgt-S.pos)*(calm.matches?1:1-Math.exp(-dt*6.5));if(Math.abs(S.tgt-S.pos)<.0008)S.pos=S.tgt}
 S.v+=((dt?(S.pos-old)/dt:0)-S.v)*.18;
 const p=cl(S.pos,0,11),m=cl(Math.round(S.pos),0,S.max);if(m!==S.cur){S.cur=m;S.onMonth(m+1);S.sail=S.root.querySelector('.s2')}
 const i=Math.floor(p),j=Math.min(11,i+1),f=ss(p-i),k=ss(cl(1-2*Math.abs(S.pos-m),0,1));
 VARS.forEach((v,n)=>S.root.style.setProperty('--'+v,mix(P[i][n],P[j][n],n===6?(f>.5?1:0):f)));
 let kk=k;if(S.fl){S.fl.t+=dt/.56;if(S.fl.t>=.5&&S.fl.cb){const cb=S.fl.cb;S.fl.cb=null;cb();S.sail=S.root.querySelector('.s2')}kk*=ss(Math.abs(1-2*Math.min(1,S.fl.t)));if(S.fl.t>=1)S.fl=null}
 if(S.g>.004)S.g*=Math.exp(-dt*1.9);else S.g=0;const gu=S.g*Math.sin((1-S.g)*9);
 S.sky.forEach((e,n)=>{const d=n-S.pos;e.style.transform=`translate(${d*115}vw,${Math.sin(S.t*.8+n)*5-Math.abs(d)*20}px) rotate(${Math.sin(S.t*.55+n)*5+gu*26}deg)`;e.style.visibility=Math.abs(d)<1.6?'visible':'hidden'});
 const lw=P[f>.5?j:i][6][0]>200;document.body.classList.toggle('lt',lw);
 S.sail.style.transform=`scaleX(${.14+.86*kk}) skewY(${gu*-7}deg)`;for(const e of [S.info,S.opts]){e.style.opacity=kk;e.style.transform=`translateX(${(m-S.pos)*70}px)`}
 S.nums.forEach((e,n)=>{const d=n-S.pos;e.style.transform=`translate(-50%,-50%) translateX(${d*78}vw)`;e.style.visibility=Math.abs(d)<1.3?'visible':'hidden'});
 const td=S.tide[i]+(S.tide[j]-S.tide[i])*f,W=1200,A=26+td*74,ph=S.pos*2.3+S.t*.16;
 /* 圆浪峰、尖浪谷，和品牌海报一样 */
 const a=x=>150-A*Math.abs(Math.sin(x/430+ph))-8*td,b=x=>168-A*.62*Math.sin(x/250+ph*1.35+1)-10,c=x=>236-A*.34*Math.sin(x/330+ph*1.7);
 const line=(g,s=W/48)=>{let d='';for(let x=0;x<=W;x+=s)d+=`${x?'L':'M'}${x} ${g(x).toFixed(1)}`;return d};
 S.w[0].setAttribute('d',line(a)+`V320H0Z`);S.w[1].setAttribute('d',line(b)+`V320H0Z`);
 let r='';for(let x=W;x>=0;x-=25)r+=`L${x} ${(c(x)+10+20*Math.max(0,Math.sin(x/330+ph*1.7+.6))).toFixed(1)}`;S.w[2].setAttribute('d',line(c)+r+'Z');
 const bx=W*(innerWidth>820?.29:.5),h=a(bx)-105,sl=(a(bx+30)-a(bx-30))/60;
 S.boat.style.transform=`translate(${S.g*(1-S.g)*150}px,${h*.42+Math.sin(S.t*1.3)*4}px) rotate(${cl(sl*13+S.v*5+Math.sin(S.t*.9)*1.1+gu*12,-15,15)}deg)`;
 S.by.forEach(e=>{const n=+e.dataset.n,d=Math.abs(n-p),k=Math.max(0,1-d*1.6);e.style.transform=`translate(-50%,${-72+k*46}%) rotate(${(Math.sin(S.t*1.7+n*1.9)*7).toFixed(1)}deg)`;e.style.opacity=1-k});
 if(S.mark){S.mark.style.transform=`translate(-50%,-82%) rotate(${cl(S.v*7+Math.sin(S.t*1.6)*3,-20,20).toFixed(1)}deg)`;S.mark.style.left=(p+.5)/12*100+'%';const y=S.tide[i]+(S.tide[j]-S.tide[i])*f;S.mark.style.top=(1-y)*100+'%'}
 const still=!S.fl&&!S.g&&S.pos===S.tgt&&Math.abs(S.v)<.01;if(!document.hidden&&S.see&&!(calm.matches&&still))S.raf=requestAnimationFrame(frame);else S.last=0}
})();
