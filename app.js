/* 首页：帆船给答案，台阶看路线 → 每月推荐 → 单场详情 */
const $=s=>document.querySelector(s),main=$('#main'),dlg=$('#dlg');
const HOW={co:'亲子共学会讲',class:'有课程',self:'自己报名'},DN={all:'数学和计算机',math:'只看数学',cs:'只看计算机'};
const TABS=[['home','首页'],['plan','成长方案'],['route','每月推荐'],['all','全部比赛'],['family','亲子共学'],...(SHOW_COURSE?[['course','课程']]:[])];
const M12=[...Array(12)].map((_,i)=>i+1);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* n：0 入门，1 进阶；和年级是两回事 */
let st={n:0,g:0,d:'all',t:0,m:0,w:{},p:[]};try{Object.assign(st,JSON.parse(localStorage.tides2||'{}'))}catch{}
/* 北京时间的今天；2027 年以前一律当作 1 月 */
const now=new Date(Date.now()+288e5).toISOString().slice(0,10),cm=now<'2027'?1:now>'2028'?12:+now.slice(5,7);
const gone=d=>d&&(d.length>7?d<now:d<now.slice(0,7)),inv=c=>c.id==='ssc';
/* 三档：0 第一次考，1 考过、稳稳来，2 考过、想挑战 */
const LV3=[[0,'第一次考'],[1,'<span><i class="k28">考过，</i>稳稳来</span>'],[2,'<span><i class="k28">考过，</i>想挑战</span>']],LVN=()=>st.n?st.e?1:2:0,setLv=v=>{st.n=v?1:0;st.e=v===1?1:0},BEGK=()=>st.n?st.e?'K':0:1;window.CHAL=()=>LVN()===2;window.FRESH=()=>!st.n;/* 高中没说想挑战的，和 12 年级：今年可以不考 */const FREE=()=>st.g===12||st.g>8&&!CHAL();
const topG=()=>CHAL()&&st.g>=10&&st.t,maxM=()=>st.g===12?8:12;
const Q={ok:'',plan:'暂定',est:'预计'};
const used=new Set(Object.values(ROUTE).flatMap(o=>Object.values(o).flat().map(r=>r[0])));
/* 缩写前面加上看得懂的中文 */
const NICK={euclid:'滑铁卢欧几里得赛',usamo:'美国奥赛 USAMO',cml:'北美数学联盟 CML',cat:'计算思维 CAT',ilo:'逻辑 ILO',acsl:'计算机科学 ACSL',ukcc:'编程思维 UKCC',seamo:'亚太数学 SEAMO',amc8:'美国 AMC8',jmc:'英国初级 JMC',jmo:'英国初级奥赛 JMO',imc:'英国中级 IMC',sasmo:'新加坡 SASMO',simoc:'新加坡 SIMOC',cos:'小学编程 COS',gesp:'编程考级 GESP',gauss:'滑铁卢 Gauss',teamup:'滑铁卢团队挑战',coolest:'Coolest 作品展',aimoau:'澳洲奥赛 AIMO',csp:'CCF 认证 CSP',cjmc:'加拿大初级 CJMC',wtmc:'英国团体赛 WTMC',wpf:'数独谜题大奖赛',lingo:'语言学 IOLC',amc10:'美国 AMC10',amc12:'美国 AMC12',aime:'美国邀请赛 AIME',bmmt:'伯克利团队赛 BmMT',smc:'英国高级 SMC',bmo:'英国奥赛 BMO',ukmtoly:'英国中级奥赛',pcf:'滑铁卢 9–11 年级赛',fgh:'滑铁卢解答题赛',comc:'加拿大公开赛 COMC',cmoca:'加拿大奥赛 CMO',clmc:'加拿大中级 CLMC',amo:'澳洲奥赛 AMO',smo:'新加坡奥赛 SMO',cmocn:'中国奥赛 CMO',imo:'国际奥赛 IMO',usaco:'美国计算机 USACO',noip:'信息学联赛 NOIP',noi:'信息学国赛 NOI',ioi:'国际信息学 IOI',picoctf:'网络安全 picoCTF',noai:'人工智能 NOAI',ioai:'国际人工智能 IOAI',usaaio:'北美人工智能 USAAIO',ssc:'苹果学生挑战赛',kaggle:'数据竞赛 Kaggle',vex:'VEX 机器人',fll:'乐高机器人 FLL',wro:'世界机器人 WRO',robocup:'机器人世界杯',icc:'全球发明大会',igem:'基因工程 iGEM',waicy:'青少年 AI 赛 WAICY',apai:'亚太 AI 赛 APAI',hackem:'线上黑客松 HackEMinds',advx:'青年黑客松 AdventureX',pennapps:'宾大黑客松 PennApps',technovation:'科技创业 Technovation',cyberpat:'网络防御 CyberPatriot',ncl:'网络安全联赛 NCL',battlecode:'机器人对战 Battlecode',gamegala:'游戏开发赛 GameGala',scodex:'暑期黑客松 SummerCodeX',ccc:'加拿大编程赛 CCC',calico:'伯克利编程赛 CALICO',turing:'图灵密码赛',arml:'美国区域联赛 ARML',smt:'斯坦福数学 SMT',bmt:'伯克利数学 BMT',jhmt:'霍普金斯数学 JHMT',pumac:'普林斯顿数学 PUMaC',hmmt:'哈佛麻省数学 HMMT',ccl:'微积分挑战 CCL',csmc:'滑铁卢中高级 CSMC',mbit:'团队编程 mBIT',teamscode:'团队编程 TeamsCode',jaio:'初级人工智能 USA-J-AIO'},nick=x=>NICK[x]||ALL.get(x).name;
const gs=c=>c.g[0]===c.g[1]?`${c.g[0]}`:`${c.g[0]}–${c.g[1]}`;
const hw=c=>{const h=c.how.filter(x=>SHOW_COURSE||x!=='class');return(h.length?h:c.s?['self']:[]).map(x=>HOW[x])};
const nb=t=>t.replace(/（(预计|暂定)）$/,'<span class="nb">$&</span>');
const wait=d=>{const n=left(d,now);return n===null||n<0||n>120?'':n?`还有 ${n} 天`:'就是今天'};
/* 家长换过的重点：st.w 记下哪个月换成了第几件 */
/* 没选年级时先按 5 年级举例 */
const EG=()=>st.g||5;
const wk=()=>(st.n?st.e?'e':'':'n')+EG()+st.d+(topG()?1:0),wm=()=>st.w[wk()]||{};
/* 全站的推荐只从这里出：首页、每月推荐、路线、截止栏、日历都用它。当月已经截止报名的往后放 */
const shut=(c,m,g)=>{const s=near(c,m,g);return!!(s&&s[1]&&gone(s[1]))};
/* 没说过会编程，就先放不用写代码的 */
const soft=p=>p.grad||st.d!=='all'?p:{...p,items:[...p.items.filter(x=>x.c.code!==1),...p.items.filter(x=>x.c.code===1)]};
const mine=m=>{const p=soft(pick(EG(),st.d,m,st.t,BEGK())),k=wm()[m]||0,it=m===cm?[...p.items.filter(x=>!shut(x.c,m,p.g)),...p.items.filter(x=>shut(x.c,m,p.g))]:p.items;return it[k]?{...p,k,raw:it,items:swapped(it,k)}:{...p,items:it,k:0,raw:it}};
/* 现在先报哪一场 */
const ASK=c=>c.code===1||['whartonds','ssc'].includes(c.id);
window.ANS=()=>{for(const any of st.d==='all'?[0,1]:[1])for(let m=cm;m<=maxM();m++){const p=mine(m),x=p.grad?null:p.items.find((x,i)=>!shut(x.c,m,p.g)&&(any||p.k&&!i||!ASK(x.c)));if(x)return{c:x.c,txt:x.txt,m,g:p.g,s:near(x.c,m,p.g),alt:p.items.filter(y=>y!==x&&!shut(y.c,m,p.g))}}return null};
window.NOWD=()=>[now<'2027'?2027:+now.slice(0,4),cm];window.SCHOOLG=()=>EG();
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
function gates(){if(!CHAL())return[];const o=new Map;for(const m of M12){const g=m>=9?st.g+1:st.g;if(g>12)break;for(const [id,,only] of ROUTE[bandOf(g,st.t)][m]){const c=ALL.get(id),l=m<9&&LATE[id];if(!c.s||!(GATE[id]||l)||g<c.g[0]||g>c.g[1]||only&&(g<only[0]||g>only[1])||st.d!=='all'&&c.line!=='both'&&c.line!==st.d)continue;const s=c.s.find(s=>s[2]>='2027'&&(GATE[id]||s[5]));o.set(id,[c,l?l[0]:c.name,l?l[1]:GATE[id],s])}}return[...o.values()]}
const quiz=id=>{const [q,o,,,pic]=TRY[id];return`<div class="qz qz-${treeOf(ALL.get(id))}" data-quiz="${id}">${pic&&/图/.test(q)?`<svg class="qp" viewBox="0 0 240 170" style="background:${stampLook(ALL.get(id)).bg}" role="img" aria-label="题目的图">${pic}</svg>`:''}<p class="qt">试一题<small>${nick(id).replace(/\w$/,'$& ')}这类题，自编</small></p><h3>${q}</h3><div class="qo">${o.map((x,i)=>`<button data-o="${i}">${x}</button>`).join('')}</div><p class="an" role="status"></p></div>`};
/* 答对的题记在 st.k，每题在船上挂一面旗 */
const QS=Object.keys(TRY),won=()=>QS.filter(k=>(st.k||[]).includes(k));
const nextQ=id=>{const c=ALL.get(id),d=k=>{const x=ALL.get(k);return(treeOf(x)===treeOf(c)?0:10)+Math.abs(lvOf(x)-lvOf(c)-.4)};return QS.filter(k=>k!==id&&!won().includes(k)).sort((a,b)=>d(a)-d(b))[0]};
function answer(b){const z=b.closest('.qz'),id=z.dataset.quiz,[,,k,why]=TRY[id],a=z.querySelector('.an');
 if(+b.dataset.o!==k){b.classList.add('no');b.disabled=true;z.classList.remove('sk6');void z.offsetWidth;z.classList.add('sk6');a.textContent='不是这个，再想想。';return z.querySelector('.qo button:not(:disabled)').focus({preventScroll:true})}
 const fresh=!won().includes(id);if(fresh){st.k=[...(st.k||[]),id];save()}b.classList.add('ok');z.querySelectorAll('.qo button').forEach(x=>x.disabled=true);
 const n=won().length,all=n===QS.length,nx=nextQ(id);burst(b);dress(fresh);
 a.innerHTML=`答对了。${why}<span class="wn6">${all?`${n} 题全对，船挂满旗了。`:`船上挂了 ${n} 面旗，一共 ${QS.length} 面。`}</span>${nx?`<button class="btn" data-nq="${nx}">再来一题</button>`:''}`;z.querySelector('[data-nq]')?.focus({preventScroll:true})}
