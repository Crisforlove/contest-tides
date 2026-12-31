/* 一条主线：选年级 → 每月一场（海面）→ 全年船队 → 单场详情 */
const $=s=>document.querySelector(s),main=$('#main'),dlg=$('#dlg');
const HOW={co:'亲子共学会讲',class:'有课程',self:'自己报名'},LV=['','入门','入门以上','中等','较难','很难'],DN={all:'数学和计算机',math:'只看数学',cs:'只看计算机'};
const TABS=[['home','从哪开始'],['route','每月推荐'],['all','全部比赛'],['family','亲子共学'],...(SHOW_COURSE?[['course','课程']]:[])];
const M12=[...Array(12)].map((_,i)=>i+1);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* n：0 入门，1 进阶；和年级是两回事 */
let st={n:0,g:0,d:'all',t:0,m:0,w:{},p:[]};try{Object.assign(st,JSON.parse(localStorage.tides2||'{}'))}catch{}
/* 北京时间的今天；2027 年以前一律当作 1 月 */
const now=new Date(Date.now()+288e5).toISOString().slice(0,10),cm=now<'2027'?1:now>'2028'?12:+now.slice(5,7);
const gone=d=>d&&(d.length>7?d<now:d<now.slice(0,7)),inv=c=>c.id==='ssc';
const topG=()=>st.n&&st.g>=10&&st.t,maxM=()=>st.g===12?8:12;
const Q={ok:'',plan:'暂定',est:'预计'};
const used=new Set(Object.values(ROUTE).flatMap(o=>Object.values(o).flat().map(r=>r[0])));
const gs=c=>c.g[0]===c.g[1]?`${c.g[0]}`:`${c.g[0]}–${c.g[1]}`;
const hw=c=>{const h=c.how.filter(x=>SHOW_COURSE||x!=='class');return(h.length?h:c.s?['self']:[]).map(x=>HOW[x])};
const nb=t=>t.replace(/（(预计|暂定)）$/,'<span class="nb">$&</span>');
const wait=d=>{const n=left(d,now);return n===null||n<0||n>120?'':n?`还有 ${n} 天`:'就是今天'};
/* 家长换过的重点：st.w 记下哪个月换成了第几件 */
const wk=()=>(st.n?'':'n')+st.g+st.d+(topG()?1:0),wm=()=>st.w[wk()]||{};
const mine=m=>{const p=pick(st.g,st.d,m,st.t,!st.n),k=wm()[m]||0;return p.items[k]?{...p,k,raw:p.items,items:swapped(p.items,k)}:{...p,k:0,raw:p.items}};
/* 这个年级能考的场次；ILO 分初级、高级组 */
const gAt=d=>+d.slice(5,7)>=9?st.g+1:st.g;
const mySess=c=>{const ok=s=>{const d=s[2]||s[1],g=d>'2028'?st.g+1:gAt(d);return!s[5]&&!(s[1]&&s[1]<'2027')&&g<=12&&g>=c.g[0]&&g<=c.g[1]&&(c.id!=='ilo'||s[0].startsWith(g>=9?'高':'初'))},a=(c.s||[]).filter(ok),b=a.filter(s=>(s[2]||s[1])<'2028');return b.length?b:a};
const nextS=a=>a.filter(s=>!s[5]&&(!gone(s[2]||s[1])||(s[1]&&!gone(s[1])))).sort((x,y)=>key(x).localeCompare(key(y)))[0];
const key=s=>{const d=s[1]&&!gone(s[1])?s[1]:s[2]||s[1];return d.length>7?d:d+'-99'};
const near=(c,m,g)=>{const k='2027-'+String(m).padStart(2,'0');let a=(c.s||[]).filter(s=>!s[5]&&((s[1]||s[2])>=k||s[2]>=k));if(c.id==='ilo'&&g)a=a.filter(s=>s[0].startsWith(g>=9?'高':'初'));return a[0]};
const dt=(d,q)=>d?`<b class="num">${short(d)}</b>${q?`<small>${q}</small>`:''}`:'<span class="na">—</span>';

const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const DN2={math:'数学',cs:'计算机',both:'数学和计算机'};const day=d=>`<span class="num">${short(d)}</span>`,hows=c=>`<p class="how">${hw(c).map(h=>`<span>${h}</span>`).join('')}</p>`;
/* 某月某赛事的两个日子 */
const days=(c,m,g)=>{if(!c.s)return'';const s=near(c,m,g);if(!s)return'';const q=s[3]==='est'?'预计':s[3]==='plan'?'暂定':'';
 const a=[[s[1],inv(c)?'提交截止':'报名截止',1],[s[2],inv(c)?'开放提交':'比赛',0]].filter(x=>x[0]);if(inv(c))a.reverse();let f=a.findIndex(x=>x[2]&&!gone(x[0]));if(f<0)f=a.findIndex(x=>!gone(x[0]));
 return`<div class="days">${a.map(([d,n,o],i)=>{const e=i===f?wait(d):o&&gone(d)?'已截止':'';return`<div class="${i===f||a.length===1?'hot':''}"><i class="${o?'o':'d'}${q?' e':''}"></i><b class="num">${short(d)}</b><span>${n}${q?`（${q}）`:''}</span>${e?`<em>${e}</em>`:''}</div>`}).join('')}</div>`};
/* 日期已经用大字写了，标题就不再重复 */
const head=(c,t)=>{const r=t.replace(/^(\d+ 号前报名|\d+ 号比赛)(，\d+ 号比赛)?(，|。|$)/,'');return r||c.hook||(c.what.length<=15?c.what.replace(/。$/,''):t)};
/* 水位：这个孩子能参加的赛事里，当月报名截止和比赛的场数 */
const flow=()=>[...Array(12)].map((_,i)=>{const m=i+1,g=(m>=9?1:0)+st.g,x=month(m),ok=e=>g>=e.c.g[0]&&g<=e.c.g[1]&&g<=12&&(st.d==='all'||e.c.line==='both'||e.c.line===st.d)&&canGo(e.c.id,m);return x.due.filter(ok).length+x.on.filter(ok).length});
const DIM=[31,28,31,30,31,30,31,31,30,31,30,31];
const px=d=>{const [,m,x]=d.split('-').map(Number);return(m-1+(x?(x-.5)/DIM[m-1]:.5))/12*100};
/* 推荐＝某个月排第一的比赛；其余能报的算“也可以考” */
function rows(){const R=new Map;for(const m of M12){const p=mine(m);if(p.grad)break;p.items.forEach((x,i)=>{const r=R.get(x.c.id)||{c:x.c,top:0};if(!i&&(p.k||p.lead===x.c.id))r.top+=p.k?9:1;R.set(x.c.id,r)})}
 const a=[...R.values()].map(r=>({...r,S:mySess(r.c)})).filter(r=>r.S.length).sort((x,y)=>key(x.S[0]).localeCompare(key(y.S[0])));
 /* 最多推荐 6 场：排第一的月份越多越靠前，家长自己换上的一定留下 */
 const T=new Set([...a].filter(r=>r.top).sort((x,y)=>y.top-x.top).slice(0,6));return[a.filter(r=>T.has(r)),a.filter(r=>!T.has(r))]}
