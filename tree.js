/* 两棵比赛树：从左往右越来越难。层数看考过没有，不看几年级。网页、存图和 PPT 共用，改树只改 TREES。 */
(()=>{
window.FIRST={math:['kangaroo','cml','mathleague','zijing'],cs:['bebras','cat','ilo','acsl']};
window.TREES={
math:{t:'数学树',say:'从最低的枝开始，越往外越难。',say2:'从上往下，越来越难。点叶子看详情。',
 trunk:[['第一层，入门','没考过，就从这里开始',FIRST.math],['第二层，再进一步','考过一两场，多为 6–7 年级',['amcau','seamo','sasmo']]],
 cols:[['第三层','和 AMC8 差不多'],['第四层','和 AMC10 差不多'],['第五层','和 AMC12 差不多']],
 rows:[['美国',['amc8','amc10','amc12']],['英国',['jmc','imc','smc']],['加拿大，滑铁卢大学',['gauss','pcf','euclid']],['加拿大，数学会',['cjmc','clmc','comc']],['澳大利亚',['','aimoau','']],['新加坡',['','','smo']],['中国',['huashu','','chsml']],['团体赛，和队友一起考',['bmmt','ctmc','arml pumac smt']]],
 up:['aime','usamo','bmo','cmoca','amo','cmocn','imo']},
cs:{t:'计算机树',say:'先考海狸或 CAT，再选一枝往上。',say2:'先考海狸或 CAT，再选一枝往下看。',
 trunk:[['第一层，入门','没学过编程也能考',['bebras','cat']]],
 cols:[['第二层','考过一两场'],['第三层','考过第二层再来'],['第四层','已经很熟']],
 rows:[['逻辑和原理，主推',['ilo acsl jaio','lingo wpf turing','cipher'],1],['编程，要写程序',['ukcc cos gesp','calico teamscode mbit picoctf ccc csp','usaco noai battlecode']],['机器人，组队上场',['fll','vex wro','']]],
 up:['noip','noi','ioi','ioai','robocup']}};
/* 入门：树上前两层，编程那枝不算 */
window.BEG=new Set([...FIRST.math,...FIRST.cs,...TREES.math.trunk[1][2]]);
/* 同一根枝上的前一场、后一场 */
window.onTree=id=>{for(const k in TREES){const T=TREES[k];for(const [n,r] of T.rows){const s=r.map(x=>x?x.split(' '):[]),i=s.findIndex(x=>x.includes(id));if(i<0)continue;
  return{t:T.t,lv:T.trunk.length+i+1,next:s.slice(i+1).find(x=>x.length)||[],prev:s.slice(0,i).reverse().find(x=>x.length)||T.trunk.at(-1)[2]}}
  const j=T.trunk.findIndex(l=>l[2].includes(id));if(j>=0)return{t:T.t,lv:j+1,next:T.trunk[j+1]?.[2]||T.rows.flatMap(([,r,main])=>k==='math'||main?(r[0]||'').split(' ').filter(Boolean):[]),prev:T.trunk[j-1]?.[2]||[]}}return null};
/* 两组分类可以一起选：个人／团体，兴趣／严肃 */
const S={fo:'',mo:'',co:''};
window.inCo=id=>GONGXUE.find(g=>g[4].includes(id));
const pickBar=()=>`<div class="pkb">${[['fo','怎么考',[['p','个人赛'],['t','团体赛']]],['mo','性质',[['f','兴趣'],['s','严肃']]],['co','亲子共学',[['1','亲子共学']]]].map(([g,n,a])=>`<div role="group" aria-label="${n}">${g==='co'?'':`<em>${n}</em>`}${a.map(([v,t])=>`<button data-tf="${g}" data-v="${v}" class="m-${v}" aria-pressed="${S[g]===v}">${t}</button>`).join('')}</div>`).join('')}<p class="key"><i class="q-f"></i>兴趣<i class="q-fs"></i>都算<i class="q-s"></i>严肃<i class="dbl"></i>团体赛</p><p role="status"></p></div>`;
const fit=c=>(!S.fo||formOf(c).includes(S.fo))&&(!S.mo||moodOf(c).includes(S.mo))&&(!S.co||inCo(c.id));
window.sift=(g,v)=>{if(g)S[g]=S[g]===v?'':v;const e=document.querySelector('.t-math');if(!e)return;e.querySelectorAll('[data-tf]').forEach(b=>b.setAttribute('aria-pressed',S[b.dataset.tf]===b.dataset.v));
 let n=0;e.querySelectorAll('.lf').forEach(b=>{const y=fit(ALL.get(b.dataset.c));n+=y;b.classList.toggle('dim',!y)});
 e.querySelector('.pkb [role=status]').textContent=S.fo||S.mo||S.co?`${[{p:'个人赛',t:'团体赛'}[S.fo],{f:'兴趣',s:'严肃'}[S.mo],S.co&&'亲子共学'].filter(Boolean).join('＋')}：${n?`树上有 ${n} 场`:'树上没有，换一个试试'}`:'可以一起选'};
/* ── 宽屏：一整张画。树冠一圈是一层，叶子放在圈上；窄屏另排 */
const W=1180,rnd=k=>{let v=Math.sin(k*127.1)*43758.5453;return v-Math.floor(v)};
const at=(cx,cy,rx,ry,a)=>[cx+rx*Math.cos(a*Math.PI/180),cy-ry*Math.sin(a*Math.PI/180)];
/* 一团树冠：椭圆外缘挂一圈大小不一的圆 */
const puff=(cx,cy,rx,ry,f,n,k,rb=64)=>{const C=(a,r2)=>{const [x,y]=at(cx,cy,rx*.93,r2*.93,a);return[x,y]},R=q=>(Math.min(rx,ry)*.125+rnd(k+q)*rx*.05+18).toFixed(1);let s=`<path d="M${cx-rx} ${cy}A${rx} ${ry} 0 0 1 ${cx+rx} ${cy}A${rx} ${rb} 0 0 1 ${cx-rx} ${cy}Z"/>`;
 for(let i=0;i<=n;i++){const [x,y]=C(180*i/n,ry);s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R(i)}"/>`}const b=Math.round(n*.6);for(let i=1;i<b;i++){const [x,y]=C(180+180*i/b,rb);s+=`<circle cx="${x.toFixed(1)}" cy="${(y-14).toFixed(1)}" r="${(+R(i+50)*.62).toFixed(1)}"/>`}return`<g class="pf" fill="${f}">${s}</g>`};
/* 树冠里的小叶子，只是质感 */
const flecks=(cx,cy,rx,ry,f,n,k)=>`<g fill="${f}" opacity=".5">${[...Array(n)].map((_,i)=>{const a=-8+196*rnd(k+i),r=.35+.62*rnd(k+i+500),[x,y]=at(cx,cy,rx*r,ry*r,a);return`<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(rnd(k+i+90)*180).toFixed(0)})" d="M-9 0Q0-7 9 0Q0 7-9 0Z"/>`}).join('')}</g>`;
/* 从粗到细的一根枝：沿三次曲线两侧收窄 */
const limb=(a,b,c,d,w0,w1,i=2,b0='')=>{const P=t=>{const u=1-t;return[0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k])},L=[],R=[];for(let q=0;q<=14;q++){const t=q/14,[x,y]=P(t),[x2,y2]=P(Math.min(1,t+.01)),[x1,y1]=P(Math.max(0,t-.01)),h=Math.hypot(x2-x1,y2-y1)||1,w=(w0+(w1-w0)*t)/2,nx=-(y2-y1)/h*w,ny=(x2-x1)/h*w;L.push(`${(x+nx).toFixed(1)} ${(y+ny).toFixed(1)}`);R.unshift(`${(x-nx).toFixed(1)} ${(y-ny).toFixed(1)}`)}return`<path class="lb2" data-b="${b0}" style="--i:${i}" d="M${L.join('L')}L${R.join('L')}Z"/>`};
const isle=(cx,y,H,sand)=>`<path fill="${sand}" d="M${cx-300} ${y+34}C${cx-210} ${y-14} ${cx-90} ${y-26} ${cx} ${y-24}S${cx+230} ${y-8} ${cx+310} ${y+34}Z"/>`;
const sea=(y,H,a,b)=>`<path fill="${a}" d="M-900 ${y+16}C-500 ${y-12} -260 ${y+40} 60 ${y+18}S560 ${y+2} 820 ${y+22}S1500 ${y-6} 2100 ${y+18}V${H+4}H-900Z"/><path fill="${b}" d="M-900 ${y+48}C-420 ${y+26} -100 ${y+66} 300 ${y+46}S980 ${y+34} 1300 ${y+52}S1800 ${y+30} 2100 ${y+46}V${H+4}H-900Z"/>`;
const boatAt=(x,y,s)=>`<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 80 80" class="bt">${dinghy('#F5F0EE','#F56202').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`;
const trunk=(x,y0,y1,w0,w1)=>`<path class="stem" d="M${x-w0*1.55} ${y1+8}C${x-w0*.7} ${y1-14} ${x-w0*.55} ${y1-70} ${x-w0*.42} ${(y0+y1)/2}C${x-w0*.36} ${y0+60} ${x-w1*.6} ${y0+30} ${x-w1/2} ${y0}H${x+w1/2}C${x+w1*.6} ${y0+30} ${x+w0*.3} ${y0+60} ${x+w0*.38} ${(y0+y1)/2}C${x+w0*.5} ${y1-70} ${x+w0*.8} ${y1-12} ${x+w0*1.75} ${y1+8}Q${x} ${y1-8} ${x-w0*1.55} ${y1+8}Z"/>`;