const card=c=>{const s=nextS(c.s),due=s&&s[1]&&!gone(s[1]),v=s&&(due?s[1]:s[2]);return`<button data-c="${c.id}"><b>${c.name}</b><span>${isOf(c)===zhOf(c)?'':isOf(c)}</span><small>${gs(c)} 年级${v?`，${due?(inv(c)?'提交截止':'报名截止'):'比赛'} ${short(v)}${Q[s[3]]?`（${Q[s[3]]}）`:''}`:''}</small></button>`};
/* ── 首页：树、路线和快截止的报名在一屏里 */
window.GRADE=()=>st.g;window.NEWBIE=()=>!CHAL();
/* 没有要准备的月份，写下一场 */
const nextUp=(m,max)=>{for(let k=m+1;k<=max;k++){const p=mine(k);if(!p.grad&&p.items.length)return{c:p.items[0].c,m:k,g:p.g}}return null};
const nameAt=m=>{const p=mine(m);return m>maxM()||p.grad||!p.items.length?'':p.items[0].c.name};
/* 月份条上的一个词 */
const act=m=>{const p=mine(m),t=doing(p.items[0].c,m,p.g);return/截止/.test(t)&&/比赛/.test(t)?'截止和比赛':/截止/.test(t)?'截止报名':/比赛/.test(t)?'比赛':'准备'};
/* 同月还有别的要截止，也在月份条上说一声 */
const more6=m=>{const p=mine(m),x=p.items.slice(1).find(x=>/截止/.test(doing(x.c,m,p.g)));return x?`<em class="x6">${x.c.name} 截止</em>`:''};
/* 这场比赛在这个月要做什么 */
const doing=(c,m,g)=>{const k='2027-'+String(m).padStart(2,'0'),s=c.s.filter(s=>!s[5]&&(c.id!=='ilo'||s[0].startsWith(g>=9?'高':'初'))),a=s.find(x=>x[1]?.startsWith(k)),b=s.find(x=>x[2]?.startsWith(k)),d=(x,t)=>x.length>7?`${+x.slice(8)} 日${t}`:`${t}（预计）`;return a&&b?d(a[1],'截止')+'，'+d(b[2],'比赛'):a?d(a[1],'截止报名'):b?d(b[2],'比赛'):'准备'};
/* 为什么先考它：一句话，说得出理由才推荐 */
const WHY={kangaroo:'看图、找规律、做推理，没学过奥数也能做，适合第一次参加。',cat:'考怎么把一件事按步骤想清楚，不用写代码，也不用组队。',amc8:'题目多是长应用题，考过一两场再来正合适。美国路线从这场开始。',imc:'难度在 AMC8 和 AMC10 之间，寒假前测一次水平。',euclid:'加拿大大学的理工和计算机专业常看这场的成绩。',ilo:'只考推理，不考公式，数学没学到也能考。',amcau:'前面的题很宽松，适合开学先找回感觉。',bebras:'一题一个小故事，不用写代码。',acsl:'想知道计算机怎么想问题，从这场开始。',cml:'贴近课内，能看出本年级的水平。',jmc:'60 分钟 25 题，比 AMC8 从容一些。',amc10:'初中内容学完了就能报，考得好可以进 AIME。',usaco:'已经会用 Python、C++ 或 Java 写程序的，在家就能考，免费。从铜级考起，过线升银级。',seamo:'一轮考完，不用组队，10 月正好练手。',ukcc:'8 年级以下拖积木就行，是学编程前的热身。'};
const regOf=c=>(atom(c.id).reg||'看主办方通知').replace(/[。]$/,'');
/* 几年级考哪一级、在哪考、什么语言 */
const lvl=(c,g)=>{const x=(atom(c.id).grp||DEEP[c.id]?.grp||[]).find(x=>g>=x[0]&&g<=x[1]);return x?`${g} 年级考 ${/[A-Z]/.test(x[2])?x[2]+' 级':x[2]+(/学/.test(x[2])?'组':'级组')}`:''};
const howto=(c,g)=>[lvl(c,g),window.isMake(c.id)||c.line==='wl'||!/题|卷/.test(atom(c.id).q||'题')?[atom(c.id).q,c.lang==='中英'?'中英文都行':c.lang?(/[，、]/.test(c.lang)?c.lang:`用${c.lang}`):''].filter(Boolean).join('，'):c.lang==='中英'?'中英文卷':c.lang?`卷子语言：${c.lang}`:'',DEEP[c.id]?.at].filter(Boolean).join('，');
/* 在合作学校考的：孩子学校不是合作校，报名前先问清楚 */
/* 只能由学校报的，截止日是给学校的 */
const dueT=c=>inv(c)?'提交截止':/^由学校向/.test(regOf(c))?'学校报名截止':'报名截止';
const ask2=c=>/合作学校/.test(DEEP[c.id]?.at||'')?'。孩子的学校不是合作校，先问报名方在哪考':'';
/* 写“官网”的按钮只开主办方自己的网站；国内由阿思丹代收报名的，另给一个按钮，名字照实写 */
const lnk=(u,t,k)=>`<a class="btn${k?' line':''}" href="${u}" target="_blank" rel="noopener">${t}</a>`;
const goReg=(c,k,x)=>(c.enr&&!x?lnk(c.enr,'去阿思丹报名',k):'')+(c.reg2?lnk(c.reg2,'去国内报名网站',k):'')+(c.off?lnk(c.off,c.reg2?'去国际官网':'去官网',k||c.reg2||c.enr&&!x):'');
const sure=s=>({ok:'日期已公布',plan:'日期暂定',est:'按往年推算'}[s[3]]);
/* 船身上的标志、桅顶的年级旗 */
const crop=(x,y,w,h,a,t)=>`<g transform="${t}"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${a}" overflow="hidden"><image href="img/logo-k.png" width="520" height="155"/></svg></g>`;
const RIG=crop(0,0,86,86,'0 0 155 155','translate(88 272) rotate(-6)')+crop(0,0,150,47,'182 48 338 106','translate(196 500) rotate(-13)');
const FLAG=t=>`<path fill="#0A1F3D" d="M130 6 101-122 110-125 144 2Z"/><g class="fg"><path fill="#FFE371" d="M103-122C168-148 226-96 306-122L282-82 322-46C244-20 182-70 120-44Z"/><text x="204" y="-68" font-size="${t.length>4?50:44}" font-weight="900" text-anchor="middle" fill="#0A1F3D" transform="rotate(3 204 -68)">${t}</text></g>`;
/* 首屏：先问几年级、考没考过、想看什么；船在右边，帆上写答案 */
const SEG=(k,t,a,on)=>`<span class="rd21" role="group" aria-label="${t}">${a.map(([v,n])=>`<button data-${k}="${v}" aria-pressed="${on===v}">${n}</button>`).join('')}</span>`;
/* 瓶子，60×90 */
const JAR='<path fill="#FFA55F" d="M24 2H36V12H24Z"/><path fill="#DCEFF7" d="M23 11H37V26C48 31 52 38 52 48V80Q52 88 44 88H16Q8 88 8 80V48C8 38 12 31 23 26Z"/><path fill="#FFE371" d="M19 44 41 38 45 72 23 78Z"/><path d="M26 52 38 49M27 60 40 57M29 68 37 66" stroke="#0A1F3D" stroke-width="3" stroke-linecap="round"/><path d="M15 48V74" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
/* 挂满旗：从船头拉到桅顶，再拉到船尾。答对几题挂几面 */
const DRESS=(n,nu)=>{const C=[[84,556,-6,300,134,12],[140,12,530,70,508,402]],P=QS.map((_,i)=>{const[a,b,c,d,e,f]=C[i<8?0:1],u=(i%8+.7)/8.4,q=1-u;return[q*q*a+2*q*u*c+u*u*e,q*q*b+2*q*u*d+u*u*f]});
 return`${n?`<path d="M84 556Q-6 300 134 12M140 12Q530 70 508 402" fill="none" stroke="#9CD0FF" stroke-width="3"/>`:''}${P.slice(0,n).map(([x,y],i)=>`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><path class="${nu&&i===n-1?'up6':''}" d="M-15 0H15L0 36Z" fill="${['#FFE371','#FFA55F','#F5F0EE','#43A4E8'][i%4]}"/></g>`).join('')}`};
const go27=()=>{const A=st.g?ANS():null;if(!A)return'';const d=A.s&&(A.s[1]&&!gone(A.s[1])?short(A.s[1])+' 截止':A.s[2]?short(A.s[2])+' 比赛':'');return`<button data-go27><b>${nick(A.c.id)}</b>${d}<i>看结果 ↓</i></button>`};
const heroIn=()=>{const A=st.g?ANS():null,c=A?.c;return`<canvas class="bk6" aria-hidden="true"></canvas><div class="w h6"><div class="q6"><p class="e6">2027 年数学和计算机比赛规划</p><h1>孩子今年，<span class="ph">适合考哪场？</span></h1><p class="l6">选好年级，看今年先考哪场，往后几年怎么走。</p>
 <div class="f6 ${st.g?'on':''}">${[['小学',1,6],['初中',7,9],['高中',10,12]].map(([n,x,y])=>`<div role="group" aria-label="${n}" style="--n:${y-x+1}"><small>${n}</small>${M12.slice(x-1,y).map(g=>`<button data-gr="${g}" aria-pressed="${st.g===g}" aria-label="${g} 年级"><b class="num">${g}</b></button>`).join('')}</div>`).join('')}</div>
 <p class="s6">${SEG('ex','考过比赛吗',LV3,LVN())}${SUBJ('d6',[['all','都看看'],['math','数学'],['cs','计算机']],st.d)}</p><p class="go27">${go27()}</p></div>
 <button class="b6" ${c?`data-c="${c.id}" aria-label="${zhOf(c)}，看详情"`:'aria-hidden="true" tabindex="-1"'}><svg viewBox="10 -160 510 760" aria-hidden="true">${FLAG(st.g?st.g+' 年级':'几年级？')}${boat(c?sailText(c):['']).replace(/<\/g>$/,RIG+`<g class="dr6">${DRESS(won().length)}</g></g>`)}</svg></button></div><div class="w6" aria-hidden="true"></div><button class="jar6" data-jar aria-label="捞起漂流瓶，和孩子玩一题"><svg viewBox="0 0 60 90" aria-hidden="true">${JAR}</svg></button><canvas class="fr6" aria-hidden="true"></canvas>`};
