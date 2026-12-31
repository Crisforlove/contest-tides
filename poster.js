/* 把航线和简报画成一张图，家长群里直接发。字体、配色和网页同一套 */
(()=>{
const PF='PuHui,"PingFang SC",sans-serif',NF='Num,'+PF;
const SAILP='M10 6C150 20 292 110 290 240 288 262 276 280 262 290 270 240 236 214 176 222 110 232 56 262 6 290 70 220 96 120 10 6Z';
const font=(c,w,s,f=PF)=>{c.font=`${w} ${s}px ${f}`};
const ready=async()=>{await Promise.all([400,700,900].map(w=>document.fonts.load(`${w} 40px PuHui`,'赛事')).concat(document.fonts.load('900 40px Num','1')));const i=new Image;i.src=LOGO;await i.decode();return i};
/* 按字断行：英文和数字不拆开，标点不放在行首 */
const wrap=(c,t,w)=>{const k=t.match(/[A-Za-z0-9.–\-／/]+|[^A-Za-z0-9.–\-／/]/gu)||[],o=[];let l='';for(const x of k){if(l&&c.measureText(l+x).width>w&&!/[，。、：；）？！”]/.test(x)){o.push(l.trimEnd());l=x.trimStart()}else l+=x}if(l)o.push(l);return o};
const text=(c,t,x,y,w,lh)=>{const a=wrap(c,t,w);a.forEach((l,i)=>c.fillText(l,x,y+i*lh));return y+a.length*lh};
const mk=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;const c=e.getContext('2d');c.textBaseline='alphabetic';return[e,c]};
const foot=(c,W,y)=>{c.fillStyle='#012033';font(c,400,24);c.fillText(`日期核对于 ${fmt(CHECKED)}，写着“预计”的按往年推算。报名前请再看主办方通知。`,56,y)};
const wave=(c,x,y,w,h,a,b,H)=>{const q=(v,k)=>[x+v*w/300,y+k*h/60];c.fillStyle=a;c.beginPath();c.moveTo(...q(0,30));c.bezierCurveTo(...q(60,0),...q(100,0),...q(130,34));c.bezierCurveTo(...q(170,0),...q(240,-4),...q(300,22));c.lineTo(x+w,y+H);c.lineTo(x,y+H);c.fill();c.fillStyle=b;c.beginPath();c.moveTo(...q(0,44));c.bezierCurveTo(...q(80,60),...q(160,16),...q(300,40));c.lineTo(x+w,y+H);c.lineTo(x,y+H);c.fill()};
/* 比赛树存成图：底图是 SVG，叶子和字再画一遍 */
window.posterTree=async k=>{const logo=await ready(),A=treeArt(k),T=TREES[k],W=A.W,top=k==='math'?96:70,H=A.H+top+(k==='math'?44:24),Z=1.6,cv=document.createElement('canvas');cv.width=W*Z;cv.height=H*Z;const c=cv.getContext('2d');c.scale(Z,Z);
 c.fillStyle=k==='math'?'#CDE9F7':'#FFE99A';c.fillRect(0,0,W,H);
 const im=new Image;im.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W*Z}" height="${A.H*Z}" viewBox="0 0 ${W} ${A.H}"><g fill="#4A2A1C">${A.art}</g></svg>`);await im.decode();c.drawImage(im,0,top,W,A.H);c.fillStyle='#1259AF';c.fillRect(0,top+A.H-2,W,H);
 const F=(w,z)=>c.font=`${w} ${z}px PuHui`,ink='#012033';c.textAlign='center';c.textBaseline='middle';
 const LF={f:['#FF7A1F','#D95700'],fs:['#FFE371','#E2BC2E'],s:['#FFFDF7','#D5DCCB']};
 for(const l of A.lb){const [,b,r]=/^(?:<b>(.*?)<\/b>)?(.*)$/.exec(l.t);c.fillStyle=ink;if(b){F(900,l.c==='big'?26:l.c==='side'?21:16);c.fillText(b,l.x,l.y+top-12);F(400,14);c.fillText(r,l.x,l.y+top+12)}else{F(900,14.5);c.fillText(r,l.x,l.y+top)}}
 for(const n of A.nd){const e=ALL.get(n.id),s=nextS(e.s),o=s&&s[1]&&!gone(s[1]),d=s&&(o?s[1]:s[2]),t=leafName(e),u=n.l<3&&d?`${Q[s[3]]?'约 ':''}${short(d)}${d.length>7?' ':''}${o?'截止':'比赛'}`:'',z=n.l===1?23:n.l===2?19:16;
  F(900,z);let w=c.measureText(t).width;F(700,14);w=Math.max(w,u?c.measureText(u).width:0)+(n.l<3?52:32);const h=u?z+42:z+20,[f,g]=LF[k==='math'?moodOf(e):FIRST.cs.includes(n.id)?'f':'s'],lf=()=>{c.beginPath();c.roundRect(-w/2,-h/2,w,h,[7,{x:w*.6,y:h*.85},7,{x:w*.6,y:h*.85}])};
  c.save();c.translate(n.x,n.y+top);c.rotate(n.r*Math.PI/180);if(k==='math'&&formOf(e).includes('t')){c.save();c.rotate(-.2);c.translate(-3,-5);c.fillStyle=g;lf();c.fill();c.restore()}
  c.fillStyle=g;lf();c.fill();c.save();lf();c.clip();c.translate(-4,-5);c.fillStyle=f;lf();c.fill();c.restore();c.fillStyle=ink;F(900,z);c.fillText(t,0,u?-9:0);if(u){F(700,14);c.fillText(u,0,z*.62)}c.restore()}
 c.textAlign='left';c.fillStyle=ink;F(900,54);c.fillText('2027 '+T.t,40,58);F(400,18);c.fillText(T.say,42,106);const lw=132;const lh=lw*logo.height/logo.width,[le,lc]=mk(lw*3,lh*3);lc.drawImage(logo,0,0,lw*3,lh*3);lc.globalCompositeOperation='source-in';lc.fillStyle=ink;lc.fillRect(0,0,lw*3,lh*3);c.drawImage(le,W-lw-40,30,lw,lh);
 if(k==='math'){let x=W-418;for(const [q,t] of [['f','兴趣'],['fs','都算'],['s','严肃']]){c.fillStyle=LF[q][0];c.beginPath();c.roundRect(x,98,28,16,[3,{x:17,y:14},3,{x:17,y:14}]);c.fill();c.fillStyle=ink;F(400,16);c.fillText(t,x+36,107);x+=88}c.fillText('双层叶：团体赛',x,107)}
 c.fillStyle='#fff';F(400,15);c.fillText(`日期核对于 ${fmt(CHECKED)}，报名前请再看主办方通知。带“约”的按往年推算`,40,H-(k==='math'?24:20));return cv};
