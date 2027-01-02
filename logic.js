/* 选赛事、排日期、写简报。网页和检查脚本共用。 */
(()=>{
const C=window.CONTESTS,L=window.LEARN,all=window.ALL=new Map([...C,...L].map(c=>[c.id,c]));
const bandOf=window.bandOf=(g,top)=>g<=5?'A':g<=7?'B':g<=9?'C':top&&g>=11?'E':'D';
/* 不能直接报名的：要先晋级、受邀或入选。不进推荐，单独列出来 */
const GATE=window.GATE={aime:'AMC10 或 AMC12 过了分数线才能参加',usamo:'AIME 成绩够高才会受邀',cmoca:'COMC 考得好才会受邀，限加拿大籍或在加拿大长住、读书的学生',noip:'要有 CSP-S 成绩',noi:'进省队才能参加',cmocn:'进省队才能参加',imo:'进国家队才能参加',ioi:'进国家队才能参加',ioai:'进国家队才能参加',robocup:'先过地区选拔才能参加'};
/* 上半年的场次只给去年晋级或已经报名的人，新报名要等秋冬 */
const LATE=window.LATE={acsl:['ACSL 后三轮','上一年 12 月过了资格轮才能报'],bmo:['BMO 第二轮','上一年第一轮获奖才能报'],pumac:0};
const canGo=window.canGo=(id,m)=>!!all.get(id).s&&!GATE[id]&&!(id in LATE&&m<9);
/* 9 月升一个年级 */
/* beg＝入门：不分年级段，都走 ROUTE.S */
window.pick=(grade,dir,m,top,beg)=>{const g=m>=9?grade+1:grade;if(g>12)return{g,grad:1,items:[]};
 const band=beg==='K'?'K':beg?'S':bandOf(g,top),items=[];let lead=0;
 for(const [id,txt,only] of window.ROUTE[band][m]){const c=all.get(id);
  if(only&&(g<only[0]||g>only[1])||g<c.g[0]||g>c.g[1])continue;
  if(dir!=='all'&&c.line!=='both'&&c.line!==dir)continue;
  /* lead＝原路线这个月排第一的；是比赛才算推荐 */
  lead||=id;if(!canGo(id,m))continue;
  items.push({c,txt});if(items.length===3)break}
 return{g,band,items,lead}};
/* 家长把可选的换上帆：w 是 {月: 第几件}，把那件挪到最前 */
window.swapped=(items,k)=>k&&items[k]?[items[k],...items.filter((_,i)=>i!==k)]:items;
/* 离某天还有几天；只写到月的日期不算 */
window.left=(d,now)=>d&&d.length>7?Math.round((Date.parse(d)-Date.parse(now))/864e5):null;
const wd='日一二三四五六';
window.fmt=(d,w)=>{if(!d)return'';const [y,m,day]=d.split('-').map(Number);const yy=y===2027?'':y+' 年 ';return day?`${yy}${m} 月 ${day} 日${w?`（周${wd[new Date(Date.UTC(y,m-1,day)).getUTCDay()]}）`:''}`:`${yy}${m} 月`};
window.short=d=>{const [y,m,day]=d.split('-').map(Number);return (y===2027?'':y+'.')+(day?`${m}.${day}`:`${m} 月`)};
window.ST={ok:'已公布',plan:'暂定',est:'按往年推算'};
const inM=(d,m)=>d&&d.startsWith('2027-'+String(m).padStart(2,'0'));
/* 路线文字提到报名或比赛、而那场日期还没公布时，补上“预计”或“暂定” */
window.say=(c,t,m)=>{if(!c.s||!/报名|比赛|轮|联赛|预赛|赛后|提交|考一次|团队赛/.test(t))return t;const k=/(\d+) 月/.exec(t),h=c.s.filter(s=>[m,k&&+k[1]].some(q=>q&&(inM(s[1],q)||inM(s[2],q)))).map(s=>s[3]);return t+(h.includes('est')?'（预计）':h.includes('plan')?'（暂定）':'')};
const used=new Set(Object.values(window.ROUTE).flatMap(o=>Object.values(o).flat().map(r=>r[0])));
window.month=m=>{const due=[],on=[];for(const c of C)for(const s of c.s){if(inM(s[1],m))due.push({c,s,d:s[1],pick:used.has(c.id)});if(inM(s[2],m))on.push({c,s,d:s[2],pick:used.has(c.id)})}
 const o=(a,b)=>(a.d.length>7?a.d:a.d+'-99').localeCompare(b.d.length>7?b.d:b.d+'-99');return{due:due.sort(o),on:on.sort(o)}};
const seg=[['1–3 年级',2,0],['4–5 年级',5,0],['6–7 年级',6,0],['8–9 年级',8,0],['10–12 年级',11,0]];
/* 简报直接按当月所在年级说话，不做升级换算 */
window.focus=m=>[['第一次参加',window.pick(5,'all',m,0,1).items],...seg.map(([n,g])=>{const it=window.pick(m>=9?g-1:g,'all',m,0).items;return[n,it]})];
window.brief=m=>{const {due,on}=window.month(m),gx=window.GONGXUE[m-1],nx=m<12?window.month(m+1).due.filter(x=>x.pick).slice(0,4):[];
 const ln=x=>`${window.short(x.d)}　${x.c.name}${x.c.s.length>1&&!/年场$/.test(x.s[0])?`（${x.s[0]}）`:''}${x.s[5]?`　${x.s[4]}`:''}${x.s[3]==='est'?`　预计，${x.s[4]||'日期没公布'}`:x.s[3]==='plan'?'　暂定':''}`;
 const P=a=>a.filter(x=>x.pick).map(ln).join('\n')||'这个月没有';
 return `泛编程｜${m} 月赛事简报\n\n${window.LEAD[m]}\n\n【先看哪一场】\n${window.focus(m).filter(([,it])=>it.length).map(([n,it])=>`${n}：${it[0].c.name}${it[0].c.s&&window.isOf?`（${window.isOf(it[0].c)}）`:''}。${window.say(it[0].c,it[0].txt,m)}。`).join('\n')||'这个月没有要准备的比赛'}\n\n【这个月截止报名】\n${P(due)}\n\n【这个月比赛】\n${P(on)}\n\n【亲子共学】\n${gx[1]}\n时间：${window.fmt(gx[2],1)}${gx[3]==='ok'?'':'，暂定'}\n${gx[5]}${nx.length?`\n\n【下个月要报名】\n${nx.map(ln).join('\n')}`:''}\n\n日期核对于 ${window.CHECKED.replaceAll('-','.')}，报名前请再看一眼主办方通知。`};
})();