/* 答案：一场比赛，说清是什么、几号、怎么考、值不值得，再给一道题 */
const WHO6=()=>`${st.g} 年级，${['第一次参加','考过比赛、稳稳来','考过比赛、想挑战'][LVN()]}${st.d==='all'?'':st.d==='math'?'，只看数学':'，只看计算机'}`;
const dates6=(c,s)=>{if(!s)return'';const q=mark(s),D=[[s[1],inv(c)?'提交截止':'报名截止'],[s[2],inv(c)?'开放提交':'比赛']].filter(x=>x[0]&&!gone(x[0]));return`<dl class="d6">${D.map(([d,n],i)=>`<div><dt>${n}${q?`（${q}）`:''}</dt><dd><b class="num">${short(d)}</b>${!i&&wait(d)?`<span>${wait(d)}</span>`:''}</dd></div>`).join('')}</dl>${s[4]&&!/^20\d\d/.test(s[4])?`<p class="n6">${s[4].replace(/[。]?$/,'。')}</p>`:''}`};
const SWAP={ccc:'学过编程、学校能统一报名的',kangaroo:'想考一场题目带图、轻松一点的',mathleague:'能找到 4 个同校同学组队的',zijing:'不想等到 3 月底，先练一次手的',cat:'想试试不用写代码的计算机题',ilo:'喜欢侦探题和数独、满 11 岁的',ukcc:'玩过 Scratch、喜欢闯关的',amc8:'小学数学学扎实了，想挑战的',imc:'想在寒假前测一次水平的',jmc:'想考时间宽松一点的英国卷',jmo:'想练写解题过程的',usaco:'已经会写程序的',turing:'喜欢密码故事的',coolest:'做过小作品，想给别人看的',ssc:'想做一个自己的小应用的',whartonds:'喜欢数据，又有老师能带队的',euclid:'想申请加拿大理工和计算机的',picoctf:'好奇黑客怎么工作的',jaio:'对 AI 好奇，能读英文题的',gauss:'学校能统一报名的',fgh:'想练解答题，学校能报名的',ukmtoly:'英国中级考得不错，想练证明的',ccl:'5 月要考 AP 微积分的',arml:'学校有数学队的',cml:'想看看本年级水平的',acsl:'想知道计算机怎么想问题的',bebras:'喜欢小故事题的'};
const also=A=>{const o=new Map;for(let m=cm;m<=Math.min(maxM(),cm+5);m++){const p=mine(m);if(p.grad)break;for(const x of p.items){const s=near(x.c,m,p.g);if(x.c.id!==A.c.id&&!o.has(x.c.id)&&s&&!shut(x.c,m,p.g))o.set(x.c.id,{c:x.c,s})}}return[...o.values()].sort((a,b)=>key(a.s).localeCompare(key(b.s))).slice(0,4)};
const ansIn=()=>{if(!st.g)return`<div class="w z6"><h2>还没选年级，先认识两场</h2><p>第一次参加比赛，可以先从这两场里挑一场。</p><ul>${['kangaroo','cat'].map(id=>{const c=ALL.get(id);return`<li class="z-${id==='cat'?'cs':'math'}"><p class="t6">${id==='cat'?SICO.cs:SICO.math}${id==='cat'?'想试试计算机':'想试试数学'}</p><h3>${zhOf(c)}</h3><p>${WHY[id]}</p>${dates6(c,nextS(c.s))}<button class="btn line" data-c="${id}">看看考什么</button></li>`}).join('')}</ul></div>`;
 const A=ANS();if(!A)return'<div class="w z6"><h2>今年适合的都考完了</h2><p><a class="btn" href="#all">看全部比赛</a></p></div>';
 const {c,s}=A,a=atom(c.id),L=also(A),tq=TRY[c.id]&&!(c.id==='kangaroo'&&st.g>8),r=(t,v)=>v?`<div><dt>${t}</dt><dd>${v}</dd></div>`:'',dot=t=>t.replace(/[。]?$/,'。');
 const more=L.length?`<div class="o6">${tq?'':'<h3>不合适的话，还可以看这几场</h3>'}<ul>${L.map(({c,s})=>{const o=s[1]&&!gone(s[1]);return`<li><button data-c="${c.id}"><span class="g6"><b class="num">${short(o?s[1]:s[2])}</b>${o?'截止':'比赛'}${mark(s)?`（${mark(s)}）`:''}</span><b>${nick(c.id)}</b><span>${c.id==='ukcc'&&st.g>8?'会写一点代码的':SWAP[c.id]||isOf(c)}</span></button></li>`}).join('')}</ul><p class="n6">一年选两三场就够。日期核对于 ${fmt(CHECKED)}。</p></div>`:'';
 const ln=v=>`<ul class="ls10">${v.split('。').map(x=>x.trim()).filter(Boolean).map(x=>`<li>${x}</li>`).join('')}</ul>`,TB=[['现在做',ln(a.own?a.prep:say(c,A.txt,A.m))+(a.past?`<a class="tl" href="${a.past[1]}" target="_blank" rel="noopener">${/样题/.test(a.past[0])?'看样题':'看往年题'}</a>`:'')],['怎么考',ln([lvl(c,A.g),a.q||c.what].filter(Boolean).map(dot).join(''))],['报名和得奖',`<dl class="k6">${r('在哪考',[DEEP[c.id]?.at,c.lang==='中英'?'中英文卷':c.lang].filter(Boolean).join('，'))}${r('怎么报名',regOf(c)+ask2(c))}${r('多少人得奖',a.award)}${c.enr&&c.off?r('官网',lnk(c.off,'打开主办方官网',1).replace(/btn line|btn/,'tl')):''}</dl>`],['适合谁',`<dl class="k6">${r('适合',c.fit)}${r('不适合',c.not)}</dl>`]];
 return`<div class="w now10"><div class="a6"><div><p class="t6">${st.g} 年级，${['第一次参加','考过比赛、稳稳来','考过比赛、想挑战'][LVN()]}。${FREE()?'今年可以不比赛，想考一场就先看它':'先考这场'}</p><h2 data-ans="${c.id}">${zhOf(c)}</h2><p class="y6">${(st.n||st.g>8)&&c.id==='kangaroo'?(st.g>8?'高年级有单独的卷子，不是小学题。想保持手感就考一次，不用专门刷题。':'按年级分六级出卷，看图、找规律，不用专门刷题。'):WHY[c.id]||c.fit}</p>${dates6(c,s)}<p class="acts"><button class="btn" data-c="${c.id}">看完整介绍</button>${c.enr?lnk(c.enr,'去阿思丹报名',1):goReg(c,1)}</p>
 <div class="tb10"><div role="group" aria-label="想了解什么">${TB.map(([t],i)=>`<button data-tb="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div>${TB.map(([,h],i)=>`<div class="pn10" ${i?'hidden':''}>${h}</div>`).join('')}</div></div>${tq?quiz(c.id):more}</div>${tq&&L.length?`<details class="mo7 al7"><summary>这场不合适？今年还可以看 ${L.length} 场</summary>${more}</details>`:''}</div>`};
/* 低年级接着看共学；八年级起看这一年怎么排 */
const nextIn=()=>{if(st.g>7){const [g,t,a,tip]=(CHAL()?PLAN:EASY)[st.g-1];return`<div class="w c6 p6"><div><h2>${g} 年级这一年：${t}</h2><p>${tip}</p><p class="acts"><a class="btn" href="#plan">看 6–18 岁成长方案</a></p></div></div>`}
 const [x,...y]=GONGXUE.filter(g=>!gone(g[2])).slice(0,3);if(!x)return'';const i=x[0]-1,w=g=>`${g[2].length>7?fmt(g[2],1):g[0]+' 月'}${g[3]==='ok'?'':'（暂定）'}`;
 return`<div class="w c6"><svg viewBox="0 0 200 150" style="background:${PAL[i][0]}" aria-hidden="true">${ART[i](...artc(i))}</svg><div><p class="t6">亲子共学，${w(x)}</p><h2>${x[1]}</h2><p>${x[5]}顺便认识${x[4].map(k=>`<button class="tl" data-c="${k}">${nick(k)}</button>`).join('、')}。</p><ul>${y.map(g=>`<li><b>${g[1]}</b>${w(g)}，认识${g[4].map(nick).join('、')}</li>`).join('')}</ul><p class="acts"><a class="btn" href="#family">看全年 12 场</a></p></div></div>`};
function home(){if(!window.PICKED){const a=ANS();TREE=st.d!=='all'?st.d:a?treeOf(a.c):TREE}const to=window.PICKED;window.PICKED=0;
 main.innerHTML=`<section class="hero in">${heroIn()}</section><section class="ans6" aria-live="polite">${ansIn()}</section>${wayHTML()}<section class="nxt6">${nextIn()}</section>
 <section class="w m6"><a href="#route"><b>按月看</b>每个月该准备、报名还是比赛</a><a href="#plan"><b>6–18 岁成长方案</b>每一年做哪两件事</a><button data-beg><b>入门清单</b>没考过也能直接报的</button></section>`;paintWay();SEA.start();if(to)requestAnimationFrame(()=>$('#way').scrollIntoView())}
/* 三个问题一变，船、答案、路线、共学一起变 */
const play=(e,k,o)=>!calm()&&e?.animate?.(k,o);
function heroSet(){const h=$('.hero'),A=st.g?ANS():null,c=A?.c,b=h.querySelector('.b6'),t=h.querySelector('.fg text'),n=h.querySelector('.nm');h.querySelector('.f6').classList.toggle('on',!!st.g);h.querySelector('.go27').innerHTML=go27();
 h.querySelectorAll('[data-gr]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.gr===st.g));h.querySelectorAll('[data-ex]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.ex===LVN()));h.querySelectorAll('[data-d6]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.d6===st.d));
 const ft=st.g?st.g+' 年级':'几年级？';if(t.textContent!==ft){t.textContent=ft;t.setAttribute('font-size',ft.length>4?50:44);play(h.querySelector('.fg'),[{transform:'translate(90px,330px) scale(.7)'},{transform:'translate(-6px,-14px)',offset:.72},{transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.8,.3,1)'})}
 const T=document.createElementNS('http://www.w3.org/2000/svg','svg');T.innerHTML=boat(c?sailText(c):['']);const nu=T.querySelector('.nm').innerHTML;if(nu!==n.innerHTML){n.innerHTML=nu;play(h.querySelector('.s2'),[{transform:'scaleX(.55) skewY(5deg)'},{transform:'scaleX(1.05) skewY(-1deg)',offset:.6},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.8,.3,1)'});SEA.push(170)}
 if(c){b.dataset.c=c.id;b.setAttribute('aria-label',zhOf(c)+'，看详情');b.removeAttribute('aria-hidden');b.removeAttribute('tabindex')}else{delete b.dataset.c;b.setAttribute('aria-hidden','true');b.tabIndex=-1}}
function refresh9(f){save();heroSet();$('.ans6').innerHTML=ansIn();const a=ANS(),k=st.d!=='all'?st.d:a?treeOf(a.c):TREE;if(k!==TREE)TREE=k;$('#way').outerHTML=wayHTML();paintWay();$('.nxt6').innerHTML=nextIn();$(f)?.focus({preventScroll:true})}
/* 路线那里换数学或计算机，只换路线，不动上面的答案 */
function swapTree(k){TREE=k;$('#way').outerHTML=wayHTML();paintWay()}
/* 某一类里先考哪场 */
window.ANSOF=k=>{const d=st.d,a=ANS();if(!a||treeOf(a.c)===k)return a;st.d=k;const b=ANS();st.d=d;return b&&treeOf(b.c)===k?b:null};

/* ── 海：一排小弹簧连成水面，点一下浪就荡开；船和瓶子都浮在上面。看不见的时候不跑 */
const SEA=(()=>{let H,bk,fr,a,b,W,HH,wl,N,h,v,raf=0,t=0,last=0,acc=0,see=true,io,taps=0,drops=[],fish=[],whale=0,stars=[],dip=0;const G=12,B={x:0,y:0,r:0,vx:0,vy:0,vr:0,drag:0,cx:0},J={x:0};
 const DIP=[[0,.35],[.2,.1],[.37,.2],[.54,.3],[.6,.64],[.94,.66],[1,.24]],WH=typeof Path2D==='undefined'?null:new Path2D('M0 44C0 4 54-16 112-12 158-8 184 14 204 22 212 4 206-16 192-28 216-30 234-18 238-2 250-18 270-22 290-14 282 12 258 34 226 42 206 74 156 88 92 86 34 84 0 72 0 44Z');
 const size=()=>{W=H.clientWidth;HH=H.clientHeight;const r=Math.min(2,devicePixelRatio||1);for(const c of [bk,fr]){c.width=W*r;c.height=HH*r;c.getContext('2d').setTransform(r,0,0,r,0,0)}wl=HH-(W<821?26:42);N=Math.ceil(W/G)+2;h=new Float32Array(N);v=new Float32Array(N);B.cx=0};
 const amb=x=>Math.sin(x*.0075+t*1.05)*3.2+Math.sin(x*.019-t*.8)*1.8,at=x=>{const i=Math.max(0,Math.min(N-2,x/G)),k=i|0;return h[k]+(h[k+1]-h[k])*(i-k)+amb(x)};
 const hit=(x,p,w=3)=>{const k=Math.round(x/G);for(let i=-w;i<=w;i++)if(v[k+i]!==undefined)v[k+i]+=p*(1-Math.abs(i)/(w+1))};
 const spray=(x,n,p)=>{for(let i=0;i<n;i++)drops.push({x,y:wl+at(x),vx:(Math.random()-.5)*p*.9,vy:-p*(.5+Math.random()*.7),r:1.6+Math.random()*2.8})};
 const center=()=>{if(!B.cx){const e=H.querySelector('.b6');B.w=e.offsetWidth;let x=B.w/2;for(let n=e;n&&n!==H;n=n.offsetParent)x+=n.offsetLeft;B.cx=x}return B.cx+B.x};
 const step=dt=>{for(let i=0;i<N;i++){v[i]+=-.022*h[i]-.022*v[i];h[i]+=v[i]}for(let p=0;p<3;p++)for(let i=1;i<N-1;i++){const d=.16*(h[i-1]+h[i+1]-2*h[i]);v[i]+=d}
  const x=center(),w=B.w*.3,l=at(x-w),r=at(x+w);if(!B.drag){B.vx+=(-34*B.x-4.6*B.vx)*dt;B.x+=B.vx*dt;B.vy+=(70*((l+r)/2+9-B.y)-8*B.vy)*dt;B.y+=B.vy*dt}
  const q=Math.max(-15,Math.min(15,Math.atan2(r-l,2*w)*57*.9+B.vx*.018));B.vr+=(60*(q-B.r)-7*B.vr)*dt;B.r+=B.vr*dt;if(Math.abs(B.vx)>60)hit(x-Math.sign(B.vx)*w,Math.min(.55,Math.abs(B.vx)*.0009),2);
  for(const d of drops){d.vy+=900*dt;d.x+=d.vx*dt;d.y+=d.vy*dt}drops=drops.filter(d=>d.y<wl+14);
  for(const f of fish){f.vy+=820*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.vy>0&&f.y>wl+10&&!f.in){f.in=1;hit(f.x,3.4);spray(f.x,8,190)}}fish=fish.filter(f=>f.y<HH+50);
  if(whale){whale+=dt;if(whale>1.5&&whale<3.4&&Math.random()<.6)drops.push({x:W*.36+(W<821?45:84),y:wl-(W<821?40:72),vx:(Math.random()-.5)*110,vy:-240-Math.random()*130,r:2+Math.random()*2.4});if(whale>6)whale=0}};
 const wave=(c,col,dy,ph,k)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,HH);for(let x=0;x<=W+G;x+=G)c.lineTo(x,wl+dy+(k?h[Math.min(N-1,x/G|0)]*k+amb(x+ph):at(x)));c.lineTo(W+G,HH);c.fill()};
 const draw=()=>{a.clearRect(0,0,W,HH);b.clearRect(0,0,W,HH);
  if(dip){const e=Math.min(1,(t-dip)/.9),z=1-Math.pow(1-e,3);stars.slice(0,7).forEach(s=>{s.x=s.x0+(s.x1-s.x0)*z;s.y=s.y0+(s.y1-s.y0)*z});const L=Math.max(0,Math.min(7,(t-dip-.9)*6));a.strokeStyle='#9CD0FF';a.lineWidth=1.5;a.beginPath();[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]].forEach(([p,q],i)=>{const u=Math.max(0,Math.min(1,L-i));if(u){const P=stars[p],Q=stars[q];a.moveTo(P.x,P.y);a.lineTo(P.x+(Q.x-P.x)*u,P.y+(Q.y-P.y)*u)}});a.stroke()}
  for(const s of stars){const g=Math.min(1,(t-s.t)*4),r=(s.r+Math.sin(t*2.2+s.r*9)*.9)*(g<1?g*1.5:1);a.fillStyle='#FFE371';a.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4,m=i%2?r*.34:r;a.lineTo(s.x+Math.sin(q)*m,s.y-Math.cos(q)*m)}a.fill()}
  wave(a,'#6CA9DB',-7,260,.55);
  if(whale&&WH){const u=Math.sin(Math.min(1,whale/6)*Math.PI),k=W<821?.62:1.15;b.save();b.translate(W*.36,wl+96-Math.min(1,u*1.5)*132*k);b.scale(k,k);b.rotate(-.05+Math.sin(whale*1.4)*.04);b.fillStyle='#43A4E8';b.fill(WH);b.fillStyle='#0A1F3D';b.beginPath();b.arc(38,34,5,0,7);b.fill();b.restore()}
  for(const f of fish){b.save();b.translate(f.x,f.y);b.rotate(Math.atan2(f.vy,f.vx));b.fillStyle='#FFA55F';b.beginPath();b.ellipse(0,0,17,8.5,0,0,7);b.fill();b.beginPath();b.moveTo(-12,0);b.lineTo(-27,-9);b.lineTo(-23,0);b.lineTo(-27,9);b.fill();b.fillStyle='#0A1F3D';b.beginPath();b.arc(9,-2,2,0,7);b.fill();b.restore()}
  wave(b,'#1259AF',0,0,0);b.fillStyle='#9CD0FF';for(const d of drops){b.beginPath();b.arc(d.x,d.y,d.r,0,7);b.fill()}
  H.querySelector('.b6').style.transform=`translate(${B.x.toFixed(2)}px,${B.y.toFixed(2)}px) rotate(${B.r.toFixed(2)}deg)`;
  const j=H.querySelector('.jar6'),x=W*(W<821?.82:.6)+Math.sin(t*.16)*W*.035;J.x=x;j.style.transform=`translate(${(x-22).toFixed(1)}px,${(wl+at(x)-52).toFixed(1)}px) rotate(${(16+(at(x+20)-at(x-20))*1.6+Math.sin(t*.9)*5).toFixed(1)}deg)`};
 const loop=n=>{raf=0;if(!H?.isConnected)return;const d=Math.min(.05,(n-last)/1e3||.016);last=n;acc+=d;while(acc>=1/60){t+=1/60;step(1/60);acc-=1/60}draw();if(see)raf=requestAnimationFrame(loop)};
 const go6=()=>{if(calm()){draw();return}if(!raf&&see){last=performance.now();raf=requestAnimationFrame(loop)}};
 const tap=(x,y)=>{if(y>wl-16){taps++;hit(x,11);spray(x,12,230);if(taps%10===0&&!whale){whale=.01;toast('你把鲸鱼叫醒了')}else if(taps%3===0){const d=x>W/2?-1:1;fish.push({x:x+d*30,y:wl+12,vx:d*(90+Math.random()*70),vy:-400-Math.random()*90});hit(x+d*30,-3)}}
  else if(stars.length<40){stars.push({x,y,x0:x,y0:y,r:7+Math.random()*4,t});if(stars.length===7){const s=W<821?W*.5:Math.min(250,W*.18),ox=W<821?W*.1:W*.5,oy=W<821?HH*.2:84;stars.forEach((q,i)=>{const o=DIP[i];q.x0=q.x;q.y0=q.y;q.x1=ox+o[0]*s;q.y1=oy+o[1]*s*.62});dip=t;toast('七颗星，连成北斗七星')}}
  if(calm()){if(dip)dip=t-9;stars.forEach(s=>s.t=t-1);drops=[];fish=[];whale=0;h.fill(0);v.fill(0);draw()}};
 const bind=()=>{const e=H.querySelector('.b6'),f=H.querySelector('.f6');let sx,sy,lx,lt,mv,ate=0,sc=0;
  e.addEventListener('pointerdown',p=>{if(p.button)return;B.drag=1;mv=0;sx=p.clientX-B.x;sy=p.clientY-B.y;lx=p.clientX;lt=p.timeStamp;B.vx=0;try{e.setPointerCapture(p.pointerId)}catch{}});
  e.addEventListener('pointermove',p=>{if(!B.drag||calm())return;const dx=p.clientX-sx,dy=p.clientY-sy,m=W*.34;if(Math.abs(p.clientX-sx-B.x)+Math.abs(dx)>6)mv=1;if(!mv)return;const c=center()-B.x,lo=B.w*.4-c,hi=W-B.w*.4-c;B.x=dx<lo?lo+(dx-lo)*.25:dx>hi?hi+(dx-hi)*.25:dx;B.y=dy<0?-90*(1-Math.exp(dy/160)):26*(1-Math.exp(-dy/60));const d=Math.max(8,p.timeStamp-lt);B.vx=B.vx*.6+(p.clientX-lx)/d*1e3*.4;lx=p.clientX;lt=p.timeStamp});
  const up=()=>{if(!B.drag)return;B.drag=0;B.vy=0;B.vx=Math.max(-900,Math.min(900,B.vx));if(mv){ate=performance.now();if(B.y<-20){const x=center();setTimeout(()=>{hit(x,5,7);spray(x,14,200)},170)}}};e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);e.addEventListener('dragstart',p=>p.preventDefault());
  /* 按住年级旗划过去，一路换年级 */
  f.addEventListener('pointerdown',p=>{sc=p.target.closest('[data-gr]')?1:0;if(sc&&p.target.hasPointerCapture?.(p.pointerId))p.target.releasePointerCapture(p.pointerId)});
  f.addEventListener('pointermove',p=>{if(!sc||!p.buttons)return;const x=document.elementFromPoint(p.clientX,p.clientY)?.closest('[data-gr]');if(x&&+x.dataset.gr!==st.g&&(sc===2||!x.matches(':active'))){sc=2;st.g=+x.dataset.gr;if(st.g<10)st.t=0;refresh9('[data-gr="'+st.g+'"]')}});
  const end=()=>{if(sc===2)ate=performance.now();sc=0};addEventListener('pointerup',end,{signal:ctl.signal});addEventListener('pointercancel',end,{signal:ctl.signal});
  H.addEventListener('click',p=>{if(performance.now()-ate<350){ate=0;p.stopPropagation();p.preventDefault();return}if(p.target.closest('button[data-c],button[data-gr],button[data-ex],button[data-d6],.jar6,h1,.q6>p,.f6'))return;const r=H.getBoundingClientRect();tap(p.clientX-r.left,p.clientY-r.top)},true)};
 let ctl;
 return{start(){H=$('.hero');ctl?.abort();ctl=new AbortController;io?.disconnect();cancelAnimationFrame(raf);raf=0;bk=H.querySelector('.bk6');fr=H.querySelector('.fr6');a=bk.getContext('2d');b=fr.getContext('2d');drops=[];fish=[];whale=0;stars=[];dip=0;Object.assign(B,{x:0,y:0,r:0,vx:0,vy:0,vr:0,drag:0});size();bind();
   new ResizeObserver(()=>{if(H.isConnected&&(H.clientWidth!==W||H.clientHeight!==HH)){size();go6()}}).observe(H);
   see=true;io=new IntersectionObserver(([e])=>{see=e.isIntersecting;if(see)go6()});io.observe(H);go6()},
  push(p){if(calm()||!H)return;B.vx+=p;hit(center(),3,5)},peek:()=>({x:B.x,r:B.r,taps,stars:stars.length,fish:fish.length,whale,max:h&&Math.max(...h)})}})();