window.posterYear=async()=>{const logo=await ready(),n=pick(st.g,st.d,9,st.t,!st.n).grad?8:12,R=n/(n===8?2:3),cols=n/R,W=1080,g=14,cw=(W-112-(cols-1)*g)/cols,ch=n===8?330:392,top=250,H=top+R*(ch+g)+96,[e,c]=mk(W,H);
 c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#1259AF';c.fillRect(0,0,W,350);c.drawImage(logo,W-56-228,60,228,68);
 c.fillStyle='#fff';font(c,900,68);c.fillText(`${st.g} 年级，2027`,56,122);font(c,900,68);c.fillStyle='#FFE371';c.fillText('每个月先看这一场',56,202);
 for(let i=0;i<n;i++){const m=i+1,P=PAL[i],p=mine(m),a=p.items[0],x=56+(i%cols)*(cw+g),y=top+Math.floor(i/cols)*(ch+g),s=a&&near2(a.c,m,p.g);
  c.save();c.beginPath();c.roundRect(x,y,cw,ch,8);c.clip();c.fillStyle=P[0];c.fillRect(x,y,cw,ch);
  c.fillStyle=P[1];font(c,900,m>9?112:160,NF);c.fillText(String(m),x+10,y+(m>9?108:132));
  const S=ch*.50,sx=x+cw-S-12,sy=y+22;c.save();c.translate(sx,sy);c.scale(S/300,S/300);c.fillStyle='#F5F0EE';c.fill(new Path2D(SAILP));c.fillStyle='#1259AF';c.textAlign='center';const L=a?sailText(a.c):[''];let f=54;do{font(c,900,f--)}while(Math.max(...L.map(l=>c.measureText(l).width))>128);L.forEach((l,k)=>c.fillText(l,176,152+(k-(L.length-1)/2)*f*1.1+f*.36));c.restore();c.textAlign='left';
  const by=y+ch*.6;wave(c,x,by-20,cw,44,P[4],P[5],ch*.4+30);
  c.fillStyle='#fff';let ty=by+58;if(!a){font(c,700,24);text(c,'没有要准备的比赛',x+18,ty-6,cw-34,32);c.restore();continue}if(s){font(c,900,38,NF);c.fillText(s[0],x+18,ty);const w1=c.measureText(s[0]).width;font(c,700,22);c.fillText(s[1],x+28+w1,ty-2);ty+=36}else{font(c,700,24);ty=text(c,say(a.c,a.txt,m),x+18,ty-6,cw-34,32)+2}
  font(c,400,22);c.globalAlpha=.9;const o=p.items.slice(1).map(z=>z.c.name);if(o.length){let q='也可以考 '+o.join('、');if(wrap(c,q,cw-34).length>2)q='也可以考 '+o[0];text(c,q,x+18,ty,cw-34,29)}c.restore()}
 foot(c,W,H-44);return e};
