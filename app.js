/* 一条主线：选年级 → 全年时间表 → 当月安排 → 单场详情 */
const $=s=>document.querySelector(s),main=$('#main'),dlg=$('#dlg');
const HOW={co:'亲子共学会讲',class:'有课程',self:'自己报名'},LV=['','入门','入门以上','中等','较难','很难'],DN={all:'数学和计算机',math:'只看数学',cs:'只看计算机'};
const TABS=[['route','年度规划'],['all','全部比赛'],['family','亲子共学'],...(SHOW_COURSE?[['course','课程']]:[])];
const M12=[...Array(12)].map((_,i)=>i+1);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let st={g:0,d:'all',t:0,m:0,w:{},p:[]};try{Object.assign(st,JSON.parse(localStorage.tides2||'{}'))}catch{}
/* 没选过年级时先拿 5 年级举例 */
let eg=!st.g;if(eg)st.g=5;
/* 北京时间的今天；2027 年以前一律当作 1 月 */
const now=new Date(Date.now()+288e5).toISOString().slice(0,10),cm=now<'2027'?1:now>'2028'?12:+now.slice(5,7);
const gone=d=>d&&(d.length>7?d<now:d<now.slice(0,7)),inv=c=>c.id==='ssc';
const topG=()=>st.g>=10&&st.t,maxM=()=>st.g===12?8:12;
const Q={ok:'',plan:'暂定',est:'预计'};
const used=new Set(Object.values(ROUTE).flatMap(o=>Object.values(o).flat().map(r=>r[0])));
const gs=c=>c.g[0]===c.g[1]?`${c.g[0]}`:`${c.g[0]}–${c.g[1]}`;
const hw=c=>{const h=c.how.filter(x=>SHOW_COURSE||x!=='class');return(h.length?h:c.s?['self']:[]).map(x=>HOW[x])};
const nb=t=>t.replace(/（(预计|暂定)）$/,'<span class="nb">$&</span>');
const wait=d=>{const n=left(d,now);return n===null||n<0||n>120?'':n?`还有 ${n} 天`:'就是今天'};
/* 家长换过的重点：st.w 记下哪个月换成了第几件 */
const wk=()=>st.g+st.d+(topG()?1:0),wm=()=>st.w[wk()]||{};
const mine=m=>{const p=pick(st.g,st.d,m,st.t),k=wm()[m]||0;return p.items[k]?{...p,k,raw:p.items,items:swapped(p.items,k)}:{...p,k:0,raw:p.items}};
/* 这个年级能考的场次；ILO 分初级、高级组 */
const gAt=d=>+d.slice(5,7)>=9?st.g+1:st.g;
const mySess=c=>{const ok=s=>{const d=s[2]||s[1],g=d>'2028'?st.g+1:gAt(d);return!s[5]&&!(s[1]&&s[1]<'2027')&&g<=12&&g>=c.g[0]&&g<=c.g[1]&&(c.id!=='ilo'||s[0].startsWith(g>=9?'高':'初'))},a=(c.s||[]).filter(ok),b=a.filter(s=>(s[2]||s[1])<'2028');return b.length?b:a};
const nextS=a=>a.filter(s=>!s[5]&&(!gone(s[2]||s[1])||(s[1]&&!gone(s[1])))).sort((x,y)=>key(x).localeCompare(key(y)))[0];
const key=s=>{const d=s[1]&&!gone(s[1])?s[1]:s[2]||s[1];return d.length>7?d:d+'-99'};
const near=(c,m,g)=>{const k='2027-'+String(m).padStart(2,'0');let a=(c.s||[]).filter(s=>!s[5]&&((s[1]||s[2])>=k||s[2]>=k));if(c.id==='ilo'&&g)a=a.filter(s=>s[0].startsWith(g>=9?'高':'初'));return a[0]};
const dt=(d,q)=>d?`<b class="num">${short(d)}</b>${q?`<small>${q}</small>`:''}`:'<span class="na">—</span>';

/* ── 年级选择 */
const picker=()=>`<div class="pk"><div class="gs" role="group" aria-label="孩子现在几年级">${M12.map(g=>`<button data-g="${g}" aria-pressed="${!eg&&st.g===g}" ${eg&&g===5?'class="eg"':''} aria-label="${g} 年级">${g}</button>`).join('')}</div><div class="op"><div class="sg" role="group" aria-label="方向">${Object.entries(DN).map(([k,n])=>`<button data-d="${k}" aria-pressed="${st.d===k}">${n}</button>`).join('')}</div>${st.g>=10?`<div class="sg" role="group" aria-label="目标">${['申请大学','冲刺奥赛'].map((n,k)=>`<button data-t="${k}" aria-pressed="${+st.t===k}">${n}</button>`).join('')}</div>`:''}</div></div>`;