/* 要先晋级的：这个年级段会遇到，但不能直接报名 */
function gates(){if(!st.n)return[];const o=new Map;for(const m of M12){const g=m>=9?st.g+1:st.g;if(g>12)break;for(const [id,,only] of ROUTE[bandOf(g,st.t)][m]){const c=ALL.get(id),l=m<9&&LATE[id];if(!c.s||!(GATE[id]||l)||g<c.g[0]||g>c.g[1]||only&&(g<only[0]||g>only[1])||st.d!=='all'&&c.line!=='both'&&c.line!==st.d)continue;const s=c.s.find(s=>s[2]>='2027'&&(GATE[id]||s[5]));o.set(id,[c,l?l[0]:c.name,l?l[1]:GATE[id],s])}}return[...o.values()]}
const quiz=id=>{const [q,o]=TRY[id];return`<div class="qz" data-quiz="${id}"><p class="qt">试一题<small>我们自己编的，不是真题</small></p><h3>${q}</h3><div class="qo">${o.map((x,i)=>`<button data-o="${i}">${x}</button>`).join('')}</div><p class="an" role="status"></p></div>`};
function answer(b){const z=b.closest('.qz'),[,,k,why]=TRY[z.dataset.quiz],a=z.querySelector('.an');if(+b.dataset.o!==k){b.classList.add('no');b.disabled=true;a.textContent='不是这个，再想想。';return z.querySelector('.qo button:not(:disabled)').focus({preventScroll:true})}
 b.classList.add('ok');z.querySelectorAll('.qo button').forEach(x=>{if(x!==b)x.disabled=true});a.innerHTML=`<b>对了。</b>${why}`}
/* 首页下半：五类比赛，各试一题 */
let KD='math';
const reco=k=>CONTESTS.filter(c=>used.has(c.id)&&!GATE[c.id]&&kindOf(c)===k).sort((a,b)=>!!TRY[b.id]-!!TRY[a.id]);
function kinds(){const e=$('#kinds');if(!e)return;const K=KIND[KD],q=K.q;e.style.cssText=`--bg:${K.bg};--ik:${K.ink}`;e.className=K.ink==='#FFFFFF'?'kds dk2':'kds';
 e.innerHTML=`<div class="w"><h2><span class="ph">这些比赛考什么？</span><span class="ph">先玩一题</span></h2><div class="kt" role="group" aria-label="比赛类别">${Object.entries(KIND).filter(([k])=>reco(k).length).map(([k,v])=>`<button data-kd="${k}" aria-pressed="${k===KD}">${v.n}</button>`).join('')}</div>
 <div class="kp"><svg viewBox="0 0 240 170" aria-hidden="true">${q?TRY[q][4]:stampLook(ALL.get('ssc')).art}</svg><div><p class="ks">${K.s}</p>${q?quiz(q):'<h3 class="mk">做一个能用的小应用、一件发明，或者一个小游戏，再讲清楚为什么做它。</h3><p>适合不爱考试、喜欢动手的孩子。</p>'}</div></div>
 <p><button class="btn" data-kall="${KD}">看全部 ${CONTESTS.filter(c=>kindOf(c)===KD).length} 场${K.n}比赛</button></p></div>`}