/* 画好的一棵树：art 是底图，nd 是叶子，lb 是字。网页、存图和 PPT 都用它 */
function mathScene(){const H=900,X=590,cy=452,Y=845,R=[[212,186],[336,274],[462,362]],A=[169,146,124,102,78,56,34,9],O=[6,3,1,0,2,4,5,7],T=TREES.math;
 let limbs='';const nd=[],lb=[],put=(id,l,x,y,r,b)=>{nd.push({id,l,x,y,r:+r,b})};
 const lab=(t,x,y,c='')=>{lb.push({t,x,y,c})};
 O.forEach((k,i)=>{const [n,r]=T.rows[k],a=A[i],last=r.reduce((m,v,q)=>v?q:m,0),jog=i%2?12:-8,e=at(X,cy,R[last][0],R[last][1],a),c1=at(X,cy,40,95,a>90?100:80),c2=at(X,cy,R[last][0]*.62,R[last][1]*.62,a+(a>90?-5:5));
  limbs+=limb([X+(3.5-i)*-3.6,cy+104],c1,c2,e,20,5,2,k);
  r.forEach((s,q)=>{if(!s)return;const ids=s.split(' ');ids.forEach((id,z)=>{const off=z-(ids.length-1)/2,g=q===0?jog:0,[x,y]=at(X,cy,R[q][0]+g,R[q][1]+g,a+off*(q===2?9.5:0));put(id,q+3,x+(ids.length>1?Math.abs(off)*-12:0),y,((90-a)*.09).toFixed(1),k);if(ids.length>1&&off)limbs+=limb(at(X,cy,R[1][0]+30,R[1][1]+30,a),at(X,cy,R[1][0]+60,R[1][1]+60,a+off*3),[x-50,y],[x-12,y],7,3,3,k)})});
  const [lx,ly]=at(X,cy,R[last][0],R[last][1],a+(k===7?10:0));lab(n.replace(/，.*/,'')+(k===2?' 滑铁卢':k===3?' 数学会':''),lx,ly-37,'cty')});
 const low=[['kangaroo',318,742,1],['cml',470,694,1],['mathleague',712,700,1],['zijing',872,752,1],['amcau',402,590,2],['seamo',768,584,2],['sasmo',930,606,2]];
 for(const [id,x,y,l] of low){const s=x<X?-1:1;limbs+=limb([X+s*6,y+(l===1?52:34)],[X+s*50,y+(l===1?40:26)],[x-s*70,y+34],[x-s*8,y+18],l===1?20:15,5,1);put(id,l,x,y,s*2)}
 T.cols.forEach(([n,s],q)=>lab(`<b>${n}</b>${s.replace('和 ','').replace(' 差不多',' 这一层')}`,X-[190,322,455][q],cy+46,'ring'));
 lab(`<b>第二层，再进一步</b>${T.trunk[1][1]}`,122,598,'side');lab(`<b>第一层，入门</b>${T.trunk[0][1]}`,122,742,'side');
 return{H,nd,lb,art:`<circle cx="1062" cy="196" r="${92}" fill="#FFE371"/>${sea(Y,H,'#43A4E8','#1259AF')}${isle(X,Y,H,'#FFE9B0')}<g class="cn3">${puff(X,cy,528,388,'#4F9A8F',17,3,70)}${flecks(X,cy,520,410,'#3B8379',70,40)}</g><g class="cn2">${puff(X,cy,392,302,'#8DC0A4',13,31,66)}${flecks(X,cy,390,320,'#6FAA8F',44,140)}</g><g class="cn1">${puff(X,cy,260,208,'#C9DDB2',10,57,62)}${flecks(X,cy,260,220,'#A9C894',24,240)}</g><g class="wd">${limbs}${trunk(X,cy+84,Y,64,47)}</g>${boatAt(1000,Y-62,86)}`}}

