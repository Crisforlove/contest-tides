/* 两棵比赛树：从左往右越来越难。层数看考过没有，不看几年级。网页专用，改树只改 TREES。 */
(()=>{
window.FIRST={math:['kangaroo','cml','mathleague','zijing'],cs:['bebras','cat','ilo','acsl']};
window.TREES={
math:{t:'数学树',say:'从袋鼠这类兴趣赛开始，到 AMC8 这一层分出各国的枝。',
 trunk:[['第一层，入门','没考过，就从这里开始',FIRST.math],['第二层，再进一步','考过一两场，多为 6–7 年级',['amcau','seamo','sasmo']]],
 cols:[['第三层','和 AMC8 差不多'],['第四层','和 AMC10 差不多'],['第五层','和 AMC12 差不多']],
 rows:[['美国',['amc8','amc10','amc12']],['英国',['jmc','imc','smc']],['加拿大，滑铁卢大学',['gauss','pcf','euclid']],['加拿大，数学会',['cjmc','clmc','comc']],['澳大利亚',['','aimoau','']],['新加坡',['','','smo']],['中国',['huashu','','chsml']],['团体赛，和队友一起考',['bmmt','ctmc','arml pumac smt']]],
 up:['aime','usamo','bmo','cmoca','amo','cmocn','imo']},
cs:{t:'计算机树',say:'我们主推上面这枝，考逻辑和计算机原理。下面那枝要写程序，不急。',
 trunk:[['第一层，入门','没学过编程也能考',['bebras','cat']]],
 cols:[['第二层','考过一两场'],['第三层','考过第二层再来'],['第四层','编程已经很熟']],
 rows:[['逻辑和原理，主推',['ilo acsl','lingo',''],1],['编程，要写程序',['ukcc cos','calico ccc csp','usaco']]],
 up:['noip','noi','ioi']}};
/* 入门：树上前两层，编程那枝不算 */
window.BEG=new Set([...FIRST.math,...FIRST.cs,...TREES.math.trunk[1][2]]);
/* 同一根枝上的前一场、后一场 */
window.onTree=id=>{for(const k in TREES){const T=TREES[k];for(const [n,r] of T.rows){const s=r.map(x=>x?x.split(' '):[]),i=s.findIndex(x=>x.includes(id));if(i<0)continue;
  return{t:T.t,lv:T.trunk.length+i+1,next:s.slice(i+1).find(x=>x.length)||[],prev:s.slice(0,i).reverse().find(x=>x.length)||T.trunk.at(-1)[2]}}
  const j=T.trunk.findIndex(l=>l[2].includes(id));if(j>=0)return{t:T.t,lv:j+1,next:T.trunk[j+1]?.[2]||T.rows.flatMap(([,r,main])=>k==='math'||main?(r[0]||'').split(' ').filter(Boolean):[]),prev:T.trunk[j-1]?.[2]||[]}}return null};
/* 两组分类可以一起选：个人／团体，兴趣／严肃 */
const S={fo:'',mo:''};
const pickBar=()=>`<div class="pkb">${[['fo','怎么考',[['p','个人赛'],['t','团体赛']]],['mo','什么性质',[['f','兴趣'],['s','严肃']]]].map(([g,n,a])=>`<div role="group" aria-label="${n}">${a.map(([v,t])=>`<button data-tf="${g}" data-v="${v}" class="m-${v}" aria-pressed="${S[g]===v}">${t}</button>`).join('')}</div>`).join('')}<p role="status"></p></div>`;
const fit=c=>(!S.fo||formOf(c).includes(S.fo))&&(!S.mo||moodOf(c).includes(S.mo));
window.sift=(g,v)=>{if(g)S[g]=S[g]===v?'':v;const e=document.querySelector('.t-math');if(!e)return;e.querySelectorAll('[data-tf]').forEach(b=>b.setAttribute('aria-pressed',S[b.dataset.tf]===b.dataset.v));
 let n=0;e.querySelectorAll('.lf').forEach(b=>{const y=fit(ALL.get(b.dataset.c));n+=y;b.classList.toggle('dim',!y)});
 e.querySelector('.pkb p').textContent=S.fo||S.mo?`${{p:'个人',t:'团体','':''}[S.fo]}${S.fo&&S.mo?'、':''}${{f:'兴趣',s:'严肃','':''}[S.mo]}，树上有 ${n} 场`:'两组可以一起选。一半橙一半白的，两种都算'};
window.treeHTML=(k,leaf)=>{const T=TREES[k];return`<section class="tree t-${k}" aria-labelledby="t-${k}"><div class="w"><h2 id="t-${k}">${T.t}</h2><p class="tsay">${T.say}</p>${k==='math'?pickBar():''}
 <div class="tb"><svg class="wood" aria-hidden="true"></svg>${T.trunk.map(([n,s,a],i)=>`<div class="tru k${i+1}"><h3>${n}<small>${s}</small></h3><ul>${a.map(x=>`<li>${leaf(x,i+1)}</li>`).join('')}</ul></div>`).join('')}
 <div class="crown"><div class="ch">${T.cols.map(([n,s])=>`<h3>${n}<small>${s}</small></h3>`).join('')}</div>${T.rows.map(([n,r,main])=>`<div class="br${main?' main':''}"><p class="cn">${n}</p>${r.map((x,i)=>`<div class="tw2">${x?x.split(' ').map(y=>leaf(y,T.trunk.length+i+1)).join(''):''}</div>`).join('')}</div>`).join('')}</div></div>
 <p class="tup">再往上要晋级或受邀：${T.up.map(x=>`<button data-c="${x}">${ALL.get(x).name}</button>`).join('、')}</p></div></section>`};
/* 枝干按叶子的实际位置画，窗口变了就重画 */
const draw=e=>{const b=e.querySelector('.tb'),s=e.querySelector('.wood'),o=b.getBoundingClientRect(),R=x=>{const r=x.getBoundingClientRect();return{l:r.left-o.left,r:r.right-o.left,t:r.top-o.top,b:r.bottom-o.top,x:(r.left+r.right)/2-o.left,y:(r.top+r.bottom)/2-o.top}};
 s.setAttribute('viewBox',`0 0 ${o.width} ${o.height}`);const p=[],line=(d,w,i)=>p.push(`<path pathLength="1" style="--i:${i}" stroke-width="${w}" d="${d}"/>`);
 const rows=[...e.querySelectorAll('.br')],low=[...e.querySelectorAll('.tru li>button')].map(R);
 if(innerWidth>820){const c=R(e.querySelector('.crown')),lines=rows.map(r=>R(r.querySelector('.tw2:last-child')).y),Y=(lines[0]+lines.at(-1))/2,F=c.l-34;
  p.push(`<path class="tr0" d="M${-o.left-9} ${Y-34}C${F*.3} ${Y-20} ${F*.6} ${Y-12} ${F+6} ${Y-10}V${Y+10}C${F*.6} ${Y+12} ${F*.3} ${Y+22} ${-o.left-9} ${Y+40}Z"/>`);
  for(const q of low)line(`M${q.l-22} ${Y}C${q.l-6} ${Y} ${q.l-14} ${q.y} ${q.l+14} ${q.y}`,8,1);
  rows.forEach((r,i)=>{const y=lines[i],a=[...r.querySelectorAll('.tw2 button')].map(R),z=Math.max(...a.map(q=>q.l)),x0=R(r).l;line(`M${F-4} ${Y}C${F+26} ${Y} ${x0-22} ${y} ${x0+16} ${y}`,12,2);line(`M${x0+16} ${y}H${z+12}`,7,3);
   for(const q of a)if(Math.abs(q.y-y)>4)line(`M${q.l-20} ${y}C${q.l-4} ${y} ${q.l-14} ${q.y} ${q.l+10} ${q.y}`,5,4)})}
 else{const X=9,end=R(rows.at(-1).querySelector('.tw2')).y;p.push(`<path class="tr0" d="M0 0H18L${X+4} ${end}H${X-4}Z"/>`);
  for(const q of low)if(q.l<60)line(`M${X} ${q.y-12}Q${X+4} ${q.y} ${q.l+12} ${q.y}`,7,1);
  rows.forEach(r=>{const a=[...r.querySelectorAll('.tw2 button')].map(R),f=a[0];line(`M${X} ${f.y-16}Q${X+2} ${f.y} ${f.l+10} ${f.y}`,6,2);const same=a.filter(q=>Math.abs(q.y-f.y)<6);line(`M${f.l+10} ${f.y}H${same.at(-1).l+10}`,4,3)})}
 s.innerHTML=p.join('')};
let ro;window.growTrees=()=>{ro?.disconnect();const a=[...document.querySelectorAll('.tree')];ro=new ResizeObserver(()=>a.forEach(e=>e.isConnected&&draw(e)));a.forEach(e=>{draw(e);ro.observe(e)});document.fonts?.ready.then(()=>a.forEach(e=>e.isConnected&&draw(e)));
 const io=new IntersectionObserver(x=>x.forEach(v=>{if(v.isIntersecting){v.target.classList.add('grow');io.unobserve(v.target)}}),{threshold:.12});a.forEach(e=>io.observe(e))};
})();