const card=c=>{const s=nextS(c.s),due=s&&s[1]&&!gone(s[1]),v=s&&(due?s[1]:s[2]);return`<button data-c="${c.id}"><b>${c.name}</b><span>${isOf(c)}</span><small>${gs(c)} 年级${v?`，${due?(inv(c)?'提交截止':'报名截止'):'比赛'} ${short(v)}${Q[s[3]]?`（${Q[s[3]]}）`:''}`:''}</small></button>`};
/* ── 每月推荐：一整片海。帆上是这个月先看的比赛，往下是全年船队 */
/* 没有要准备的月份，帆上写下一场 */
const nextUp=(m,max)=>{for(let k=m+1;k<=max+1;k++){const p=mine(k);if(!p.grad&&p.items.length)return{c:p.items[0].c,m:k,g:p.g}}return null};
const nameAt=(m,max)=>{const p=mine(m);return m>max+1||p.grad||!p.items.length?'':p.items[0].c.name};
/* 这场比赛在这个月要做什么 */
const doing=m=>{const p=mine(m),c=p.items[0]?.c;if(!c)return'';const k='2027-'+String(m).padStart(2,'0'),s=c.s.filter(s=>!s[5]&&(c.id!=='ilo'||s[0].startsWith(p.g>=9?'高':'初'))),a=s.some(x=>x[1]?.startsWith(k)),b=s.some(x=>x[2]?.startsWith(k));return a&&b?'报名和比赛':a?'截止报名':b?'比赛':'准备'};
const SHOW=['kangaroo','bebras','cml','cat','mathleague','ilo','zijing','acsl'];
const leafName=c=>({pcf:'Pascal 等三场',chsml:'全国高中联赛',aimoau:'澳洲 AIMO',csp:'CSP-J／S'}[c.id]||c.name);
const leaf=(id,l)=>{const c=ALL.get(id),s=nextS(c.s),o=s&&s[1]&&!gone(s[1]),d=s&&(o?s[1]:s[2]),ma=c.line==='math',n=leafName(c);return`<button class="lf v${l}${ma?' q-'+moodOf(c)+(formOf(c).includes('t')?' tm':''):FIRST.cs.includes(id)?' q-f':''}" data-c="${id}" aria-label="${c.name}，${isOf(c)}，${gs(c)} 年级"><span class="lt2"><b>${n.replace('高中联赛','<wbr>高中联赛')}</b>${l<3&&d?`<small>${Q[s[3]]?'约 ':''}${short(d)}${d.length>7?' ':''}${o?'截止':'比赛'}</small>`:''}</span>${inCo(id)?'<i class="cx">共学</i>':''}</button>`};
/* 船身上是 CodeRaft 的标志和船名；桅顶伸出一截旗杆 */
const crop=(x,y,w,h,a,t)=>`<g transform="${t}"><svg width="${w}" height="${h}" viewBox="${a}" overflow="hidden"><image href="img/logo-k.png" width="520" height="155"/></svg></g>`.replace('<svg ',`<svg x="${x}" y="${y}" `);
const RIG='<path fill="#012033" d="M130 6 103-94 111-97 144 2Z"/>'+crop(0,0,86,86,'0 0 155 155','translate(88 272) rotate(-6)')+crop(0,0,150,47,'182 48 338 106','translate(196 500) rotate(-13)');
const rig=l=>boat(l)+RIG;
/* 桅顶的旗写年级。旗切成竖条，一条比一条晚一点起伏，看着像迎风飘 */
const STR=32,flagIn=t=>[...Array(STR)].map((_,i)=>`<i style="--i:${i}" ${i?'aria-hidden="true"':''}><u>${t}</u></i>`).join('');
const flagTx=g=>g?`<b class="num">${g}</b>年级`:'几年级？';
const setFlag=(r,g)=>{const e=r.querySelector('.flag');e.innerHTML=flagIn(flagTx(g));e.classList.toggle('q',!g);e.setAttribute('aria-label',g?`${g} 年级，点一下换年级，上下键也可以换`:'选年级')};
/* 十二面年级旗，小学、中学各挂一绳 */
const bunt=()=>`<div class="bunt">${[['小学',0],['初中和高中',6]].map(([n,o])=>`<div class="row" role="group" aria-label="${n}"><span class="lb">${n}</span><svg viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2Q300 62 600 2"/></svg>${[...Array(6)].map((_,i)=>{const u=(i+.5)/6,g=o+i+1;return`<button data-g="${g}" class="k${g<7?0:g<10?1:2}" style="--i:${g};--y:${(120*u*(1-u)).toFixed(1)}px" aria-pressed="${st.g===g}" aria-label="${g} 年级"><b class="num">${g}</b></button>`}).join('')}</div>`).join('')}</div>`;
/* 选中的旗从绳上飞到桅顶 */
function fly(b,done){const f=$('.flag');if(calm()||!f||!b)return done();const a=b.getBoundingClientRect(),z=f.getBoundingClientRect(),c=b.cloneNode(true);c.className+=' fly';c.removeAttribute('data-g');c.setAttribute('aria-hidden','true');c.style.cssText+=`;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;document.body.append(c);b.style.visibility='hidden';
 const dx=z.left+z.width*.3-a.left-a.width/2,dy=z.top+z.height/2-a.top-a.height/2;c.animate([{transform:'none'},{transform:`translate(${dx*.35}px,${dy*.75-40}px) rotate(-14deg) scale(1.15)`,offset:.55},{transform:`translate(${dx}px,${dy}px) rotate(-8deg) scale(.72)`}],{duration:620,easing:'cubic-bezier(.45,.05,.3,1)'}).finished.catch(()=>{}).then(()=>{c.remove();done();$('.flag')?.animate([{scale:.7},{scale:1.16},{scale:1}],{duration:380,easing:'ease-out'})})}
/* 收放旗绳 */
function hoist(on){const h=$('.hoist');if(!h)return;h.classList.toggle('on',on);h.inert=!on;$('.flag').setAttribute('aria-expanded',on);(on?h.querySelector('[aria-pressed=true]'):$('.flag')).focus({preventScroll:true})}
const setG=g=>{st.g=g;if(g<10)st.t=0;save();route(Math.min(st.m||cm,maxM()))};
/* 旗可以直接上下拉：往上拉升年级，往下拉降年级 */
let dragged=0;function flagDrag(f){let d=null;f.addEventListener('pointerdown',e=>{if(e.button||atHome())return;d={y:e.clientY,g:st.g};f.setPointerCapture(e.pointerId)});
 f.addEventListener('pointermove',e=>{if(!d)return;const dy=e.clientY-d.y;if(!d.on&&Math.abs(dy)<8)return;d.on=1;const g=Math.min(12,Math.max(1,st.g-Math.round(dy/26)));f.style.translate=`0 ${Math.max(-26,Math.min(60,dy*.35))}px`;if(g!==d.g){d.g=g;setFlag($('.voy'),g)}});
 const up=()=>{if(!d)return;const q=d;d=null;f.style.translate='';if(q.on){dragged=performance.now();if(q.g!==st.g){setG(q.g);$('.flag').focus({preventScroll:true})}}};f.addEventListener('pointerup',up);f.addEventListener('pointercancel',up);
 f.addEventListener('keydown',e=>{const k={ArrowUp:1,ArrowDown:-1}[e.key];if(!k||atHome())return;e.preventDefault();const g=st.g+k;if(g>0&&g<13){setG(g);$('.flag').focus({preventScroll:true})}})}
let HI=0;const stopHi=()=>{clearInterval(HI);HI=0};
/* 首页：帆船加入门清单，往下是两棵树；没选年级时，每月推荐也停在这里 */
let HOME=1,flying=0;const atHome=()=>!!$('.sea.intro');
function route(m0){stopHi();flying=0;
 const intro=HOME||!st.g,n=intro?Array(12).fill(1):flow(),hi=Math.max(...n),tide=n.map(v=>intro?.4:.12+.88*v/hi),max=intro?0:maxM()-1,m=Math.min(max+1,m0||cm);
 const pt=tide.map((v,i)=>[(i+.5)*100,100-v*100]);let cv=`M0 ${pt[0][1]}L${pt[0]}`;pt.forEach(([x,y],i)=>{if(i){const [a,b]=pt[i-1];cv+=`C${a+50} ${b} ${x-50} ${y} ${x} ${y}`}});cv+=`L1200 ${pt[11][1]}`;
 main.innerHTML=`<div class="voy"><div class="sea ${intro?'intro':''}"><section class="stage" aria-label="${intro?'选年级':'每月推荐，可左右拖动'}">
 <div class="big num" aria-hidden="true">${intro?'<i></i>':[...Array(max+1)].map((_,i)=>`<i>${i+1}</i>`).join('')}</div>
 <div class="air" aria-hidden="true">${intro?'':SEASON.slice(0,max+1).map(x=>`<svg viewBox="0 0 80 80">${x}</svg>`).join('')}</div><div class="hz" aria-hidden="true"></div>
 <div class="ship"><div class="rig"><svg class="vessel" viewBox="0 0 520 600" aria-hidden="true"></svg><button class="flag" data-hoist></button></div></div>
 <svg class="wv" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true"><path/><path/><path/></svg><div class="deep"></div>
 ${intro?'':`<div class="flt"><em>考过吗</em><span role="group" aria-label="考过吗">${['第一次考','考过了'].map((n,k)=>`<button data-lvl="${k}" aria-pressed="${+st.n===k}">${n}</button>`).join('')}</span><em>看什么</em><span role="group" aria-label="看什么">${[['all','都看'],['math','数学'],['cs','计算机']].map(([k,n])=>`<button data-d="${k}" aria-pressed="${st.d===k}">${n}</button>`).join('')}</span>${st.n&&st.g>=10?`<em>目标</em><span role="group" aria-label="目标">${['申请大学','冲刺奥赛'].map((n,k)=>`<button data-t="${k}" aria-pressed="${+st.t===k}">${n}</button>`).join('')}</span>`:''}</div>`}
 <div class="swap" aria-live="polite"></div><div class="fleet"></div>
 ${intro?'':`<button class="turn l" data-turn="-1" aria-label="上个月">‹</button><button class="turn r" data-turn="1" aria-label="下个月">›</button>`}</section>
 ${intro?'':`<nav class="tide" aria-label="选月份：拖小船，或点月份。水位越高，这个月报名和比赛越多"><div class="cv"><svg viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true"><path d="${cv}L1200 130H0Z"/><path class="ln" d="${cv}"/></svg>${M12.map(k=>nameAt(k,max)?`<svg class="by" data-n="${k-1}" style="left:${(k-.5)/12*100}%;top:${(1-tide[k-1])*100}%" viewBox="0 0 30 40" aria-hidden="true"><path fill="#F56202" d="M11 12H19L24 31H6Z"/><path fill="#F5F0EE" d="M9.400 18H20.600L22.100 24H7.900Z"/><circle cx="15" cy="8" r="5" fill="#FFE371"/></svg>`:'').join('')}<span class="mark">${dinghy('#FFE371','#FFA55F')}</span></div><div class="ms">${M12.map(k=>{const a=nameAt(k,max);return`<button data-m="${k}" ${k>max+1?'disabled':''} aria-label="${k} 月，${a||'没有要准备的比赛'}"><b class="num">${k}</b><small>${a||'—'}</small>${a?`<small class="ac">${doing(k)}</small>`:''}</button>`}).join('')}</div></nav><div class="hoist" inert><p class="ask">换一面年级旗<button data-hoist class="x" aria-label="收起">×</button></p>${bunt()}</div>`}</div>${intro?'<div id="trees"></div><section id="co"></section><section id="kinds"></section>':`<section class="below">${chart()}</section>`}</div>`;if(intro){const plant=()=>{$('#trees').innerHTML=treeHTML('math',leaf)+treeHTML('cs',leaf);growTrees(plant);sift()};plant();const g=GONGXUE.find(x=>!gone(x[2]))||GONGXUE[11];$('#co').innerHTML=`<div class="w"><svg viewBox="0 0 200 150" aria-hidden="true">${ART[g[0]-1](...artc(g[0]-1))}</svg><div><h2>还没想好？先来玩一场</h2><p>最近一场亲子共学：${fmt(g[2],1)}${g[3]==='ok'?'':'，暂定'}，${g[1]}。${g[5]}</p><p class="acts"><a class="btn" href="#family">看全年 12 场共学</a></p></div></div>`;paint($('#co'),g[0]);kinds()}
 const root=$('.voy');setFlag(root,intro?0:st.g);flagDrag(root.querySelector('.flag'));startSea(root,{month:m,tide,max,onMonth:k=>intro?hello(root):fill(root,k,max)})}
/* 还没选年级：帆轮流换几场比赛；鼠标放到年级上，换成那个年级这个月的比赛 */
function hello(r){const v=r.querySelector('.vessel'),say1=(c,p)=>{v.innerHTML=rig(sailText(c));r.querySelectorAll('.fst button').forEach(b=>b.classList.toggle('on',b.dataset.c===c.id))};
 r.querySelector('.swap').innerHTML=`<h1>第一次参加比赛，<br>从这几场开始</h1><p class="sub">不用学过奥数，也不用会编程。先挑一场试试。</p><div class="fst">${[['数学','math'],['计算机和逻辑','cs']].map(([n,k])=>`<p>${n}</p><div>${FIRST[k].map(x=>`<button data-c="${x}">${ALL.get(x).name}</button>`).join('')}</div>`).join('')}</div><p class="act"><button class="btn" data-totree>看比赛树，考完接着考什么</button></p>`;
 r.querySelector('.fleet').innerHTML=`<p class="ask">选孩子的年级，看每个月考哪场</p>${bunt()}`;
 let i=0;const turn=()=>{if(!r.isConnected||document.hidden||dlg.open)return;const c=ALL.get(SHOW[++i%SHOW.length]);refit(()=>r.isConnected&&say1(c,'帆上这场：'))};say1(ALL.get(SHOW[0]),'帆上这场：');
 const start=()=>{stopHi();if(!calm())HI=setInterval(turn,3400)};start();
 r.querySelectorAll('.bunt button').forEach(b=>{const g=+b.dataset.g,on=()=>{stopHi();setFlag(r,g);const a=pick(g,'all',cm,0,!st.n).items[0];if(a)refit(()=>r.isConnected&&say1(a.c,`${g} 年级，${cm} 月先看：`))};b.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&on());b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&atHome()&&!flying){setFlag(r,0);start()}})})}
const kchip=c=>c.s?`<span class="kc" style="--c:${KIND[kindOf(c)].bg};--i:${KIND[kindOf(c)].ink}">${KIND[kindOf(c)].n}</span>`:'';
const ph=t=>t.split(/(?<=，)/).map(x=>`<span class="ph">${x}</span>`).join('');
function fill(r,m,max){const p=mine(m),gx=GONGXUE[m-1],[a,...b]=p.items,nx=a?null:nextUp(m,max),c=a?a.c:nx&&nx.c,M=`<span class="mo"><b class="num">${m}</b>月</span>`;
 r.querySelector('.vessel').innerHTML=rig(c?sailText(c):['']);
 const hd=a&&head(c,a.txt),kick=a?p.k?`${M}换成了这场`:`${M}${new Set(rows()[0].map(r=>r.c.id)).has(c.id)?'先看这场':'可以看这场'}${m===9?`，按新的 ${p.g} 年级`:''}`:`${M}没有要准备的比赛`;
 r.querySelector('.swap').innerHTML=`<p class="kick"><span>${kick}</span>${a?kchip(c):''}${p.k?'<button data-w="0">换回推荐</button>':''}</p><h1>${c?a?ph(`${c.name}，${isOf(c)}`):`<span class="ph">可以歇一歇，</span><span class="ph">下一场是${c.name}</span>`:'今年的比赛都考完了'}</h1>${c?days(c,a?m:nx.m,a?p.g:nx.g):''}${a?`${hd&&hd!==c.what.replace(/。$/,'')?`<p class="do">${nb(say(c,hd,m))}</p>`:''}<p class="fit"><b>适合</b><span>${c.fit}</span></p><p class="fit"><b>不适合</b><span>${c.not}</span></p>`:''}${c?`<p class="act"><button class="btn" data-c="${c.id}">${TRY[c.id]?'看详情，试一题':'看详情'}<span class="sr">：${c.name}</span></button>${a?'':`<button class="btn line" data-m="${nx.m}">去 ${nx.m} 月</button>`}</p>`:''}`;
 r.querySelector('.fleet').innerHTML=b.map((x,i)=>`<div class="op">${dinghy(i?'#FFE371':'#FFA55F',i?'#F56202':'#FFE371')}<div><button data-c="${x.c.id}"><b>${x.c.name}</b></button><button class="up" data-w="${p.raw.indexOf(x)}" aria-label="把${x.c.name}换成这个月先看的">换上帆</button><p class="i2">${isOf(x.c)}</p><p>${nb(say(x.c,x.txt,m))}</p></div></div>`).join('')+(p.g<=7?`<a href="#family"><svg viewBox="0 0 80 80" aria-hidden="true"><path fill="#F5F0EE" d="M30 26H50L56 72H24Z"/><path fill="#F56202" d="M28.500 38H51.500L53 50H27Z"/><path fill="#FFE371" d="M31 14H49V26H31Z"/><path fill="#F56202" d="M28 14 40 4 52 14Z"/><path fill="#FFE371" opacity=".45" d="M50 16 80 6V32L50 24ZM30 16 0 6V32L30 24Z"/></svg><span><b>亲子共学</b>${gx[1]}<br>${fmt(gx[2])}${gx[3]==='ok'?'':'（暂定）'}</span></a>`:m>=4&&m<=5&&p.g>=9?`<a href="#exam">${dinghy('#F5F0EE','#F56202')}<span><b>国际课程大考</b>4 月中到 5 月底，<br>有大考就最多留一场比赛</span></a>`:'');
 r.querySelectorAll('.tide .ms button').forEach(e=>+e.dataset.m===m?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current'));r.style.setProperty('--m',m-1);
 const [l,rr]=r.querySelectorAll('.turn');l.disabled=m===1;rr.disabled=m===max+1;st.m=m;
 /* 名字特别长的比赛：字收小一点，再不够就省掉提示句，不压到海面 */
 const sw=r.querySelector('.swap');sw.classList.remove('t1','t2');if(innerWidth>820)for(const k of ['t1','t2'])if(sw.offsetTop+sw.offsetHeight>r.querySelector('.hz').offsetTop+4)sw.classList.add(k)}

/* 往下一屏：推荐的比赛排成一支船队。旗上是月份，帆上是名字，水面下是日子 */
const FLAG=(t,K)=>`<path fill="#012033" d="M131 8 108-112 118-114 144 4Z"/><path fill="${K.bg}" d="M110-112C160-134 206-88 268-110L250-76 284-44C222-22 172-68 122-44Z"/><text x="192" y="-62" font-size="46" font-weight="900" text-anchor="middle" fill="${K.ink}" transform="rotate(3 192 -62)">${t}</text>`;
const cut=t=>t.replace('的','的<wbr>'),on=(d,t)=>short(d)+(d.length>7?' ':'')+t;
const mark=s=>s[3]==='ok'?'':Q[s[3]];
function ship({c,S},i){const n=nextS(S)||S[0],due=n[1]&&!gone(n[1]),d=due?n[1]:n[2]||n[1],K=KIND[kindOf(c)],q=mark(n),end=inv(c)?'提交截止':'报名截止',more=S.filter(s=>s!==n&&(s[2]||s[1])<'2028'&&!gone(s[2]||s[1])).slice(0,3);
 return`<li style="--i:${i}"><button data-c="${c.id}"><svg class="hull" viewBox="30 -140 490 740" aria-hidden="true">${boat(sailText(c)).replaceAll('#FFA55F',K.bg).replace('<g class="bt">',`<g class="bt">${FLAG(+d.slice(5,7)+' 月',K)}`)}</svg><span class="wat"><span class="sr">${c.name}，</span><span class="dsc"><span>${cut(isOf(c))}</span></span><span class="lbl">${due?end:'比赛'}${q?`（${q}）`:''}</span><b class="num">${short(d)}</b>${due&&n[2]&&!inv(c)?`<span class="nxt">比赛 <b>${short(n[2])}</b></span>`:''}${wait(d)?`<em>${wait(d)}</em>`:''}${more.length?`<small>${more.map((s,i)=>`<span class="ph">${s[0].replace(/（.*/,'')} ${short(s[2]||s[1])}${mark(s)?`（${mark(s)}）`:''}${i<more.length-1?'，':''}</span>`).join('')}</small>`:''}</span></button></li>`}
const small=({c,S})=>{const n=nextS(S)||S[0],due=n[1]&&!gone(n[1]),K=KIND[kindOf(c)];return`<li><button data-c="${c.id}">${dinghy(LITE[K.bg]||K.bg,'#FFA55F')}<span><b>${c.name}</b><span>${cut(isOf(c))}</span><small>${mark(n)?mark(n)+' ':''}${on(due?n[1]:n[2]||n[1],due?'截止':'比赛')}</small></span></button></li>`};
function chart(){const [top,opt]=rows(),gt=gates(),ks=[...new Set(top.map(r=>kindOf(r.c)))];
 return`<div class="dusk"><div class="w yy"><h2>${st.g} 年级，<span class="ph">${st.n?'考过几场，':'第一次考，'}</span><span class="ph">这一年推荐 ${top.length} 场</span></h2><p>不用都考，选两三场就够。${st.g<12?`9 月起按 ${st.g+1} 年级推荐。`:'只排到 8 月毕业。'}</p><p class="kyy">${ks.map(k=>`<span><i style="background:${KIND[k].bg}"></i>${KIND[k].n}</span>`).join('')}</p></div><ul class="fl8" style="--n:${top.length}">${top.map(ship).join('')}</ul></div>
 <div class="uwt"><div class="w">${opt.length?`<details class="opt8" ${OPT?'open':''}><summary>也可以考的 ${opt.length} 场</summary><ul>${opt.map(small).join('')}</ul></details>`:''}
 ${gt.length?`<details class="gt"><summary>${gt.length} 场不能直接报名，要先晋级</summary><ul>${gt.map(([c,n,w])=>`<li><button data-c="${c.id}"><b>${n}</b><span>${w}</span></button></li>`).join('')}</ul></details>`:''}
 <p class="acts"><button class="btn" data-pic="year">存成十二张帆</button><button class="btn line" data-ics>加进手机日历</button><button class="btn line" data-share>复制链接</button></p></div></div>`}
let OPT=innerWidth>820;

/* ── 全部比赛：一个月一块颜色，一场一张票 */
/* o：1 入门，2 推荐，0 全部 */
let F={ff:'',fj:'',q:'',b:'',d:'',o:1,m:0,v:'l'};
function list(){const n=Object.entries(KIND);main.innerHTML=`<div class="pg night"><div class="w"><h1>${CONTESTS.length} 场比赛，<span class="ph">一个月一个月看</span></h1><p class="lead">放在最近一个日子的那个月。点一场，看考什么、适合谁、怎么报名。</p>
 <div class="pan"><h2 id="p-d">考什么</h2><div class="kt8" role="group" aria-labelledby="p-d">${[['',{n:'都看',s:'六类放在一起'}],...n].map(([k,v])=>`<button data-f="d" data-v="${k}" style="--c:${v.bg||'#FFFFFF'};--i:${v.ink||'#012033'}">${dinghy(LITE[v.bg]||v.bg||'#FFFFFF','#FFA55F')}<b>${v.n}</b><small>${v.s}</small><i class="n"></i></button>`).join('')}</div>
 ${optRow('几年级','b',[['','不限'],...M12.map(g=>[g,g])],'gr8')}
 <div class="rw8">${optRow('难度','o',[[1,'入门，没考过也能考'],[2,'推荐，我们挑过的'],[0,'全部']])}<input type="search" id="q" placeholder="知道名字就直接搜" aria-label="搜比赛" value="${esc(F.q)}"></div>
 <details ${innerWidth>820||F.ff||F.fj?'open':''}><summary>更多：个人或团体，兴趣或严肃</summary><div>${optRow('怎么考','ff',[['','都行'],['p','个人赛'],['t','团体赛']])}${optRow('性质','fj',[['','都行'],['f','兴趣'],['s','严肃']],'','只分数学赛')}</div></details></div></div><div id="ls"></div></div>`;lines()}
/* 深底上的小帆要用浅一点的蓝和绿 */
const LITE={'#1259AF':'#43A4E8','#0D556E':'#5FC0AE'};
const optRow=(t,k,a,cls='',tip='')=>`<div class="or8 ${cls}"><h2 id="p-${k}">${t}</h2><div role="group" aria-labelledby="p-${k}">${a.map(([v,n])=>`<button data-f="${k}" data-v="${v}" ${k==='b'&&v?`aria-label="${v} 年级"`:''}>${n}${k==='b'?'':'<i class="n"></i>'}</button>`).join('')}</div>${tip?`<small>${tip}</small>`:''}</div>`;
const hitM=(c,m)=>{const k='2027-'+String(m).padStart(2,'0');return c.s.some(s=>s[1]?.startsWith(k)||s[2]?.startsWith(k))};
const match=(c,f)=>{const q=f.q.trim().toLowerCase();return(!q||(c.name+c.full+c.what+isOf(c)+fromOf(c)+KIND[kindOf(c)].n).toLowerCase().includes(q))&&(!f.b||f.b>=c.g[0]&&f.b<=c.g[1])&&(!f.d||kindOf(c)===f.d)&&(!f.ff||formOf(c).includes(f.ff))&&(!f.fj||moodOf(c).includes(f.fj))&&(!f.o||q||(f.o==1?BEG:used).has(c.id))&&(!f.m||hitM(c,f.m))};
/* 每个选项写着“选它还剩几场”；选了没有结果的先灰掉，类别除外（点了会说明为什么没有） */
function sync(){document.querySelectorAll('.pan [data-f]').forEach(b=>{const k=b.dataset.f,v=b.dataset.v,on=String(F[k])===v,n=CONTESTS.filter(c=>match(c,{...F,[k]:k==='o'?+v:v,...(k==='d'&&v&&v!=='math'?{fj:''}:{})})).length;b.setAttribute('aria-pressed',on);b.disabled=!n&&!on&&k!=='d'&&k!=='o';const i=b.querySelector('.n');if(i)i.textContent=n});
 const j=$('.pan [data-f=fj]');if(j)j.closest('.or8').hidden=!!F.d&&F.d!=='math'}
const clean=()=>({...F,ff:'',fj:'',q:'',b:'',d:'',o:1,m:0});
function lines(){sync();const q=F.q.trim();const a=CONTESTS.filter(c=>match(c,F))
 .map(c=>{const s=nextS(c.s);return{c,s,k:s?(s[1]&&!gone(s[1])?s[1]:s[2]):'9'}}).sort((x,y)=>(x.k.length===7?x.k+'-99':x.k).localeCompare(y.k.length===7?y.k+'-99':y.k));
 const G=new Map;for(const e of a){const m=F.m||(e.k<'2028'&&e.k!=='9'?+e.k.slice(5,7):e.k==='9'?14:13);G.set(m,[...G.get(m)||[],e])}
 const tick=({c,s})=>{const K=KIND[kindOf(c)],z=F.m&&c.s.find(s=>[s[1],s[2]].some(d=>d?.startsWith('2027-'+String(F.m).padStart(2,'0')))),n=z||s,o=n&&n[1]&&!gone(n[1]),d=n&&(o?n[1]:n[2]||n[1]);return`<li><button class="tik" data-c="${c.id}" style="--c:${K.bg};--i:${K.ink}"><span class="dat">${d?`<b class="num">${short(d)}</b><small>${mark(n)}${o?(inv(c)?'提交截止':'报名截止'):'比赛'}</small>`:'<b>全年</b><small>或待查</small>'}</span><span class="txt8"><b>${c.name}</b><span>${isOf(c)}</span><small>${gs(c)} 年级${GATE[c.id]?'，要先晋级':o&&n[2]?`，${on(n[2],'比赛')}`:''}${o&&wait(d)?` <em>${wait(d)}</em>`:''}</small></span></button></li>`};
 $('#ls').innerHTML=`<div class="w"><p class="cnt" role="status"><b class="num">${a.length}</b> 场<span class="ch8">${[['d',F.d&&KIND[F.d].n],['b',F.b&&F.b+' 年级'],['o',!q&&{1:'入门',2:'推荐'}[F.o]],['ff',{p:'个人赛',t:'团体赛'}[F.ff]],['fj',{f:'兴趣',s:'严肃'}[F.fj]],['m',F.m&&F.m+' 月'],['q',q&&`“${esc(q)}”`]].filter(e=>e[1]).map(([k,t])=>`<button data-x="${k}" aria-label="去掉条件：${t}">${t}<i aria-hidden="true">×</i></button>`).join('')||'没有加条件'}</span>${F.d||F.b||F.ff||F.fj||F.m||q||F.o!=1?'<button data-x="all">重新选</button>':''}${F.m?'':'<small>点月份，只看那个月</small>'}</p></p></div><div class="axis num" role="group" aria-label="只看某个月"><div class="w">${M12.map(m=>`<button data-fm="${m}" aria-pressed="${F.m===m}" aria-label="${m} 月">${m}</button>`).join('')}</div></div>`+(a.length?[...G].sort((x,y)=>x[0]-y[0]).map(([m,l])=>{const P=PAL[(m>12?12:m)-1];return`<section class="mon8" style="--sky:${m>12?'#F5F0EE':P[0]};--ink:${m>12?'#012033':P[6]}"><div class="w"><h2>${m>12?`<span>${m===13?'2028 年':'全年或待查'}</span>`:`<b class="num">${m}</b>月<svg viewBox="0 0 80 80" aria-hidden="true">${SEASON[m-1]}</svg>`}</h2><ul>${l.map(tick).join('')}</ul></div></section>`}).join(''):`<div class="w"><p class="cnt">${F.o==1&&F.d==='code'?'编程没有入门比赛，要先学一门语言。先从海狸、CAT 开始就好。':F.o==1&&F.d==='make'?'作品和商赛没有放进入门，难度选“全部”就能看到。':'没有找到。'}换个词，或去掉上面的一个条件。</p>${F.o&&F.d&&!q?`<p class="acts"><button class="btn" data-f="o" data-v="0">看全部难度的${KIND[F.d].n}比赛，共 ${CONTESTS.filter(c=>match(c,{...F,o:0})).length} 场</button></p>`:''}</div>`)}


/* ── 亲子共学：翻面玩一题 */
const artc=i=>{const P=PAL[i],lt=P[6]==='#FFFFFF';return[lt?P[2]:(i===1||i===9?'#FFFFFF':'#F56202'),lt?'#43A4E8':'#1259AF',lt?'#FFA55F':(i===4||i===6?'#FFFFFF':'#FFE371')]};
function family(){main.innerHTML=`<div class="pg paper"><div class="w"><h1>亲子共学，<br>一个月玩一场</h1><p class="lead">家长和孩子一起做题、玩题，顺便认识一两个比赛。面向 1–7 年级家庭。翻到背面，先和孩子玩一题。</p><ul class="cards">${GONGXUE.map(([m,t,d,s,c,x,n],i)=>{const P=PAL[i],[a,b,e]=artc(i);const [q,an]=WARM[i];return`<li class="${P[6]==='#FFFFFF'?'dk':''}" style="--sky:${P[0]};--ink:${P[6]};--deep:${P[5]}"><div class="fc"><svg viewBox="0 0 200 150" aria-hidden="true">${ART[i](a,b,e)}</svg><p class="wh"><b class="num">${d.length>7?short(d):m+' 月'}</b>${d.length>7?fmt(d,1).match(/周./)[0]:''}${s==='ok'?'':' 暂定'}</p><h2>${t}</h2><p>${x}</p><p class="kn">${c.length?'认识 '+c.map(k=>`<button data-c="${k}">${ALL.get(k).name}</button>`).join('、'):'这场不讲比赛，只玩'}</p><button class="btn" data-flip>翻面玩一题</button></div><div class="bk" inert><p class="qt">${m} 月热身题</p><h3>${q}</h3><p class="an" hidden>${an}</p><p class="fb"><button class="btn" data-ans>看答案</button><button class="btn line" data-flip>翻回去</button></p></div></li>`}).join('')}</ul></div></div>`}

/* 大考：4.10–5.28 逐日排开，同时标出会撞上的比赛 */
function exam(){const D0=Date.UTC(2027,3,10),N=49,at=d=>{const [y,m,x]=d.split('-').map(Number);return(Date.UTC(y,m-1,x)-D0)/864e5},X=i=>(i+.5)/N*100;
 const hit=[['ilo','2027-04-18'],['arml','2027-04-24'],['jmc','2027-05-06'],['ukcc','2027-05-09'],['cat','2027-05-23']];
 const row=(n,ds,k)=>{const s=[...ds].sort((a,b)=>a[1].localeCompare(b[1])).map(([t,d])=>[t,d,at(d),0]);for(let i=s.length-2;i>=0;i--)if(s[i+1][2]-s[i][2]<8)s[i][3]=s[i+1][3]+1;return`<div class="dr ${k||''}"><b>${n}</b><div style="height:${68+26*Math.max(...s.map(e=>e[3]))}px">${s.map(([t,d,x,up])=>`<span style="left:${X(x)}%;--u:${up}"><i></i><em><b class="num">${short(d)}</b> ${t}</em></span>`).join('')}</div></div>`};
 main.innerHTML=`<div class="pg exam"><div class="w"><h1>大考这七周，<br>比赛最多留一场</h1><p class="lead">AP、IGCSE、A-Level、IB 和 DSE 都挤在 4 月中到 5 月底。最下面一行是同一段时间的比赛。</p></div><div class="w tw"><div class="cal"><div class="wk num" aria-hidden="true">${[...Array(7)].map((_,i)=>{const d=new Date(D0+i*7*864e5);return`<i>${d.getUTCMonth()+1}.${d.getUTCDate()}</i>`}).join('')}</div>${EXAMS.filter(e=>e.d.length).map(e=>row(e.n.replace(/（.*/,''),e.d)).join('')}${row('比赛',hit.map(([i,d])=>[ALL.get(i).name,d]),'hit')}</div></div>
 <div class="w"><ul class="ex">${EXAMS.map(e=>`<li><h2>${e.n}<small>${e.who}</small></h2><p><b>${e.cs}</b></p><p>${e.how}。编程语言：${e.code}。</p>${e.note||!e.d.length?`<p class="nt">${e.note||'日期由学校通知'}</p>`:''}${e.src?`<p><a href="${e.src}" target="_blank" rel="noopener">日期来源</a></p>`:''}</li>`).join('')}</ul></div></div>`;const t=$('.exam .tw');t.scrollLeft=t.scrollWidth*.44}

function briefing(m){const {due,on}=month(m),gx=GONGXUE[m-1],f1=focus(m).filter(([,it])=>it.length),li=a=>a.map(x=>`<li><button data-c="${x.c.id}"><b class="num">${short(x.d)}</b><span><b>${x.c.name}</b>${x.c.s.length>1&&!/年场$/.test(x.s[0])?` ${x.s[0]}`:''}${left(x.d,now)>=0&&left(x.d,now)<31?`<em>${wait(x.d)}</em>`:''}${x.s[3]==='ok'&&!x.s[5]?'':`<small>${x.s[3]==='ok'?'':ST[x.s[3]]+(x.s[4]?'，':'')}${x.s[4]||''}</small>`}</span></button></li>`).join(''),box=a=>{const y=a.filter(x=>x.pick),n=a.filter(x=>!x.pick);return`<ul class="dl">${li(y)||'<li>推荐的比赛里，这个月没有。</li>'}</ul>`+(n.length?`<details><summary>其他 ${n.length} 场</summary><ul class="dl">${li(n)}</ul></details>`:'')};
 main.innerHTML=`<div class="pg news"><section class="top"><nav class="pk num" aria-label="选月份">${[...Array(12)].map((_,i)=>`<a href="#brief/${i+1}" ${m===i+1?'aria-current="page"':''} aria-label="${i+1} 月">${i+1}</a>`).join('')}</nav><div class="w hd"><i class="num" aria-hidden="true">${m}</i><div><h1>${m} 月赛事简报</h1><p class="say">${LEAD[m]}</p><p class="acts"><button class="btn" data-copy="${m}">复制全文</button><button class="btn line" data-pic="brief" data-n="${m}">存成图片</button></p></div></div><svg class="sw" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--wave)" d="M0 70C160 0 330 0 470 76 620 0 900 -10 1200 40V120H0Z"/><path fill="#fff" d="M0 92C300 124 640 40 1200 84V121H0Z"/></svg></section>
 <div class="w bd"><section class="full"><h2>先看哪一场</h2>${f1.length?'':'<p>这个月没有要准备的比赛。</p>'}<ul class="ff">${f1.map(([n,it])=>`<li><button data-c="${it[0].c.id}"><small>${n}</small><b>${it[0].c.name}</b>${it[0].c.s?`<em>${isOf(it[0].c)}</em>`:''}<span>${nb(say(it[0].c,it[0].txt,m))}</span></button></li>`).join('')}</ul></section>
 <section><h2>这个月截止报名</h2>${box(due)}</section><section><h2>这个月比赛</h2>${box(on)}</section>
 <section class="full gxb"><svg style="background:${PAL[m-1][0]}" viewBox="0 0 200 150" aria-hidden="true">${ART[m-1](...artc(m-1))}</svg><div><h2>亲子共学：${gx[1]}</h2><p>${fmt(gx[2],1)}${gx[3]==='ok'?'':'，暂定'}</p><p>${gx[5]}</p></div></section></div></div>`;paint($('.news'),m)}

const nextTo=id=>{const t=onTree(id);if(!t)return'';const L=a=>a.map(x=>`<button data-c="${x}">${ALL.get(x).name}</button>`).join('、');return`<p class="nx2"><b>${t.t}第 ${t.lv} 层</b>${t.prev.length?`<span>之前先考 ${L(t.prev)}</span>`:'<span>没考过也能直接考</span>'}${t.next.length?`<span>考完接着考 ${L(t.next)}</span>`:''}</p>`};
function detail(id){const c=ALL.get(id);dlg.innerHTML=`<div class="dg"><button class="x" data-x aria-label="关闭">×</button><div class="dh">${c.s?`<svg viewBox="0 0 240 170" style="background:${stampLook(c).bg}" aria-hidden="true">${stampLook(c).art}</svg>`:''}<div>${kchip(c)}<h2 id="dt">${c.name}</h2>${isOf(c)&&isOf(c)!==c.full?`<p class="i3">${isOf(c)}</p>`:''}${c.full&&c.full!==c.name?`<p class="fu">${c.full}</p>`:''}<p class="wt">${c.what}</p></div></div>${TRY[id]?quiz(id):''}${nextTo(id)}<h3>适合</h3><p>${c.fit}</p><h3>不适合</h3><p>${c.not}</p>${c.rule?`<h3>报名条件</h3><p>${c.rule}</p>`:''}
 ${c.s&&c.s.length?`<table><thead><tr><th>轮次</th><th>报名截止</th><th>${id==='ssc'?'开放提交':'比赛'}</th></tr></thead><tbody>${c.s.map(s=>`<tr><td>${s[0]}<small>${ST[s[3]]}${s[4]?'。'+s[4]:''}</small></td><td>${s[1]?day(s[1]):'—'}</td><td>${s[2]?day(s[2]):'—'}</td></tr>`).join('')}</tbody></table>`:''}
 <dl class="fa"><div><dt>年级</dt><dd>${c.g[0]===c.g[1]?c.g[0]:c.g[0]+'–'+c.g[1]} 年级</dd></div><div><dt>方向</dt><dd>${DN2[c.line]}</dd></div>${c.s?`<div><dt>要不要写代码</dt><dd>${c.code===0?'不用':c.code===1?'要':c.code}</dd></div><div><dt>难度</dt><dd>${['','入门','入门以上','中等','较难','很难'][c.lv]}</dd></div><div><dt>语言</dt><dd>${c.lang}</dd></div><div><dt>形式</dt><dd>${c.form}</dd></div>${moodOf(c)?`<div><dt>性质</dt><dd>${moodName(c)}</dd></div>`:''}`:''}</dl>${hows(c)}
 <div class="go">${id==='apprep'||id==='apbook'?'<a class="btn" href="#exam">看大考日期</a>':''}${c.src?`<a class="btn" href="${c.src}" target="_blank" rel="noopener">去主办方或报名页</a>`:c.s?'<span class="fu">还没有找到可靠的官方页面</span>':''}</div></div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}