/* 答对时撒一把小旗 */
function burst(el){if(calm())return;const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,box=dlg.open?dlg:document.body;for(let i=0;i<14;i++){const e=document.createElement('i'),q=-Math.PI/2+(i/13-.5)*2.5,p=90+Math.random()*90,dx=Math.cos(q)*p,dy=Math.sin(q)*p;e.className='ps6';e.style.cssText=`left:${x}px;top:${y}px;background:${['#F56202','#1259AF','#FFA55F','#43A4E8'][i%4]}`;box.append(e);e.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${dx}px,${dy}px) rotate(${q*200}deg)`,opacity:1,offset:.4,easing:'ease-in'},{transform:`translate(${dx*1.35}px,${dy+230}px) rotate(${q*420}deg)`,opacity:0}],{duration:1000+Math.random()*300,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>e.remove()}}
const dress=f=>{const e=$('.dr6');if(e)e.innerHTML=DRESS(won().length,f)};
/* 漂流瓶：一封信一道题，和共学的热身题同一套 */
let JN=new Date().getDate()%12;
function jar(next){if(next)JN=(JN+1)%12;const [q,an]=WARM[JN];dlg.className='jd6';dlg.innerHTML=`<div class="dg"><button class="x" data-x aria-label="关闭">×</button><p class="t6">瓶子里有一道题</p><h2 id="dt">${q}</h2><p class="ja6" hidden>${an}</p><p class="acts"><button class="btn" data-jans>看答案</button><button class="btn line" data-jar="1">再捞一个</button></p><p class="n6">先让孩子说说怎么想的，再看答案。</p></div>`;if(!dlg.open)dlg.showModal()}
/* 点台阶：看这一级的题 */
function stepQ(l,b){const o=$('.pn6'),was=o&&+o.dataset.l===l;o?.remove();document.querySelectorAll('.bx').forEach(x=>x.setAttribute('aria-expanded','false'));if(was)return;const ids=QS.filter(k=>lvOf(ALL.get(k))===l&&treeOf(ALL.get(k))===TREE),id=ids.find(k=>!won().includes(k))||ids[0],li=document.createElement('li');li.className='pn6';li.dataset.l=l;li.style.setProperty('--l',l);const Dl=(TREE==='math'?LEVELS:LEVELS_CS)[l];li.innerHTML=`<p class="df10"><b>难度 ${l}，${Dl[0]}</b>${Dl[1]}</p>`+(id?quiz(id):`<p>这一级多半要交作品，或者写几个小时的程序，没法用一道小题说明。点上面的比赛，看看都考什么。</p>`);b.closest('li').after(li);b.setAttribute('aria-expanded','true');li.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})}

/* ── 每月推荐：上面开船换月，左边是这个月，右边是全年 */
let MM=0;
const mark=s=>s[3]==='ok'?'':Q[s[3]];
const tog=(t,k,a,on)=>`<span class="rd21" role="group" aria-label="${t}">${a.map(([v,n])=>`<button data-${k}="${v}" aria-pressed="${on===v}">${n}</button>`).join('')}</span>`;
/* 先看的那场如果上个月就截止报名，要在截止的那个月提醒 */
const early=k=>{const has=mine(k).items.map(x=>x.c.id),o=[];for(let m=k+1;m<=Math.min(12,k+2,maxM());m++){const p=mine(m),c=p.items[0]?.c;if(c&&!has.includes(c.id)&&!o.some(x=>x.c===c)&&/截止/.test(doing(c,k,p.g)))o.push({c,d:doing(c,k,p.g),m})}return o};
const dueIn=k=>mine(k).items.some(x=>/截止/.test(doing(x.c,k,mine(k).g)))||early(k).length>0;
function route(m0){const g=st.g||5,max=maxM();st.g=g;MM=Math.min(max,Math.max(1,m0||cm));st.m=MM;
 main.innerHTML=`<div class="yr9"><div class="w"><div class="yh9"><h1><span class="num">${g}</span> 年级这一年，<span class="ph">几月做什么</span></h1><div class="gr9 wide" role="group" aria-label="换年级"><span>换年级</span><div>${M12.map(i=>`<button data-gr2="${i}" aria-pressed="${g===i}" aria-label="${i} 年级">${i}</button>`).join('')}</div></div></div>
 <div class="tg9">${tog('考过吗','lvl',LV3,LVN())}${SUBJ('d',[['all','都看看'],['math','数学'],['cs','计算机']],st.d)}${CHAL()&&g>=10?tog('目标','t',[[0,'申请大学'],[1,'冲刺奥赛']],+st.t):''}</div></div>
 <div class="vy9" style="--n:12"><svg class="sky9" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true"><path fill="#CFE5EA" d="M0 132C90 96 190 92 300 132ZM700 132C830 74 980 70 1200 126V134H700Z"/><path fill="#8CC6EE" d="M0 130H1200V200H0Z"/><path fill="#4F97D6" d="M0 158C200 146 380 168 600 156S1000 148 1200 160V200H0Z"/></svg><div class="w"><div class="trk9" aria-hidden="false"><button class="sh9b" data-drag aria-label="船在 ${MM} 月，左右键换月"><svg viewBox="0 0 520 600" aria-hidden="true"></svg></button></div><div class="ms9">${M12.map(k=>`<button data-m="${k}" ${k>max?'disabled':''} aria-label="${k} 月，${nameAt(k)||'没有要准备的比赛'}"><b class="num">${k}<i>月</i></b><small>${nameAt(k)||'歇一歇'}</small>${dueIn(k)?'<i class="du7" title="有比赛截止报名"></i>':''}</button>`).join('')}</div><p class="lg7"><i class="du7"></i>这个月有推荐的比赛截止报名，点开看是哪场</p></div></div>
 <div class="w bd9"><section id="mo9" aria-live="polite"></section><aside id="al9"></aside></div></div>`;
 showMonth(MM,1);allYear();drag9()}
function showMonth(m,first){MM=st.m=Math.min(maxM(),Math.max(1,m));const p=mine(MM),[a,...b]=p.items,gx=GONGXUE[MM-1],nx=a?null:nextUp(MM,maxM()),c=a?a.c:nx&&nx.c,r=$('.yr9');
 r.style.setProperty('--m',MM-1);r.querySelectorAll('.ms9 button').forEach(e=>+e.dataset.m===MM?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current'));r.querySelector('.ms9 [aria-current]').scrollIntoView({block:'nearest',inline:'center',behavior:first?'auto':'smooth'});
 r.querySelector('.sh9b svg').innerHTML=c?boat(sailText(c)):boat(['']);r.querySelector('.sh9b').setAttribute('aria-label',`船在 ${MM} 月，左右键换月`);
 const L=c&&c.s?stampLook(c):null;
 $('#mo9').innerHTML=c?`<p class="ki9"><b class="num">${MM}</b>月${a?'，先看这场':'没有要准备的'}${p.k?'<button data-w="0">换回推荐</button>':''}</p><div class="mc9">${L?`<svg viewBox="0 0 240 170" style="background:${L.bg}" aria-hidden="true">${L.art}</svg>`:''}<div><h2>${a?zhOf(c):`下一场是 ${nx.m} 月的${zhOf(c)}`}</h2><p class="sb9">${[zhOf(c).includes(c.name)?'':c.name,isOf(c)===zhOf(c)?'':isOf(c)].filter(Boolean).join('，')}</p></div></div>${days(c,a?MM:nx.m,a?p.g:nx.g)}
 ${a?`<dl class="ft9"><div><dt>这个月做</dt><dd>${nb(say(c,a.txt,MM))}</dd></div><div><dt>适合</dt><dd>${c.fit}</dd></div><div><dt>不适合</dt><dd>${c.not}</dd></div></dl>`:''}${early(MM).map(x=>`<button class="ea26" data-c="${x.c.id}"><b>别错过</b><span>${nick(x.c.id)}，${MM} 月 ${x.d}，${x.m} 月比赛</span></button>`).join('')}<p class="acts"><button class="btn" data-c="${c.id}">${TRY[c.id]?'看详情，试一题':'看详情'}</button>${a?'':`<button class="btn line" data-m="${nx.m}">去 ${nx.m} 月</button>`}</p>
 ${b.length||p.g<=7?`<h3>也可以看</h3><ul class="ot9">${b.map(x=>`<li><button data-c="${x.c.id}"><b>${nick(x.c.id)}</b><span>${nb(say(x.c,x.txt,MM))}</span></button><button class="up9" data-w="${p.raw.indexOf(x)}" aria-label="把${x.c.name}换成这个月先看的">换成先看它</button></li>`).join('')}${p.g<=7?`<li><a href="#family"><b>亲子共学：${gx[1]}${gx[4].length?`（认识${gx[4].map(nick).join('、')}）`:''}</b><span>${fmt(gx[2])}${gx[3]==='ok'?'':'（暂定）'}，${gx[5]}</span></a></li>`:''}</ul>`:''}${MM>=4&&MM<=5&&p.g>=9?'<p class="nt9">4 月中到 5 月底是 AP、A-Level 这些大考，最多留一场比赛。<a href="#exam">看大考日期</a></p>':''}`:'<p class="ki9">今年的比赛都考完了</p>'}
const runs10=()=>{const o=[];for(const m of M12.filter(m=>m<=maxM())){const p=mine(m),c=p.items[0]?.c,z=o[o.length-1],d=c?doing(c,m,p.g):'准备',t=d==='准备'?[]:[`${m} 月${/^\d/.test(d)?' ':''}${d}`];if(z&&z.c?.id===c?.id){z.b=m;z.t.push(...t)}else o.push({a:m,b:m,c,t})}for(const r of o)if(r.c)for(const m of [r.a-1,r.a-2])if(m>0){const d=doing(r.c,m,mine(r.a).g);if(/截止/.test(d))r.t.unshift(`${m} 月 ${d}`)}return o};
function allYear(){const gt=gates();$('#al9').innerHTML=`<div class="ah9"><h2>这一年</h2><p>每个月只列先看的一场，别的点月份看。${st.g<12?`9 月起按 ${st.g+1} 年级推荐。`:'只排到 8 月毕业。'}</p></div><ol>${runs10().map(r=>`<li><button data-m="${r.a}" class="mn9"><b class="num">${r.a===r.b?r.a:r.a+'–'+r.b}</b>月</button><div>${r.c?`<button data-c="${r.c.id}" class="tp9">${r.c.s?nick(r.c.id):r.c.name}<small>${r.t.join('，')||'准备'}</small></button>`:'<span>没有重点比赛，歇一歇</span>'}</div></li>`).join('')}</ol>
 ${gt.length?`<details><summary>${gt.length} 场要先晋级，不能直接报</summary><ul>${gt.map(([c,n,w])=>`<li><button data-c="${c.id}"><b>${n}</b>${w}</button></li>`).join('')}</ul></details>`:''}<p class="acts"><button class="btn line" data-ics>加进手机日历</button><button class="btn line" data-pic="year">存成图片</button><button class="btn line" data-share>复制链接</button></p>`}
/* 拖船换月，左右键也行 */
function drag9(){const b=$('.sh9b'),t=$('.trk9');let d=0,mv=0;const go9=x=>{const r=t.getBoundingClientRect(),m=Math.min(maxM(),Math.max(1,Math.ceil((x-r.left)/r.width*12)));if(m!==MM)showMonth(m)};
 b.addEventListener('pointerdown',e=>{d=1;mv=0;b.setPointerCapture(e.pointerId)});b.addEventListener('pointermove',e=>{if(d){mv=1;go9(e.clientX)}});for(const k of ['pointerup','pointercancel'])b.addEventListener(k,()=>d=0);
 b.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();showMonth(MM+k)}})}

/* ── 全部比赛：一个月一块颜色，一场一张票 */
/* o：1 入门，2 推荐，0 全部 */
let F={ff:'',fj:'',q:'',b:'',d:'',o:0,m:0,v:'m',co:'',lv:'',rt:'',la:'',cd:'',gx:'',dr:'',wl:'',dt:''};F.v='t';
const NIL={ff:'',fj:'',q:'',b:'',d:'',o:0,m:0,co:'',lv:'',rt:'',la:'',cd:'',gx:'',dr:'',wl:'',dt:''};
const Y2=(t,k,a)=>optRow(t,k,a);
let TCH=0,ALLN=0;
const fold=(t,ks,h)=>`<details class="mr9" ${ks.some(k=>F[k])?'open':''}><summary>${t}</summary>${h}</details>`;
function list(){const n=Object.entries(KIND),pt=F.rt&&PATHS.find(p=>p.k===F.rt).tree;if(!TCH){TCH=1;if(st.g&&!F.o&&!F.d)F.b=st.g}ALLN=0;main.innerHTML=`<div class="pg all9"><div class="w"><h1><span class="ph">${CONTESTS.filter(c=>c.line!=='wl').length} 场<wbr>数学和计算机比赛，</span><span class="ph">按条件慢慢挑</span></h1><p class="lead">先选年级，再选想考什么。点一场比赛，看完整资料。</p></div>
 <div class="w lay9"><details class="pan" ${innerWidth>1000?'open':''}><summary>选年级、科目和难度</summary><div>
 <input type="search" id="q" placeholder="知道名字就直接搜" aria-label="搜比赛" value="${esc(F.q)}">
 ${optRow('几年级','b',M12.map(g=>[g,g]),'gr8')}${[['考什么',0],['白名单里的其他科目',1]].map(([t,o])=>Y2(t,'d',n.filter(([k])=>OTH.includes(k)==o).map(([k,v])=>[k,pic(KI[k],'24 24','ki22')+v.n]))).join('').replace('id="p-d">白','id="p-d2">白').replace(/aria-labelledby="p-d"(?=(?:(?!aria-labelledby).)*$)/s,'aria-labelledby="p-d2"')}<div class="or8"><h2 id="p-only">只看</h2><div role="group" aria-labelledby="p-only">${[['gx',1,'有亲子共学'],['dr',1,'能直接报名'],['o',1,'入门就能考'],['o',2,'我们推荐的'],['wl',1,'教育部白名单']].map(([k,v,t])=>`<button data-f="${k}" data-v="${v}">${t}<i class="n"></i></button>`).join('')}</div></div>
 ${fold('按难度',['lv'],Y2('','lv',[1,2,3,4,5].map(l=>[l,`${pic(BOAT5[l],'60 44','lb22')}${l} ${LEVELS[l][0]}`])))}${`<details class="mr9" ${pt==='math'?'open':''}><summary>按主办国家</summary>${Y2('','rt',PATHS.filter(p=>p.tree==='math').map(p=>[p.k,markOf(p)+p.n]))}</details><details class="mr9" ${pt==='cs'?'open':''}><summary>按职业方向</summary>${Y2('','rt',PATHS.filter(p=>p.tree==='cs').map(p=>[p.k,faceOf(p)+p.n]))}</details>`}${fold('更多条件',['ff','fj','la','cd','dt','co'],`${Y2('怎么考','ff',[['p','个人赛'],['t','团体赛']])}${Y2('性质','fj',[['f','趣味'],['s','学术']])}${Y2('写代码','cd',[['n','不用写'],['y','要写或看组别']])}${Y2('语言','la',[['zh','有中文卷'],['en','只有英文']])}${Y2('日期','dt',[['ok','已经公布'],['est','按往年推算']])}${Y2('主办地','co',[...new Set(CONTESTS.map(fromOf))].map(x=>[x,x]))}`)}</div></details><div id="ls"></div></div></div>`;lines()}
/* 深底上的小帆要用浅一点的蓝和绿 */
const LITE={'#1259AF':'#43A4E8','#0D556E':'#5FC0AE'};
const optRow=(t,k,a,cls='',tip='')=>`<div class="or8 ${cls}"><h2 id="p-${k}">${t}</h2><div role="group" aria-labelledby="p-${k}">${a.map(([v,n])=>`<button data-f="${k}" data-v="${v}" ${k==='b'&&v?`aria-label="${v} 年级"`:''}>${n}${k==='b'?'':'<i class="n"></i>'}</button>`).join('')}</div>${tip?`<small>${tip}</small>`:''}</div>`;
const hitM=(c,m)=>{const k='2027-'+String(m).padStart(2,'0');return c.s.some(s=>s[1]?.startsWith(k)||s[2]?.startsWith(k))};
const OTH=['sci','hum','art'];
const match=(c,f)=>{const q=f.q.trim().toLowerCase();return(c.line!=='wl'||!!q||!!f.wl||OTH.includes(f.d))&&(!q||(c.name+c.full+c.what+isOf(c)+fromOf(c)+KIND[kindOf(c)].n).toLowerCase().includes(q))&&(!f.b||f.b>=c.g[0]&&f.b<=c.g[1])&&(!f.d||kindOf(c)===f.d)&&(!f.ff||formOf(c).includes(f.ff))&&(!f.fj||moodOf(c).includes(f.fj))&&(!f.o||q||(f.o==1?BEG:used).has(c.id))&&(!f.m||hitM(c,f.m))&&(!f.lv||lvOf(c)==f.lv)&&(!f.co||fromOf(c)===f.co)&&(!f.rt||stopsOf(PATHS.find(p=>p.k===f.rt)).some(s=>s.id===c.id))&&(!f.la||(f.la==='zh')===/中|多语言/.test(c.lang))&&(!f.cd||c.line!=='wl'&&(f.cd==='n')===(c.code===0))&&(!f.gx||!!inCo(c.id))&&(!f.dr||!GATE[c.id]&&c.line!=='wl')&&(!f.wl||!!c.wl)&&(!f.dt||c.s.some(s=>f.dt==='ok'?s[3]==='ok':s[3]!=='ok'))};
/* 每个选项写着“选它还剩几场”；选了没有结果的先灰掉 */
function sync(){document.querySelectorAll('.pan [data-f]').forEach(b=>{const k=b.dataset.f,v=b.dataset.v,on=String(F[k])===v,n=CONTESTS.filter(c=>match(c,{...F,[k]:k==='o'?+v:v})).length;b.setAttribute('aria-pressed',on);b.disabled=!n&&!on;const i=b.querySelector('.n');if(i)i.textContent=n})}
const clean=()=>({...F,...NIL});
/* 列表：一行一场，先看名字，再看年级和日子 */
let SO=['k',1];const COLS=[['k','日期'],['lv','难度'],['g','年级'],['zh','名字']];
const grid=a=>{const R=a.map(({c,s,k})=>({c,s,k:k==='9'?'9999':k.length===7?k+'-99':k,zh:zhOf(c),lv:lvOf(c),g:c.g[0]*100+c.g[1],x:s&&!(s[1]&&gone(s[1]))&&!(!s[1]&&left(s[2],now)!==null&&left(s[2],now)<4)&&!GATE[c.id]?0:1})).sort((x,y)=>{if(SO[0]==='k'&&x.x!==y.x)return x.x-y.x;const p=x[SO[0]],q=y[SO[0]];return(typeof p==='number'?p-q:String(p).localeCompare(String(q),'zh'))*SO[1]||x.k.localeCompare(y.k)});
 return`<ul class="ls9">${(ALLN?R:R.slice(0,20)).map(({c,s,zh,lv})=>{const o=s&&s[1]&&!gone(s[1]),d=s&&(o?s[1]:s[2]||s[1]);return`<li><button data-c="${c.id}">${lv?`<i class="l9 k21 k-${treeOf(c)}"><b>${{logic:'逻辑',make:'作品',robot:'机器人'}[kindOf(c)]||(treeOf(c)==='cs'?'计算机':'数学')}</b><span>难度 ${lv}</span></i>`:`<i class="l9 w0" style="--lf:${KIND[kindOf(c)].bg};--ik:#012033" >白名单</i>`}<span class="a9"><b>${zh}</b>${zh.includes(c.name)||!lv||!/[A-Za-z]/.test(c.name)?'':`<em>${c.name}</em>`}<small>${isOf(c)===zh?c.what:isOf(c)}</small></span><span class="b9"><b class="num">${gs(c)}</b> 年级<small>${GATE[c.id]?'要先晋级':formOf(c).includes('t')?formOf(c).includes('p')?'个人或团队':'团队':lv?'个人':KIND[kindOf(c)].n}</small></span><span class="c9">${d?`<b class="num">${short(d)}</b><small>${mark(s)}${o?dueT(c):s[1]&&gone(s[1])?'比赛，已截止报名':'比赛'}</small>`:'<small>日期待查</small>'}</span><span class="d9">${inCo(c.id)?'<u>共学</u>':''}</span></button></li>`}).join('')}</ul>${!ALLN&&R.length>20?`<p class="mo20"><button class="btn line" data-alln>再看 ${R.length-20} 场</button></p>`:''}`};
function csv(){const q=x=>`"${String(x??'').replace(/"/g,'""')}"`,H=['中文名','简称','英文名','主办地','适合年级','可报年级','形式','性质','难度','为什么是这个难度','日期','赛制','报名方式','奖项','题型','考核类别','语言','真题样题','简述','备赛建议','历史','所属路线','亲子共学','官网','国内报名页','核对日期','还缺','教育部白名单序号'];
 const R=CONTESTS.filter(c=>match(c,F)).map(c=>{const a=atom(c.id);return[a.zh,c.name,a.en,a.from,a.stage.join('、'),gs(c),a.form,a.mood,a.lv,a.why,c.s.map(s=>`${s[0]}：${s[1]?'截止 '+s[1]:''}${s[2]?' 比赛 '+s[2]:''}（${ST[s[3]]}）`).join('；'),a.fmt,a.reg,a.award,a.q,a.topic,a.lang,a.past?.[1],a.brief,a.prep,a.hist,a.route.join('、'),Array.isArray(a.gx)?a.gx.map(g=>g[1]).join('、'):'',c.off,c.enr||'',a.upd,a.miss.join('、'),c.wl||'']});
 const e=document.createElement('a');e.href=URL.createObjectURL(new Blob(['\ufeff'+[H,...R].map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv'}));e.download='2027比赛资料表.csv';e.click();setTimeout(()=>URL.revokeObjectURL(e.href),9e3);toast(`存好 ${R.length} 场`)}
function lines(){sync();const q=F.q.trim();const a=CONTESTS.filter(c=>match(c,F))
 .map(c=>{const s=nextS(c.s);return{c,s,k:s?(s[1]&&!gone(s[1])?s[1]:s[2]):'9'}}).sort((x,y)=>(x.k.length===7?x.k+'-99':x.k).localeCompare(y.k.length===7?y.k+'-99':y.k));
 const G=new Map;for(const e of a){const m=F.m||(e.k<'2028'&&e.k!=='9'?+e.k.slice(5,7):e.k==='9'?14:13);G.set(m,[...G.get(m)||[],e])}
 const tick=({c,s})=>{const K=KIND[kindOf(c)],z=F.m&&c.s.find(s=>[s[1],s[2]].some(d=>d?.startsWith('2027-'+String(F.m).padStart(2,'0')))),n=z||s,o=n&&n[1]&&!gone(n[1]),d=n&&(o?n[1]:n[2]||n[1]);return`<li><button class="tik" data-c="${c.id}" style="--c:${K.bg};--i:${K.ink}"><span class="dat">${d?`<b class="num">${short(d)}</b><small>${mark(n)}${o?(inv(c)?'提交截止':'报名截止'):'比赛'}</small>`:'<b>全年</b><small>或待查</small>'}</span><span class="txt8"><b>${zhOf(c)}</b><span>${isOf(c)===zhOf(c)?'':isOf(c)}</span><small>${gs(c)} 年级${GATE[c.id]?'，要先晋级':o&&n[2]?`，${on(n[2],'比赛')}`:''}${o&&wait(d)?` <em>${wait(d)}</em>`:''}</small></span></button></li>`};
 const ch=[['b',F.b&&F.b+' 年级'],['d',F.d&&KIND[F.d].n],['lv',F.lv&&`难度 ${F.lv}`],['rt',F.rt&&PATHS.find(p=>p.k===F.rt).n+'路线'],['o',!q&&{1:'入门就能考',2:'我们推荐的'}[F.o]],['gx',F.gx&&'有亲子共学'],['dr',F.dr&&'能直接报名'],['wl',F.wl&&'教育部白名单'],['ff',{p:'个人赛',t:'团体赛'}[F.ff]],['fj',{f:'趣味',s:'学术'}[F.fj]],['cd',{n:'不写代码',y:'要写代码'}[F.cd]],['la',{zh:'有中文卷',en:'只有英文'}[F.la]],['dt',{ok:'日期已公布',est:'日期按推算'}[F.dt]],['co',F.co],['m',F.m&&F.m+' 月'],['q',q&&`“${esc(q)}”`]].filter(e=>e[1]);
 const T=F.v==='t';$('#ls').innerHTML=`<div class="hd9"><p class="cnt" role="status"><b class="num">${a.length}</b> 场</p><span class="sg5" role="group" aria-label="怎么看"><button data-v9="t" aria-pressed="${T}">列表</button><button data-v9="m" aria-pressed="${!T}">月历</button></span></div>${ch.length?`<p class="ch8">${ch.map(([k,t])=>`<button data-x="${k}" aria-label="去掉条件：${t}">${t}<i aria-hidden="true">×</i></button>`).join('')}<button data-x="all" class="al9">全部清除</button></p>`:''}
 <div class="axis num" role="group" aria-label="只看某个月"><span>月份</span>${M12.map(m=>`<button data-fm="${m}" aria-pressed="${F.m===m}" aria-label="${m} 月">${m}<i>月</i></button>`).join('')}</div>
 ${T?`<p class="so9"><span>排序</span>${COLS.map(([k,n])=>`<button data-so="${k}" aria-pressed="${SO[0]===k}">${n}${SO[0]===k?SO[1]>0?' ↑':' ↓':''}</button>`).join('')}<button data-csv class="dw9">下载完整资料</button></p>`:''}`+(!a.length?'<p class="no9">没有找到。去掉上面的一个条件，或换个词。</p>':T?grid(a):[...G].sort((x,y)=>x[0]-y[0]).map(([m,l])=>{const P=PAL[(m>12?12:m)-1];return`<section class="mon8" style="--sky:${m>12?'#F5F0EE':P[0]};--ink:${m>12?'#012033':P[6]}"><h2>${m>12?`<span>${m===13?'2028 年':'全年或待查'}</span>`:`<b class="num">${m}</b>月<svg viewBox="0 0 80 80" aria-hidden="true">${SEASON[m-1]}</svg>`}</h2><ul>${l.map(tick).join('')}</ul></section>`}).join(''))}


/* ── 成长方案：一次只看一年，数学一件、科技一件；12 年总表放在下面 */
let PL='',PG=0,PC=null;
const sy9=(x,y)=>(x[0]+3)%12-(y[0]+3)%12,nm27=x=>ALL.get(x)?nick(x):x;
function plan(){const g=PG||st.g||5,hot=PC===null?+CHAL():PC,ok=x=>!hot||!PL||!x[4]||x[4]===PL,A=hot?PLAN:EASY,[,t,a0,tip]=A[g-1],own=g===st.g&&hot===+CHAL(),AN=own?ANS():null,best=own?['math','cs'].map(k=>ANSOF(k)?.c.id):[],past=x=>own&&(x[0]+3)%12<(cm+3)%12,
 fst=own&&FRESH()&&g>1&&g<9,
 /* 自己的年级：首页推荐的那场排第一；已经过去的收到最后 */
 a=a0.filter(ok).map(x=>{const k=x[1]==='m'?0:1,c=x[1]!=='a'&&ALL.get(x[2]);if(!own||!c)return x;const B=best[k]===x[2],z=near(c,cm,g),n=z&&z[1]&&!gone(z[1])?left(z[1],now):null,y=[...x];
  if(B&&!FREE())y[5]=1;else if(!B&&(fst||FREE()||/二选一/.test(x[3])))y[5]=0;
  if(B&&fst)y[3]=x[2]==='kangaroo'?'看图就能想，没学过奥数也能做':x[2]==='cat'?'不写代码，没学过编程也能考':x[3];
  else if(n!==null&&n>=0&&n<=30&&x[2]==='amc8'&&!/二选一/.test(x[3])||B&&x[2]==='amc8')y[3]=n!==null&&n<=30?B?'离报名截止没几天了，先做半套旧题，觉得合适再报名':'离报名截止没几天了，想挑战的再试':x[3];
  y[6]=B&&!past(x)?-1:0;return y}).sort((x,y)=>(x[6]||0)-(y[6]||0)||sy9(x,y)),T27=fst?'先试一场，看孩子喜不喜欢':t,tip27=fst?'考完再决定明年要不要考难一点的。':tip,gone27=own?a.filter(x=>x[1]!=='a'&&past(x)):[],
 when27=x=>{const c=ALL.get(x[2]);if(!own)return'';if(past(x))return`<em class="ps27">${x[0]>cm?'去年':''} ${x[0]} 月已过</em>`;const z=c&&nextS(mySess(c)),d=z&&z[1]&&!gone(z[1])&&z[1].length>7?z[1]:'';return d?`<em class="du27">${short(d)} 截止</em>`:''},
 fl=w=>w?`<img src="img/flags/${w==='uk'?'gb':'us'}.svg" alt="申请${w==='uk'?'英国':'美国'}用" width="18" height="18">`:'',
 ln=(x,tag)=>`<li><span class="mo27"><b class="num">${x[0]}</b> 月</span><div>${ALL.get(x[2])?`<button data-c="${x[2]}">${nm27(x[2])}</button>`:`<b>${x[2]}</b>`}${fl(x[4])}${GATE[x[2]]?'<em>过线才能考</em>':tag?`<em>${tag}</em>`:''}${when27(x)}${x[3]?`<p>${x[3]}</p>`:''}</div></li>`,
 card=(k,cs)=>{const L=a.filter(x=>x[1]===k&&!past(x)),M=L.filter(x=>x[5]),o=L.filter(x=>!x[5]),[f,...r]=M,c=f&&ALL.get(f[2]);
  return`<article class="cd27"><h2 class="hb21 ${cs?'cs':''}">${cs?SICO.cs:SICO.math}${cs?'科技':'数学'}</h2>${f?`<p class="mo27"><b class="num">${f[0]}</b> 月${fl(f[4])}${when27(f)}</p><h3>${c?zhOf(c):f[2]}</h3><p>${f[3]}</p>${c?`<button class="btn line" data-c="${f[2]}">看看考什么</button>`:''}`:`<h3 class="no27">今年可以不考</h3><p>${o.length?'有兴趣再从下面挑一场。':'时间留给成绩和申请。'}</p>`}${r.length?`<h4>接着做</h4><ul>${r.map(x=>ln(x)).join('')}</ul>`:''}${o.length?`<h4>有余力再加</h4><ul>${o.map(x=>ln(x,'可选')).join('')}</ul>`:''}</article>`},
 E=a.filter(x=>x[1]==='a'),mc=a.filter(x=>x[5]&&x[1]!=='a'&&!GATE[x[2]]&&!past(x)),one=mc.length?mc.map(x=>`${x[0]} 月${ALL.get(x[2])?'考':''}${nm27(x[2])}`).join('，')+'。':'没有非考不可的比赛。',
  hd=AN?FREE()?`今年可以不比赛。想考一场，先看${nm27(AN.c.id)}。`:`现在先准备${nm27(AN.c.id)}${AN.s?.[1]&&!gone(AN.s[1])?`，${short(AN.s[1])} 截止报名`:''}。`:one,none=!mc.length,op=a.filter(x=>x[1]!=='a'&&!past(x)),
 cell=(G,k)=>{const L=(own&&G===g?a.filter(x=>!GATE[x[2]]&&!past(x)):A[G-1][2]).filter(x=>x[1]===k&&x[5]&&ok(x)).sort(sy9);const o=A[G-1][2].filter(x=>x[1]===k&&!x[5]&&ALL.get(x[2])).sort(sy9);return L.length?L.map(x=>nm27(x[2])).join('、'):`<i>${o.length?'可选，'+nm27((o.find(x=>!['kangaroo','cat'].includes(x[2]))||o[0])[2]):'不用考'}</i>`};
 main.innerHTML=`<div class="yr9 pl27"><div class="w"><div class="yh9"><h1><span class="num">${g}</span> 年级，<span class="ph">今年做什么</span></h1><div class="gr9 wide" role="group" aria-label="换年级"><span>换年级</span><div>${M12.map(i=>`<button data-gp="${i}" aria-pressed="${g===i}" aria-label="${i} 年级">${i}</button>`).join('')}</div></div></div>
 <div class="tg9">${tog('怎么走','pc',[[0,'稳步走'],[1,'冲顶尖大学']],hot)}${hot?tog('申请哪里','pl9',[['','英美都申'],['us','只申美国'],['uk','只申英国']],PL):''}</div></div></div>
 <div class="w bd27"><p class="wy27">${hot?'给想冲英美顶尖大学、自己也愿意花时间的孩子。数学从 AMC 往上考，科技往 USACO 走，一年会有三四场。选申请哪里，只影响显示哪些比赛，不限制报名。':'数学、科技一年各准备一场就够，难度到 3 为止。我们建议先按这个走。'}</p>
 <section class="on27" aria-live="polite"><p>${T27}</p><h2>${hd}</h2><p>${tip27}</p></section>
 ${none?'':`<div class="tw27">${card('m')}${card('t',1)}</div>`}
 ${E.length?`<section class="ot27"><h2>${none?'这一年要紧的事':'比赛以外'}</h2><ul>${E.map(x=>ln(x,x[5]?'':'可选')).join('')}</ul></section>`:''}
 ${none&&op.length?`<section class="ot27"><h2>想玩一场，从这里挑</h2><ul>${op.map(x=>ln(x,'可选')).join('')}</ul></section>`:''}
 ${gone27.length?`<p class="pa27"><b>这一学年已经过去的</b>${gone27.map(x=>`<button data-c="${x[2]}">${nm27(x[2])}</button>（${x[0]>cm?'去年 ':''}${x[0]} 月）`).join('、')}，想考等下一年。</p>`:''}
 <section class="al27"><h2>12 年一眼看完</h2><p>点一行，看那一年。一年从 9 月算到第二年暑假。</p><div class="hd27" aria-hidden="true"><span>年级</span><span>这一年要做到</span><span>数学</span><span>科技</span></div><ol>${A.map(([G,T])=>`<li class="${Math.abs(G-g)>1?'far':''}"><button data-gp="${G}" aria-pressed="${G===g}"><b class="num">${G}</b><span>${own&&G===g?T27:T}</span><span><i class="k">数学</i>${cell(G,'m')}</span><span><i class="k">科技</i>${cell(G,'t')}</span></button></li>`).join('')}</ol><button class="btn line mo27b" data-all27>展开 12 年</button></section>
 <section class="pend"><p>这是我们的建议，照着走也不保证录取。学校成绩、文书和项目同样要紧，孩子累了就减。</p><p class="acts">${g<8?'<a class="btn" href="#family">先来一场亲子共学</a>':'<a class="btn" href="#all">看全部比赛</a>'}<a class="btn line" href="#home">看今年先考哪场</a></p></section></div>`}

/* ── 亲子共学：翻面玩一题 */
const artc=i=>{const P=PAL[i],lt=P[6]==='#FFFFFF';return[lt?P[2]:(i===1||i===9?'#FFFFFF':'#F56202'),lt?'#43A4E8':'#1259AF',lt?'#FFA55F':(i===4||i===6?'#FFFFFF':'#FFE371')]};
const bk7=i=>{const g=GONGXUE[i];return g[7]?.length?`<div class="bk7"><b>同一个月，还能考的比赛</b>${g[7].map(([k,t])=>`<p><button data-c="${k}">${nick(k)}</button>${t}</p>`).join('')}</div>`:''};
const wen=([m,t,d,s])=>`<b class="num">${d.length>7?short(d):m+' 月'}</b><small>${d.length>7?fmt(d,1).match(/周./)[0]:''}${s==='ok'?'':' 暂定'}</small>`;
const qa7=(i,q=WARM[i])=>`<div class="qa7"><p>先和孩子玩一题</p><h3>${q[0]}</h3><details><summary>看答案</summary><p>${q[1]}</p></details></div>`;
const kn7=c=>c.length?`认识${c.map(k=>`<button data-c="${k}">${nick(k)}</button>`).join('、')}`:'不讲比赛，只玩';
const lk7=g=>g[8]?`<p class="kn7"><a href="${g[8][1]}" target="_blank" rel="noopener">${g[8][0]}</a></p>`:'';
function family(){let n=GONGXUE.findIndex(g=>!(g[2].length>7?gone(g[2]):g[0]<cm));if(n<0)n=0;const G=GONGXUE[n],art=i=>`<svg viewBox="0 0 200 150" style="background:${PAL[i][0]}" aria-hidden="true">${ART[i](...artc(i))}</svg>`;
 main.innerHTML=`<div class="pg fam9"><div class="w"><h1>亲子共学，<span class="ph">一个月玩一场</span></h1><p class="lead">家长和孩子一起做题，顺便认识一场比赛。面向 1–7 年级家庭。</p>
 <section class="nx7">${art(n)}<div><p class="t7">下一场</p><p class="wn7">${wen(G)}</p><h2>${G[1]}</h2><p>${G[5]}</p><p class="kn7">${kn7(G[4])}</p>${lk7(G)}${bk7(n)}</div>${qa7(n)}</section>
 <h2 class="h27">全年安排</h2><p class="v6">写着“暂定”的，日期还可能调整。点一场，看热身题和备选比赛。</p><ul class="ly7">${GONGXUE.map((g,i)=>i===n?'':`<li><details><summary>${art(i)}<span class="wn7">${wen(g)}</span><span class="tt7"><b>${g[1]}</b><small>${g[5]}</small></span><span class="to7">${g[4].length?'认识'+g[4].map(nick).join('、'):'只玩，不讲比赛'}</span></summary><div class="in7">${qa7(i)}<div><p class="kn7">${kn7(g[4])}</p>${lk7(g)}${bk7(i)}</div></div></details></li>`).join('')}</ul></div></div>`}

/* 大考：4.10–5.28 逐日排开，同时标出会撞上的比赛 */
function exam(){const D0=Date.UTC(2027,3,10),N=49,at=d=>{const [y,m,x]=d.split('-').map(Number);return(Date.UTC(y,m-1,x)-D0)/864e5},X=i=>(i+.5)/N*100;
 const hit=[['ilo','2027-04-18'],['arml','2027-04-24'],['jmc','2027-05-06'],['ukcc','2027-05-09'],['cat','2027-05-23']];
 const row=(n,ds,k)=>{const s=[...ds].sort((a,b)=>a[1].localeCompare(b[1])).map(([t,d])=>[t,d,at(d),0]);for(let i=s.length-2;i>=0;i--)if(s[i+1][2]-s[i][2]<8)s[i][3]=s[i+1][3]+1;return`<div class="dr ${k||''}"><b>${n}</b><div style="height:${68+26*Math.max(...s.map(e=>e[3]))}px">${s.map(([t,d,x,up])=>`<span style="left:${X(x)}%;--u:${up}"><i></i><em><b class="num">${short(d)}</b> ${t}</em></span>`).join('')}</div></div>`};
 main.innerHTML=`<div class="pg exam"><div class="w"><h1>大考这七周，<span class="ph">比赛最多留一场</span></h1><p class="lead">AP、IGCSE、A-Level、IB 和 DSE 都挤在 4 月中到 5 月底。最下面一行是同一段时间的比赛。</p></div><div class="w tw"><div class="cal"><div class="wk num" aria-hidden="true">${[...Array(7)].map((_,i)=>{const d=new Date(D0+i*7*864e5);return`<i>${d.getUTCMonth()+1}.${d.getUTCDate()}</i>`}).join('')}</div>${EXAMS.filter(e=>e.d.length).map(e=>row(e.n.replace(/（.*/,''),e.d)).join('')}${row('比赛',hit.map(([i,d])=>[ALL.get(i).name,d]),'hit')}</div></div>
 <div class="w"><ul class="ex">${EXAMS.map(e=>`<li><h2>${e.n}<small>${e.who}</small></h2><p><b>${e.cs}</b></p><p>${e.how}。编程语言：${e.code}。</p>${e.note||!e.d.length?`<p class="nt">${e.note||'日期由学校通知'}</p>`:''}${e.src?`<p><a href="${e.src}" target="_blank" rel="noopener">日期来源</a></p>`:''}</li>`).join('')}</ul></div></div>`;const t=$('.exam .tw');t.scrollLeft=t.scrollWidth*.44}

function briefing(m){const {due,on}=month(m),gx=GONGXUE[m-1],f1=[...focus(m).filter(([,it])=>it.length).reduce((M,[n,it])=>{const k=it[0].c.id,t=nb(say(it[0].c,it[0].txt,m)),z=M.get(k)||{c:it[0].c,r:[]},e=z.r.find(x=>x[1]===t);e?e[0]+='、'+n:z.r.push([n,t]);return M.set(k,z)},new Map).values()],li=a=>a.map(x=>`<li><button data-c="${x.c.id}"><b class="num">${short(x.d)}</b><span><b>${/[一-龥]/.test(nick(x.c.id))?nick(x.c.id):`${zhOf(x.c)}${zhOf(x.c).includes(x.c.name)?'':`（${x.c.name}）`}`}</b>${x.c.s.length>1&&!/年场$/.test(x.s[0])?` ${x.s[0]}`:''}${x.d.length>7&&left(x.d,now)>=0&&left(x.d,now)<15?`<em>${wait(x.d)}</em>`:''}${x.s[3]==='ok'&&!x.s[5]?'':`<small>${x.s[3]==='ok'?'':ST[x.s[3]]+(x.s[4]?'，':'')}${x.s[4]||''}</small>`}</span></button></li>`).join(''),box=a=>{const y=a.filter(x=>x.pick),n=a.filter(x=>!x.pick);return`<ul class="dl">${li(y)||'<li>推荐的比赛里，这个月没有。</li>'}</ul>`+(n.length?`<details><summary>其他 ${n.length} 场</summary><ul class="dl">${li(n)}</ul></details>`:'')};
 main.innerHTML=`<div class="pg news nw9"><div class="w"><nav class="pk num" aria-label="选月份">${[...Array(12)].map((_,i)=>`<a href="#brief/${i+1}" ${m===i+1?'aria-current="page"':''} aria-label="${i+1} 月">${i+1}</a>`).join('')}</nav><div class="nh9"><div><h1>${m} 月赛事简报</h1><p class="say">${LEAD[m]}</p><p class="acts"><button class="btn" data-copy="${m}">复制全文</button><button class="btn line" data-pic="brief" data-n="${m}">存成图片</button></p></div><svg style="background:${PAL[m-1][0]}" viewBox="0 0 200 150" aria-hidden="true">${ART[m-1](...artc(m-1))}</svg></div></div>
 <div class="w bd"><section class="full"><h2>先看哪一场</h2>${f1.length?'':'<p>这个月没有要准备的比赛。</p>'}<ul class="fo7">${f1.map(({c,r})=>`<li><button data-c="${c.id}"><b>${c.s?nick(c.id):c.name}</b>${c.s?`<small>${isOf(c)}</small>`:''}</button><dl>${r.map(([n,t])=>`<div><dt>${n}</dt><dd>${t}</dd></div>`).join('')}</dl></li>`).join('')}</ul></section>
 <section><h2>这个月截止报名</h2>${box(due)}</section><section><h2>这个月比赛</h2>${box(on)}</section>
 <section class="full gxb"><div><h2>亲子共学：${gx[1]}</h2><p>${fmt(gx[2],1)}${gx[3]==='ok'?'':'，暂定'}。${gx[5]}</p><p class="acts"><a class="btn line" href="#family">看全年 12 场</a></p></div></section></div></div>`}

const kchip=c=>c.s?`<span class="kc" style="--c:${KIND[kindOf(c)].bg};--i:${KIND[kindOf(c)].ink}">${KIND[kindOf(c)].n}</span>`:'';
const nextTo=id=>{const t=inTier(id),R=t?[]:routesOf(id);if(t)return`<div class="nx2"><b>所在路线</b><p><button data-gopath="${t.k}">难度 ${t.tier}，${t.n}</button><span>计算机 12 个职业方向，都先走这一步</span></p></div>`;if(!R.length)return'';const L=x=>`<button data-c="${x}">${zhOf(ALL.get(x))}</button>`;return`<div class="nx2"><b>所在路线</b>${R.slice(0,4).map(r=>`<p><button data-gopath="${r.k}">${r.n}</button>${r.prev?`<span>之前：${L(r.prev)}</span>`:''}${r.next?`<span>接着：${L(r.next)}</span>`:''}</p>`).join('')}${R.length>4?`<p>还在另外 ${R.length-4} 条路线上</p>`:''}</div>`};
/* 一场比赛的完整资料，20 项加来源；没查到的直接说 */
const sheet=id=>{const a=atom(id),c=ALL.get(id),row=(t,v)=>v?`<div><dt>${t}</dt><dd>${v}</dd></div>`:'';const gp=(t,h,o)=>h?`<details class="at" ${o?'open':''}><summary>${t}</summary><dl>${h}</dl></details>`:'';return`<div class="ats"><h3>完整资料</h3>${gp('考什么，怎么考',row('题型',a.q)+row('考什么',a.topic)+row('赛制和晋级',a.fmt)+row('形式',a.form)+row('语言',a.lang)+row('要不要写代码',c.code===0?'不用':c.code===1?'要':c.code),1)}${gp('报名和奖项',row('怎么报名',a.reg)+row('奖项',a.award)+row('教育部白名单',c.wl&&`2025–2028 学年名单第 ${c.wl} 项${{9:'“全国中学生数学奥林匹克竞赛”',13:'“全国中学生信息学奥林匹克竞赛”'}[c.wl]||''}。成绩不能当招生入学的依据，<a href="${WLSRC}" target="_blank" rel="noopener">看通知</a>`))}${gp('怎么准备',row('真题和样题',a.past&&`<a href="${a.past[1]}" target="_blank" rel="noopener">${a.past[0]}</a>`)+row(a.own?'备赛建议':'备赛建议（同层通用）',a.prep)+row('亲子共学',Array.isArray(a.gx)?a.gx.map(g=>`${g[1]}，${fmt(g[2])}${g[3]==='ok'?'':'（暂定）'}`).join('；'):'今年没有安排'))}${gp('名字、主办地和历史',row('中文名',a.zh)+row('英文名',a.en)+row('主办地',a.from)+row('性质',a.mood)+row('历史',a.hist))}<p class="am">核对于 ${fmt(a.upd)}${c.enr?`，国内场次和日期看<a href="${c.enr}" target="_blank" rel="noopener">阿思丹报名页</a>`:c.off?`，官网是<a href="${c.off}" target="_blank" rel="noopener">${decodeURI(new URL(c.off).host.replace(/^www\./,''))}</a>`:''}。${a.soft?'赛制按往届整理，以当年通知为准。':''}${a.miss.length?`还没查到：${a.miss.join('、')}。`:''}</p></div>`};
const facts=c=>{if(!c.s)return'';const g=st.g,S=c.id==='ilo'&&g?c.s.filter(x=>x[0].startsWith(g>=9?'高':'初')):c.s,s=nextS(S)||S[0],o=s&&s[1]&&!gone(s[1]),f=(t,v)=>v?`<div><dt>${t}</dt><dd>${v}</dd></div>`:'';
 return`<div class="fx9"><dl>${s?f(dueT(c),s[1]?`<b class="num">${short(s[1])}</b>${o?wait(s[1])?`<em>${wait(s[1])}</em>`:'':'<em class="of">已截止</em>'}`:'没查到')+f(inv(c)?'开放提交':'比赛',s[2]?`<b class="num">${short(s[2])}</b>${c.id==='ilo'&&!g?'<small class="il26">高级组是 4.18</small>':''}`:'没查到'):f('日期','全年都可以，或还没查到')}${f('谁能报',`<b class="num">${c.id==='ilo'&&g?g>=9?'9–12':'5–8':gs(c)}</b> 年级`)}</dl>${howto(c,g||0)?`<p><b>怎么考</b>${howto(c,g||0)}</p>`:''}${c.rule?`<p><b>报名条件</b>${c.rule}</p>`:''}<p><b>报名费</b>${DEEP[c.id]?.fee||'主办方页面没标价，以报名时显示的为准'}</p><p><b>在哪报名</b>${GATE[c.id]?GATE[c.id]+'，不能直接报':regOf(c)+ask2(c)}${c.enr&&!GATE[c.id]?'。阿思丹是这场比赛在国内的报名机构，官网是主办方自己的网站':''}</p>${s?`<p><b>日期可靠吗</b>${sure(s)}，${fmt(atom(c.id).upd||CHECKED)}核对${s[4]?`。${s[4]}`:''}</p>`:''}<p class="acts">${goReg(c,0,GATE[c.id])||'<span class="fu">还没找到官网，先问孩子学校或当地主办方</span>'}</p></div>`};
function detail(id){const c=ALL.get(id),lv=c.s&&lvOf(c);dlg.innerHTML=`<div class="dg"><button class="x" data-x aria-label="关闭">×</button><div class="dh">${c.s?`<svg viewBox="0 0 240 170" style="background:${stampLook(c).bg}" aria-hidden="true">${stampLook(c).art}</svg>`:''}<div>${kchip(c)}<h2 id="dt">${zhOf(c)}</h2><p class="wt">${[zhOf(c).includes(c.name)||c.s&&!/[A-Za-z]/.test(c.name)?'':c.name,isOf(c)&&isOf(c)!==zhOf(c)?isOf(c):c.what.replace(/。$/,'')].filter(Boolean).join('，')}</p>${c.s&&atom(id).q?`<p class="wt">${atom(id).q}</p>`:''}</div></div>
 ${facts(c)}<dl class="ft9"><div><dt>适合</dt><dd>${c.fit}</dd></div><div><dt>不适合</dt><dd>${c.not}</dd></div></dl>${TRY[id]?quiz(id):''}
 ${lv?`<div class="lvb" style="--lf:${LEVELS[lv][3]};--ik:${LEVELS[lv][4]}"><i>${lv}</i><p><b>难度 ${lv}，${defOf(c)[0]}</b>${atom(id).why}</p></div>`:''}${nextTo(id)}
 ${c.s&&c.s.length>1?`<h3>全部场次</h3><table><thead><tr><th>轮次</th><th>报名截止</th><th>${id==='ssc'?'开放提交':'比赛'}</th></tr></thead><tbody>${c.s.map(s=>`<tr><td>${s[0]}<small>${ST[s[3]]}${s[4]?'。'+s[4]:''}</small></td><td>${s[1]?day(s[1]):'—'}</td><td>${s[2]?day(s[2]):'—'}</td></tr>`).join('')}</tbody></table>`:''}
 ${c.s?sheet(id):hows(c)}${id==='apprep'||id==='apbook'?'<div class="go"><a class="btn" href="#exam">看大考日期</a></div>':''}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}

/* ── 日历、图片、链接 */
function ics(){const ev=[],skip=new Set(),z=s=>s.replaceAll('-',''),nx=d=>new Date(Date.parse(d)+864e5).toISOString().slice(0,10),q=s=>s.replace(/([,;\\])/g,'\\$1');
 for(const r of rows()[0])for(const s of r.S){if(s[3]==='est'){skip.add(r.c.id);continue}for(const [d,n] of [[s[1],inv(r.c)?'提交截止':'报名截止'],[s[2],inv(r.c)?'开放提交':'比赛']])if(d&&d.length>7&&!gone(d))ev.push([d,`${r.c.name}${n}`,(s[3]==='plan'?'日期暂定。':'')+r.c.fit,n.includes('截止')])}
 if(st.g<=7)for(const g of GONGXUE)if(g[3]==='ok'&&!gone(g[2]))ev.push([g[2],`亲子共学：${g[1]}`,g[5],false]);
 const u=[...new Map(ev.map(e=>[e[0]+e[1],e])).values()];if(!u.length)return toast('推荐的比赛还没有公布日期');
 const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//CodeRaft//Contest Tides 2027//ZH','X-WR-CALNAME:2027 比赛规划',...u.flatMap(([d,n,x,a],i)=>['BEGIN:VEVENT',`UID:${z(d)}-${i}-g${st.g}@coderaft-tides`,`DTSTAMP:${z(CHECKED)}T000000Z`,`DTSTART;VALUE=DATE:${z(d)}`,`DTEND;VALUE=DATE:${z(nx(d))}`,`SUMMARY:${q(n)}`,`DESCRIPTION:${q(x+' 报名前请再看主办方通知。')}`,...(a?[7,1].flatMap(k=>['BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${q(n)}`,`TRIGGER:-P${k}D`,'END:VALARM']):[]),'END:VEVENT']),'END:VCALENDAR'].join('\r\n')+'\r\n';
 if(/MicroMessenger/i.test(navigator.userAgent))return toast('微信里不能存日历，请用浏览器打开');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download=`2027比赛规划-${st.g}年级.ics`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);toast(`存好 ${u.length} 个日期${skip.size?`，没公布的 ${skip.size} 场没放`:''}`);return t}