/* ── 年度规划 */
const DIM=[31,28,31,30,31,30,31,31,30,31,30,31];
const px=d=>{const [,m,x]=d.split('-').map(Number);return(m-1+(x?(x-.5)/DIM[m-1]:.5))/12*100};
/* 推荐＝某个月排第一的比赛；其余能报的算“也可以考” */
function rows(){const R=new Map;for(const m of M12){const p=mine(m);if(p.grad)break;p.items.forEach((x,i)=>{const r=R.get(x.c.id)||{c:x.c,top:0};if(!i&&(p.k||p.lead===x.c.id))r.top+=p.k?9:1;R.set(x.c.id,r)})}
 const a=[...R.values()].map(r=>({...r,S:mySess(r.c)})).filter(r=>r.S.length).sort((x,y)=>key(x.S[0]).localeCompare(key(y.S[0])));
 /* 最多推荐 6 场：排第一的月份越多越靠前，家长自己换上的一定留下 */
 const T=new Set([...a].filter(r=>r.top).sort((x,y)=>y.top-x.top).slice(0,6));return[a.filter(r=>T.has(r)),a.filter(r=>!T.has(r))]}
/* 要先晋级的：这个年级段会遇到，但不能直接报名 */
function gates(){const o=new Map;for(const m of M12){const g=m>=9?st.g+1:st.g;if(g>12)break;for(const [id,,only] of ROUTE[bandOf(g,st.t)][m]){const c=ALL.get(id),l=m<9&&LATE[id];if(!c.s||!(GATE[id]||l)||g<c.g[0]||g>c.g[1]||only&&(g<only[0]||g>only[1])||st.d!=='all'&&c.line!=='both'&&c.line!==st.d)continue;const s=c.s.find(s=>s[2]>='2027'&&(GATE[id]||s[5]));o.set(id,[c,l?l[0]:c.name,l?l[1]:GATE[id],s])}}return[...o.values()]}
function row({c,S}){const n=nextS(S)||S[0],e=s=>s[3]==='ok'?'':' e',Y=S.filter(s=>(s[2]||s[1])<'2028');
 return`<button class="rw" data-c="${c.id}"><span class="nm"><b>${c.name}<i>${KIND[kindOf(c)].n}</i></b><small>${isOf(c)}</small></span><span class="tr" aria-hidden="true">${Y.map(s=>{const a=s[1],b=s[2];return(a&&b&&a!==b?`<i class="b" style="left:${px(a)}%;width:${px(b)-px(a)}%"></i>`:'')+(a?`<i class="du${e(s)}" style="left:${px(a)-(a===b?1.6:0)}%"></i>`:'')+(b?`<i class="on${e(s)}" style="left:${px(b)+(a===b?1.6:0)}%"></i>`:'')}).join('')}</span><span class="d1"><em>${inv(c)?'提交截止':'报名截止'}</em>${n[1]?gone(n[1])?'<small>已截止</small>':dt(n[1],Q[n[3]]):dt('')}</span><span class="d2"><em>比赛</em>${inv(c)?dt(''):dt(n[2],Q[n[3]])}</span></button>`}