/* ── 日历、图片、链接 */
function ics(){const ev=[],skip=new Set(),z=s=>s.replaceAll('-',''),nx=d=>new Date(Date.parse(d)+864e5).toISOString().slice(0,10),q=s=>s.replace(/([,;\\])/g,'\\$1');
 for(const r of rows()[0])for(const s of r.S){if(s[3]==='est'){skip.add(r.c.id);continue}for(const [d,n] of [[s[1],inv(r.c)?'提交截止':'报名截止'],[s[2],inv(r.c)?'开放提交':'比赛']])if(d&&d.length>7&&!gone(d))ev.push([d,`${r.c.name}${n}`,(s[3]==='plan'?'日期暂定。':'')+r.c.fit,n.includes('截止')])}
 if(st.g<=7)for(const g of GONGXUE)if(g[3]==='ok'&&!gone(g[2]))ev.push([g[2],`亲子共学：${g[1]}`,g[5],false]);
 const u=[...new Map(ev.map(e=>[e[0]+e[1],e])).values()];if(!u.length)return toast('推荐的比赛还没有公布日期');
 const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//CodeRaft//Contest Tides 2027//ZH','X-WR-CALNAME:2027 比赛规划',...u.flatMap(([d,n,x,a],i)=>['BEGIN:VEVENT',`UID:${z(d)}-${i}-g${st.g}@coderaft-tides`,`DTSTAMP:${z(CHECKED)}T000000Z`,`DTSTART;VALUE=DATE:${z(d)}`,`DTEND;VALUE=DATE:${z(nx(d))}`,`SUMMARY:${q(n)}`,`DESCRIPTION:${q(x+' 报名前请再看主办方通知。')}`,...(a?[7,1].flatMap(k=>['BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${q(n)}`,`TRIGGER:-P${k}D`,'END:VALARM']):[]),'END:VEVENT']),'END:VCALENDAR'].join('\r\n')+'\r\n';
 if(/MicroMessenger/i.test(navigator.userAgent))return toast('微信里不能存日历，请用浏览器打开');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download=`2027比赛规划-${st.g}年级.ics`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);toast(`存好 ${u.length} 个日期${skip.size?`，没公布的 ${skip.size} 场没放`:''}`);return t}
