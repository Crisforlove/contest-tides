const $=s=>document.querySelector(s),main=$('#main'),dlg=$('#dlg');
const LN={math:'数学',cs:'计算机',both:'数学和计算机'},HOW={co:'来亲子共学',class:'有课程',self:'自己报名'};
const TABS=[['route','每月推荐'],['all','比赛'],['year','全年'],['family','亲子共学'],...(SHOW_COURSE?[['course','课程']]:[]),['exam','大考'],['brief','简报']];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let st={g:0,d:'all',t:0,m:0,w:{},p:[]};try{Object.assign(st,JSON.parse(localStorage.tides2||'{}'))}catch{}
/* 北京时间的今天；2027 年以前一律当作 1 月 */
const now=new Date(Date.now()+288e5).toISOString().slice(0,10),cm=now<'2027'?1:now>'2028'?12:+now.slice(5,7);
const gone=d=>d&&(d.length>7?d<now:d<now.slice(0,7));
const day=d=>`<span class="num">${short(d)}</span>`;
const sess=(c,m)=>{const k='2027-'+String(m).padStart(2,'0');return c.s.filter(s=>(s[1]||s[2])>=k||s[2]>=k)};
const hw=c=>{const h=c.how.filter(x=>SHOW_COURSE||x!=='class');return(h.length?h:c.s?['self']:[]).map(x=>HOW[x])};
const hows=c=>`<p class="how">${hw(c).map(h=>`<span>${h}</span>`).join('')}</p>`;
const near=(c,m,g)=>{let a=sess(c,m);if(c.id==='ilo'&&g)a=a.filter(s=>s[0].startsWith(g>=9?'高':'初'));return a[0]};

const inv=c=>c.id==='ssc';
/* 主推可以换：st.w 记下每条航线里哪个月换成了第几件 */
const wk=()=>st.g+st.d+(topG()?1:0),wm=()=>st.w[wk()]||{};
const mine=m=>{const p=pick(st.g,st.d,m,st.t),k=wm()[m]||0;return p.items[k]?{...p,k,raw:p.items,items:swapped(p.items,k)}:{...p,k:0,raw:p.items}};
const wait=(d,w='')=>{const n=left(d,now);return n===null||n>99?'':n<0?(w?'已截止':''):n?`还有 ${n} 天`:'就是今天'};
/* 某月某赛事的两个日子 */
const days=(c,m,g)=>{if(!c.s)return'';const s=near(c,m,g);if(!s)return'';const q=s[3]==='est'?'预计':s[3]==='plan'?'暂定':'';
 const a=[[s[1],inv(c)?'提交截止':'报名截止',1],[s[2],inv(c)?'开放提交':'比赛',0]].filter(x=>x[0]);if(inv(c))a.reverse();let f=a.findIndex(x=>x[2]&&!gone(x[0]));if(f<0)f=a.findIndex(x=>!gone(x[0]));
 return`<div class="days">${a.map(([d,n,o],i)=>{const e=i===f?wait(d):o&&gone(d)?'已截止':'';return`<div class="${i===f||a.length===1?'hot':''}"><i class="${o?'o':'d'}${q?' e':''}"></i><b class="num">${short(d)}</b><span>${n}${q?`（${q}）`:''}</span>${e?`<em>${e}</em>`:''}</div>`}).join('')}</div>`};
/* 日期已经用大字写了，标题就不再重复 */
const head=(c,t)=>{const r=t.replace(/^(\d+ 号前报名|\d+ 号比赛)(，\d+ 号比赛)?(，|。|$)/,'');return r||c.hook||(c.what.length<=15?c.what.replace(/。$/,''):t)};
const nb=t=>t.replace(/（(预计|暂定)）$/,'<bdi class="nb">$&</bdi>');
const topG=()=>st.g>=10&&st.t;
/* 水位：这个孩子能参加的赛事里，当月报名截止和比赛的场数 */
const flow=()=>[...Array(12)].map((_,i)=>{const m=i+1,g=(m>=9?1:0)+st.g,x=month(m),ok=e=>g>=e.c.g[0]&&g<=e.c.g[1]&&g<=12&&(st.d==='all'||e.c.line==='both'||e.c.line===st.d);return x.due.filter(ok).length+x.on.filter(ok).length});
/* 邮票：国家、名字、适合年级当面值；试对一题就盖邮戳 */
const gs=c=>c.g[0]===c.g[1]?`${c.g[0]}`:`${c.g[0]}–${c.g[1]}`;
const stamp=c=>{const L=stampLook(c),z=wid(c.name);return`<span class="stp ${(st.p||[]).includes(c.id)?'done':''}" data-s="${c.id}" style="--bg:${L.bg};--ik:${L.ink}"><span class="in"><span class="fr">${fromOf(c)}</span><span class="gd"><b class="num">${gs(c)}</b> 年级</span><svg viewBox="0 0 240 170" aria-hidden="true">${L.art}</svg><b class="nm2 ${z>9?'xs':z>5?'sm':''}">${c.name.replaceAll('／','／<wbr>')}</b></span><svg class="pm" viewBox="0 0 160 90" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4"><circle cx="45" cy="45" r="38"/><circle cx="45" cy="45" r="29"/><path d="M88 24q9-9 18 0t18 0 18 0 18 0M90 40q9-9 18 0t18 0 18 0 16 0M90 56q9-9 18 0t18 0 18 0 16 0"/></g><text x="45" y="53" font-size="21" text-anchor="middle" fill="currentColor">试过</text></svg></span>`};
const quiz=id=>{const [q,o]=TRY[id];return`<div class="qz" data-quiz="${id}"><p class="qt">试一题<small>我们自己编的，不是真题</small></p><h3>${q}</h3><div class="qo">${o.map((x,i)=>`<button data-o="${i}">${x}</button>`).join('')}</div><p class="an" role="status"></p></div>`};
function answer(b){const z=b.closest('.qz'),id=z.dataset.quiz,[,,k,why]=TRY[id],a=z.querySelector('.an');if(+b.dataset.o!==k){b.classList.add('no');b.disabled=true;a.textContent='不是这个，再想想。';const n=z.querySelector('.qo button:not(:disabled)');return n.focus({preventScroll:true})}
 b.classList.add('ok');z.querySelectorAll('.qo button').forEach(x=>{if(x!==b)x.disabled=true});a.innerHTML=`<b>对了。</b>${why}`;st.p=[...new Set([...(st.p||[]),id])];save();document.querySelectorAll(`[data-s="${id}"]`).forEach(s=>s.classList.add('done','hit'))}
