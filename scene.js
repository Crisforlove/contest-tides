/* 首屏海面：船在推荐的比赛之间一站站开。帆上只写比赛名和最近的日期。 */
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)');let S=null;
/* 帆上的字：比赛名大，日期小一号 */
const sail=r=>{const s=nextS(r.S)||r.S[0],due=s[1]&&!gone(s[1]),n=sailText(r.c),f=Math.min(82,168/Math.max(...n.map(wid))),h=n.length*f*1.06,y=214-h/2+f*.8,q=Q[s[3]],d=short(due?s[1]:s[2]||s[1]),k=(q||'')+(due?(r.c.id==='ssc'?'提交截止':'报名截止'):'比赛');
 return n.map((t,i)=>`<text x="352" y="${(y+i*f*1.06).toFixed(1)}" font-size="${f.toFixed(1)}" text-anchor="middle">${t}</text>`).join('')+`<text class="sd" x="362" y="${(y+(n.length-1)*f*1.06+50).toFixed(1)}" font-size="42" text-anchor="middle">${d}</text><text x="366" y="${(y+(n.length-1)*f*1.06+80).toFixed(1)}" font-size="22" text-anchor="middle">${k}</text>`};
const card=(r,i,n)=>{const s=nextS(r.S)||r.S[0],q=Q[s[3]];return`<p class="no">推荐的第 ${i+1} 场，共 ${n} 场</p><h2>${r.c.name}</h2><p class="is">${KIND[kindOf(r.c)].n}，${isOf(r.c)}</p><p class="dd">${s[1]?`<span>${r.c.id==='ssc'?'提交截止':'报名截止'}<b class="num">${short(s[1])}</b>${gone(s[1])?'已截止':q}</span>`:''}${s[2]&&r.c.id!=='ssc'?`<span>比赛<b class="num">${short(s[2])}</b>${q}</span>`:''}</p>`};
window.seaHTML=()=>`<div class="wv" aria-hidden="true"><svg viewBox="0 0 1200 320" preserveAspectRatio="none"><path class="w1"/></svg></div><button class="vessel" data-boat aria-label="看帆上这场比赛的详情"><svg viewBox="0 0 520 600" aria-hidden="true">${boat([''])}</svg></button><div class="wv ft" aria-hidden="true"><svg viewBox="0 0 1200 320" preserveAspectRatio="none"><path class="w2"/><path class="w3"/></svg></div>`;
window.startSea=(root,list,at)=>{if(S){cancelAnimationFrame(S.raf);S.off.abort()}const off=new AbortController(),q=s=>root.querySelector(s);
 S={root,list,i:at,t:S?.t||0,last:0,off,see:true,s2:q('.s2'),nm:q('.nm'),v:q('.vessel svg'),card:q('.stop .in'),w:['.w1','.w2','.w3'].map(q),dir:0,k:1,ph:S?.ph||0,go:0,busy:0};show();
 let d=null;const o={signal:off.signal};root.addEventListener('pointerdown',e=>{d=e.target.closest('.pk')?null:{x:e.clientX,y:e.clientY}},o);
 root.addEventListener('pointerup',e=>{if(!d)return;const x=e.clientX-d.x,y=e.clientY-d.y;d=null;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.5){S.drag=e.timeStamp;sail_(x<0?1:-1)}},o);
 const io=new IntersectionObserver(([x])=>{if(S&&S.root===root){S.see=x.isIntersecting;wake()}});io.observe(root);off.signal.addEventListener('abort',()=>io.disconnect());document.addEventListener('visibilitychange',()=>wake(),o);
 if(!calm.matches){S.busy=.5;S.next=null}wake()};
window.stopSea=()=>{if(S){cancelAnimationFrame(S.raf);S.off.abort();S=null}};
window.boatAt=()=>S&&performance.now()-(S.drag||-1e4)>300?S.list[S.i].c.id:null;
const show=()=>{const r=S.list[S.i],s=nextS(r.S)||r.S[0],P=PAL[+(s[1]&&!gone(s[1])?s[1]:s[2]||s[1]).slice(5,7)-1];['sky','num','h1','h2','wave','deep','ink'].forEach((v,i)=>S.root.style.setProperty('--'+v,P[i]));
 S.nm.innerHTML=sail(r);S.card.innerHTML=card(r,S.i,S.list.length);S.root.querySelectorAll('[data-sail]').forEach(b=>b.disabled=!S.list[S.i+ +b.dataset.sail])};
const sail_=window.sailBy=n=>{if(!S||!S.list[S.i+n])return;S.i+=n;S.dir=n;if(calm.matches)return show(),wake();if(S.busy>.5||!S.busy)S.busy=.001;S.next=show;wake()};
const wake=()=>{if(S&&!S.raf)S.raf=requestAnimationFrame(frame)};
function frame(now){if(!S)return;S.raf=0;const dt=Math.min(.05,(now-(S.last||now))/1000);S.last=now;if(!calm.matches){S.t+=dt;S.ph+=dt*.16}
 /* busy 0→.5 收帆，.5→1 张开 */
 if(S.busy){S.busy+=dt/.85;S.ph+=dt*1.5*S.dir*Math.sin(Math.min(1,S.busy)*Math.PI);if(S.busy>=.5&&S.next){S.next();S.next=null}if(S.busy>=1)S.busy=0}
 const k=S.busy?Math.abs(1-2*S.busy):1,e=k*k*(3-2*k);S.s2.style.transform=`scaleX(${(.1+.9*e).toFixed(3)})`;S.card.style.opacity=e.toFixed(2);
 const W=1200,ph=S.ph,a=x=>120-62*Math.abs(Math.sin(x/430+ph)),b=x=>128-34*Math.sin(x/250+ph*1.35+1),c=x=>214-18*Math.sin(x/330+ph*1.7),ln=g=>{let d='';for(let x=0;x<=W;x+=25)d+=`${x?'L':'M'}${x} ${g(x).toFixed(1)}`;return d};
 S.w[0].setAttribute('d',ln(a)+'V320H0Z');S.w[1].setAttribute('d',ln(b)+'V320H0Z');let r='';for(let x=W;x>=0;x-=25)r+=`L${x} ${(c(x)+7+14*Math.max(0,Math.sin(x/330+ph*1.7+.6))).toFixed(1)}`;S.w[2].setAttribute('d',ln(c)+r+'Z');
 const lean=S.busy?S.dir*Math.sin(S.busy*Math.PI)*7:0;S.v.style.transform=`translateY(${(Math.sin(S.t*1.3)*6).toFixed(1)}px) rotate(${(Math.sin(S.t*.9)*1.6+lean).toFixed(2)}deg)`;
 if(!document.hidden&&S.see&&!calm.matches)S.raf=requestAnimationFrame(frame);else S.last=0}
})();