const load=f=>new Promise((y,n)=>{if(document.querySelector(`script[src="${f}"]`))return y();const e=document.createElement('script');e.src=f;e.onload=y;e.onerror=n;document.head.append(e)});
async function picture(k,n){toast('正在画');try{await load('logo.js?v=e3eb7950');await load('poster.js?v=a379a655');const tr=k==='math'||k==='cs',c=await (tr?posterTree(k):k==='year'?posterYear():posterBrief(n)),name=tr?`2027${TREES[k].t}.png`:k==='year'?`2027比赛规划-${st.g}年级.png`:`${n}月赛事简报.png`,u=c.toDataURL('image/png');
 dlg.className='pic';dlg.innerHTML=`<div class="dg"><button class="x" data-x aria-label="关闭">×</button><h2 id="dt">图片好了</h2><p>手机上长按保存，电脑上点下载。</p><p class="acts"><a class="btn" download="${name}" href="${u}">下载图片</a></p><img alt="${name.replace('.png','')}" src="${u}"></div>`;dlg.showModal();dlg.scrollTop=0;$('#toast').classList.remove('on')}catch(e){console.error(e);toast('没画成，请刷新页面再试')}}
const save=()=>{try{localStorage.tides2=JSON.stringify(st)}catch{}};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
async function copy(t,ok){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const y=document.execCommand('copy');a.remove();if(!y)return toast('没复制成功，请长按选中再复制')}toast(ok)}