let OPT=innerWidth>820;
function route(m){if(m)st.m=m;if(!st.m||st.m>maxM())st.m=Math.min(cm,maxM());const [top,opt]=rows(),gt=gates();
 const soon=top.flatMap(({c,S})=>S.filter(s=>s[1]&&s[3]!=='est'&&left(s[1],now)>=0).map(s=>({c,s}))).sort((a,b)=>a.s[1].localeCompare(b.s[1])).slice(0,3);
 main.innerHTML=`<section class="hero">${seaHTML()}<div class="w"><h1><span class="ph">2027 年，</span><span class="ph">孩子考哪场比赛</span></h1><p class="lead">点孩子现在的年级，看推荐考哪几场、几号报名、几号考。</p>${picker()}<div class="stop"><div class="in" aria-live="polite"></div><p class="acts"><button class="btn" data-boat>看详情</button><button class="ar" data-sail="-1" aria-label="上一场推荐">‹</button><button class="ar" data-sail="1" aria-label="下一场推荐">›</button></p></div></div></section>
 <div class="w pg"><section><div class="sh"><div><h2>${st.g} 年级，推荐这 ${top.length} 场${eg?'<small class="tag">举例，请先选年级</small>':''}</h2><p>不用都考，一年选两三场就够。${st.g<12?`9 月起按 ${st.g+1} 年级推荐。`:'只排到 8 月毕业。'}</p></div><ul class="lg"><li><i class="du"></i>报名截止</li><li><i class="on"></i>比赛</li><li><i class="on e"></i>空心是预计或暂定</li></ul></div>
 <div class="ch" style="--m:${st.m-1}"><div class="hd"><span class="nm">比赛</span><div class="ms" role="group" aria-label="选月份，下面显示这个月的比赛">${M12.map(m=>`<button data-m="${m}" ${m>maxM()?'disabled':''} aria-pressed="${m===st.m}" aria-label="${m} 月">${m}<span> 月</span></button>`).join('')}</div><span class="d1">报名截止</span><span class="d2">比赛</span></div><div class="cl" aria-hidden="true"><i></i>${now>='2027'&&now<'2028'?`<u style="left:${px(now)}%"></u>`:''}</div>
 <section class="gp">${top.map(row).join('')}</section>${opt.length?`<section class="gp ${OPT?'':'shut'}"><h3><button data-opt aria-expanded="${OPT}">也可以考<small>${opt.length} 场，想多试一场再看</small></button></h3>${opt.map(row).join('')}</section>`:''}</div>
 ${gt.length?`<section class="gt"><h3>这些不能直接报名<small>要先晋级或入选，听别人提起时不用着急</small></h3><ul>${gt.map(([c,n,w,s])=>`<li><button data-c="${c.id}"><b>${n}</b><span>${w}</span><span>${s?(c.id==='acsl'?`${short(s[1])} 截止报名`:`${short(s[2])}${Q[s[3]]?'（'+Q[s[3]]+'）':''}`):''}</span></button></li>`).join('')}</ul></section>`:''}</section>
 ${soon.length?`<section class="soon" aria-label="最近的报名截止"><h2>最近要报名</h2><ul>${soon.map(({c,s})=>`<li><button data-c="${c.id}"><b class="num">${short(s[1])}</b><span><b>${c.name}</b><small>${wait(s[1])||(inv(c)?'提交截止':'报名截止')}</small></span></button></li>`).join('')}</ul></section>`:''}
 <section id="mon"></section>
 <section class="tk"><h2>保存这份安排</h2><p class="acts"><button class="btn" data-pic="year">存成图片</button><button class="btn line" data-ics>加进手机日历</button><button class="btn line" data-share>复制链接</button><button class="btn line" data-print>打印</button></p></section></div>`;
 month1();const at=top.findIndex(r=>r.S.some(s=>!gone(s[1]||s[2])));startSea($('.hero'),top,Math.max(0,at))}
/* 当月安排：一个重点，两个可选 */
function month1(){const m=st.m,p=mine(m),rec=new Set(rows()[0].map(r=>r.c.id)),gx=GONGXUE[m-1],nx=p.items.length?0:rows().flat().filter(r=>r.top&&key(r.S[0])>'2027-'+String(m+1).padStart(2,'0'))[0];$('.ch').style.setProperty('--m',m-1);document.querySelectorAll('.ms button').forEach((b,i)=>b.setAttribute('aria-pressed',i+1===m));
 $('#mon').innerHTML=`<div class="sh"><h2>${p.items.length?`${m} 月要看的比赛`:`${m} 月没有要准备的比赛`}</h2><div class="tn"><button data-turn="-1" aria-label="上个月" ${m===1?'disabled':''}>‹</button><button data-turn="1" aria-label="下个月" ${m===maxM()?'disabled':''}>›</button></div></div>
 ${m>=4&&m<=5&&p.g>=9?'<p class="nt2">4 月中到 5 月底是国际课程大考。有大考的孩子，比赛最多留一场。<a href="#exam">看大考日期</a></p>':''}${p.items.length?'':`<p class="none">可以歇一歇。${nx?`下一场推荐${nx.c.name}，${nx.S[0][1]?`${fmt(nx.S[0][1])}截止报名`:`${fmt(nx.S[0][2])}比赛`}${Q[nx.S[0][3]]?`（${Q[nx.S[0][3]]}）`:''}。`:''}</p>`}<div class="mo n${p.items.length}">${p.items.map((x,i)=>{const T=!i&&rec.has(x.c.id),c=x.c,s=c.s&&near(c,m,p.g),q=s&&Q[s[3]];return`<article class="${T?'top':''}"><p class="rk">${!T?rec.has(x.c.id)?'推荐':'也可以考':p.k?'先看这场，你选的':'先看这场'}</p><h3>${c.name}</h3><p class="is">${c.s?isOf(c):c.what}</p><p class="do">${nb(say(c,x.txt,m))}</p>${s?`<dl class="ds">${s[1]?`<div><dt>${inv(c)?'提交截止':'报名截止'}</dt><dd class="${gone(s[1])?'':'du1'}">${gone(s[1])?'<small>已截止</small>':dt(s[1],q)}</dd></div>`:''}${s[2]?`<div><dt>${inv(c)?'开放提交':'比赛'}</dt><dd>${dt(s[2],q)}</dd></div>`:''}</dl>`:''}<dl class="ft"><div><dt>适合</dt><dd>${c.fit}</dd></div><div><dt>${c.s?'不适合':'注意'}</dt><dd>${c.not}</dd></div></dl><p class="acts"><button class="btn ${T?'':'line'}" data-c="${c.id}">${TRY[c.id]?'看详情和样题':'看详情'}<span class="sr">：${c.name}</span></button>${i?`<button class="tx" data-w="${p.raw.indexOf(x)}">改成先看这场</button>`:p.k?'<button class="tx" data-w="0">恢复推荐</button>':''}</p></article>`}).join('')}</div>${p.g<=7?`<a class="gx" href="#family"><b>${m} 月亲子共学</b><span>${gx[1]}，${fmt(gx[2],1)}${gx[3]==='ok'?'':'（暂定）'}</span><i>看全年 12 场</i></a>`:''}`}