function csScene(){const H=960,X=560,Y=906,T=TREES.cs;let limbs='';const nd=[],lb=[],put=(id,l,x,y,r,b)=>{nd.push({id,l,x,y,r:+r,b})},lab=(t,x,y,c='')=>{lb.push({t,x,y,c})};
 const from=[X,660];
 /* 每片叶子：名字、第几层、位置、枝从哪边弯过去、枝多粗。b：0 逻辑，1 编程，2 机器人 */
 const L=[[0,[['ilo',2,150,620,[470,600],[330,650],22],['acsl',2,300,548,[520,590],[430,600],20],['jaio',2,464,604,[545,620],[500,625],13],['wpf',3,128,478,[480,560],[270,540],13],['lingo',3,270,452,[510,560],[380,500],14],['turing',3,418,462,[545,570],[470,520],12],['cipher',4,270,376,[530,540],[400,420],9]]],
 [1,[['ukcc',2,690,604,[600,620],[640,630],14],['cos',2,842,626,[640,640],[760,660],13],['gesp',2,1000,604,[660,630],[880,660],12],['calico',3,722,512,[600,590],[660,550],10],['ccc',3,836,528,[620,590],[740,570],10],['csp',3,958,512,[640,600],[850,570],10],['teamscode',3,768,428,[600,560],[680,480],9],['mbit',3,904,438,[620,570],[790,500],9],['picoctf',3,1034,428,[640,580],[900,500],8],['usaco',4,808,340,[600,540],[700,400],8],['noai',4,926,346,[620,550],[800,420],7],['battlecode',4,1040,330,[640,560],[900,410],7]]],
 [2,[['fll',2,560,300,[556,560],[556,420],16],['vex',3,474,204,[550,480],[540,300],11],['wro',3,640,204,[566,480],[580,300],11]]]];
 for(const [b,a] of L)for(const [id,l,x,y,p,q,w] of a){limbs+=limb(from,p,q,[x,y+8],w,4,l,b);put(id,l,x,y,b===2?0:x<X?-2:2,b)}
 for(const [id,x,y] of [['bebras',376,766],['cat',742,772]]){const s=x<X?-1:1;limbs+=limb([X+s*6,y+60],[X+s*60,y+44],[x-s*80,y+36],[x-s*8,y+20],20,5,1);put(id,1,x,y,s*2)}
 lab('<b>逻辑和原理</b>我们主推，不用会编程',272,292,'big');lab('<b>编程</b>要写程序，不急',930,258,'big');lab('<b>机器人</b>组队，多由学校报名',560,118,'big');
 lab('第二层',62,566,'cty');lab('第三层',66,432,'cty');lab('第四层',140,374,'cty');lab('第二层',1104,612,'cty');lab('第三层',1138,472,'cty');lab('第四层',1138,374,'cty');lab('第二层',648,300,'cty');lab('第三层',557,204,'cty');
 lab(`<b>第一层，入门</b>${T.trunk[0][1]}`,150,774,'side');
 return{H,nd,lb,art:`${sea(Y,H,'#43A4E8','#1259AF')}${isle(X,Y,H,'#F5F0EE')}<g class="cn1">${puff(560,236,186,176,'#F8B49A',11,41,84)}${flecks(560,220,176,140,'#E99A7C',18,20)}</g><g class="cn3">${puff(884,540,282,330,'#F3C64A',13,11,92)}${flecks(884,520,270,290,'#DDAE2E',30,60)}</g><g class="cn2">${puff(272,540,262,304,'#74B8A5',12,71,84)}${flecks(272,510,250,240,'#5AA08D',34,180)}</g><g class="wd">${limbs}${trunk(X,650,Y,64,48)}</g>${boatAt(150,Y-58,82)}`}}