const load=f=>new Promise((y,n)=>{if(document.querySelector(`script[src="${f}"]`))return y();const e=document.createElement('script');e.src=f;e.onload=y;e.onerror=n;document.head.append(e)});
async function picture(k,n){toast('正在画');try{await load('logo.js?v=7fe9c492');await load('poster.js?v=6e5cd615');const tr=k==='route',c=await (tr?posterRoute(n):k==='year'?posterYear():posterBrief(n)),name=tr?`2027${PATHS.find(p=>p.k===n).n}比赛路线.png`:k==='year'?`2027比赛规划-${st.g}年级.png`:`${n}月赛事简报.png`,u=c.toDataURL('image/png');
 dlg.className='pic';dlg.innerHTML=`<div class="dg"><button class="x" data-x aria-label="关闭">×</button><h2 id="dt">图片好了</h2><p>手机上长按保存，电脑上点下载。</p><p class="acts"><a class="btn" download="${name}" href="${u}">下载图片</a></p><img alt="${name.replace('.png','')}" src="${u}"></div>`;dlg.showModal();dlg.scrollTop=0;$('#toast').classList.remove('on')}catch(e){console.error(e);toast('没画成，请刷新页面再试')}}
const save=()=>{try{localStorage.tides2=JSON.stringify(st)}catch{}};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
async function copy(t,ok){try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const y=document.execCommand('copy');a.remove();if(!y)return toast('没复制成功，请长按选中再复制')}toast(ok)}