/* 首页下半：五类比赛，各试一题 */
let KD='math';
const reco=k=>CONTESTS.filter(c=>used.has(c.id)&&kindOf(c)===k).sort((a,b)=>!!TRY[b.id]-!!TRY[a.id]);
function kinds(){const e=$('#kinds');if(!e)return;const K=KIND[KD],q=K.q;e.style.cssText=`--bg:${K.bg};--ik:${K.ink}`;e.className=K.ink==='#FFFFFF'?'kds dk2':'kds';
 e.innerHTML=`<div class="w"><h2><span class="ph">这些比赛考什么？</span><span class="ph">先玩一题</span></h2><div class="kt" role="group" aria-label="比赛类别">${Object.entries(KIND).map(([k,v])=>`<button data-kd="${k}" aria-pressed="${k===KD}">${v.n}</button>`).join('')}</div>
 <div class="kp"><svg viewBox="0 0 240 170" aria-hidden="true">${q?TRY[q][4]:stampLook(ALL.get('ssc')).art}</svg><div><p class="ks">${K.s}</p>${q?quiz(q):'<h3 class="mk">做一个能用的小应用、一件发明，或者一个小游戏，再讲清楚为什么做它。</h3><p>适合不爱考试、喜欢动手的孩子。</p>'}</div></div>
 <h3 class="kh">${K.n}类，我们推荐的比赛</h3><ul class="stamps few">${reco(KD).slice(0,6).map(c=>`<li>${card(c)}</li>`).join('')}</ul><p><button class="btn" data-kall="${KD}">看全部 ${CONTESTS.filter(c=>kindOf(c)===KD).length} 场${K.n}比赛</button></p></div>`}
const card=c=>{const s=nextS(c),due=s&&s[1]&&!gone(s[1]),v=s&&(due?s[1]:s[2]);return`<button class="sc" data-c="${c.id}">${stamp(c)}<span class="is">${isOf(c)}</span><span class="wn">${s&&v?`${due?(inv(c)?'提交截止':'报名截止'):'比赛'} <b class="num">${short(v)}</b>${s[3]==='ok'?'':s[3]==='plan'?'（暂定）':'（预计）'}`:'日期待查'}</span></button>`};
let HI=0;const stopHi=()=>{clearInterval(HI);HI=0};
function route(m0){stopHi();
 const intro=!st.g,n=intro?Array(12).fill(1):flow(),hi=Math.max(...n),tide=n.map(v=>.12+.88*v/hi),max=intro?0:st.g===12?7:11,m=Math.min(max+1,m0||cm);
 const pt=tide.map((v,i)=>[(i+.5)*100,100-v*100]);let cv=`M0 ${pt[0][1]}L${pt[0]}`;pt.forEach(([x,y],i)=>{if(i){const [a,b]=pt[i-1];cv+=`C${a+50} ${b} ${x-50} ${y} ${x} ${y}`}});cv+=`L1200 ${pt[11][1]}`;
 main.innerHTML=`<div class="sea ${intro?'intro':''}"><section class="stage" aria-roledescription="可左右拖动">
 <div class="big num" aria-hidden="true">${intro?'<i></i>':[...Array(max+1)].map((_,i)=>`<i>${i+1}</i>`).join('')}</div>
 <div class="air" aria-hidden="true">${intro?'':SEASON.slice(0,max+1).map(x=>`<svg viewBox="0 0 80 80">${x}</svg>`).join('')}</div><div class="hz" aria-hidden="true"></div>
 <div class="ship" aria-hidden="true"><svg class="vessel" viewBox="0 0 520 600"></svg></div>
 <svg class="wv" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true"><path/><path/><path/></svg><div class="deep"></div>
 ${intro?'':`<button class="who" data-pick>${st.g} 年级<span>${st.d==='all'?'数学和计算机':LN[st.d]}${topG()?'，冲刺奥赛':''}</span><em>更改</em></button>`}
 <div class="swap" aria-live="polite"></div><div class="fleet"></div>
 ${intro?'':`<button class="turn l" data-turn="-1" aria-label="上个月">‹</button><button class="turn r" data-turn="1" aria-label="下个月">›</button>`}</section>
 ${intro?'':`<nav class="tide" aria-label="选月份，水位越高表示这个月报名和比赛越多"><div class="cv"><svg viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true"><path d="${cv}L1200 130H0Z"/><path class="ln" d="${cv}"/></svg><span class="mark">${dinghy('#FFE371','#FFA55F')}</span></div><div class="ms">${n.map((v,i)=>`<button data-m="${i+1}" ${i>max?'disabled':''} aria-label="${i+1} 月，${v} 场报名或比赛"><b class="num">${i+1}</b><small>${v} 场</small></button>`).join('')}</div></nav>`}</div>${intro?'<section id="kinds"></section>':'<section class="below"></section>'}`;if(intro)kinds();
 const root=$('.sea');startSea(root,{month:m,tide,max,onMonth:k=>intro?hello(root):fill(root,k,max)});
}
/* 首页的帆轮流换上几场比赛；手指或鼠标放到年级上，换成那个年级这个月的主推 */
const SHOW=['amc8','kangaroo','cat','ilo','usaco','bebras','amcau','ssc'];
function hello(r){const v=r.querySelector('.vessel'),say1=(c,p)=>{v.innerHTML=boat(sailText(c));const e=r.querySelector('.now');if(e)e.innerHTML=`${c.s?`<button class="sc" data-c="${c.id}" aria-label="${c.name}，看详情">${stamp(c)}</button>`:''}<p>${p}<b>${c.name}</b>${c.s?isOf(c):c.what}</p>`};
 r.querySelector('.swap').innerHTML=`<h1>2027 年，<br>孩子考哪场比赛</h1><p class="sub">${CONTESTS.length} 场数学和计算机比赛，已经按年级排好。每个月先看一场：是什么、几号报名、适不适合。</p><div class="now"></div>`;
 r.querySelector('.fleet').innerHTML=`<p class="ask">孩子现在几年级？</p><div class="gr" role="group" aria-label="孩子现在几年级">${[...Array(12)].map((_,i)=>`<button class="num" data-g="${i+1}" aria-label="${i+1} 年级">${i+1}</button>`).join('')}</div>`;
 let i=0;const turn=()=>{if(!r.isConnected||document.hidden||dlg.open)return;const c=ALL.get(SHOW[++i%SHOW.length]);refit(()=>r.isConnected&&say1(c,'帆上这场'))};say1(ALL.get(SHOW[0]),'帆上这场');
 const start=()=>{stopHi();if(!calm())HI=setInterval(turn,3400)};start();
 r.querySelectorAll('.gr button').forEach(b=>{const g=+b.dataset.g;const on=()=>{stopHi();const a=pick(g,'all',cm,0).items[0];refit(()=>r.isConnected&&say1(a.c,`${g} 年级，${cm} 月先${a.c.s?'看':'做'}`))};b.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&on());b.addEventListener('pointerleave',e=>e.pointerType==='mouse'&&start())})}