window.treeArt=k=>({W,...(k==='math'?mathScene:csScene)()});
const scene=(k,leaf)=>{const A=treeArt(k),p=o=>`left:${(o.x/W*100).toFixed(2)}%;top:${(o.y/A.H*100).toFixed(2)}%`;return`<div class="scene" style="aspect-ratio:${W}/${A.H}"><svg viewBox="0 0 ${W} ${A.H}" aria-hidden="true">${A.art}</svg>${A.nd.map(n=>`<div class="nd" ${n.b===undefined?'':`data-b="${n.b}"`} style="${p(n)};--r:${n.r}deg;--i:${n.l}">${leaf(n.id,n.l)}</div>`).join('')}${A.lb.map(l=>`<p class="lbx ${l.c}" style="${p(l)}">${l.t}</p>`).join('')}</div>`};
/* 指着一片叶子，整根枝亮起来 */
const trace=e=>{const n=e.target.closest?.('.nd'),s=e.currentTarget,b=e.type==='pointerover'||e.type==='focusin'?n?.dataset.b:undefined;s.classList.toggle('hi',b!==undefined);s.querySelectorAll('[data-b]').forEach(x=>x.classList.toggle('on',x.dataset.b===b))};
/* 窄屏：主干在左边，从上往下越来越难 */
const tall=(T,leaf)=>`<div class="tb"><svg class="wood" aria-hidden="true"></svg>${T.trunk.map(([n,s,a],i)=>`<div class="tru k${i+1}"><h3>${n}<small>${s}</small></h3><ul>${a.map(x=>`<li>${leaf(x,i+1)}</li>`).join('')}</ul></div>`).join('')}
 <div class="crown"><div class="ch">${T.cols.map(([n,s])=>`<h3>${n}<small>${s}</small></h3>`).join('')}</div>${T.rows.map(([n,r,main])=>`<div class="br${main?' main':''}"><p class="cn">${n}</p>${r.map((x,i)=>`<div class="tw2">${x?x.split(' ').map(y=>leaf(y,T.trunk.length+i+1)).join(''):''}</div>`).join('')}</div>`).join('')}</div></div>`;