/* ── 全部比赛 */
let F={q:'',b:'',d:'',o:true,s:'date',v:1};
const bar=c=>`<span class="gb" role="img" aria-label="${gs(c)} 年级">${M12.map(g=>`<i ${g>=c.g[0]&&g<=c.g[1]?'class="y"':''}></i>`).join('')}</span>`;
function list(){main.innerHTML=`<div class="w pg"><h1>全部比赛</h1><p class="lead">${CONTESTS.length} 场数学和计算机比赛。点一行看考什么、怎么报名。</p>
 <div class="sift"><input type="search" id="q" placeholder="搜名称" aria-label="搜比赛" value="${esc(F.q)}"><select id="fb" aria-label="年级"><option value="">全部年级</option>${M12.map(g=>`<option value="${g}" ${F.b==g?'selected':''}>${g} 年级</option>`).join('')}</select><div class="sg" role="group" aria-label="类别">${[['','全部'],...Object.entries(KIND).map(([k,v])=>[k,v.n])].map(([k,n])=>`<button data-k="${k}" aria-pressed="${F.d===k}">${n}</button>`).join('')}</div><label><input type="checkbox" id="fo" ${F.o?'checked':''}>只看推荐的</label></div><div id="ls"></div></div>`;lines()}
function lines(){const q=F.q.trim().toLowerCase(),ks=Object.keys(KIND);
 const a=CONTESTS.filter(c=>(!q||(c.name+c.full+c.what+isOf(c)+fromOf(c)+KIND[kindOf(c)].n).toLowerCase().includes(q))&&(!F.b||F.b>=c.g[0]&&F.b<=c.g[1])&&(!F.d||kindOf(c)===F.d)&&(!F.o||q||used.has(c.id))).map(c=>{const s=nextS(c.s);return{c,s,k:s?key(s):'9'}});
 const by={date:(x,y)=>x.k.localeCompare(y.k),grade:(x,y)=>x.c.g[0]-y.c.g[0]||x.c.g[1]-y.c.g[1]||x.c.lv-y.c.lv,lv:(x,y)=>x.c.lv-y.c.lv||x.c.g[0]-y.c.g[0],kind:(x,y)=>ks.indexOf(kindOf(x.c))-ks.indexOf(kindOf(y.c))||x.k.localeCompare(y.k)}[F.s];a.sort((x,y)=>by(x,y)*F.v);
 const th=(k,n,x='')=>`<button class="${x}" data-s="${k}" aria-pressed="${F.s===k}" aria-label="按${n}排序">${n}<i aria-hidden="true">${F.s===k?F.v>0?'↑':'↓':''}</i></button>`;
 $('#ls').innerHTML=`<p class="cnt">${a.length} 场</p>`+(a.length?`<div class="tb"><div class="th"><span>比赛</span>${th('kind','类别')}<div class="gh">${th('grade','年级')}<span aria-hidden="true">${M12.map(g=>`<i>${g}</i>`).join('')}</span></div>${th('lv','难度')}${th('date','报名截止')}<span>比赛日</span></div>${a.map(({c,s})=>`<button class="ln" data-c="${c.id}"><span class="nm"><b>${c.name}</b><small>${isOf(c)}</small></span><span class="kd">${KIND[kindOf(c)].n}</span><span class="gg">${bar(c)}<small>${gs(c)} 年级</small></span><span class="lv">${LV[c.lv]}</span><span class="d1"><em>${inv(c)?'提交截止':'报名截止'}</em>${GATE[c.id]?'<small>要先晋级</small>':s&&s[1]?gone(s[1])?'<small>已截止</small>':dt(s[1],Q[s[3]]):dt('')}</span><span class="d2"><em>比赛</em>${s&&!inv(c)?dt(s[2],Q[s[3]]):dt('')}</span></button>`).join('')}</div>`:'<p class="cnt">没有找到。换个词，或把年级、类别改成“全部”。</p>')}