const kchip=c=>c.s?`<span class="kc" style="--c:${KIND[kindOf(c)].bg};--i:${KIND[kindOf(c)].ink}">${KIND[kindOf(c)].n}</span>`:'';
function fill(r,m,max){const p=mine(m),gx=GONGXUE[m-1],[a,...b]=p.items,c=a.c,hd=head(c,a.txt),test=!!c.s;
 r.querySelector('.vessel').innerHTML=boat(sailText(c));
 r.querySelector('.swap').innerHTML=`<p class="kick">${p.k?`${m} 月换成了这一${test?'场':'件'}`:`${m} 月先${test?'看这场比赛':'做这件事'}${m===9?`，按新的 ${p.g} 年级`:''}`}${kchip(c)}${p.k?'<button data-w="0">换回推荐</button>':''}</p><h1>${(test?`${c.name}，${isOf(c)}`:c.name).split(/(?<=，)/).map(x=>`<span class="ph">${x}</span>`).join('')}</h1><p class="wt">${c.what}</p>${days(c,m,p.g)}${hd&&hd!==c.what.replace(/。$/,'')?`<p class="do">${nb(say(c,hd,m))}</p>`:''}<p class="act"><button class="btn" data-c="${c.id}">${TRY[c.id]?'看详情，试一题':'看详情'}<span class="sr">：${c.name}</span></button>${hw(c).map(h=>`<span>${h}</span>`).join('')}</p>`;
 r.querySelector('.fleet').innerHTML=b.map((x,i)=>`<div class="op">${dinghy(i?'#FFE371':'#FFA55F',i?'#F56202':'#FFE371')}<div><button data-c="${x.c.id}"><b>${x.c.name}</b></button><button class="up" data-w="${p.raw.indexOf(x)}" aria-label="把${x.c.name}换成这个月的主推">换上帆</button>${x.c.s?`<p class="i2">${isOf(x.c)}</p>`:''}<p>${nb(say(x.c,x.txt,m))}</p></div></div>`).join('')+(p.g<=7?`<a href="#family"><svg viewBox="0 0 80 80" aria-hidden="true"><path fill="#F5F0EE" d="M30 26H50L56 72H24Z"/><path fill="#F56202" d="M28.500 38H51.500L53 50H27Z"/><path fill="#FFE371" d="M31 14H49V26H31Z"/><path fill="#F56202" d="M28 14 40 4 52 14Z"/><path fill="#FFE371" opacity=".45" d="M50 16 80 6V32L50 24ZM30 16 0 6V32L30 24Z"/></svg><span><b>亲子共学</b>${gx[1]}<br>${fmt(gx[2])}${gx[3]==='ok'?'':'（暂定）'}</span></a>`:'');
 const w=$('.below');if(w){paint(w,m);w.innerHTML=`<div class="w"><h2>${m} 月这几件，适合你家孩子吗</h2><ul class="tri">${p.items.map((x,i)=>`<li><button class="sc" data-c="${x.c.id}" aria-label="${x.c.name}，看详情">${x.c.s?stamp(x.c):`<span class="tk">${minisail(sailText(x.c))}</span>`}</button><div><p class="rk">${i?'可选':'先看'}</p><h3>${x.c.name}</h3><p class="is">${x.c.s?isOf(x.c)+'。':''}${x.c.what}</p><p class="fit"><b>适合</b>${x.c.fit}</p><p class="fit"><b>不适合</b>${x.c.not}</p></div></li>`).join('')}</ul></div>`}
 r.querySelectorAll('.tide .ms button').forEach((e,i)=>i+1===m?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current'));
 const [l,rr]=r.querySelectorAll('.turn');l.disabled=m===1;rr.disabled=m===max+1;st.m=m;}

/* 全年：十二张帆。选过年级看孩子的，没选看五个年级段 */
const minisail=l=>`<svg class="ms1" viewBox="0 0 300 300" aria-hidden="true"><path fill="#F5F0EE" d="M10 6C150 20 292 110 290 240 288 262 276 280 262 290 270 240 236 214 176 222 110 232 56 262 6 290 70 220 96 120 10 6Z"/><g class="nm" fill="#1259AF">${letters(l,176,152,54,126)}</g></svg>`;
function year(){const G=st.g;main.innerHTML=`<div class="pg paper"><div class="w"><h1>${G?`${G} 年级的十二张帆`:'全年比赛表'}</h1><p class="lead">${G?`帆上是主推，下面两件可选。${G<12?'9 月起按升一年级推荐。':''}点一张回到那个月。`:'每格第一行是先看的，下面两行可选。先在“每月推荐”选年级，这里会换成孩子自己的。'}</p>
 ${G?`<ul class="wall">${[...Array(12)].map((_,i)=>{const m=i+1,p=mine(m);if(p.grad)return'';const [a,...b]=p.items;return`<li style="--sky:${PAL[i][0]};--num:${PAL[i][1]};--ink:${PAL[i][6]};--wave:${PAL[i][4]};--deep:${PAL[i][5]}"><a href="#m${m}"><i class="num${m>9?' two':''}" aria-hidden="true">${m}</i><span class="sr">${m} 月，${a.c.name}</span>${minisail(sailText(a.c))}<svg class="sw" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--wave)" d="M0 30C60 0 100 0 130 34 170 0 240 -4 300 22V60H0Z"/><path fill="var(--deep)" d="M0 44C80 60 160 16 300 40V60H0Z"/></svg><span class="tx">${a.c.s?`<em>${isOf(a.c)}</em>`:''}<b>${nb(say(a.c,a.txt,m))}</b>${b.map(x=>`<span>${x.c.name}</span>`).join('')}</span></a></li>`}).join('')}</ul><p class="acts"><button class="btn" data-pic="year">存成图片</button><button class="btn line" data-ics>把日期加进日历</button><button class="btn line" data-share>复制链接</button><button class="btn line" data-print>打印</button></p>`:''}
 <h2 class="h2" ${G?'':'hidden'}>五个年级段总览</h2><div class="tw"><table class="mx"><thead><tr><th>月</th>${BANDS.map(b=>`<th>${b[1]}<small>${b[2]}</small></th>`).join('')}</tr></thead><tbody>${[...Array(12)].map((_,i)=>`<tr><th class="num" style="background:${PAL[i][0]};color:${PAL[i][6]}">${i+1}</th>${BANDS.map(b=>`<td>${ROUTE[b[0]][i+1].slice(0,3).map(([id,,g],k)=>`<button data-c="${id}">${ALL.get(id).name}${g&&g[1]-g[0]<b[3][1]-b[3][0]?`<small>（${g[0]===g[1]?g[0]:g[0]+'–'+g[1]} 年级）</small>`:''}${!k&&ALL.get(id).s?`<small class="i4">${isOf(ALL.get(id))}</small>`:''}</button>`).join('')}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div></div>`}

/* 赛事海图：每项一条航线，空心是报名截止，实心是比赛 */
const used=new Set(Object.values(ROUTE).flatMap(o=>Object.values(o).flat().map(r=>r[0])));
let F={q:'',b:'',d:'',o:true,m:0,v:'s'};
const DIM=[31,28,31,30,31,30,31,31,30,31,30,31];
const px=d=>{const [y,m,x]=d.split('-').map(Number);return y<2027?0:y>2027?100:(m-1+(x?(x-.5)/DIM[m-1]:.5))/12*100};
function track(c){return`<span class="tr" aria-hidden="true">${c.s.map(s=>{const a=s[1]&&px(s[1]),b=s[2]&&px(s[2]),e=s[3]==='est'?' e':'';if(s[2]&&s[2]>'2028'||(!s[2]&&s[1]>'2028'))return'';return`${s[1]&&s[2]&&s[1]<=s[2]&&b-a>1.2?`<i class="l${e}" style="left:${a}%;width:${b-a}%"></i>`:''}${s[1]&&s[1]>'2027'&&s[1]!==s[2]?`<i class="o${e}" style="left:${a}%"></i>`:''}${s[2]&&s[2]>='2027'?`<i class="d${e}" style="left:${b}%"></i>`:''}`}).join('')}</span>`}
function list(){const n=Object.entries(KIND);main.innerHTML=`<div class="pg night"><div class="w"><h1>${CONTESTS.length} 场比赛，<br>一场一张邮票</h1><p class="lead">左上角是哪里办的，右上角是几年级能考。点开看考什么、怎么报名；有些能当场试一题，做对了盖个邮戳。</p>
 <div class="sift"><input type="search" id="q" placeholder="搜名称，例如 AMC、逻辑" aria-label="搜比赛" value="${esc(F.q)}"><select id="fb" aria-label="年级"><option value="">全部年级</option>${[...Array(12)].map((_,i)=>`<option value="${i+1}" ${F.b==i+1?'selected':''}>${i+1} 年级</option>`).join('')}</select><label><input type="checkbox" id="fo" ${F.o?'checked':''}>只看推荐</label><span class="vw" role="group" aria-label="怎么看"><button data-v="s" aria-pressed="${F.v!=='l'}">邮票</button><button data-v="l" aria-pressed="${F.v==='l'}">日期线</button></span></div>
 <div class="kf" role="group" aria-label="比赛类别"><button data-k="" aria-pressed="${!F.d}">全部</button>${n.map(([k,v])=>`<button data-k="${k}" style="--c:${v.bg};--i:${v.ink}" aria-pressed="${F.d===k}">${v.n}</button>`).join('')}</div></div><div class="w"><div id="ls"></div></div></div>`;rows()}
const hitM=(c,m)=>{const k='2027-'+String(m).padStart(2,'0');return c.s.some(s=>s[1]?.startsWith(k)||s[2]?.startsWith(k))};
const nextS=c=>c.s.filter(s=>!s[5]&&(!gone(s[2]||s[1])||(s[1]&&!gone(s[1])))).sort((a,b)=>(a[1]&&!gone(a[1])?a[1]:a[2]).localeCompare(b[1]&&!gone(b[1])?b[1]:b[2]))[0];
function rows(){const q=F.q.trim().toLowerCase();const a=CONTESTS.filter(c=>(!q||(c.name+c.full+c.what+isOf(c)+fromOf(c)+KIND[kindOf(c)].n).toLowerCase().includes(q))&&(!F.b||F.b>=c.g[0]&&F.b<=c.g[1])&&(!F.d||kindOf(c)===F.d)&&(!F.o||q||used.has(c.id))&&(F.v!=='l'||!F.m||hitM(c,F.m)))
 .map(c=>{const s=nextS(c);return{c,s,k:s?(s[1]&&!gone(s[1])?s[1]:s[2]):'9'}}).sort((x,y)=>(x.k.length===7?x.k+'-99':x.k).localeCompare(y.k.length===7?y.k+'-99':y.k));
 if(F.v!=='l')return $('#ls').innerHTML=`<p class="cnt">${a.length} 场${F.o&&!q?`，是我们推荐的。<button data-all>看全部 ${CONTESTS.length} 场</button>`:''}</p>`+(a.length?Object.entries(KIND).map(([k,v])=>{const l=a.filter(x=>kindOf(x.c)===k).sort((x,y)=>!!TRY[y.c.id]-!!TRY[x.c.id]);return l.length?`<section class="kg"><h2>${v.n}<small>${v.s}</small></h2><ul class="stamps">${l.map(x=>`<li>${card(x.c)}</li>`).join('')}</ul></section>`:''}).join(''):'<p class="cnt">没有找到。换个词，或把年级、类别改成“全部”。</p>');
 const soon=a.filter(({s})=>s&&s[1]&&s[3]!=='est'&&left(s[1],now)>=0).slice(0,3);
 $('#ls').innerHTML=`<p class="lg"><span><i class="o"></i>报名截止</span><span><i class="d"></i>比赛</span><span><i class="o e"></i><i class="d e"></i>按往年推算</span></p>`+(soon.length?`<h2 class="sr">最近截止</h2><ul class="soon">${soon.map(({c,s})=>`<li><button data-c="${c.id}"><b class="num">${short(s[1])}</b><span><b>${c.name}</b>${inv(c)?'提交':'报名'}截止${wait(s[1])?`，${wait(s[1])}`:''}</span></button></li>`).join('')}</ul>`:'')+`<p class="cnt">${a.length} 项${F.m?`，${F.m} 月有报名截止或比赛。<button data-fm="${F.m}">看全年</button>`:'，按最近的日期排。点月份只看那个月'}</p><div class="axis num" role="group" aria-label="只看某个月">${[...Array(12)].map((_,i)=>`<button data-fm="${i+1}" aria-pressed="${F.m===i+1}" aria-label="${i+1} 月">${i+1}</button>`).join('')}</div>`+(a.length?`<ul class="chart">${a.map(({c,s})=>`<li><button class="${c.line}" data-c="${c.id}"><span class="na"><b>${c.name}</b><small>${gs(c)} 年级</small><span>${isOf(c)}</span></span>${track(c)}<span class="nx">${s?`${s[1]&&!gone(s[1])?(inv(c)?'提交截止':'报名截止'):s[1]?'报名已截止，比赛':'比赛'} <b class="num">${short(s[1]&&!gone(s[1])?s[1]:s[2])}</b>`:'全年或待查'}</span></button></li>`).join('')}</ul>`:'<p class="cnt">没有找到。换个词，或把年级、月份改成“全部”。</p>')}

const artc=i=>{const P=PAL[i],lt=P[6]==='#FFFFFF';return[lt?P[2]:(i===1||i===9?'#FFFFFF':'#F56202'),lt?'#43A4E8':'#1259AF',lt?'#FFA55F':(i===4||i===6?'#FFFFFF':'#FFE371')]};
function family(){main.innerHTML=`<div class="pg paper"><div class="w"><h1>亲子共学，<br>一个月玩一场</h1><p class="lead">家长和孩子一起做题、玩题，顺便认识一两个比赛。面向 1–7 年级家庭。翻到背面，先和孩子玩一题。</p><ul class="cards">${GONGXUE.map(([m,t,d,s,c,x,n],i)=>{const P=PAL[i],[a,b,e]=artc(i);const [q,an]=WARM[i];return`<li class="${P[6]==='#FFFFFF'?'dk':''}" style="--sky:${P[0]};--ink:${P[6]};--deep:${P[5]}"><div class="fc"><svg viewBox="0 0 200 150" aria-hidden="true">${ART[i](a,b,e)}</svg><p class="wh"><b class="num">${d.length>7?short(d):m+' 月'}</b>${d.length>7?fmt(d,1).match(/周./)[0]:''}${s==='ok'?'':' 暂定'}</p><h2>${t}</h2><p>${x}</p><p class="kn">${c.length?'认识 '+c.map(k=>`<button data-c="${k}">${ALL.get(k).name}</button>`).join('、'):'这场不讲比赛，只玩'}</p><button class="btn" data-flip>翻面玩一题</button></div><div class="bk" inert><p class="qt">${m} 月热身题</p><h3>${q}</h3><p class="an" hidden>${an}</p><p class="fb"><button class="btn" data-ans>看答案</button><button class="btn line" data-flip>翻回去</button></p></div></li>`}).join('')}</ul></div></div>`}
function course(){main.innerHTML=`<div class="pg paper"><div class="w"><h1>2027 年开哪些课</h1><p class="lead">以下是初步计划，开班时间以通知为准。</p><ul class="cs">${COURSES.map(c=>`<li><div><h2>${c.n}</h2><p>${c.g}</p></div><div><p>${c.why}</p><p>对应 ${c.for.map(i=>`<button class="tie" data-c="${i}">${ALL.get(i).name}</button>`).join('、')}</p><p>${c.when.join('；')}</p></div></li>`).join('')}</ul></div></div>`}

/* 大考：4.10–5.28 逐日排开，同时标出会撞上的比赛 */
function exam(){const D0=Date.UTC(2027,3,10),N=49,at=d=>{const [y,m,x]=d.split('-').map(Number);return(Date.UTC(y,m-1,x)-D0)/864e5},X=i=>(i+.5)/N*100;
 const hit=[['ilo','2027-04-18'],['arml','2027-04-24'],['jmc','2027-05-06'],['ukcc','2027-05-09'],['cat','2027-05-23']];
 const row=(n,ds,k)=>{const s=[...ds].sort((a,b)=>a[1].localeCompare(b[1])).map(([t,d])=>[t,d,at(d),0]);for(let i=s.length-2;i>=0;i--)if(s[i+1][2]-s[i][2]<8)s[i][3]=s[i+1][3]+1;return`<div class="dr ${k||''}"><b>${n}</b><div style="height:${68+26*Math.max(...s.map(e=>e[3]))}px">${s.map(([t,d,x,up])=>`<span style="left:${X(x)}%;--u:${up}"><i></i><em><b class="num">${short(d)}</b> ${t}</em></span>`).join('')}</div></div>`};
 main.innerHTML=`<div class="pg exam"><div class="w"><h1>大考这七周，<br>比赛最多留一场</h1><p class="lead">AP、IGCSE、A-Level、IB 和 DSE 都挤在 4 月中到 5 月底。最下面一行是同一段时间的比赛。</p></div><div class="w tw"><div class="cal"><div class="wk num" aria-hidden="true">${[...Array(7)].map((_,i)=>{const d=new Date(D0+i*7*864e5);return`<i>${d.getUTCMonth()+1}.${d.getUTCDate()}</i>`}).join('')}</div>${EXAMS.filter(e=>e.d.length).map(e=>row(e.n.replace(/（.*/,''),e.d)).join('')}${row('比赛',hit.map(([i,d])=>[ALL.get(i).name,d]),'hit')}</div></div>
 <div class="w"><ul class="ex">${EXAMS.map(e=>`<li><h2>${e.n}<small>${e.who}</small></h2><p><b>${e.cs}</b></p><p>${e.how}。编程语言：${e.code}。</p>${e.note||!e.d.length?`<p class="nt">${e.note||'日期由学校通知'}</p>`:''}${e.src?`<p><a href="${e.src}" target="_blank" rel="noopener">日期来源</a></p>`:''}</li>`).join('')}</ul></div></div>`;const t=$('.exam .tw');t.scrollLeft=t.scrollWidth*.44}

function briefing(m){const {due,on}=month(m),gx=GONGXUE[m-1],f1=focus(m),li=a=>a.map(x=>`<li><button data-c="${x.c.id}"><b class="num">${short(x.d)}</b><span><b>${x.c.name}</b>${x.c.s.length>1&&!/年场$/.test(x.s[0])?` ${x.s[0]}`:''}${left(x.d,now)>=0&&left(x.d,now)<31?`<em>${wait(x.d)}</em>`:''}${x.s[3]==='ok'&&!x.s[5]?'':`<small>${x.s[3]==='ok'?'':ST[x.s[3]]+(x.s[4]?'，':'')}${x.s[4]||''}</small>`}</span></button></li>`).join(''),box=a=>{const y=a.filter(x=>x.pick),n=a.filter(x=>!x.pick);return`<ul class="dl">${li(y)||'<li>推荐的赛事里，这个月没有。</li>'}</ul>`+(n.length?`<details><summary>其他 ${n.length} 场</summary><ul class="dl">${li(n)}</ul></details>`:'')};
 main.innerHTML=`<div class="pg news"><section class="top"><nav class="pk num" aria-label="选月份">${[...Array(12)].map((_,i)=>`<a href="#brief/${i+1}" ${m===i+1?'aria-current="page"':''} aria-label="${i+1} 月">${i+1}</a>`).join('')}</nav><div class="w hd"><i class="num" aria-hidden="true">${m}</i><div><h1>${m} 月赛事简报</h1><p class="say">${LEAD[m]}</p><p class="acts"><button class="btn" data-copy="${m}">复制全文</button><button class="btn line" data-pic="brief" data-n="${m}">存成图片</button></p></div></div><svg class="sw" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--wave)" d="M0 70C160 0 330 0 470 76 620 0 900 -10 1200 40V120H0Z"/><path fill="#fff" d="M0 92C300 124 640 40 1200 84V121H0Z"/></svg></section>
 <div class="w bd"><section class="full"><h2>先做哪一件</h2><ul class="ff">${f1.map(([n,it])=>`<li><button data-c="${it[0].c.id}"><small>${n}</small><b>${it[0].c.name}</b>${it[0].c.s?`<em>${isOf(it[0].c)}</em>`:''}<span>${nb(say(it[0].c,it[0].txt,m))}</span></button></li>`).join('')}</ul></section>
 <section><h2>这个月截止报名</h2>${box(due)}</section><section><h2>这个月比赛</h2>${box(on)}</section>
 <section class="full gxb"><svg style="background:${PAL[m-1][0]}" viewBox="0 0 200 150" aria-hidden="true">${ART[m-1](...artc(m-1))}</svg><div><h2>亲子共学：${gx[1]}</h2><p>${fmt(gx[2],1)}${gx[3]==='ok'?'':'，暂定'}</p><p>${gx[5]}</p></div></section></div></div>`;paint($('.news'),m)}

function picker(){dlg.className='pick';dlg.innerHTML=`<div class="dg"><button class="x" data-x aria-label="关闭">×</button><h2 id="dt">换一条航线</h2><h3>孩子现在几年级</h3><div class="gr">${[...Array(12)].map((_,i)=>`<button class="num" data-g="${i+1}" aria-pressed="${st.g===i+1}" aria-label="${i+1} 年级">${i+1}</button>`).join('')}</div><h3>想走哪条线</h3><div class="sg">${[['all','都看看'],['math','数学'],['cs','计算机']].map(([k,n])=>`<button data-d="${k}" aria-pressed="${st.d===k}">${n}</button>`).join('')}</div>${st.g>=10?`<h3>目标</h3><div class="sg">${[[0,'申请大学'],[1,'冲刺奥赛']].map(([k,n])=>`<button data-t="${k}" aria-pressed="${st.t===k}">${n}</button>`).join('')}</div>`:''}<div class="go"><button class="btn" data-x>看航线</button><a class="btn line" href="#year" data-x>存图、加日历</a></div></div>`;if(!dlg.open)dlg.showModal()}
function detail(id){const c=ALL.get(id);dlg.innerHTML=`<div class="dg"><button class="x" data-x aria-label="关闭">×</button><div class="dh">${c.s?stamp(c):''}<div>${kchip(c)}<h2 id="dt">${c.name}</h2>${isOf(c)&&isOf(c)!==c.full?`<p class="i3">${isOf(c)}</p>`:''}${c.full&&c.full!==c.name?`<p class="fu">${c.full}</p>`:''}<p class="wt">${c.what}</p></div></div>${TRY[id]?quiz(id):''}<h3>适合</h3><p>${c.fit}</p><h3>不适合</h3><p>${c.not}</p>${c.rule?`<h3>报名条件</h3><p>${c.rule}</p>`:''}
 ${c.s&&c.s.length?`<table><thead><tr><th>轮次</th><th>报名截止</th><th>${id==='ssc'?'开放提交':'比赛'}</th></tr></thead><tbody>${c.s.map(s=>`<tr><td>${s[0]}<small>${ST[s[3]]}${s[4]?'。'+s[4]:''}</small></td><td>${s[1]?day(s[1]):'—'}</td><td>${s[2]?day(s[2]):'—'}</td></tr>`).join('')}</tbody></table>`:''}
 <dl class="fa"><div><dt>年级</dt><dd>${c.g[0]===c.g[1]?c.g[0]:c.g[0]+'–'+c.g[1]} 年级</dd></div><div><dt>方向</dt><dd>${LN[c.line]}</dd></div>${c.s?`<div><dt>要不要写代码</dt><dd>${c.code===0?'不用':c.code===1?'要':c.code}</dd></div><div><dt>难度</dt><dd>${['','入门','入门以上','中等','较难','很难'][c.lv]}</dd></div><div><dt>语言</dt><dd>${c.lang}</dd></div><div><dt>形式</dt><dd>${c.form}</dd></div>`:''}</dl>${hows(c)}
 <div class="go">${id==='apprep'||id==='apbook'?'<a class="btn" href="#exam">看大考日期</a>':''}${c.src?`<a class="btn" href="${c.src}" target="_blank" rel="noopener">去主办方或报名页</a>`:c.s?'<span class="fu">还没有找到可靠的官方页面</span>':''}</div></div>`;dlg.showModal();dlg.scrollTop=0}


const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* 日历：只放主推里已经有具体日子的，截止前 7 天和 1 天各提醒一次 */
function ics(){const ev=[],skip=new Set(),z=s=>s.replaceAll('-',''),nx=d=>new Date(Date.parse(d)+864e5).toISOString().slice(0,10),q=s=>s.replace(/([,;\\])/g,'\\$1');
 for(let m=1;m<=12;m++){const p=mine(m);if(p.grad)break;const c=p.items[0].c;if(!c.s)continue;const s=near(c,m,p.g);if(!s)continue;if(s[3]==='est'){skip.add(c.name);continue}
  for(const [d,n] of [[s[1],inv(c)?'提交截止':'报名截止'],[s[2],inv(c)?'开放提交':'比赛']])if(d&&d.length>7&&!gone(d))ev.push([d,`${c.name}${n}`,(s[3]==='plan'?'日期暂定。':'')+c.fit,n.includes('截止')])}
 if(st.g<=7)for(const g of GONGXUE)if(g[3]==='ok'&&!gone(g[2]))ev.push([g[2],`亲子共学：${g[1]}`,g[5],false]);
 const u=[...new Map(ev.map(e=>[e[0]+e[1],e])).values()];if(!u.length)return toast('这条航线还没有公布的日期');
 const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//CodeRaft//Contest Tides 2027//ZH','X-WR-CALNAME:2027 赛事航线',...u.flatMap(([d,n,x,a],i)=>['BEGIN:VEVENT',`UID:${z(d)}-${i}-g${st.g}@coderaft-tides`,`DTSTAMP:${z(CHECKED)}T000000Z`,`DTSTART;VALUE=DATE:${z(d)}`,`DTEND;VALUE=DATE:${z(nx(d))}`,`SUMMARY:${q(n)}`,`DESCRIPTION:${q(x+' 报名前请再看主办方通知。')}`,...(a?[7,1].flatMap(k=>['BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${q(n)}`,`TRIGGER:-P${k}D`,'END:VALARM']):[]),'END:VEVENT']),'END:VCALENDAR'].join('\r\n')+'\r\n';
 if(/MicroMessenger/i.test(navigator.userAgent))return toast('微信里不能存日历，请用浏览器打开');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download=`2027赛事航线-${st.g}年级.ics`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);toast(`存好 ${u.length} 个日期${skip.size?`，没公布的 ${skip.size} 项没放`:''}`);return t}
/* 图片：用到时才载入画图的脚本 */
const load=f=>new Promise((y,n)=>{if(document.querySelector(`script[src="${f}"]`))return y();const e=document.createElement('script');e.src=f;e.onload=y;e.onerror=n;document.head.append(e)});
async function picture(k,n){toast('正在画');try{await load('logo.js');await load('poster.js');const c=await (k==='year'?posterYear():posterBrief(n)),name=k==='year'?`2027赛事航线-${st.g}年级.png`:`${n}月赛事简报.png`,u=c.toDataURL('image/png');
 dlg.className='pic';dlg.innerHTML=`<div class="dg"><button class="x" data-x aria-label="关闭">×</button><h2 id="dt">图片画好了</h2><p>手机上长按图片保存，电脑上点下载。</p><p class="go"><a class="btn" download="${name}" href="${u}">下载图片</a></p><img alt="${name.replace('.png','')}" src="${u}"></div>`;dlg.showModal();dlg.scrollTop=0;$('#toast').classList.remove('on')}catch(e){console.error(e);toast('没画成，请刷新页面再试')}}
const save=()=>{try{localStorage.tides2=JSON.stringify(st)}catch{}};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
async function copy(t,ok){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const y=document.execCommand('copy');a.remove();if(!y)return toast('没复制成功，请长按选中再复制')}toast(ok)}
function go(){const h=location.hash.slice(1)||'route',[p,x]=h.split('/');
 const r=/^g(\d+)-(all|math|cs)(-top)?(?:~([\dbc]+))?$/.exec(p),mm=/^m(\d+)$/.exec(p);
 if(r&&+r[1]>=1&&+r[1]<=12){st={...st,g:+r[1],d:r[2],t:r[3]?1:0};const w={};for(const x of (r[4]||'').matchAll(/(\d+)([bc])/g))if(+x[1]<13)w[+x[1]]=x[2]==='b'?1:2;st.w={...st.w,[wk()]:w};save()}
 stopSea();stopHi();document.body.classList.remove('lt');
 const pg=({year,all:list,family,exam,...(SHOW_COURSE?{course}:{}),brief:()=>briefing(Math.min(12,Math.max(1,+x||cm)))})[p],cur=pg?p:'route';
 document.body.dataset.p=cur;(pg||(()=>route(mm?Math.min(12,Math.max(1,+mm[1])):st.m||cm)))();
 if(cur==='all'||cur==='exam'||(cur==='brief'&&PAL[Math.min(12,Math.max(1,+x||cm))-1][6]==='#FFFFFF'))document.body.classList.add('lt');
 $('#nav').innerHTML=TABS.map(([k,n])=>`<a href="#${k}" ${k===cur?'aria-current="page"':''}>${n}</a>`).join('');const c=$('#nav [aria-current]');$('#nav').scrollLeft=c.offsetLeft-80;scrollTo(0,0)}
addEventListener('hashchange',go);
addEventListener('click',e=>{const t=e.target.closest('[data-c],[data-g],[data-d],[data-t],[data-m],[data-x],[data-share],[data-copy],[data-turn],[data-pick],[data-print],[data-w],[data-fm],[data-flip],[data-ans],[data-pic],[data-ics],[data-o],[data-kd],[data-kall],[data-k],[data-v],[data-all]');if(e.target===dlg)return dlg.close();if(!t)return;const D=t.dataset;
 if(D.w){const m=st.m,w={...wm()};if(+D.w)w[m]=+D.w;else delete w[m];st.w={...st.w,[wk()]:w};save();return refit(()=>{const r=$('.sea');if(!r||st.m!==m)return;fill(r,m,st.g===12?7:11);$('.act .btn').focus({preventScroll:true})})}
 if(D.o)return answer(t);if(D.kd){KD=D.kd;kinds();return $(`[data-kd="${KD}"]`).focus({preventScroll:true})}
 if(D.kall){F={...F,d:D.kall,o:false,q:'',b:'',v:'s'};location.hash='all';return}
 if('k' in D){F.d=D.k;document.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===F.d));return rows()}
 if(D.v){F.v=D.v;document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===F.v));return rows()}
 if('all' in D){F.o=false;$('#fo').checked=false;return rows()}
 if(D.fm){F.m=F.m===+D.fm?0:+D.fm;return rows()}
 if('flip' in D){const li=t.closest('li'),on=li.classList.toggle('on'),[a,b]=li.children;a.inert=on;b.inert=!on;return (on?b:a).querySelector('.btn').focus({preventScroll:true})}
 if('ans' in D){const b=t.closest('.bk');b.querySelector('.an').hidden=false;t.remove();return b.querySelector('.btn').focus({preventScroll:true})}
 if(D.pic)return picture(D.pic,+D.n);if('ics' in D)return ics();
 if(D.c){dlg.className='';return detail(D.c)}if('x' in D)return dlg.close();
 if('pick' in D)return picker();if('print' in D)return print();
 if(D.m)return sailTo(+D.m);if(D.turn)return sailTo(seaMonth()+ +D.turn);
 if('share' in D)return copy(location.href.split('#')[0]+`#g${st.g}-${st.d}${topG()?'-top':''}${Object.keys(wm()).length?'~'+Object.entries(wm()).map(([m,k])=>m+' bc'[k]).join(''):''}`,'链接已复制，打开就是这条航线');
 if(D.copy)return copy(brief(+D.copy),'简报已复制');
 const k=D.g?'g':D.d?'d':'t',first=!st.g;stopHi();st[k]=k==='d'?D.d:+D[k];save();if(first){const f=()=>{route(st.m||cm);main.focus({preventScroll:true})};refit(()=>{$('.vessel').innerHTML=boat([D.g,'年级'])});return calm()?f():setTimeout(()=>{if($('.sea.intro'))f()},950)}route(st.m||cm);{picker();$(`#dlg [data-${k}="${D[k]}"]`).focus()}});
addEventListener('input',e=>{const k={q:'q',fb:'b',fo:'o'}[e.target.id];if(!k)return;F[k]=k==='o'?e.target.checked:e.target.value;rows()});
$('#chk').textContent=fmt(CHECKED);go();