const wide=()=>innerWidth>820;
window.treeHTML=(k,leaf)=>{const T=TREES[k],w=wide();return`<section class="tree t-${k} ${w?'pic':'col'}" aria-labelledby="t-${k}"><div class="w"><div class="hd2"><div><h2 id="t-${k}">${T.t}</h2><p class="tsay">${w?T.say:T.say2}</p></div>${k==='math'?pickBar():''}</div>${w?scene(k,leaf):tall(T,leaf)}
 <p class="tup">再往上要晋级或受邀：${T.up.map(x=>`<button data-c="${x}">${ALL.get(x).name}</button>`).join('、')}<button class="btn sv" data-pic="${k}">把这棵树存成图片</button></p></div></section>`};
const draw=e=>{const b=e.querySelector('.tb');if(!b)return;const s=e.querySelector('.wood'),o=b.getBoundingClientRect(),R=x=>{const r=x.getBoundingClientRect();return{l:r.left-o.left,r:r.right-o.left,y:(r.top+r.bottom)/2-o.top}};
 s.setAttribute('viewBox',`0 0 ${o.width} ${o.height}`);const p=[],rows=[...e.querySelectorAll('.br')],X=11,end=R(rows.at(-1).querySelector('.tw2 button')).y;
 rows.forEach((r,i)=>{const a=[...r.querySelectorAll('.tw2 button')].map(R),y=a[0].y,z=Math.max(...a.map(q=>q.r));p.push(limb([X,y-34],[X+4,y-8],[a[0].l-4,y],[z-30,y],13,3,2))});
 for(const q of [...e.querySelectorAll('.tru li>button')].map(R))if(q.l<70)p.push(limb([X,q.y-30],[X+2,q.y-8],[q.l,q.y+2],[q.l+20,q.y],12,4,1));
 p.push(`<path class="stem" d="M-2 -6C4 ${end*.3} 5 ${end*.7} 9 ${end}H14C17 ${end*.7} 20 ${end*.3} 24 -6Z"/>`);s.innerHTML=`<g class="wd">${p.join('')}</g>`};
let ro,mode;window.growTrees=(again)=>{ro?.disconnect();mode=wide();const a=[...document.querySelectorAll('.tree')];ro=new ResizeObserver(()=>{if(!a[0]?.isConnected)return;if(wide()!==mode)return again?.();a.forEach(draw)});a.forEach(e=>{draw(e);ro.observe(e);const s=e.querySelector('.scene');if(s)for(const t of ['pointerover','pointerleave','focusin','focusout'])s.addEventListener(t,trace)});document.fonts?.ready.then(()=>a.forEach(e=>e.isConnected&&draw(e)));
 const io=new IntersectionObserver(x=>x.forEach(v=>{if(v.isIntersecting){v.target.classList.add('grow');io.unobserve(v.target)}}),{rootMargin:'0px 0px -6% 0px'});a.forEach(e=>io.observe(e));/* 保底：没触发也一定要长出叶子 */setTimeout(()=>a.forEach(e=>e.classList.add('grow')),3500)};
})();