/* ── 亲子共学 */
function family(){main.innerHTML=`<div class="w pg"><h1>亲子共学</h1><p class="lead">一个月一场，家长和孩子一起做题，顺便认识一两个比赛。面向 1–7 年级家庭。</p><ol class="fm">${GONGXUE.map(([m,t,d,s,c,x],i)=>`<li><p class="wh"><b class="num">${d.length>7?short(d):m+' 月'}</b><small>${[d.length>7?fmt(d,1).match(/周./)[0]:'',s==='ok'?'':'暂定'].filter(Boolean).join('，')}</small></p><svg viewBox="0 0 200 150" aria-hidden="true">${ART[i]('#F56202','#1259AF','#FFC94A')}</svg><div><h2>${t}</h2><p>${x}</p>${c.length?`<p class="kn">认识 ${c.map(k=>`<button class="tx" data-c="${k}">${ALL.get(k).name}</button>`).join('、')}</p>`:''}<details><summary>先在家玩一题</summary><p class="qq">${WARM[i][0]}</p><details class="as"><summary>看答案</summary><p>${WARM[i][1]}</p></details></details></div></li>`).join('')}</ol></div>`}

/* ── 大考：4.10–5.28 逐日排开 */
function exam(){const D0=Date.UTC(2027,3,10),N=49,at=d=>{const [y,m,x]=d.split('-').map(Number);return(Date.UTC(y,m-1,x)-D0)/864e5},X=i=>(i+.5)/N*100;
 const hit=[['ilo','2027-04-18'],['arml','2027-04-24'],['jmc','2027-05-06'],['ukcc','2027-05-09'],['cat','2027-05-23']];
 const line=(n,ds,k)=>{const s=[...ds].sort((a,b)=>a[1].localeCompare(b[1])).map(([t,d])=>[t,d,at(d),0]);for(let i=s.length-2;i>=0;i--)if(s[i+1][2]-s[i][2]<8)s[i][3]=s[i+1][3]+1;return`<div class="dr ${k||''}"><b>${n}</b><div style="height:${60+26*Math.max(...s.map(e=>e[3]))}px">${s.map(([t,d,x,up])=>`<span style="left:${X(x)}%;--u:${up}"><i></i><em><b class="num">${short(d)}</b> ${t}</em></span>`).join('')}</div></div>`};
 main.innerHTML=`<div class="w pg"><h1>国际课程大考日期</h1><p class="lead">4 月中到 5 月底是大考季。最后一行是同一段时间的比赛，建议最多留一场。</p><div class="tw"><div class="cal"><div class="wk num" aria-hidden="true">${[...Array(7)].map((_,i)=>{const d=new Date(D0+i*7*864e5);return`<i>${d.getUTCMonth()+1}.${d.getUTCDate()}</i>`}).join('')}</div>${EXAMS.filter(e=>e.d.length).map(e=>line(e.n.replace(/（.*/,''),e.d)).join('')}${line('比赛',hit.map(([i,d])=>[ALL.get(i).name,d]),'hit')}</div></div>
 <ul class="ex">${EXAMS.map(e=>`<li><h2>${e.n}<small>${e.who}</small></h2><p><b>${e.cs}</b></p><p>${e.how}。编程语言：${e.code}。</p>${e.note||!e.d.length?`<p class="nt">${e.note||'日期由学校通知'}</p>`:''}${e.src?`<p><a href="${e.src}" target="_blank" rel="noopener">日期来源</a></p>`:''}</li>`).join('')}</ul></div>`}
