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
/* 一条路线存成长图：和首页一样，从现在往下走，一个年级一站 */
window.posterRoute=async k=>{const logo=await ready(),p=PATHS.find(q=>q.k===k),g=GRADE(),O10=stations(p).O,M=p.tree==='math',T=NOWD(),y0=T[1]>=9?T[0]:T[0]-1,
  S=O10,W=1080,rh=176,top=400,H=top+S.length*rh+230,[e,c]=mk(W,H),LX=250;
 c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#0B2A5B';c.fillRect(0,0,W,300);c.fillStyle='#FFE371';c.fillRect(0,300,W,8);c.fillStyle='#43A4E8';c.fillRect(0,308,W,8);
 c.drawImage(logo,W-56-190,54,190,190*logo.height/logo.width);let x0=56;if(M){const im=new Image;im.src=FLAGS[k==='uk'?'gb':k];await im.decode();c.drawImage(im,56,66,76,76);x0=152}
 c.fillStyle='#fff';font(c,900,66);c.fillText(p.n+(M?'路线':''),x0,128);c.fillStyle='#FFE371';font(c,700,34);c.fillText(g?`从 ${g} 年级开始`:'从头开始',56,196);c.fillStyle='#fff';font(c,400,28);text(c,p.say,56,240,W-112,38);
 const Y=i=>top+i*rh,yb=Y(S.length)+4;c.fillStyle='#1259AF';c.fillRect(LX-3,Y(0),6,yb-Y(0));let lg=0;
 const dot=(y,f)=>{c.beginPath();c.arc(LX,y,14,0,7);c.fillStyle=f;c.fill();c.lineWidth=6;c.strokeStyle='#1259AF';c.stroke()};
 S.forEach((s,i)=>{const y=Y(i),L=(M?LEVELS:LEVELS_CS)[s.lv];
  if(s.g!==lg||s.now){lg=s.g;c.textAlign='right';c.fillStyle='#012033';font(c,900,36);c.fillText(`${s.g} 年级`,LX-32,y+12);if(g){font(c,400,24);c.fillStyle='#476073';c.fillText(s.g===g?'现在':`${y0+s.g-g} 年 9 月起`,LX-32,y+48)}c.textAlign='left';dot(y,s.now?'#FFE371':'#fff')}
  c.fillStyle=L[3];c.beginPath();c.roundRect(LX+44,y-26,104,44,7);c.fill();c.fillStyle=L[4];font(c,900,25);c.textAlign='center';c.fillText(`难度 ${s.lv}`,LX+96,y+5);c.textAlign='left';
  c.fillStyle='#012033';let z=40;const nm=s.id?nick(s.id):s.zh;do{font(c,900,z--)}while(c.measureText(nm).width>560);c.fillText(nm,LX+168,y+9);
  const q=s.now?s.ans?.s:null,w=s.now?(q?(q[1]&&!gone(q[1])?`${short(q[1])} 截止报名`:`${short(q[2]||q[1])} 比赛`):''):s.y?`约 ${s.y} 年${s.m?` ${s.m} 月`:''}`:s.m?`${s.m} 月`:'';
  font(c,400,27);c.fillStyle='#476073';c.fillText([w,s.id&&GATE[s.id]?'要先晋级':'',s.gx?'有亲子共学':''].filter(Boolean).join('，'),LX+168,y+50);const e9=[s.up.length?'考得好，接着考 '+s.up.map(x=>nick(x.id)).join('、'):'',s.also.length?'也可以考 '+s.also.map(x=>x.id?nick(x.id):x.zh).join('、'):''].filter(Boolean).join('；');if(e9){let f=24;do{font(c,400,f--)}while(c.measureText(e9).width>W-LX-168-40&&f>15);c.fillText(e9,LX+168,y+88)}});
 dot(yb,'#1259AF');c.fillStyle='#012033';font(c,900,36);c.textAlign='right';c.fillText(k==='cn'?'升学':'申请大学',LX-32,yb+12);c.textAlign='left';
 c.fillStyle='#EEF4F9';c.fillRect(0,H-100,W,100);c.fillStyle='#476073';font(c,400,24);c.fillText(`难度按题目分五级，和年级没有关系。核对于 ${fmt(CHECKED)}，以主办方通知为准。`,56,H-42);return e};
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