/* 海报上只写最要紧的一个日子 */
const near2=(c,m,g)=>{if(!c.s)return null;const s=near(c,m,g);if(!s)return null;const k='2027-'+String(m).padStart(2,'0'),d=s[1]&&s[1]>=k?[s[1],inv(c)?'提交截止':'报名截止']:[s[2],'比赛'];if(!d[0]||!d[0].startsWith(k)&&d[0]>k&&s[3]==='est')return null;const q=s[3]==='est'?'预计':s[3]==='plan'?'暂定':'';return[short(d[0]),(q?q:'')+d[1]]};
window.posterBrief=async m=>{const logo=await ready(),W=1080,P=PAL[m-1],{due,on}=month(m),gx=GONGXUE[m-1],lt=P[6]==='#FFFFFF';
 const draw=(c,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle=P[0];c.fillRect(0,0,W,560);c.fillStyle=P[1];font(c,900,m>9?430:520,NF);c.textAlign='right';c.fillText(String(m),W-30,440);c.textAlign='left';
  c.fillStyle=P[6];font(c,900,84);c.fillText(`${m} 月赛事简报`,56,196);font(c,400,34);text(c,LEAD[m],56,270,690,52);font(c,700,26);c.fillText('CodeRaft 泛编程',56,86);
  wave(c,0,470,W,96,P[4],'#fff',100);let y=632;const h=t=>{c.fillStyle='#012033';font(c,900,42);c.fillText(t,56,y);y+=24};
  h('先看哪一场');focus(m).filter(([,it])=>it.length).forEach(([n,it])=>{c.fillStyle=P[5];c.beginPath();c.roundRect(56,y,W-112,84,8);c.fill();c.fillStyle='#fff';font(c,400,25);c.fillText(n,80,y+52);let f=33;do{font(c,900,f--)}while(c.measureText(it[0].c.name).width>236);c.fillText(it[0].c.name,262,y+54);const t=say(it[0].c,it[0].txt,m);font(c,400,25);const a=wrap(c,t,500);a.slice(0,2).forEach((l,k)=>c.fillText(l,512,y+(a.length>1?38:52)+k*31));y+=94});
  const ls=(t,a)=>{y+=y>1200?88:66;h(t);const u=a.filter(x=>x.pick);if(!u.length){font(c,400,28);c.fillStyle='#476073';y+=38;c.fillText('推荐的比赛里，这个月没有。',56,y);y+=14}
   u.forEach(x=>{y+=48;c.fillStyle='#1259AF';font(c,900,36,NF);c.fillText(short(x.d),56,y);c.fillStyle='#012033';font(c,900,30);const nm=x.c.name;c.fillText(nm,190,y);const w=c.measureText(nm).width;font(c,400,26);c.fillStyle='#476073';const z=[x.c.s.length>1&&!/年场$/.test(x.s[0])?x.s[0]:'',x.s[3]==='est'?'预计':x.s[3]==='plan'?'暂定':'',x.s[5]?'要受邀或获奖':''].filter(Boolean).join('，');if(z)c.fillText(z,206+w,y)})};
  ls('这个月截止报名',due);ls('这个月比赛',on);y+=66;c.fillStyle='#FFE371';c.beginPath();c.roundRect(56,y,W-112,150,8);c.fill();c.fillStyle='#012033';font(c,900,36);c.fillText(`亲子共学：${gx[1]}`,86,y+62);font(c,400,27);text(c,`${fmt(gx[2],1)}${gx[3]==='ok'?'':'，暂定'}。${gx[5]}`,86,y+108,W-172,36);y+=200;
  c.fillStyle='#012033';c.fillRect(0,y,W,110);c.drawImage(logo,W-56-150,y+32,150,45);foot2(c,y+64);return y+110};
 const foot2=(c,y)=>{c.fillStyle='#fff';font(c,400,23);c.fillText(`日期核对于 ${fmt(CHECKED)}。报名前请再看主办方通知。`,56,y)};
 const H=draw(mk(W,10)[1],10),[e,c]=mk(W,Math.round(H));draw(c,H);return e};
})();