/* ── 各年级段总表 */
function bands(){main.innerHTML=`<div class="w pg"><h1>各年级段总表</h1><p class="lead">每格第一行先看，下面的也可以考。只列能直接报名的比赛。</p><div class="tw"><table class="mx"><thead><tr><th>月</th>${BANDS.map(b=>`<th>${b[1]}<small>${b[2]}</small></th>`).join('')}</tr></thead><tbody>${M12.map(m=>`<tr><th class="num">${m}</th>${BANDS.map(b=>`<td>${(ROUTE[b[0]][m].filter(r=>canGo(r[0],m)).slice(0,3).map(([id,,g])=>`<button data-c="${id}">${ALL.get(id).name}${g&&g[1]-g[0]<b[3][1]-b[3][0]?`<small>${g[0]===g[1]?g[0]:g[0]+'–'+g[1]} 年级</small>`:''}</button>`).join('')||'<span class="na">没有要准备的</span>')}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`}
/* ── 每月简报 */
function briefing(m){const {due,on}=month(m),gx=GONGXUE[m-1],li=a=>a.map(x=>`<li><button data-c="${x.c.id}"><b class="num">${short(x.d)}</b><span><b>${x.c.name}</b>${x.c.s.length>1&&!/年场$/.test(x.s[0])?` ${x.s[0]}`:''}${x.s[3]==='ok'&&!x.s[5]?'':`<small>${x.s[3]==='ok'?'':ST[x.s[3]]+(x.s[4]?'，':'')}${x.s[4]||''}</small>`}</span></button></li>`).join(''),box=a=>{const y=a.filter(x=>x.pick),n=a.filter(x=>!x.pick);return`<ul class="dl">${li(y)||'<li>推荐的比赛里，这个月没有。</li>'}</ul>`+(n.length?`<details><summary>其他 ${n.length} 场</summary><ul class="dl">${li(n)}</ul></details>`:'')};
 main.innerHTML=`<div class="w pg news"><nav class="mp" aria-label="选月份">${M12.map(i=>`<a href="#brief/${i}" ${m===i?'aria-current="page"':''}>${i}<span> 月</span></a>`).join('')}</nav><h1>${m} 月赛事简报</h1><p class="lead">${LEAD[m]}</p><p class="acts"><button class="btn" data-copy="${m}">复制全文</button><button class="btn line" data-pic="brief" data-n="${m}">存成图片</button></p>
 ${focus(m).some(([,it])=>it.length)?'<h2>各年级先看哪一场</h2>':''}<ul class="ff">${focus(m).filter(([,it])=>it.length).map(([n,it])=>`<li><button data-c="${it[0].c.id}"><span>${n}</span><span><b>${it[0].c.name}</b><small>${it[0].c.s?isOf(it[0].c):''}</small></span><span>${nb(say(it[0].c,it[0].txt,m))}</span></button></li>`).join('')}</ul>
 <div class="bd"><section><h2>这个月截止报名</h2>${box(due)}</section><section><h2>这个月比赛</h2>${box(on)}</section></div><a class="gx" href="#family"><b>${m} 月亲子共学</b><span>${gx[1]}，${fmt(gx[2],1)}${gx[3]==='ok'?'':'（暂定）'}</span><i>看全年 12 场</i></a></div>`}

/* ── 单场详情：从右边滑出 */
const quiz=id=>{const [q,o,,,art]=TRY[id],bg=stampLook(ALL.get(id)).bg;return`<section class="qz" data-quiz="${id}"><h3>样题<small>我们自己编的，不是真题</small></h3><svg viewBox="0 0 240 170" style="background:${bg}" aria-hidden="true">${art}</svg><p class="qq">${q}</p><div class="qo">${o.map((x,i)=>`<button data-o="${i}">${x}</button>`).join('')}</div><p class="an" role="status"></p></section>`};
function answer(b){const z=b.closest('.qz'),[,,k,why]=TRY[z.dataset.quiz],a=z.querySelector('.an');if(+b.dataset.o!==k){b.classList.add('no');b.disabled=true;a.textContent='不是这个，再想想。';return z.querySelector('.qo button:not(:disabled)').focus({preventScroll:true})}
 b.classList.add('ok');z.querySelectorAll('.qo button').forEach(x=>{if(x!==b)x.disabled=true});a.innerHTML=`<b>对了。</b>${why}`}
function detail(id){const c=ALL.get(id),s=c.s||[];dlg.className='';dlg.innerHTML=`<div class="dg"><button class="x" data-x aria-label="关闭">×</button>${c.s?`<p class="kd">${KIND[kindOf(c)].n}，${fromOf(c)}</p>`:''}<h2 id="dt">${c.name}</h2><p class="is">${c.s?isOf(c):''}</p>${c.full&&c.full!==c.name&&c.full!==isOf(c)?`<p class="fu">${c.full}</p>`:''}
 ${s.length?`<table><thead><tr><th>场次</th><th>${inv(c)?'提交截止':'报名截止'}</th><th>${inv(c)?'开放提交':'比赛'}</th></tr></thead><tbody>${s.map(x=>`<tr><td>${x[0]}</td><td class="${x[1]&&!gone(x[1])?'du1':''}">${dt(x[1],Q[x[3]])}</td><td>${dt(x[2],Q[x[3]])}</td></tr>${x[4]?`<tr class="no"><td colspan="3">${x[4]}</td></tr>`:''}`).join('')}</tbody></table>`:''}
 <h3>${c.s?'考什么':'做什么'}</h3><p>${c.what}</p><dl class="ft"><div><dt>适合</dt><dd>${c.fit}</dd></div><div><dt>${c.s?'不适合':'注意'}</dt><dd>${c.not}</dd></div>${c.rule?`<div><dt>条件</dt><dd>${c.rule}</dd></div>`:''}</dl>
 ${c.s?`<dl class="fa"><div><dt>年级</dt><dd>${gs(c)} 年级</dd></div><div><dt>难度</dt><dd>${LV[c.lv]}</dd></div><div><dt>写代码</dt><dd>${c.code===0?'不用':c.code===1?'要':c.code}</dd></div><div><dt>语言</dt><dd>${c.lang}</dd></div><div><dt>形式</dt><dd>${c.form}</dd></div>${hw(c).length?`<div><dt>怎么参加</dt><dd>${hw(c).join('，')}</dd></div>`:''}</dl>`:''}${TRY[id]?quiz(id):''}
 <p class="acts">${id==='apprep'||id==='apbook'?'<a class="btn" href="#exam" data-x>看大考日期</a>':''}${c.src?`<a class="btn" href="${c.src}" target="_blank" rel="noopener">去官网或报名页</a>`:c.s?'<span class="fu">还没有找到可靠的官方页面</span>':''}</p></div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}

/* ── 日历、图片、链接 */
function ics(){const ev=[],skip=new Set(),z=s=>s.replaceAll('-',''),nx=d=>new Date(Date.parse(d)+864e5).toISOString().slice(0,10),q=s=>s.replace(/([,;\\])/g,'\\$1');
 for(const r of rows()[0])for(const s of r.S){if(s[3]==='est'){skip.add(r.c.id);continue}for(const [d,n] of [[s[1],inv(r.c)?'提交截止':'报名截止'],[s[2],inv(r.c)?'开放提交':'比赛']])if(d&&d.length>7&&!gone(d))ev.push([d,`${r.c.name}${n}`,(s[3]==='plan'?'日期暂定。':'')+r.c.fit,n.includes('截止')])}
 if(st.g<=7)for(const g of GONGXUE)if(g[3]==='ok'&&!gone(g[2]))ev.push([g[2],`亲子共学：${g[1]}`,g[5],false]);
 const u=[...new Map(ev.map(e=>[e[0]+e[1],e])).values()];if(!u.length)return toast('推荐的比赛还没有公布日期');
 const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//CodeRaft//Contest Tides 2027//ZH','X-WR-CALNAME:2027 比赛规划',...u.flatMap(([d,n,x,a],i)=>['BEGIN:VEVENT',`UID:${z(d)}-${i}-g${st.g}@coderaft-tides`,`DTSTAMP:${z(CHECKED)}T000000Z`,`DTSTART;VALUE=DATE:${z(d)}`,`DTEND;VALUE=DATE:${z(nx(d))}`,`SUMMARY:${q(n)}`,`DESCRIPTION:${q(x+' 报名前请再看主办方通知。')}`,...(a?[7,1].flatMap(k=>['BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${q(n)}`,`TRIGGER:-P${k}D`,'END:VALARM']):[]),'END:VEVENT']),'END:VCALENDAR'].join('\r\n')+'\r\n';
 if(/MicroMessenger/i.test(navigator.userAgent))return toast('微信里不能存日历，请用浏览器打开');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download=`2027比赛规划-${st.g}年级.ics`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);toast(`存好 ${u.length} 个日期${skip.size?`，没公布的 ${skip.size} 场没放`:''}`);return t}
