/* 家长群里发的图：全年表和每月简报，配色和网页一致 */
(()=>{
const PF='PuHui,"PingFang SC",sans-serif',NV='#0B2A5B',IK='#0A1F38',MU='#52667A',DU='#D94F00',LN='#D9E1EA',W=1080,X=56;
const font=(c,w,s)=>{c.font=`${w} ${s}px ${PF}`};
const ready=async()=>{await Promise.all([400,700,900].map(w=>document.fonts.load(`${w} 40px PuHui`,'比赛')));const i=new Image;i.src=LOGO;await i.decode();return i};
const wrap=(c,t,w)=>{const k=t.match(/[A-Za-z0-9.–\-／/]+|[^A-Za-z0-9.–\-／/]/gu)||[],o=[];let l='';for(const x of k){if(l&&c.measureText(l+x).width>w&&!/[，。、：；）？！”]/.test(x)){o.push(l.trimEnd());l=x.trimStart()}else l+=x}if(l)o.push(l);return o};
const text=(c,t,x,y,w,lh)=>{const a=wrap(c,t,w);a.forEach((l,i)=>c.fillText(l,x,y+i*lh));return y+a.length*lh};
const put=(c,t,x,y,w,s,f)=>{font(c,w,s);c.fillStyle=f;c.fillText(t,x,y);return c.measureText(t).width};
const line=(c,y,h=1,f=LN)=>{c.fillStyle=f;c.fillRect(X,y,W-X*2,h)};
const head=(c,logo,t,s)=>{c.fillStyle='#fff';c.fillRect(0,0,W,9e3);c.fillStyle=NV;c.fillRect(0,0,W,260);c.drawImage(logo,W-X-190,58,190,57);put(c,t,X,122,900,60,'#fff');font(c,400,30);c.fillStyle='#D3E0F0';text(c,s,X,180,W-X*2,42)};
const foot=(c,y)=>{put(c,`日期核对于 ${fmt(CHECKED)}。报名前请再看主办方通知。`,X,y,400,24,MU);return y+48};
/* 先量高度，再画 */
const make=async f=>{const logo=await ready(),e=document.createElement('canvas');e.width=W;e.height=10;let c=e.getContext('2d');const h=Math.ceil(f(c,logo));e.height=h;c=e.getContext('2d');f(c,logo);return e};
window.posterYear=()=>make((c,logo)=>{const [top,opt]=rows();head(c,logo,`${st.g} 年级，2027 年考哪几场`,`推荐 ${top.length} 场，不用都考，一年选两三场就够`);let y=336;
 const col=(t,x)=>{c.textAlign='right';put(c,t,x,y,400,24,MU);c.textAlign='left'},H=t=>{put(c,t,X,y,700,34,IK);col('报名截止',820);col('比赛',W-X);y+=18;line(c,y,3,IK)};
 const D=(d,q,x,f)=>{c.textAlign='right';put(c,d?short(d):'—',x,y+48,700,34,d?f:MU);if(d&&q)put(c,q,x,y+82,400,22,MU);c.textAlign='left'};
 const L=a=>{for(const {c:k,S} of a){const s=nextS(S)||S[0];put(c,k.name,X,y+48,700,k.name.length>16?28:34,IK);put(c,`${KIND[kindOf(k)].n}，${isOf(k)}`,X,y+84,400,24,MU);D(s[1],Q[s[3]],820,DU);D(inv(k)?'':s[2],Q[s[3]],W-X,NV);y+=106;line(c,y)}};
 H('推荐考');L(top);if(opt.length){y+=80;put(c,'也可以考',X,y,700,34,IK);y+=18;line(c,y,3,IK);y=(font(c,400,28),c.fillStyle=IK,text(c,opt.map(r=>r.c.name).join('、'),X,y+48,W-X*2,42))}
 put(c,'写着“预计”的日期按往年推算。',X,y+30,400,24,MU);return foot(c,y+68)});
window.posterBrief=m=>make((c,logo)=>{const {due,on}=month(m),gx=GONGXUE[m-1];head(c,logo,`${m} 月赛事简报`,LEAD[m]);let y=330;
 const h=t=>{put(c,t,X,y,700,36,IK);y+=18;line(c,y,3,IK)};
 const fo=focus(m).filter(([,it])=>it.length);if(fo.length)h('各年级先看哪一场');else y-=76;for(const [n,it] of fo){const a=it[0];put(c,n,X,y+46,400,25,MU);put(c,a.c.name,222,y+46,700,29,IK);font(c,400,25);c.fillStyle=IK;const l=wrap(c,say(a.c,a.txt,m),470);l.forEach((x,i)=>c.fillText(x,554,y+46+i*34));y+=Math.max(1,l.length)*34+38;line(c,y)}
 const box=(t,a,f)=>{y+=76;h(t);const u=a.filter(x=>x.pick);if(!u.length){put(c,'推荐的比赛里，这个月没有。',X,y+44,400,26,MU);y+=50}for(const x of u){put(c,short(x.d),X,y+44,700,30,f);const w=put(c,x.c.name,190,y+44,700,28,IK),z=[x.c.s.length>1&&!/年场$/.test(x.s[0])?x.s[0]:'',Q[x.s[3]],x.s[5]?'要先晋级':''].filter(Boolean).join('，');if(z)put(c,z,206+w,y+44,400,25,MU);y+=48}};
 box('这个月截止报名',due,DU);box('这个月比赛',on,NV);y+=76;h('亲子共学');put(c,gx[1],X,y+48,700,29,IK);font(c,400,26);c.fillStyle=IK;y=text(c,`${fmt(gx[2],1)}${gx[3]==='ok'?'':'，暂定'}。${gx[5]}`,X,y+90,W-X*2,36);return foot(c,y+44)});
})();