function go(){const h=location.hash.slice(1)||'home',[p,x]=h.split('/'),r=/^g(\d+)-(all|math|cs)(-up|-top)?(?:~([\dbc]+))?$/.exec(p),mm=/^m(\d+)$/.exec(p),n=Math.min(12,Math.max(1,+x||cm));
 if(r&&+r[1]>=1&&+r[1]<=12){st={...st,g:+r[1],d:r[2],n:r[3]?1:0,t:r[3]==='-top'?1:0,m:0};const w={};for(const y of (r[4]||'').matchAll(/(\d+)([bc])/g))if(+y[1]<13)w[+y[1]]=y[2]==='b'?1:2;st.w={...st.w,[wk()]:w};save()}
 if(dlg.open)dlg.close();stopSea();stopHi();document.body.classList.remove('lt');
 const pg={all:list,family,exam,...(SHOW_COURSE?{course}:{}),brief:()=>briefing(n)}[p],cur=pg?p:p==='home'||!st.g?'home':'route';HOME=cur==='home';
 document.body.dataset.p=cur;pg?pg():route(mm?Math.min(12,Math.max(1,+mm[1])):st.m||cm);
 if(cur==='all'||cur==='exam'||cur==='brief'&&PAL[n-1][6]==='#FFFFFF')document.body.classList.add('lt');
 $('#nav').innerHTML=TABS.map(([k,t])=>`<a href="#${k}" ${k===cur?'aria-current="page"':''}>${t}</a>`).join('');document.querySelectorAll('footer nav a').forEach(a=>a.hash==='#'+cur?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)}