const load=f=>new Promise((y,n)=>{if(document.querySelector(`script[src="${f}"]`))return y();const e=document.createElement('script');e.src=f;e.onload=y;e.onerror=n;document.head.append(e)});
async function picture(k,n){toast('正在画');try{await load('logo.js?v=e3eb7950');await load('poster.js?v=42989957');const c=await (k==='year'?posterYear():posterBrief(n)),name=k==='year'?`2027比赛规划-${st.g}年级.png`:`${n}月赛事简报.png`,u=c.toDataURL('image/png');
 dlg.className='pic';dlg.innerHTML=`<div class="dg"><button class="x" data-x aria-label="关闭">×</button><h2 id="dt">图片好了</h2><p>手机上长按保存，电脑上点下载。</p><p class="acts"><a class="btn" download="${name}" href="${u}">下载图片</a></p><img alt="${name.replace('.png','')}" src="${u}"></div>`;dlg.showModal();dlg.scrollTop=0;$('#toast').classList.remove('on')}catch(e){console.error(e);toast('没画成，请刷新页面再试')}}
const save=()=>{try{localStorage.tides2=JSON.stringify(eg?{...st,g:0}:st)}catch{}};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
async function copy(t,ok){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const y=document.execCommand('copy');a.remove();if(!y)return toast('没复制成功，请长按选中再复制')}toast(ok)}
const turn=m=>{if(m<1||m>maxM())return;st.m=m;save();month1()};
/* 换年级、方向后只重画，不跳回顶部 */
const redo=sel=>{save();const y=scrollY;route();scrollTo(0,y);$(sel)?.focus({preventScroll:true})};

