/* 画：每月配色、帆船、共学小画。网页和 PPT 共用。 */
(()=>{
// 天空、数字、海平线两条、浪、深海、天空上的字
window.PAL=[
['#0B2A5B','#17407F','#FFE371','#43A4E8','#6CA9DB','#1259AF','#FFFFFF'],
['#FCBFA3','#F7A884','#F56202','#FFFFFF','#F56202','#012033','#012033'],
['#CED7BC','#BAC6A2','#FFFFFF','#0D556E','#8DB59F','#0D556E','#012033'],
['#BDE0F5','#A2D2EE','#FFE371','#FFFFFF','#43A4E8','#1259AF','#012033'],
['#FFE371','#FFD23A','#FFFFFF','#F56202','#43A4E8','#1259AF','#012033'],
['#43A4E8','#2B93DD','#FFFFFF','#0070CA','#FFE371','#005FAE','#012033'],
['#FFA55F','#FF8F3C','#FFE371','#FFFFFF','#FFE371','#1259AF','#012033'],
['#1259AF','#0D4A96','#F5F0EE','#FFE371','#FFE371','#0A3F80','#FFFFFF'],
['#8DB59F','#79A48C','#F5F0EE','#F56202','#FFA55F','#0D556E','#012033'],
['#F56202','#DB5500','#FFE371','#FCBFA3','#FCBFA3','#012033','#012033'],
['#0D556E','#0A465B','#CED7BC','#FFE371','#CED7BC','#012033','#FFFFFF'],
['#042F62','#0A4283','#F5F0EE','#6CA9DB','#F5F0EE','#1259AF','#FFFFFF']];
const SAIL={ukmtoly:'英国中级|奥赛',usamo:'USAMO',fgh:'滑铁卢|解答题赛',ssc:'Swift|挑战赛',review:'讲错题',apprep:'大考|优先',apbook:'订考',portfolio:'作品集',logic:'逻辑题',project:'做作品',py:'Python|入门',algo:'算法|练习',mathbase:'补短板',college:'编程|预备',chsml:'高中|联赛',euclid:'欧几|里得',whartonds:'沃顿|数据赛',whartoninvest:'沃顿|投资赛',kangaroo:'袋鼠|数学',lingo:'语言学|奥赛',amcau:'澳洲|AMC',cmocn:'中国|CMO',aimoau:'澳洲|AIMO',csp:'CSP|J／S',cat:'CAT',noai:'NOAI'};
const wid=t=>[...t].reduce((n,c)=>n+(c>'\u2e80'?1:/[a-z0-9]/.test(c)?.62:c===' '?.3:.74),0);
window.wid=wid;window.sailText=c=>(SAIL[c.id]||c.name).split('|');
const letters=(lines,cx,cy,max,w)=>{const f=Math.min(max,w/Math.max(...lines.map(wid)));return lines.map((l,i)=>`<text x="${cx}" y="${cy+(i-(lines.length-1)/2)*f*1.08+f*.36}" font-size="${f.toFixed(1)}" text-anchor="middle">${l}</text>`).join('')};
window.letters=letters;
/* 520×600，帆绕桅杆收放 */
window.boat=lines=>`<g class="bt"><path class="s1" fill="#F5F0EE" d="M134 16C76 150 34 330 58 486 150 420 196 330 206 286Z"/><path fill="#6CA9DB" d="M206 286C190 350 140 430 58 486L128 470C170 420 206 380 224 340Z"/><path fill="#012033" d="M130 6 144 2 282 474 262 482Z"/><g class="s2"><path fill="#F5F0EE" d="M148 14C340 52 506 196 500 362 498 410 482 440 462 454 474 392 430 352 356 362 270 374 190 430 126 472 210 392 300 200 148 14Z"/><g class="nm" fill="#1259AF">${letters(lines,352,236,76,168)}</g></g><path fill="#012033" d="M54 484 266 420 270 432 58 498Z"/><path fill="#FFA55F" d="M84 556C190 494 340 460 508 402L484 484 90 570Z"/><path fill="#012033" d="M90 570 484 484 464 534C420 520 370 520 310 570Z"/></g>`;
/* 小船，80×80 */
window.dinghy=(a,b)=>`<svg viewBox="0 0 80 80" aria-hidden="true"><path fill="${a}" d="M36 4C62 14 74 34 70 54 58 48 44 50 30 56 42 40 44 22 36 4Z"/><path fill="#F5F0EE" d="M30 6C18 24 12 42 14 58 22 52 28 44 32 34Z"/><path fill="${b}" d="M8 66C28 60 52 58 76 52L66 72H14Z"/></svg>`;
/* 十二场共学的小画，200×150：a 主色 b 深色 c 亮色 */
window.ART=[
(a,b,c)=>`<path d="M30 110C60 10 120 10 170 48M30 110C80 140 150 130 170 48" fill="none" stroke="${b}" stroke-width="11" stroke-linecap="round"/><circle cx="30" cy="110" r="17" fill="${c}"/><path fill="${a}" d="m170 18 9 20 22 3-16 15 4 22-19-11-19 11 4-22-16-15 22-3z"/>`,
(a,b,c)=>`<path fill="${a}" d="M40 130V30L90 80Z"/><path fill="${b}" d="M40 130 90 80 140 130Z"/><path fill="${c}" d="m96 74 28-28 28 28-28 28z"/><path fill="${a}" d="M44 24H94L69 49Z"/><path fill="${b}" d="M156 78 180 54V130H146V106Z"/><circle cx="160" cy="30" r="14" fill="${c}"/>`,
(a,b,c)=>[[40,a],[100,c],[160,b]].map(([x,f],i)=>`<circle cx="${x}" cy="92" r="28" fill="${f}"/><circle cx="${x-9}" cy="86" r="4" fill="${i==2?'#fff':'#012033'}"/><circle cx="${x+9}" cy="86" r="4" fill="${i==2?'#fff':'#012033'}"/>${i==1?`<path d="M100 92 146 100 100 102Z" fill="#012033"/>`:`<path d="M${x-9} 104h18" stroke="${i==2?'#fff':'#012033'}" stroke-width="4" stroke-linecap="round"/>`}<path fill="#fff" d="M${x-24} 18h48v28h-18l-6 10-6-10h-18z"/><path d="M${x-13} 32h26" stroke="${i==1?'#F56202':'#012033'}" stroke-width="5"/>`).join(''),
(a,b,c)=>`${[0,1,2,3].flatMap(x=>[0,1,2].map(y=>`<rect x="${26+x*38}" y="${20+y*38}" width="34" height="34" rx="5" fill="${b}" opacity=".18"/>`)).join('')}<path d="M43 113V75H119V37H140" fill="none" stroke="${b}" stroke-width="9" stroke-linejoin="round"/><path fill="${b}" d="m138 22 24 15-24 15z"/><rect x="28" y="98" width="30" height="30" rx="6" fill="${a}"/><circle cx="38" cy="112" r="3.5" fill="#fff"/><circle cx="49" cy="112" r="3.5" fill="#fff"/><circle cx="157" cy="113" r="15" fill="${c}"/>`,
(a,b,c)=>`<path d="M52 44V104H92M52 44H92" fill="none" stroke="${b}" stroke-width="6"/><path fill="${a}" d="m52 14 30 30-30 30-30-30z"/><rect x="92" y="28" width="34" height="32" rx="5" fill="${c}"/><rect x="92" y="88" width="34" height="32" rx="5" fill="${c}"/><rect x="138" y="18" width="50" height="112" rx="7" fill="${b}"/>${[[0,28],[8,20],[8,26],[16,14],[0,22]].map(([i,w],k)=>`<path d="M${146+i} ${36+k*19}h${w}" stroke="${k%2?c:'#fff'}" stroke-width="6" stroke-linecap="round"/>`).join('')}`,
(a,b,c)=>`<rect x="26" y="46" width="78" height="78" rx="14" fill="${a}" transform="rotate(-12 65 85)"/>${[[46,72],[84,100],[65,86],[76,62],[54,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`).join('')}<rect x="108" y="28" width="66" height="66" rx="12" fill="${b}" transform="rotate(14 141 61)"/>${[[126,46],[156,76],[141,61]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`).join('')}<circle cx="146" cy="122" r="14" fill="${c}"/>`,
(a,b,c)=>`<rect x="38" y="58" width="124" height="76" fill="${b}"/>${[0,1,2,3,4,5].map(i=>`<path fill="${i%2?'#fff':a}" d="M${28+i*24} 22h24v34a12 12 0 0 1-24 0z"/>`).join('')}<rect x="52" y="104" width="96" height="30" fill="${c}"/><circle cx="76" cy="90" r="10" fill="#fff"/><path fill="${a}" d="M100 100V78l18 22z"/><rect x="124" y="80" width="18" height="20" fill="#fff"/>`,
(a,b,c)=>`<path d="M14 112H70L118 58H188" fill="none" stroke="${a}" stroke-width="12" stroke-linejoin="round"/><path d="M40 20V70L100 124H186" fill="none" stroke="${b}" stroke-width="12" stroke-linejoin="round"/><path d="M20 40H150V140" fill="none" stroke="${c}" stroke-width="12" stroke-linejoin="round"/>${[[30,112],[150,58],[40,40],[150,124],[100,40],[67,94]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="#012033" stroke-width="5"/>`).join('')}`,
(a,b,c)=>`<path fill="${a}" d="M18 22h76v62H58l-16 18V84H18z"/><path d="M40 40v26M40 53h14M72 40v26" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path fill="${b}" d="M106 48h76v62h-20v18l-16-18h-40z"/><circle cx="132" cy="74" r="11" fill="none" stroke="#fff" stroke-width="7"/><path d="M158 62v28M150 96h-26" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="30" r="11" fill="${c}"/>`,
(a,b,c)=>`<path fill="${b}" d="M136 96C160 78 194 86 192 108 190 130 160 134 136 122Z"/><path d="M150 92 172 126M166 87 186 118M148 118 178 90M164 126 190 104" stroke="${c}" stroke-width="4"/><circle cx="58" cy="42" r="14" fill="${b}"/><circle cx="118" cy="42" r="14" fill="${b}"/><path fill="${a}" d="M36 84C36 50 58 32 88 32s52 18 52 52c0 32-22 50-52 50S36 116 36 84Z"/><circle cx="68" cy="68" r="6.500" fill="#012033"/><circle cx="108" cy="68" r="6.500" fill="#012033"/><ellipse cx="74" cy="92" rx="18" ry="13" fill="${c}"/><ellipse cx="102" cy="92" rx="18" ry="13" fill="${c}"/><ellipse cx="88" cy="80" rx="12" ry="8" fill="#012033"/><path fill="#fff" stroke="#012033" stroke-width="3" stroke-linejoin="round" d="M77 102H99V124H77ZM88 102V124"/>`,
(a,b,c)=>[16,8,4,2,1].map((n,i)=>{const on=[1,0,1,1,0][i],x=8+i*38;return`<rect x="${x}" y="${on?26:44}" width="32" height="74" rx="6" fill="${on?a:b}"/>${on?[...Array(Math.min(n,8))].map((_,k)=>`<circle cx="${x+10+k%2*12}" cy="${40+(k>>1)*15}" r="4.2" fill="#fff"/>`).join(''):''}<rect x="${x}" y="128" width="32" height="9" rx="4" fill="${on?c:b}" ${on?'':'opacity=".4"'}/>`}).join(''),
(a,b,c)=>`<path d="M100 128C20 120 20 60 60 34M100 128C180 120 180 60 140 34" fill="none" stroke="${b}" stroke-width="11" stroke-linecap="round"/><circle cx="60" cy="32" r="18" fill="${a}"/><circle cx="140" cy="32" r="18" fill="${c}"/><path fill="${a}" d="m100 98 9 20 22 3-16 15 4 8H81l4-8-16-15 22-3z"/>`,
];
/* 每月天上的小东西，80×80：雪花、元宵灯笼、风筝、雨、太阳、粽子、冰棍、流星、满月、落叶、大雁、礼物 */
window.SEASON=[
`<g stroke="#6CA9DB" stroke-width="5" stroke-linecap="round">${[0,60,120].map(r=>`<path transform="rotate(${r} 40 40)" d="M40 8V72M30 14 40 24 50 14M30 66 40 56 50 66"/>`).join('')}</g>`,
`<path d="M40 2V14M40 62V78" stroke="#012033" stroke-width="3"/><ellipse cx="40" cy="38" rx="28" ry="22" fill="#F56202"/><path d="M40 16V60M27 19C20 32 20 45 27 57M53 19C60 32 60 45 53 57" fill="none" stroke="#FFE371" stroke-width="3"/><path fill="#FFE371" d="M29 12H51V19H29ZM29 57H51V64H29Z"/>`,
`<path fill="#F56202" d="M46 4 70 30 36 52Z"/><path fill="#FFE371" d="M46 4 36 52 18 22Z"/><path d="M36 52C24 58 40 64 28 70 22 73 18 72 12 78" fill="none" stroke="#012033" stroke-width="3" stroke-linecap="round"/><path fill="#1259AF" d="M36 60 28 56 28 66ZM22 70 30 74 24 66Z"/>`,
`<path fill="#fff" d="M20 46A15 15 0 0 1 20 17 20 20 0 0 1 56 16 15 15 0 0 1 62 46Z"/><path d="M24 56 20 68M40 56 36 74M56 56 52 68" stroke="#1259AF" stroke-width="5" stroke-linecap="round"/>`,
`<circle cx="40" cy="40" r="18" fill="#F56202"/><g stroke="#F56202" stroke-width="6" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(r=>`<path transform="rotate(${r} 40 40)" d="M40 6V13"/>`).join('')}</g>`,
`<path fill="#0D556E" d="M40 8 74 66C54 76 26 76 6 66Z"/><path fill="#8DB59F" d="M40 8 56 71C46 74 34 74 24 71Z"/><path d="M15 50 65 50M24 34 60 58M56 34 20 58" stroke="#F5F0EE" stroke-width="3"/>`,
`<path fill="#F5F0EE" d="M36 52H44V78H36Z"/><path fill="#F56202" d="M20 24a20 20 0 0 1 40 0V56H20Z"/><path fill="#FFE371" d="M20 36H60V46H20Z"/><path d="M31 22V30M49 22V30" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
`<path fill="#FFE371" d="m56 6 6 13 14 2-10 10 2 14-12-7-13 7 3-14L36 21l14-2Z"/><path d="M36 40 8 68M46 48 24 72M30 32 14 46" stroke="#6CA9DB" stroke-width="5" stroke-linecap="round"/>`,
`<circle cx="40" cy="38" r="28" fill="#FFE371"/><circle cx="31" cy="30" r="5" fill="#FFA55F"/><circle cx="50" cy="42" r="7" fill="#FFA55F"/><path fill="#F5F0EE" d="M2 62a9 9 0 0 1 10-9 13 13 0 0 1 24 3 8 8 0 0 1 4 15H10a9 9 0 0 1-8-9Z"/>`,
`<path fill="#FFE371" d="M12 62C6 30 32 8 68 10 70 44 50 68 20 60Z"/><path d="M6 72C24 54 40 38 56 24M30 48 28 32M42 37 58 40" fill="none" stroke="#012033" stroke-width="3.500" stroke-linecap="round"/>`,
`<g fill="none" stroke="#CED7BC" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M32 16 41 24 52 14M10 36 19 44 30 34M50 38 59 46 70 36M4 64 11 70 20 62M58 64 66 70 76 62"/></g>`,
`<path fill="#F56202" d="M12 34H68V74H12Z"/><path fill="#FFA55F" d="M8 24H72V38H8Z"/><path fill="#FFE371" d="M34 24H46V74H34ZM40 24C22 24 18 6 30 6 38 6 40 16 40 24 40 16 42 6 50 6 62 6 58 24 40 24Z"/>`,
];
})();
/* 2027-01-01 共学换了顺序，画跟着主题走 */
window.ART=[0,1,2,5,3,11,8,4,7,6,10,9].map(i=>window.ART[i]);
