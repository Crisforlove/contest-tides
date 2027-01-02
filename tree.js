/* 路线和五级台阶。数学按 7 个国家和地区，计算机按 12 个职业；计算机的前三级（逻辑、原理、编程）是共用的。
   改路线只改 PATHS。stops：[赛事, 建议几年级, 1＝旁枝, 指定月份]；没有赛事对象的活动写成 [{t,n,src,m,lv}, 年级, 1]。月份从 data.js 读 */
(()=>{
window.FIRST={math:['kangaroo','cml','mathleague','zijing'],cs:['bebras','cat','ilo','acsl']};
/* 入门：没考过也能直接报的，每月推荐的入门路线从这里挑 */
window.BEG=new Set([...FIRST.math,...FIRST.cs,'amcau','seamo','sasmo']);
window.PATHS=[
{k:'us',tree:'math',n:'美国',say:'AMC8、AMC10、AMC12 可以直接报。AMC10 或 AMC12 过线才能考 AIME，AIME 考得好才有 USAMO。第一站的袋鼠数学是国际比赛，用来起步。',stops:[['kangaroo',2],['cml',4],['mathleague',5,1],['amc8',6],['bmmt',8,1],['amc10',9],['aime',9],['amc12',11],['usamo',11]]},
{k:'uk',tree:'math',n:'英国',say:'初、中、高三级，每级考完都有一场写过程的进阶轮。',stops:[['kangaroo',3],['jmc',6],['jmo',7],['imc',9],['ukmtoly',9],['smc',11],['bmo',11]],gap:'英国主办方没有难度 1 的比赛，用袋鼠开头。'},
{k:'ca',tree:'math',n:'加拿大',say:'滑铁卢大学和加拿大数学会各办一套，可以合在一起走。滑铁卢的要由学校报名。',stops:[['kangaroo',3],['gauss',7],['cjmc',8],['clmc',9],['pcf',9],['fgh',10,1],['comc',11],['cmoca',11],['euclid',11]],gap:'加拿大主办方没有难度 1、2 的比赛，用袋鼠开头。'},
{k:'au',tree:'math',n:'澳大利亚',say:'前面很宽松，后面直接跳到要写推理的 AIMO。',stops:[['kangaroo',2],['amcau',4],['aimoau',9],['amo',11]],gap:'这条线没有难度 3 的比赛，可以用美国的 AMC8 补上。'},
{k:'sg',tree:'math',n:'新加坡',say:'小学选择多，中学以后只剩一场分量重的 SMO，面向在新加坡上学的学生。',stops:[['kangaroo',2],['sasmo',4],['seamo',5],['simoc',5,1],['smo',9]],gap:'难度 4 没有新加坡的比赛，可以用美国的 AMC10 补上。'},
{k:'cn',tree:'math',n:'中国内地',say:'走国内学籍的路线，高中联赛是分水岭。',stops:[['kangaroo',2],['xiwang',4],['huashu',6],['chsml',11,0,9],['cmocn',11],['imo',11]],gap:'难度 4 没有固定的全国比赛，可以用美国的 AMC10 补上。'},
{k:'hk',tree:'math',n:'中国香港',say:'小学多轮次，中学走港队选拔，选拔只收香港学籍。',stops:[['zijing',3],['huaxia',4],['gangao',5],['imohkc',10],['imo',11]],gap:'难度 3、4 没有固定的香港比赛，可以用 AMC8、AMC10 补上。'},
{k:'ceo',n:'创业 CEO',say:'把身边的问题做成别人愿意用的东西。',stops:[['hackem',9],['diamond',10],['advx',10],['pennapps',11]]},
{k:'art',n:'AI 艺术家',say:'用 AI 画画、做视频、讲故事。',stops:[['aiart',6],['waicy',7],['aigchk',9]]},
{k:'ds',n:'数据科学家',say:'从数据里找规律，数学要扎实。',stops:[['whartonds',10],['noai',10],['kaggle',11],['usaaio',11,1],['ioai',11]]},
{k:'pm',n:'产品经理',say:'想清楚别人要什么，再做出来。',stops:[['technovation',7],['ssc',10],['castic',11]]},
{k:'sec',n:'网络攻防专家',say:'找漏洞、补漏洞，先会守再会攻。',stops:[['picoctf',8],['cyberpat',9],['ncl',11]]},
{k:'algo',n:'算法研究员',say:'写程序解难题，和数学最近的一个方向。NOIP 那条线走国内学籍，要先考 CSP-S。',stops:[['usaco',8],['csp',9,1],['noip',10],['noi',10],['ioi',11]]},
{k:'quant',n:'量化精算师',say:'用数学和程序看金融，数学成绩最要紧。',stops:[['whartoninvest',10],['trading',11]]},
{k:'game',n:'游戏创作者',say:'写程序，也要会讲故事、懂好玩。',stops:[['gamegala',7],['roblox',8],['battlecode',10],[{t:'卡内基梅隆游戏学院',n:'夏校，六周做一个游戏，要满 16 岁',src:'https://www.cmu.edu/pre-college/academic-programs/game-academy.html',m:6,lv:5},11]]},
{k:'ux',n:'交互设计师',say:'让东西好看，更要好用。',stops:[['sgadesign',7],['apai',8],['swiftcn',9]]},
{k:'bio',n:'基因分析师',say:'用程序读懂生物数据。',stops:[[{t:'RNA 研究所生物信息夏令营',n:'线上四周，高中生可报',src:'https://www.albany.edu/rna/2027-high-school-bioinformatics-summer-camp',m:7,lv:4},10],[{t:'卡内基梅隆计算生物学夏校',n:'四周实验加编程，要满 16 岁',src:'https://www.cmu.edu/pre-college/academic-programs/computational-biology.html',m:6,lv:4},11],['igem',12]]},
{k:'hw',n:'智能硬件极客',say:'让机器人和小设备自己动起来。',stops:[['fll',7],['vex',7],['icc',8],['aichuang',8],['wro',9],['robocup',10]]},
{k:'chain',n:'区块链工程师',say:'密码学加编程，中学生能报的比赛不多。',stops:[['scodex',10],['ibcol',11]],gap:'这个方向好几场比赛要求成年，这里只列中学生能报的。'},
].map(p=>({tree:'cs',...p}));
/* 计算机方向共用的前三层 */
const TIER=[['bebras','cat'],['acsl','ilo','lingo','turing','wpf'],['ukcc','gesp','calico','ccc','csp']];
const TN=['逻辑','原理','编程'],TS=['不写代码，先看孩子喜不喜欢。挑一场就行。','弄懂计算机怎么表示、怎么推理，还是不写代码。','学一门语言，把想法写出来，为后面的方向打底。'];
const TP=TIER.map((t,i)=>({k:'t'+(i+1),tree:'cs',tier:i+1,n:TN[i],say:TS[i],stops:t.map(id=>[id])}));
window.inTier=id=>{const i=TIER.findIndex(t=>t.includes(id));return i<0?null:TP[i]};
const find=k=>PATHS.find(p=>p.k===k)||TP.find(p=>p.k===k);
const BASE=[['bebras',3],['acsl',5],['ukcc',6]];
const mon=d=>+d.slice(5,7);
/* 这一站在几月：取比赛日；只有截止日的取截止日 */
const when=c=>{const a=c.s.filter(s=>GATE[c.id]||!s[5]),s=a.find(s=>s[2]&&s[0]!=='团体赛')||a[0];return s?mon(s[2]||s[1]):0};
window.stopsOf=p=>[...(p.tree==='cs'&&!p.tier?BASE:[]),...p.stops].map(([x,g,side,m0])=>{if(typeof x!=='string')return{act:x,zh:x.t,nm:'',g,m:x.m,lv:x.lv,side};const c=ALL.get(x);return{id:x,c,zh:zhOf(c),nm:c.name,g,m:m0||when(c),lv:lvOf(c),side,gx:!!inCo(x)}});
window.inCo=id=>GONGXUE.find(g=>g[4].includes(id));
/* 只在备选里出现的 */
const bakOf=S=>{for(const g of GONGXUE)for(const [k] of g[7]||[])if(S.some(s=>s.id===k)&&!gone(g[2]))return[g,k]};
/* 一场比赛在哪些路线上，前后是哪一场 */
window.routesOf=id=>PATHS.flatMap(p=>{const a=stopsOf(p).filter(s=>s.id),i=a.findIndex(s=>s.id===id);if(i<0||p.tree==='cs'&&!p.stops.some(s=>s[0]===id))return[];const main=(k,d)=>{for(k+=d;a[k];k+=d)if(!a[k].side)return a[k].id};return[{k:p.k,n:p.n,prev:main(i,-1),next:main(i,1)}]});
/* 12 个方向的小图标，24 格线稿 */
const IC={ceo:'M12 3c4 3 5 7 4 12H8C7 10 8 6 12 3ZM8 12l-3 4v3l3-2M16 12l3 4v3l-3-2M10.500 18v3M13.500 18v3M12 8.500v.1',art:'M12 3a9 9 0 1 0 0 18c2 0 2-2 1-3-1-2 0-3 2-3h3c2 0 3-1 3-3 0-5-4-9-9-9ZM7.500 11v.1M11 7.500v.1M16 9v.1',ds:'M4 20V4M4 20h16M8 16v-4M12 16V7M16 16v-7',pm:'M5 4h14v16H5ZM9 9h6M9 13h6M9 17h3',sec:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6ZM9 12l2 2 4-4',algo:'M12 4v4M12 8l-6 5M12 8l6 5M6 13v4M18 13v4M4 17h4v3H4ZM16 17h4v3h-4ZM10 3h4v3h-4Z',quant:'M4 18l5-6 4 3 7-9M15 6h5v5',game:'M7 8h10c3 0 5 9 3 10-2 1-3-3-5-3H9c-2 0-3 4-5 3C2 17 4 8 7 8ZM8 10v3M6.500 11.500h3M16 11.500v.1',ux:'M5 3l6 16 2-7 7-2ZM14 14l5 5',bio:'M8 3c0 6 8 6 8 12v6M16 3c0 6-8 6-8 12v6M9 6h6M9 18h6M10.500 12h3',hw:'M7 7h10v10H7ZM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',chain:'M10 14l4-4M9 9l2-2c3-3 8 2 5 5l-2 2M15 15l-2 2c-3 3-8-2-5-5l2-2'};
window.markOf=p=>p.tree==='math'?`<img src="img/flags/${{uk:'gb'}[p.k]||p.k}.svg" alt="" width="64" height="64">`:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[p.k]}" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/* 现在看的是哪个国家、哪个职业 */
const SEL={math:'us',cs:'algo'};let CO=0;window.TREE='math';
/* 一场比赛长在哪棵树上 */
window.treeOf=c=>inTier(c.id)||c.line==='cs'?'cs':'math';
/* 从这个孩子现在的年级往后走：先报的那场，加上路线上还没到的站；每站写真实年份。过去的站只提一句 */
window.journey=p=>{const S=stopsOf(p),g=GRADE(),T=NOWD(),y0=T[1]>=9?T[0]:T[0]-1,own=g?ANSOF(p.tree):null;
 const yr=s=>s.m?(s.m>=9?y0:y0+1)+s.g-SCHOOLG():0,R=S.map(s=>({...s,y:g?yr(s):0})),later=s=>!g||(s.m?s.y*12+s.m>T[0]*12+T[1]:s.g>=g);
 /* 已经错过的：同年级的，或者离现在最近的一站，只要下一次还报得上，又排在后面一站之前，就顺延到下一次 */
 const miss=R.filter(s=>g&&s.c&&s.m&&!later(s)&&s.id!==own?.c.id),last=miss.filter(s=>!s.side&&!GATE[s.id]).pop(),ahead=Math.min(...R.filter(s=>later(s)&&!s.side&&!GATE[s.id]).map(s=>s.g),99);
 for(const s of miss)if(s.g===g||s===last){const y=s.m>T[1]?T[0]:T[0]+1,k=SCHOOLG()+(s.m>=9?y:y-1)-y0;if(k<=s.c.g[1]&&(s.g===g||k<=ahead)){s.y=y;s.g=k}}
 /* 第一次参加的：要先过线的比赛，不能排在过线那场之前。往后推一年，推不动就不列 */
 if(g&&NEWBIE()){const at=s=>s.y*12+s.m,f=Math.min(...R.filter(s=>later(s)&&!s.side&&!GATE[s.id]&&s.m).map(at),9e9);for(const s of R)if(GATE[s.id]&&s.m&&later(s)&&at(s)<f){if(f<9e9&&s.g+1<=12){s.y++;s.g++}else s.no=1}}
 /* 不走回头路：比现在这场明显简单的，不再排到后面；国家队那几场，前一场不在路线上就不列 */
 const lv0=own?lvOf(own.c):0,low=s=>own&&s.id!==own.c.id&&!GATE[s.id]&&later(s)&&(p.tree==='cs'?s.lv<lv0:s.lv<=lv0-2),hasP=s=>!TEAM.includes(s.id)||AFTER[s.id].some(k=>R.some(x=>x.id===k&&!x.no&&(later(x)||own?.c.id===k)));
 const next=R.filter(s=>!s.no&&!low(s)&&hasP(s)&&later(s)&&!(own&&s.id===own.c.id)).sort((a,b)=>a.y*12+a.m-b.y*12-b.m||0),past=R.filter(s=>(!later(s)||low(s))&&!(own&&s.id===own.c.id));
 const now=own&&{id:own.c.id,c:own.c,zh:zhOf(own.c),nm:own.c.name,lv:lvOf(own.c),gx:!!inCo(own.c.id),now:1,ans:own};
 const main=next.filter(s=>!s.side),opt=next.filter(s=>s.side);if(main[0])main[0].tag='接着';if(main.length>1)main[main.length-1].tag='目标';
 return{L:[...(now?[now]:[]),...main],past,opt}};
/* ── 一条路从上往下走：一个年级一站。难度五级放在旁边当说明 */
const GATED=s=>s.c&&GATE[s.id];
/* 国家分的是主办方，不是留学去向：每条路线都列出这个年级能混着考的别国比赛 */
const MIXP=['amcau','jmc','imc','smc','amc8','amc10','amc12','seamo','kangaroo'];
const MIN27={imc:8,smc:10,amc8:5,amc10:8,amc12:10,jmc:5};
const mixOf=(p,has)=>{const g=GRADE()||6,lo=CHAL()?3:1,hi=CHAL()?5:g<6?2:3;return MIXP.map(k=>ALL.get(k)).filter(c=>g>=(MIN27[c.id]||1)&&(!GRADE()||mySess(c).length)&&!p.stops.some(x=>x[0]===c.id)&&!has.includes(c.id)&&!(c.id==='imc'&&has.includes('amc8')&&g===8)&&g>=c.g[0]&&g<=c.g[1]&&lvOf(c)>=lo&&lvOf(c)<=hi).slice(0,3)};
/* 没说想挑战的，难度 4、5 都算可选 */
const extra=s=>!s.now&&s.lv>=4&&!CHAL();
/* 这一站是为了什么 */
const PURP={kangaroo:'第一场，看图做推理，先看喜不喜欢。',cml:'贴近课内，看看学得牢不牢。',mathleague:'和三个同学组队考。',amc8:'第一次要认真准备的比赛，得补计数和数论。',bmmt:'组队做难一点的题。',amc10:'美国路线最关键的一场，过线才能考 AIME。',aime:'接在 AMC 后面的第二轮。',amc12:'高中的主场，成绩可以写进申请。',usamo:'美国路线的最后一场，要写完整证明。',jmc:'英国的第一级，时间宽松。',jmo:'开始学写解题过程。',imc:'英国的第二级，后 10 题答错要扣分。',ukmtoly:'六道大题，练写证明。',smc:'英国的第三级，高中的主场。',bmo:'全是证明题。',zijing:'填空题，一个年级一套。',amcau:'前面宽松，后几题要多想一步。',bebras:'一题一个小故事，不写代码。',cat:'不写代码，练按步骤想问题。',acsl:'学二进制和逻辑，弄懂计算机怎么想。',ukcc:'拖模块闯关，开始碰编程。',usaco:'自己写程序解题，从铜级往上考。'};
/* 两科各有样子：数学是方格纸加尺子，计算机是程序窗口。全站只在分科的地方用 */
window.SICO={math:'<svg class="si" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 42V8L40 42Z" fill="#fff" stroke="#0A1F3D" stroke-width="3" stroke-linejoin="round"/><path d="M14 34V26L22 34Z" fill="#F56202"/><path d="M6 16h4M6 24h4M6 32h4" stroke="#0A1F3D" stroke-width="2.4"/><circle cx="35" cy="14" r="8" fill="#F56202" stroke="#0A1F3D" stroke-width="3"/></svg>',
cs:'<svg class="si" viewBox="0 0 48 48" aria-hidden="true"><path d="M4 8H44V41H4Z" fill="#fff" stroke="#0A1F3D" stroke-width="3" stroke-linejoin="round"/><path d="M4 8H44V17H4Z" fill="#0A1F3D"/><path d="M9 12.5h3M15 12.5h3" stroke="#FFE371" stroke-width="3"/><path d="M12 23l6 6-6 6" fill="none" stroke="#1259AF" stroke-width="4"/><path d="M23 35h12" stroke="#F56202" stroke-width="4"/></svg>',
all:'<svg class="si" viewBox="0 0 48 48" aria-hidden="true"><path d="M4 30V6L28 30Z" fill="#FFE371" stroke="#0A1F3D" stroke-width="3" stroke-linejoin="round"/><path d="M20 20H45V43H20Z" fill="#43A4E8" stroke="#0A1F3D" stroke-width="3" stroke-linejoin="round"/><path d="M20 20H45V27H20Z" fill="#0A1F3D"/></svg>'};
window.SUBJ=(k,a,on,sub)=>`<span class="sj ${sub?'big':''}" role="group" aria-label="想看什么">${a.map(([v,n,t])=>`<button class="sj-${v}" data-${k}="${v}" aria-pressed="${on===v}">${SICO[v]}<span><b>${n}</b>${t?`<small>${t}</small>`:''}</span></button>`).join('')}</span>`;
window.wayHTML=()=>{const k=TREE,M=k==='math',g=GRADE();return`<section class="way" id="way" data-tree="${k}"><div class="w"><div class="hd10"><h2>${g?'往后几年怎么走':'从小学到高中怎么走'}</h2><div class="wh"><label class="gk"><input type="checkbox" data-gxk ${CO?'checked':''}><span>标出有亲子共学的</span></label></div></div>
 ${SUBJ('totree',[['math','数学','从看图推理，到写完整证明'],['cs','计算机','从不写代码，到自己写程序']],k,1)}
 <p class="pq10">${M?'<b>想先看哪里主办的比赛？</b>按主办国家分，和以后去哪读书没有关系，多数可以混着考。没想好就看美国的。':'孩子以后想做什么？没想好也没关系，前几站都一样。'}</p>
 <div class="pk5 ${k}" role="group" aria-label="${M?'哪里主办的比赛':'以后想做什么'}">${PATHS.filter(p=>p.tree===k).map(p=>`<button data-pick="${p.k}" data-p="${p.k}">${faceOf(p)}<b>${M?markOf(p):''}${p.n}</b></button>`).join('')}</div>
 <div class="wy" aria-live="polite"></div></div></section>`};
/* 一个年级一站，一站只有一场主赛：同年级有两场的留难的那场，另一场写成“也可以考”；要晋级的跟在前一站后面 */
/* 考得好才有的下一场，跟在哪一场后面 */
const AFTER={aime:['amc10','amc12'],usamo:['amc12','amc10'],jmo:['jmc'],ukmtoly:['imc'],bmo:['smc'],cmoca:['comc'],cmocn:['chsml'],imo:['chsml','imohkc'],noi:['noip'],ioi:['noip'],ioai:['noai']};
const TEAM=['noi','ioi','imo','ioai','cmocn'];
window.stations=p=>{const g=GRADE(),J=journey(p),O=[],ord=s=>s.now?-1:((s.m||9)+3)%12,at=s=>({...s,up:[],also:[]});
 const U=[],L=J.L.map(s=>s.now?{...s,g}:s).sort((a,b)=>a.g-b.g||ord(a)-ord(b));
 for(const s of L){const z=O[O.length-1];if(!s.now&&AFTER[s.id]?.some(k=>L.some(x=>x.id===k))){U.push(s);continue}
  if(z&&!z.now&&z.g===s.g){if(s.lv>=z.lv)O[O.length-1]={...at(s),up:z.up,also:[...z.also,z]};else z.also.push(s)}else O.push(at(s))}
 for(const s of J.opt){const z=O.filter(x=>x.g<=s.g).pop()||O[0];z?z.also.push(s):O.push(at(s))}
 for(const s of U){const z=O.filter(o=>[o,...o.also].some(x=>AFTER[s.id].includes(x.id))&&o.g<=s.g).pop()||O.find(o=>[o,...o.also].some(x=>AFTER[s.id].includes(x.id)));z.up.push(AFTER[s.id].includes(z.id)?s:{...s,by:z.also.find(x=>AFTER[s.id].includes(x.id)).id})}
 return{O,past:J.past}};
const BAR=(l,D)=>`<span class="lb10" title="难度 ${l}，${D[l][0]}"><i>${[1,2,3,4,5].map(x=>`<u ${x<=l?'class="on"':''}></u>`).join('')}</i>难度 ${l}</span>`;
function stair(p){const g=GRADE(),{O:Z,past}=stations(p),O=Z.filter(s=>!extra(s)),HD=Z.filter(extra),M=p.tree==='math',D=M?LEVELS:LEVELS_CS,cn=p.k==='cn',
 when=s=>{if(s.now){const x=s.ans.s;return x?(x[1]&&!gone(x[1])?`${short(x[1])} 截止报名`:`${short(x[2]||x[1])} 比赛`):''}return s.m?`每年 ${s.m} 月`:''},
 nm=s=>s.id?nick(s.id):s.zh,bt=(s,x)=>s.id?`<button data-c="${s.id}">${x}</button>`:`<a href="${s.act.src}" target="_blank" rel="noopener">${x}</a>`,
 ex=(t,a,z,up)=>a.length?`<p class="x10"><span>${t}</span>${a.map(s=>bt(s,nm(s)+(!up&&s.g>z.g?`（${s.g} 年级）`:''))).join('')}</p>`:'';
 /* USAMO 隔着一场 AIME，还限国籍和居住地，单独说清楚 */
 const ups=(a,z)=>{const u=a.filter(s=>s.id==='usamo'),r=a.filter(s=>s.id!=='usamo');return ex('考得好，接着考',r,z,1)+ex('先过 AIME，考得好才有（限国籍和居住地）',u,z,1)},off=s=>s.now&&M&&!p.stops.some(x=>x[0]===s.id);
 return`<div class="sy sy22 ${M?'':'cs'}" style="--bg:${(M?LAND:JOB)[p.k][0]}">${faceOf(p)}<p><b>${M?p.n+'主办的比赛':p.n}</b>${p.say}</p></div><ol class="rt10 ${O.length>6?'two':''} ${HD.length&&M?O.length===1?'one28':'end28':''}" style="--n:${O.length>6?Math.ceil((O.length+1)/2):O.length}">${O.map(s=>`<li class="${s.now?'on':''}" data-gx="${+[s,...s.up,...s.also].some(x=>x.gx)}"><div class="fl10"><b class="num">${s.g}</b><span>年级${s.now?'<em>现在</em>':''}</span></div><div class="st10"><h3>${bt(s,nm(s))}</h3><p class="wn10">${when(s)}</p><p>${off(s)?`这场不是${p.n}主办的，可以混着考。`:s.now&&s.id==='kangaroo'&&(g>8||!FRESH())?(g>8?'高年级有单独的卷子，不是小学题。':'按年级分六级出卷，轻松保持手感。'):s.id?PURP[s.id]||isOf(s.c)+'。':s.nm||s.act.n+'。'}</p><p class="tg10">${BAR(s.lv,D)}${s.gx?'<em class="gx21">有亲子共学</em>':''}</p>${GATED(s)?`<p class="x10"><span>${GATE[s.id]}</span></p>`:''}${s.up[0]?.by?'':ups(s.up,s)}${ex('也可以考',s.also,s)}${s.up[0]?.by?ex(`${ALL.get(s.up[0].by).name} 考得好，接着考`,s.up,s,1):''}</div></li>`).join('')}<li class="end10"><div class="fl10"><i></i></div><div class="st10"><h3>${HD.length&&M?'高中不用考难的':cn?'升学':'申请大学'}</h3>${HD.length&&M?'<p>可以接着考袋鼠、澳洲 AMC，也可以停下来，把时间给成绩和项目。</p>':''}</div></li></ol>${HD.length?`<section class="br27"><h3>${M?'想挑战的孩子，再看这几场':p.n+'方向的比赛，会编程、想挑战再考'}</h3><p>都是可选的。不考这些，一样可以申请大学。</p><ul>${HD.map(s=>`<li><span>${s.g} 年级</span><div><b>${bt(s,nm(s))}</b><small>${[when(s),s.id?isOf(s.c):s.nm||s.act.n].filter(Boolean).join('，')}</small>${GATED(s)?`<small>${GATE[s.id]}</small>`:''}${ups(s.up,s)}${ex('也可以考',s.also,s)}</div>${BAR(s.lv,D)}</li>`).join('')}</ul></section>`:''}
 ${M&&mixOf(p,Z.flatMap(s=>[s,...s.also]).map(s=>s.id)).length?`<p class="mx27"><b>别国的也能一起考</b>${mixOf(p,Z.flatMap(s=>[s,...s.also]).map(s=>s.id)).map(c=>`<button data-c="${c.id}">${nick(c.id)}</button>`).join('')}<span>少数比赛限国籍或学籍，点开就能看到。</span></p>`:''}
 <div class="ft10"><p class="sn">${cn?'国内升学主要看考试，比赛成绩不能当中小学招生的依据。':'比赛只是申请的一部分，学校成绩、文书和项目同样要紧。'}${past.length?'前面没考过的，不用补。':''}${p.gap||''}${g?'':'选了年级，路线会从孩子现在的年级开始。'}</p><p class="lk10">${p.k==='us'||p.k==='uk'?'<a class="tl" href="#plan">看每一年的成长方案</a>':''}<button class="tl" data-pic="route" data-rk="${p.k}">存成图片</button></p></div>
 <section class="lv10"><h3>难度 1 到 5 是什么意思</h3><p>${M?'只看题目有多难，和年级没有关系。':'按学习的先后分，和年级没有关系。'}点一级，试一道那一级的题。</p><ol>${[1,2,3,4,5].map(l=>`<li><button class="bx" data-step="${l}" aria-expanded="false" style="--lf:${D[l][3]};--ik:${D[l][4]}">${pic(BOAT5[l],'60 44','bt22')}<i class="num">${l}</i><b>${D[l][0]}</b><small>${D[l][1]}</small></button></li>`).join('')}</ol></section>`}
const paint=()=>{const e=document.querySelector('.way');if(!e)return;const s=SEL[TREE];e.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===s));e.classList.toggle('co',!!CO);const y=e.querySelector('.wy');y.innerHTML=stair(find(s));y.classList.remove('in');void y.offsetWidth;y.classList.add('in')};
window.paintWay=paint;window.T9={SEL,find};
window.pickPath=k=>{const p=find(k);if(p.tree!==TREE)return false;SEL[p.tree]=k;paint();return true};
/* 前三级是共用的，没有单独的路线 */
window.openPath=k=>{const p=find(k);if(!p.tier)SEL[p.tree]=k;TREE=p.tree;return p};
window.siftCo=v=>{CO=v;document.querySelector('.way')?.classList.toggle('co',!!v)};
})();