function go(){const h=location.hash.slice(1)||'route',[p,x]=h.split('/'),r=/^g(\d+)-(all|math|cs)(-top)?(?:~([\dbc]+))?$/.exec(p),mm=/^m(\d+)$/.exec(p),n=Math.min(12,Math.max(1,+x||cm));
 if(r&&+r[1]>=1&&+r[1]<=12){eg=false;st={...st,g:+r[1],d:r[2],t:r[3]?1:0,m:0};const w={};for(const y of (r[4]||'').matchAll(/(\d+)([bc])/g))if(+y[1]<13)w[+y[1]]=y[2]==='b'?1:2;st.w={...st.w,[wk()]:w};save()}
 if(dlg.open)dlg.close();stopSea();const pg={all:list,family,exam,bands,...(SHOW_COURSE?{course}:{}),brief:()=>briefing(n)}[p],cur=pg?p:'route';
 document.body.dataset.p=cur;pg?pg():route(mm?Math.min(12,Math.max(1,+mm[1])):0);
 $('#nav').innerHTML=TABS.map(([k,t])=>`<a href="#${k}" ${k===cur?'aria-current="page"':''}>${t}</a>`).join('');document.querySelectorAll('footer nav a').forEach(a=>a.hash==='#'+cur?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)}
addEventListener('hashchange',go);
addEventListener('keydown',e=>{if($('.ms')&&!dlg.open&&!/INPUT|SELECT/.test(e.target.tagName)&&!e.metaKey&&!e.altKey&&!e.ctrlKey){const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();turn(st.m+d);if(e.target.closest('.ms'))$(`[data-m="${st.m}"]`).focus()}}});
addEventListener('click',e=>{if(e.target===dlg)return dlg.close();const t=e.target.closest('button,[data-x]');if(!t)return;const D=t.dataset,has=k=>k in D;
 if(has('o'))return answer(t);if(has('sail'))return sailBy(+D.sail);if(has('boat')){const id=boatAt();return id&&detail(id)}if(has('c'))return detail(D.c);if(has('x'))return dlg.close();
 if(has('g')){eg=false;st.g=+D.g;if(st.g<10)st.t=0;return redo(`[data-g="${D.g}"]`)}if(has('d')){st.d=D.d;return redo(`[data-d="${D.d}"]`)}if(has('t')){st.t=+D.t;return redo(`[data-t="${D.t}"]`)}
 if(has('m')){turn(+D.m);if(innerWidth<=820)$('#mon').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}
 if(has('turn')){turn(st.m+ +D.turn);return($(`[data-turn="${D.turn}"]:not(:disabled)`)||$('.tn button:not(:disabled)')).focus({preventScroll:true})}
 if(has('w')){const w={...wm()};if(+D.w)w[st.m]=+D.w;else delete w[st.m];st.w={...st.w,[wk()]:w};redo('.mo .btn');return toast(+D.w?'改好了，上面的推荐也更新了':'已恢复推荐')}
 if(has('opt')){OPT=!OPT;document.querySelectorAll('.gp').forEach((g,i)=>{const b=g.querySelector('[data-opt]');if(b){g.classList.toggle('shut',!OPT);b.setAttribute('aria-expanded',OPT)}});return}
 if(has('k')){F.d=D.k;document.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===F.d));return lines()}
 if(has('s')){F.v=F.s===D.s?-F.v:1;F.s=D.s;lines();return $(`[data-s="${D.s}"]`).focus({preventScroll:true})}
 if(has('pic'))return picture(D.pic,+D.n);if(has('ics'))return ics();if(has('print'))return print();if(has('copy'))return copy(brief(+D.copy),'简报已复制');
 if(has('share'))return copy(location.href.split('#')[0]+`#g${st.g}-${st.d}${topG()?'-top':''}${Object.keys(wm()).length?'~'+Object.entries(wm()).map(([m,k])=>m+' bc'[k]).join(''):''}`,'链接已复制，打开就是这份安排')});
addEventListener('input',e=>{const k={q:'q',fb:'b',fo:'o'}[e.target.id];if(!k)return;F[k]=k==='o'?e.target.checked:e.target.value;lines()});
$('#chk').textContent=fmt(CHECKED);go();