function go(){const h=location.hash.slice(1)||'home',[p,x]=h.split('/'),r=/^g(\d+)-(all|math|cs)(-up|-top|-ok)?(?:~([\dbc]+))?$/.exec(p),mm=/^m(\d+)$/.exec(p),n=Math.min(12,Math.max(1,+x||cm));
 if(r&&+r[1]>=1&&+r[1]<=12){st={...st,g:+r[1],d:r[2],n:r[3]?1:0,e:r[3]==='-ok'?1:0,t:r[3]==='-top'?1:0,m:0};const w={};for(const y of (r[4]||'').matchAll(/(\d+)([bc])/g))if(+y[1]<13)w[+y[1]]=y[2]==='b'?1:2;st.w={...st.w,[wk()]:w};save()}
 if(dlg.open)dlg.close();
 const pg={all:list,plan,family,exam,...(SHOW_COURSE?{course}:{}),brief:()=>briefing(n)}[p],cur=pg?p:r||mm||p==='route'?'route':'home';
 document.body.dataset.p=cur;pg?pg():cur==='home'?home():route(mm?+mm[1]:st.m||cm);
 $('#nav').innerHTML=TABS.map(([k,t])=>`<a href="#${k}" ${k===cur?'aria-current="page"':''}>${t}</a>`).join('');document.querySelectorAll('footer nav a').forEach(a=>a.hash==='#'+cur?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)}