addEventListener('hashchange',go);
/* 第一次选好年级：旗升到桅顶，船开进这个月 */
const board=(g,b)=>{stopHi();flying=1;st.g=g;if(g<10)st.t=0;st.m=0;save();fly(b,()=>{const f=()=>{history.pushState(null,'','#route');go();main.focus({preventScroll:true});toast('拖小船换月，点旗子换年级')};const r=$('.voy');if(r)setFlag(r,g);calm()?f():setTimeout(()=>{if($('.sea.intro'))f()},420)})};
addEventListener('click',e=>{if(e.target===dlg)return dlg.close();const t=e.target.closest('button,[data-x]');if(!t)return;const D=t.dataset,has=k=>k in D;
 if(has('o'))return answer(t);if(has('c')){dlg.className='';return detail(D.c)}if(has('x'))return dlg.close();if(has('hoist')){if(performance.now()-dragged<250)return;if(atHome()){$('.bunt').classList.remove('hi');void $('.bunt').offsetWidth;$('.bunt').classList.add('hi');return $('.bunt').scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})}return hoist(!$('.hoist').classList.contains('on'))}
 if(has('tf'))return sift(D.tf,D.v);
 if(has('totree'))return $('#trees').scrollIntoView({behavior:calm()?'auto':'smooth'});
 if(has('g')&&atHome())return board(+D.g,t);
 if(has('g')){const g=+D.g;if(g===st.g)return hoist(false);return fly(t,()=>{setG(g);$('.flag').focus({preventScroll:true})})}
 if(has('d')||has('t')||has('lvl')){const k=has('d')?'d':has('t')?'t':'lvl';if(k==='lvl')st.n=+D.lvl;else st[k]=k==='d'?D.d:+D.t;save();route(Math.min(st.m||cm,maxM()));return $(`.flt [data-${k}="${D[k]}"]`).focus({preventScroll:true})}
 if(has('w')){const m=st.m,w={...wm()};if(+D.w)w[m]=+D.w;else delete w[m];st.w={...st.w,[wk()]:w};save();return refit(()=>{const r=$('.voy');if(!r||st.m!==m)return;const x=maxM()-1;fill(r,m,x);$('.below .w').innerHTML=chart(x);const s=$(`.ms [data-m="${m}"] small`);s.textContent=nameAt(m,x);s.nextElementSibling&&(s.nextElementSibling.textContent=doing(m));fill(r,m,x);$('.act .btn').focus({preventScroll:true})})}
 if(has('m')){sailTo(+D.m);if(has('up'))scrollTo({top:0,behavior:calm()?'auto':'smooth'});return}if(has('turn'))return sailTo(seaMonth()+ +D.turn);
 if(has('kd')){KD=D.kd;kinds();return $(`[data-kd="${KD}"]`).focus({preventScroll:true})}
 if(has('kall')){F={...F,d:D.kall,ff:'',fj:'',o:0,q:'',b:'',m:0};location.hash='all';return}
 if(has('f')){F[D.f]=D.f==='o'?+D.v:D.v;if(F.d&&F.d!=='math')F.fj='';return lines()}
 if(has('x')){if(D.x==='all')F=clean();else F[D.x]=D.x==='o'||D.x==='m'?0:'';$('#q').value=F.q;lines();return ($('.ch8 button')||$('.pan button')).focus({preventScroll:true})}
 if(has('fm')){F.m=F.m===+D.fm?0:+D.fm;return lines()}
 if(has('flip')){const li=t.closest('li'),on=li.classList.toggle('on'),[a,b]=li.children;a.inert=on;b.inert=!on;return(on?b:a).querySelector('.btn').focus({preventScroll:true})}
 if(has('ans')){const b=t.closest('.bk');b.querySelector('.an').hidden=false;t.remove();return b.querySelector('.btn').focus({preventScroll:true})}
 if(has('pic'))return picture(D.pic,+D.n);if(has('ics'))return ics();if(has('copy'))return copy(brief(+D.copy),'简报已复制');
 if(has('share'))return copy(location.href.split('#')[0]+`#g${st.g}-${st.d}${topG()?'-top':st.n?'-up':''}${Object.keys(wm()).length?'~'+Object.entries(wm()).map(([m,k])=>m+' bc'[k]).join(''):''}`,'链接已复制，打开就是这份安排')});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.hoist.on')&&!dlg.open)hoist(false)});
addEventListener('pointerdown',e=>{if($('.hoist.on')&&!e.target.closest('.hoist,.flag'))hoist(false)});
addEventListener('toggle',e=>{if(e.target.matches?.('.opt8'))OPT=e.target.open},true);
addEventListener('input',e=>{const k={q:'q'}[e.target.id];if(!k)return;F[k]=e.target.value;lines()});
$('#chk').textContent=fmt(CHECKED);go();