addEventListener('hashchange',go);
addEventListener('click',e=>{if(e.target===dlg)return dlg.close();const t=e.target.closest('button,[data-x]');if(!t)return;const D=t.dataset,has=k=>k in D;
 if(has('o'))return answer(t);if(has('c')){dlg.className='';return detail(D.c)}if(has('href'))return open(D.href,'_blank','noopener');if(has('x'))return dlg.close();
 if(has('pick'))return pickPath(D.pick);if(has('go27'))return $('.ans6').scrollIntoView({behavior:calm()?'auto':'smooth'});
 if(has('tb')){const z=t.closest('.tb10');z.querySelectorAll('[data-tb]').forEach(b=>b.setAttribute('aria-pressed',b===t));z.querySelectorAll('.pn10').forEach((p,i)=>p.hidden=i!==+D.tb);return}
 if(has('more')){e.target.closest('.w').classList.add('open');return}
 if(has('gopath')){const p=openPath(D.gopath);window.PICKED=1;if(dlg.open)dlg.close();if(location.hash&&location.hash!=='#home')history.pushState(null,'','#home');return go()}
 if(has('totree')){swapTree(D.totree);return $(`[data-totree=${TREE}]`).focus({preventScroll:true})}
 if(has('gr')){st.g=st.g===+D.gr?0:+D.gr;if(st.g<10)st.t=0;return refresh9(`[data-gr="${D.gr}"]`)}
 if(has('ex')){setLv(+D.ex);return refresh9(`[data-ex="${D.ex}"]`)}
 if(has('gr2')){st.g=+D.gr2;if(st.g<10)st.t=0;save();route(MM);return $(`[data-gr2="${st.g}"]`).focus({preventScroll:true})}
 if(has('v9')){F.v=D.v9;return lines()}if(has('csv'))return csv();if(has('alln')){ALLN=1;return lines()}if(has('gp')){PG=+D.gp;const y=!!t.closest('.al27');plan();if(y)scrollTo({top:0,behavior:calm()?'auto':'smooth'});return $(`.gr9 [data-gp="${PG}"]`).focus({preventScroll:true})}if(has('ct')){dlg.className='ctd';dlg.innerHTML=`<div class="dg"><button class="x" data-x aria-label="关闭">×</button><h2 id="dt" class="sr">联系我们</h2><img src="img/qr-johnny-card.png" width="900" height="1200" alt="和 Johnny 聊聊，Johnny 的微信二维码"><p class="tip29"><span class="pc29">打开手机微信扫一扫。</span><span class="ph29">在微信里长按二维码就能加。在别的浏览器里，先存下图片，再用微信扫一扫从相册选。</span></p></div>`;if(!dlg.open)dlg.showModal();return}if(has('all27')){t.closest('.al27').classList.add('open');return}if(has('pc')){PC=+D.pc;plan();return $(`[data-pc="${PC}"]`).focus({preventScroll:true})}
 if(has('d')||has('t')||has('lvl')){const k=has('d')?'d':has('t')?'t':'lvl';if(k==='lvl')setLv(+D.lvl);else st[k]=k==='d'?D.d:+D.t;save();route(MM);return $(`.tg9 [data-${k}="${D[k]}"]`).focus({preventScroll:true})}
 if(has('w')){const w={...wm()};if(+D.w)w[MM]=+D.w;else delete w[MM];st.w={...st.w,[wk()]:w};save();showMonth(MM);allYear();$(`.ms9 [data-m="${MM}"] small`).textContent=nameAt(MM)||'歇一歇';{const e=$(`.ms9 [data-m="${MM}"] em`);if(e&&nameAt(MM))e.textContent=act(MM)}return $('#mo9 .btn').focus({preventScroll:true})}
 if(has('m'))return showMonth(+D.m);
 if(has('j6'))return $('#y'+D.j6).scrollIntoView({behavior:calm()?'auto':'smooth',block:'start'});
 if(has('pl9')){PL=D.pl9;plan();return $(`[data-pl9="${PL}"]`).focus({preventScroll:true})}if(has('so')){SO=SO[0]===D.so?[D.so,-SO[1]]:[D.so,1];lines();return $(`[data-so=${D.so}]`).focus({preventScroll:true})}
 if(has('jar'))return jar(D.jar);if(has('jans')){dlg.querySelector('.ja6').hidden=false;return t.remove()}if(has('step'))return stepQ(+D.step,t);
 if(has('nq')){const z=t.closest('.qz'),x=document.createElement('div');x.innerHTML=quiz(D.nq);const q=x.firstChild;z.replaceWith(q);play(q,[{opacity:0,transform:'translateX(24px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});return q.querySelector('.qo button').focus({preventScroll:true})}
 if(has('beg')){F={...F,...NIL,o:1};location.hash='all';return}
 if(has('d6')){st.d=D.d6;return refresh9(`[data-d6="${D.d6}"]`)}
 if(has('kall')){F={...F,...NIL,d:D.kall};location.hash='all';return}
 if(has('f')){F[D.f]=String(F[D.f])===D.v?(D.f==='o'?0:''):D.f==='o'?+D.v:D.v;return lines()}
 if(has('x')){if(D.x==='all')F=clean();else F[D.x]=D.x==='o'||D.x==='m'?0:'';$('#q').value=F.q;lines();return ($('.ch8 button')||$('.pan button'))?.focus({preventScroll:true})}
 if(has('fm')){F.m=F.m===+D.fm?0:+D.fm;return lines()}
 if(has('flip')){const li=t.closest('li'),on=li.classList.toggle('on'),[a,b]=li.children;a.inert=on;b.inert=!on;return(on?b:a).querySelector('.btn').focus({preventScroll:true})}
 if(has('ans')){const b=t.closest('.bk');b.querySelector('.an').hidden=false;t.remove();return b.querySelector('.btn').focus({preventScroll:true})}
 if(has('pic'))return picture(D.pic,D.rk||+D.n);if(has('ics'))return ics();if(has('copy'))return copy(brief(+D.copy),'简报已复制');
 if(has('share'))return copy(location.href.split('#')[0]+`#g${st.g}-${st.d}${topG()?'-top':['','-ok','-up'][LVN()]}${Object.keys(wm()).length?'~'+Object.entries(wm()).map(([m,k])=>m+' bc'[k]).join(''):''}`,'链接已复制，打开就是这份安排')});
addEventListener('change',e=>{const D=e.target.dataset;if('gxk' in D)return siftCo(e.target.checked?1:0);if('sl' in D){F[D.sl]=e.target.value;return lines()}if('ck' in D){F[D.ck]=e.target.checked?1:'';return lines()}});
addEventListener('input',e=>{const k={q:'q'}[e.target.id];if(!k)return;F[k]=e.target.value;lines()});
$('#chk').textContent=fmt(CHECKED);go();
