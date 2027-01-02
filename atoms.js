/* 原子层：每场比赛是一个对象，20 项资料加来源和核对日期。
   data.js 放日期和基本信息；这里放分层、赛制、奖项、历史这些细节。查不到的不写，atom() 会把它列进 miss。
   D 的键：en 英文全名　zh 中文名　why 为什么在这一层　fmt 赛制和晋级　reg 报名方式　award 奖项　q 题型　topic 考什么　brief 简述和含金量　past 真题或样题　hist 历史　upd 核对日期 */
(()=>{
/* 五层：看题目比同年级的课内难多少，不看孩子几年级。名字、标准、参照、叶子颜色、字色 */
window.LEVELS=[null,
['入门','课内学得会，就能做大半','袋鼠数学、海狸','#FFE371','#012033'],
['热身','课内知识够用，后几题要多想一步','澳洲 AMC、SEAMO','#FFA55F','#012033'],
['进阶','要专门学过竞赛题型才考得好','AMC8 这一档','#F56202','#012033'],
['挑战','初中竞赛的内容要学完整','AMC10 这一档','#43A4E8','#012033'],
['高阶','高中竞赛内容，或者要写完整证明','AMC12 和奥赛','#0B2A5B','#FFFFFF']];
/* 计算机树的五层是学习的先后：逻辑、原理、编程，再分 12 个方向的初级和进阶 */
window.LEVELS_CS=[null,
['逻辑','不写代码，先看喜不喜欢','CAT、海狸',LEVELS[1][3],LEVELS[1][4]],
['原理','计算机怎么表示、怎么推理','ACSL、ILO、语言学',LEVELS[2][3],LEVELS[2][4]],
['编程','学一门语言，把想法写出来','UKCC、CCC、CSP',LEVELS[3][3],LEVELS[3][4]],
['方向初级','在 12 个方向里选一个试试','沃顿数据科学、picoCTF',LEVELS[4][3],LEVELS[4][4]],
['方向进阶','在这个方向上做到能拿出手','iGEM、全国信息学竞赛',LEVELS[5][3],LEVELS[5][4]]];
const L={1:'kangaroo smkc cml moems zijing teamup bebras cat',
2:'jmc amcau seamo sasmo huaxia gangao xiwang mathleague copo ilo acsl lingo wpf turing cipher jaio',
3:'amc8 gauss cjmc huashu bmmt mkasia simoc wtmc ukcc gesp cos calico teamscode mbit ccc csp lanqiao xinxi codequest coolest',
4:'amc10 imc jmo ukmtoly pcf fgh clmc csmc ctmc aimoau mmaths jhmt ccl usaco noai whartonds picoctf cyberpat technovation diamond hackem aiart waicy whartoninvest gamegala roblox sgadesign apai fll vex icc songqingling aidasai scodex',
5:'amc12 smc mcgmog euclid comc smo chsml arml pumac smt bmt aime usamo bmo cmoca amo cmocn imohkc imo noip noi ioi ioai usaaio kaggle battlecode igem pennapps advx aigchk ssc castic ncl trading swiftcn wro aichuang robocup ibcol'};
const LV={};for(const k in L)for(const id of L[k].split(' '))LV[id]=+k;
const T='2027-01-02',ASD='在阿思丹网站或小程序报名，也可以由学校统一报',SCH='由学校向主办方报名，个人报不了';
const D=window.DEEP={
amc8:{en:'American Mathematics Competition 8',why:'考的是初中数学，但排列组合、数论这些课内很少练，要专门学过才考得好。',fmt:'一轮，40 分钟。不晋级下一场，接着考 AMC10 是自己报名。',reg:ASD,award:'有个人奖和学校奖，奖牌分数线每年公布。都有参与证书和成绩报告。',q:'25 道单选，每题 1 分，答错不扣分',topic:'代数、几何、数论、组合',brief:'美国数学协会主办，是 AMC 系列的第一场。美国国家队就从这个系列里一步步选。',hist:'AMC 系列从 1950 年办到现在。',past:['官方页面有样题','https://aseeder.asia/amc8/'],upd:T},
amc10:{en:'American Mathematics Competition 10',why:'初中的代数、几何、数论、计数都要学完整，还要在 75 分钟里做 25 题。',fmt:'A、B 两场，可以都考，取高分。2026 年考到 100 分可以进 AIME。',reg:ASD,award:'有个人奖和学校团体奖。2026 年最高一档分数线是 A 卷 135、B 卷 136.5。',q:'25 道单选，75 分钟，满分 150',topic:'代数、几何、数论、组合',brief:'申请美国理工科的学生常考，也是通往 AIME 的入口。',hist:'AMC 系列从 1950 年办到现在。',upd:T},
amc12:{en:'American Mathematics Competition 12',why:'覆盖整个高中数学，还有三角、对数和复数，只是不考微积分。',fmt:'A、B 两场，可以都考，取高分。2026 年考到 85 分可以进 AIME。',reg:ASD,award:'有个人奖和学校团体奖。2026 年最高一档分数线是 144。',q:'25 道单选，75 分钟，满分 150',topic:'高中代数、几何、数论、组合',brief:'美国理工科申请里最常见的数学竞赛成绩之一。',hist:'AMC 系列从 1950 年办到现在。',upd:T},
aime:{en:'American Invitational Mathematics Examination',why:'先过 AMC10 或 AMC12 的分数线才能考，题目比 AMC 难一大截。',fmt:'2027 年改成只考一次。进美国数学奥赛主要看这场成绩。',q:'15 道填空',topic:'高中竞赛数学',brief:'从 2026–27 赛季起，AMC 分数只决定能不能来考，不再计入奥赛选拔。',upd:T},
usamo:{en:'USA (Junior) Mathematical Olympiad',why:'两天全是证明题，要先从 AIME 里选出来。',fmt:'主要按 AIME 成绩邀请，对国籍和居住地有要求。',q:'证明题',topic:'数学证明',brief:'美国国家队选拔的最后几步之一。',upd:T},
kangaroo:{zh:'袋鼠数学思维挑战',en:'Math Kangaroo',why:'题目多配图，贴近生活，没学过奥数也能做大半。',fmt:'个人赛一轮，按年级分 A–F 六级。团体赛 2–3 人一队，另外报名。',reg:ASD,award:'超级金奖前 5%，金奖前 15%，银奖前 30%，铜奖前 45%，每个年级单独评。',q:'A、B 级 24 道选择，C–F 级 30 道，都是 75 分钟。答错扣 1 分，不答不扣',topic:'图形、数、代数、逻辑',brief:'全球一起办的兴趣赛，重在让孩子喜欢上数学。',hist:'1991 年由两位法国数学老师创办，用“袋鼠”这个名字向澳大利亚的同类比赛致敬。',past:['官方页面有各级样题','https://aseeder.asia/mkchina/'],upd:T},
zijing:{en:'MathConceptition',why:'按课本框架出题，一个年级一套卷，只有后面几题要多想。',fmt:'资格轮拿金、银奖的 1–9 年级，可以去香港参加亚太总决轮，2027 年拟定在 7 月。',reg:ASD,award:'冠亚季军之外，金奖前 10%，银奖前 25%，铜奖前 50%。',q:'全是填空题。1–6 年级 30 道、50 分钟，7 年级起 20 道、60 分钟',topic:'课内数学、逻辑、图形',brief:'香港学校参加得多，适合看看孩子在本年级的位置。',hist:'2016 年在香港首届举办，2026 年进入内地。',upd:T},
seamo:{en:'South East Asian Mathematical Olympiad',why:'每个年级考自己那套卷，前面多是课内题，后面的填空题才是奥数题型。所以它的难度是 2，不是 5：名字里有“奥林匹克”，不等于难到奥赛。',fmt:'资格轮拿奖（前 40%）可以报名海外的 SEAMO X 全球轮。',reg:ASD,award:'金奖前 8%，银奖前 20%，铜奖前 40%，分年级评。',q:'20 道选择加 5 道填空，90 分钟。一年级考 Pre-A，15 道选择、40 分钟',topic:'奥数基础：数论、几何、计数、应用题',brief:'东南亚参加的人多，二十多个国家和地区有赛区。',hist:'2016 年由新加坡数学老师 Terry Chew 创办。',upd:T},
amcau:{en:'Australian Mathematics Competition',why:'前 20 题贴近课内和生活，最后 5 题才难，不学竞赛也能拿到不少分。',fmt:'一轮，按年级分 6 级。成绩好的可以接着报澳洲 AIMO。',reg:ASD,award:'一等奖约前 3%，二等奖约前 20%，三等奖约前 55%，分年级评。',q:'3 年级起 30 题，最后 5 题填空，60 或 75 分钟；1–2 年级 25 题、50 分钟。答错不扣分',topic:'课内数学、生活应用',brief:'参加人数多的校际数学赛，和美国 AMC 只是缩写相同。',upd:T},
aimoau:{en:'Australian Intermediate Mathematics Olympiad',why:'4 小时做 10 道题，要把推理写出来，初中竞赛的内容得学完整。',fmt:'一轮，不能用计算器。',reg:ASD,award:'一等奖约前 10%，二等奖约前 25%，三等奖约前 50%。',q:'10 道解答题，满分 35',topic:'数论、几何、代数、组合',brief:'澳大利亚数学联合会主办，接在澳洲 AMC 后面。',upd:T},
amo:{zh:'澳大利亚数学奥林匹克',en:'Australian Mathematical Olympiad'},
jmc:{en:'Junior Mathematical Challenge',why:'七年级以下就能考，前 15 题贴近课内，后 10 题才需要拆解。比 AMC8 好上手，和澳洲 AMC 放在一层。',fmt:'一轮。做得好的接着报进阶轮 JMO。',reg:ASD,award:'英国前 50% 的学生按 1:2:3 得金、银、铜奖，中国学生按同一条分数线。',q:'25 道单选，60 分钟，答错不扣分',topic:'算术、几何、逻辑',brief:'英国学校普遍参加，是英国数学赛的第一场。',hist:'主办方英国数学基金会（UKMT）成立于 1996 年。',upd:T},
jmo:{en:'Junior Mathematical Olympiad',why:'年级低，但要写完整过程，比 JMC 高一档。',fmt:'JMC 的进阶轮，2 小时。',reg:ASD,topic:'数学推理和表达',brief:'低年级里少有的、要求写推理过程的比赛。',upd:T},
imc:{en:'Intermediate Mathematical Challenge',why:'涉及一部分高中内容，后 10 题答错要扣分，和 AMC10 接近。',fmt:'一轮。接着按年级报 Cayley、Hamilton 或 Maclaurin 进阶轮，中国学生可以直接报。',reg:ASD,award:'英国约前 8% 金奖、前 25% 银奖、前 50% 铜奖。2026 年金奖线 61 分。',q:'25 道单选，60 分钟。第 16 题起答错扣分',topic:'代数、几何、数论、计数',brief:'主办方说每年有 70 多万学生参加它的各级比赛。',hist:'主办方英国数学基金会（UKMT）成立于 1996 年。',upd:T},
ukmtoly:{en:'Cayley / Hamilton / Maclaurin Mathematical Olympiad',why:'6 道大题，每题 10 分，过程写清楚才有分。',fmt:'IMC 的进阶轮：8 年级考 Cayley，9 年级考 Hamilton，10 年级考 Maclaurin。',reg:ASD+'，线上考',award:'优异奖约前 25%，荣誉奖约前 65%，前 100 名有金、银、铜牌。',q:'6 道解答题，120 分钟',topic:'证明和推理',brief:'从选择题走向证明题的一步，为 BMO 打底。',upd:T},
smc:{en:'Senior Mathematical Challenge',why:'考高中竞赛里的几何、数论和计数，和 AMC12 同一档。',fmt:'一轮。在英国，成绩好才受邀考 BMO；中国学生可以直接报 BMO 第一轮。',reg:ASD,award:'英国前 11% 金奖、前 33% 银奖、前 66% 铜奖。2026 年金奖线 71 分。',q:'22 道单选加 3 道填空，90 分钟，答错扣 1 分',topic:'高中几何、数论、组合',brief:'申请英国数学、计算机类专业的学生常考。',hist:'主办方英国数学基金会（UKMT）成立于 1996 年。',upd:T},
mcgmog:{en:'Mathematical Competition / Olympiad for Girls',why:'MOG 要写证明，MCG 只填答案。',fmt:'两个卷子同时考，任选一个。',reg:ASD,award:'优异奖约前 25%，荣誉奖约前 65%。2026 年起另发奖牌。',q:'5 道大题，每题 10 分',topic:'高中数学',brief:'专为高中女生办的比赛。',upd:T},
bmo:{en:'British Mathematical Olympiad',why:'整场都是证明题，没练过几乎拿不到分。',fmt:'两轮。第一轮约前 100 名水平进第二轮，英国国家队从第二轮里选。',reg:ASD+'，第一轮可以直接报',award:'金牌约英国前 20 名、银牌 21–50 名、铜牌 51–100 名，另有优异奖和荣誉奖。',q:'第一轮约 6 道、第二轮约 4 道证明题',topic:'数学证明',brief:'英国数学赛里分量最重的一场。',upd:T},
gauss:{en:'Gauss Contests',why:'和 AMC8 同一档，英文出题。',fmt:'一轮，学校自己选一天考。',reg:SCH,topic:'课内数学、逻辑',brief:'滑铁卢大学系列的第一场。',past:['官方历年真题和解答','https://cemc.uwaterloo.ca/resources/past-contests'],upd:T},
pcf:{zh:'滑铁卢 9–11 年级数学竞赛',en:'Pascal, Cayley and Fermat Contests',why:'60 分钟 25 题，最后一段要直接填数字，和 AMC10 接近。',fmt:'一轮。9 年级考 Pascal，10 年级考 Cayley，11 年级考 Fermat。',reg:SCH,q:'25 题，前两段选择，最后一段填 0–99 的整数',topic:'课内数学、逻辑推理',brief:'考过这几场，再考欧几里得会顺手很多。',past:['官方历年真题和解答','https://cemc.uwaterloo.ca/resources/past-contests'],upd:T},
fgh:{zh:'滑铁卢解答题竞赛',en:'Fryer, Galois and Hypatia Contests',why:'75 分钟 4 道大题，有的要把过程写全。',fmt:'一轮，9、10、11 年级各一套。',reg:SCH,q:'4 道大题，75 分钟，满分 40。有的只写答案，有的要写过程',topic:'课内数学、书写推理',past:['官方历年真题和解答','https://cemc.uwaterloo.ca/resources/past-contests'],upd:T},
euclid:{en:'Euclid Contest',why:'考整个高中数学，最后几题在滑铁卢的系列里最难。',fmt:'一轮，2.5 小时。',reg:SCH,q:'10 道大题，有的只写答案，有的要写全过程',topic:'高中数学',brief:'每年全球超过 2.5 万人参加，滑铁卢大学数学、计算机专业申请时会看。',past:['官方历年真题和解答','https://cemc.uwaterloo.ca/resources/past-contests'],upd:T},
csmc:{past:['官方历年真题和解答','https://cemc.uwaterloo.ca/resources/past-contests'],reg:SCH,upd:T},
ctmc:{past:['官方历年真题和解答','https://cemc.uwaterloo.ca/resources/past-contests'],reg:SCH,upd:T},
cjmc:{en:'Canada Jay Mathematics Competition',why:'分三段越来越难，和 AMC8 接近。',fmt:'一轮，90 分钟。',reg:ASD,award:'按全球排名评，前 25%、前 50% 有证书。',q:'15 道选择，分三段，满分 80',topic:'初中数学',brief:'加拿大数学会主办，是它三场公开赛里的第一场。',upd:T},
clmc:{en:'Canada Lynx Mathematical Competition',why:'范围贴课本，但第三段要初中竞赛的底子。',fmt:'一轮，90 分钟，考在 COMC 之前。',reg:ASD,award:'按全球排名评，前 25%、前 50% 有证书。',q:'15 道选择，分三段，满分 80',topic:'初高中数学',brief:'加拿大数学会主办，给想考 COMC 的学生练手。',upd:T},
comc:{en:'Canadian Open Mathematics Challenge',why:'最后 4 道是证明题，占一半分数。',fmt:'加拿大国家队的首轮选拔。达到分数线的中国学生可以受邀参加第二轮。',reg:ASD,award:'全球前 25% 优异奖，前 50% 荣誉奖，另按年级评。',q:'8 道简答加 4 道证明，150 分钟，满分 80',topic:'高中数学和证明',brief:'申请加拿大数学类专业时分量较重。',upd:T},
cmoca:{en:'Canadian Mathematical Olympiad'},
sasmo:{en:'Singapore and Asian Schools Math Olympiad',why:'一个年级一套卷，选择题多，大半用课内知识能做。'},
smkc:{zh:'新加坡袋鼠数学',en:'Singapore Math Kangaroo Contest'},
simoc:{en:'Singapore International Math Olympiad Challenge'},
smo:{en:'Singapore Mathematical Olympiad',why:'题目是中学奥赛水平，第二轮要写证明。',fmt:'初级、高级、公开三组，第一轮之后选人进第二轮。',award:'每组按两轮总分奖励前 30 名。',topic:'中学奥赛数学',brief:'新加坡数学会主办，面向在新加坡就读的中学生。'},
huaxia:{en:'Hua Xia Cup',fmt:'香港初赛、华南晋级赛、全国总决赛三轮。前一轮拿三等奖以上，才能报下一轮。',reg:'在主办方网站报名，要先通过网上评估。2027 年香港初赛免报名费，9 月 30 日截止。',award:'初赛个人奖按年级分：一等奖最多前 10%，二等奖再取 20%，三等奖再取 30%。',upd:T},gangao:{en:'Asia International Mathematical Olympiad Open, HK & Macau round',fmt:'初赛拿铜奖以上进晋级赛。2026 年初赛在 2.28–3.1，晋级赛在 4.19。',reg:'学校集体报或个人报',brief:'香港奥数路线上的常见比赛。',why:'多轮次的小学奥数赛，初赛题目不算深。',upd:T},
imohkc:{zh:'IMO 香港选拔赛',en:'IMO Preliminary Selection Contest, Hong Kong'},
huashu:{en:'Hua Shu Star'},xiwang:{en:'Hope Cup'},
chsml:{zh:'全国高中数学联赛',en:'China High School Mathematics League',why:'一试是高中难题，二试全是奥赛证明题。',fmt:'各省预赛、9 月联赛，各省选人进 11 月的全国决赛。',q:'一试 8 道填空加 3 道解答；二试是证明题',topic:'高中竞赛数学',brief:'国内高中数学竞赛的主线。',upd:T},
cmocn:{en:'China Mathematical Olympiad'},imo:{en:'International Mathematical Olympiad',hist:'第 67 届 2026 年在上海，第 68 届 2027 年在布达佩斯。',upd:T},
moems:{zh:'美国中小学数学奥林匹克',en:'Mathematical Olympiads for Elementary and Middle Schools',why:'每次只有 5 道题，重在讲清思路。',fmt:'11 月到 3 月共 5 次，由学校队参加。',reg:'学校组队，每队最多 35 人',award:'金针前 2%，银针前 10%，绣章前 50%，都有证书。',q:'每次 5 道题',topic:'小学和初中数学思维',upd:T},
mathleague:{zh:'“联合杯”美国团体数学赛',en:'Mathleague.org Team Contest',why:'单题不难，难在速度和配合。',fmt:'资格轮、全国轮、全球轮。',reg:'同校 4 或 6 人组队，'+ASD,award:'一等奖前 10%，二等奖前 30%，三等奖前 60%。',q:'速算、冲刺、目标、团队几个环节，高级组另有接力',topic:'数感、代数、几何',brief:'气氛热闹，适合和同学一起玩。',hist:'1997 年由曾任 ARML 主席的 Tim Sanders 创办。',upd:T},
cml:{zh:'北美数学联盟赛',en:'Continental Mathematics League',why:'一个年级一套卷，每轮都有简单题，贴着课内走。',fmt:'一轮。做完一组才发下一组，现场能看到排名。',reg:ASD,award:'金奖前 15%，银奖前 30%，铜奖前 45%，优秀奖前 70%。',q:'1–3 年级 18 题，4–9 年级 30 题，6 题一轮',topic:'课内数学、应用题',brief:'像闯关，适合第一次参赛的孩子。',hist:'1980 年由两位美国数学教练创办。',upd:T},
copo:{en:'Copernicus Olympiad',fmt:'资格轮 40 分以上可以报全球轮。',reg:ASD,q:'20 道选择，答错扣 1 分',upd:T},
arml:{en:'American Regions Mathematics League',why:'高中竞赛内容，接力和团队环节很考配合。',fmt:'ARML Local 一天考完。两场 Power Round 谁都能报，不是晋级关系。',reg:'6 人组队，'+ASD,q:'团队 15 题、个人 10 题、接力 3 轮',topic:'代数、几何、组合、概率',brief:'全美历史最久的团队数学赛之一。',hist:'1976 年创办，已经办了 50 届。',upd:T},
pumac:{en:'Princeton University Mathematics Competition',why:'团队证明题，要提前一周读数学材料。',fmt:'个人轮、团队轮、证明轮。A 组难，B 组给经验少的队。',reg:'5–8 人组队，'+ASD,award:'金奖前 20%，银奖前 35%，铜奖前 50%。',q:'填空和证明',topic:'代数、几何、组合、数论',brief:'普林斯顿大学的学生办的比赛。',hist:'2006 年创办。',upd:T},
smt:{en:'Stanford Math Tournament',fmt:'个人、团队、车轮战和证明轮。',reg:'5–6 人组队，'+ASD,award:'前 10 名高分奖，前 10% 卓越奖，前 25% 优秀奖。',q:'简答和证明',topic:'代数、几何、组合、微积分',upd:T},
bmmt:{en:'Berkeley mini Math Tournament',why:'初中竞赛题型，和 AMC8 接近，多了接力和解谜。',fmt:'一天里考个人、团队、接力和解谜。',reg:'5 人组队，'+ASD,award:'金奖前 10%，银奖前 20%，铜奖前 30%。',q:'个人 20 题，团队 20 题，接力 20 题',topic:'初中竞赛数学',brief:'伯克利的学生办给初中生的团队赛。',upd:T},
bmt:{en:'Berkeley Math Tournament',fmt:'个人挑战加团队车轮战。',reg:'组队，'+ASD,award:'全国金奖前 10%，银奖前 25%，铜奖前 40%。',upd:T},
cat:{zh:'CAT 国际青少年计算思维挑战',en:'Computational and Algorithmic Thinking',why:'不用写代码，也不用先学编程。',fmt:'一轮，按年级分 A–F 六级。',reg:ASD,award:'全球分一、二、三等奖，另有全国优秀奖。',q:'6 道单选加 3 道大填空，60 分钟，满分 36',topic:'逻辑、算法思路',brief:'和澳洲 AMC 同一个主办方，用来看孩子喜不喜欢计算机。',hist:'2005 年起由澳大利亚数学联合会主办。',upd:T},
bebras:{zh:'海狸国际计算思维挑战',en:'Bebras',why:'一题一个小故事，识字就能做，不用写代码。',fmt:'一轮。3–9 年级获奖的受邀参加亚洲总决战。',reg:ASD,award:'超级金奖前 5%，金奖前 15%，银奖前 30%，铜奖前 45%。',q:'选择和互动题，45 或 60 分钟',topic:'算法、信息表示、逻辑',brief:'全球参加人数多的计算思维活动，适合当第一场计算机比赛。',hist:'2004 年由立陶宛的 Valentina Dagienė 教授创立，“bebras”是立陶宛语的海狸。',past:['官方页面有各级样题','https://aseeder.asia/bebras/'],upd:T},
ukcc:{en:'The UK Coding Challenge',why:'从这里开始动手：8 年级以下拖模块，9 年级起写代码。',fmt:'一轮，机考，45 分钟。A 级 1–6 年级、B 级 7–8 年级，全是拖模块；C、D 级给 9 年级以上，要写代码。',reg:ASD,award:'一等奖前 10%，二等奖前 25%，三等奖前 50%。',q:'拖模块或写代码的闯关题',topic:'编程思维',past:['2025 年练习卷，免登录，点 Level A 或 Level B','https://oucc.seedasdan.org/index.php?action=user_competitions'],brief:'接替了牛津大学的编程思维挑战（OUCC）。',upd:T},
ilo:{en:'International Logic Olympiad',why:'考推理的规则，不写代码，也不用竞赛知识。高级组全英文，会更难。',fmt:'预选轮按分数选人进全球轮，中国区 12 个名额。',reg:ASD,award:'初级组金奖前 5%、银奖前 15%、铜奖前 30%；高级组前 5%、10%、15%。',topic:'逻辑推理',brief:'斯坦福大学参与创办的中学生逻辑赛。',hist:'2026 年首次进入中国。',upd:T},
acsl:{en:'American Computer Science League',why:'考进制、递归这些计算机的道理，小学组和非编程组不写代码。编程组要会写程序。',fmt:'12 月资格轮，前 65% 进第 2–4 轮，优胜的进全明星。',reg:ASD,award:'团队金奖前 10%，银奖前 25%，铜奖前 35%。个人按后三轮积分评奖。',q:'小学组 6 道短题、30 分钟；中学非编程组 10 道、50 分钟；编程组另有一道编程题',topic:'进制、递归、逻辑、数据结构',brief:'美国中小学生计算机比赛里历史较久的一个，考原理多于写代码。',hist:'有 40 多年历史。',upd:T},
calico:{zh:'CALICO 伯克利编程挑战',en:'California Informatics Competition',why:'会条件、循环和字符串就能开始，后面的题到大学水平。',fmt:'一轮，线上，初中和高中分开排名。',reg:'1–3 人组队，'+ASD,award:'全球前 1/12 金奖，前 1/4 银奖，前 1/2 铜奖。',q:'编程题，难度递增',topic:'编程、算法',brief:'内容和伯克利的计算机课接得上，适合考 USACO 之前练手。',upd:T},
cos:{zh:'新加坡小学编程奥林匹克',en:'Coding Olympiad Singapore',why:'拖模块闯关，报名就送 75 道练习题。',fmt:'一轮，60 分钟。',reg:ASD,award:'中国区金奖前 10%，银奖前 30%，铜奖前 60%。',q:'图形化闯关',topic:'图形化编程',upd:T},
usaco:{en:'USA Computing Olympiad',why:'要自己写程序、自己调试。铜级学完一门语言就能试，所以算算法方向的第一步；金级以上已经是进阶。',fmt:'铜、银、金、白金四级，每级考过了升级。线上三场之后有 US Open。',reg:'在官网注册账号，直接线上考，免费',q:'写程序解题',topic:'编程、算法、数据结构',brief:'美国国家队从这里选。申请计算机专业时，金级以上很有分量。',past:['官网公开历年题目','https://usaco.org/'],upd:T},
jaio:{zh:'美国初级人工智能奥赛',en:'USA Junior AI Olympiad',why:'要读懂短代码，懂一点概率和机器学习的说法。',fmt:'只有一轮，全球同一时间考。',reg:'在官网报名，要自己找监考老师',q:'40 道单选，60 分钟，满分 300',topic:'人工智能基础',brief:'2027 年是第一届，还谈不上含金量，适合好奇的孩子。',hist:'2026 年 11 月宣布创办。',past:['官方样题','https://www.usaaio.org/usa-j-aio/2027'],upd:T},
usaaio:{en:'USA–North America AI Olympiad',upd:T},
gesp:{zh:'CCF 编程能力等级认证',en:'Grade Examination of Software Programming',why:'考的是写程序的基本功，从图形化一级到 C++ 八级。',fmt:'一年四次，线下机考。图形化 1–4 级，Python 和 C++ 1–8 级。',reg:'在 GESP 官网报名',topic:'编程基础',upd:T},
picoctf:{zh:'picoCTF 网络安全挑战',en:'picoCTF'},
mbit:{en:'Montgomery Blair Informatics Tournament',past:['官网有历年题目','https://mbit.mbhs.edu/'],upd:T},
ioai:{en:'International Olympiad in Artificial Intelligence',upd:T},ioi:{en:'International Olympiad in Informatics',upd:T},
battlecode:{zh:'Battlecode 麻省理工机器人编程赛',en:'Battlecode',hist:'2001 年创办，是麻省理工办得最久的编程赛。',upd:T},
ssc:{zh:'苹果 Swift 学生挑战赛',en:'Swift Student Challenge',reg:'在苹果开发者网站提交作品，免费',q:'交一个三分钟能体验完的应用',topic:'应用开发、设计',upd:T},
whartonds:{zh:'沃顿高中数据科学赛',en:'Wharton High School Data Science Competition',upd:T},
turing:{zh:'艾伦·图灵密码竞赛',en:'Alan Turing Cryptography Competition',why:'不用会编程，但要能读英文故事、自己找规律。',fmt:'一章一条密码，没有总排名，可以领电子证书。',reg:'在官网看题，全世界都能玩',topic:'密码、推理',upd:T},
ccc:{en:'Canadian Computing Competition',reg:SCH,why:'分初级和高级，初级会循环就能做，高级要学过算法。',past:['官方历年真题和解答','https://cemc.uwaterloo.ca/resources/past-contests'],upd:T},
wro:{en:'World Robot Olympiad'},fll:{zh:'FIRST 乐高机器人赛',en:'FIRST LEGO League'},vex:{zh:'VEX 机器人赛',en:'VEX Robotics Competition'},robocup:{en:'RoboCupJunior'},
wpf:{en:'WPF Sudoku and Puzzle Grand Prix'},cipher:{en:'National Cipher Challenge'},noai:{en:'National Olympiad in AI, China'},
igem:{zh:'国际基因工程机器大赛',en:'International Genetically Engineered Machine'},technovation:{zh:'Technovation 青少年科技创业挑战',en:'Technovation Challenge'},
coolest:{zh:'Coolest 线上作品展',en:'Coolest Projects',why:'做过一个小程序或小游戏就能交，有人点评，不排名次。',fmt:'1 月开放提交，6 月直播展示。',reg:'在官网提交作品，免费',award:'不排名次，每件作品都有反馈',q:'交一件用代码做的作品',topic:'创意编程',upd:T},
kaggle:{zh:'Kaggle 数据竞赛',en:'Kaggle Competitions'},whartoninvest:{zh:'沃顿高中投资赛',en:'Wharton Global High School Investment Competition'},
};
/* 中文名在前：界面上先写看得懂的名字，缩写放后面 */
const han=/[\u4e00-\u9fa5]/;
window.zhOf=c=>DEEP[c.id]?.zh||(han.test(c.full)?c.full.split('，')[0]:c.name);
window.lvOf=c=>LV[c.id]||c.lv;
window.defOf=c=>(c.line==='math'?LEVELS:LEVELS_CS)[lvOf(c)];
/* 备赛计划：按层给的通用建议，不是主办方的要求 */
const PREP={math:[,'考前 2 周做一套旧题，熟悉题型就够。','考前 4–6 周，每周半套旧题，把错题讲给家长听。','考前 3–4 个月，先补计数和数论，最后一个月每周限时一套。','考前半年，代数、几何、数论、计数轮着补，最后两个月每周限时一套。','按一到两年准备。先把高中竞赛四块学完，再每周练证明。'],
cs:[,'考前 2 周玩十来道样题，熟悉题型就够。','考前 4–6 周，每周一个专题，例如二进制、流程图、逻辑。','考前 3 个月，会基本语法，每周做两道旧题。','考前半年，学排序、搜索、贪心，每周三道旧题，写完自己调试。','按一到两年准备。学完一门语言再学算法或机器学习，要有固定练习。'],
make:[,'两三周做一件小作品，写一段介绍。','一个月，先定主题再动手，留一周改。','三个月，找到伙伴，先做能跑的第一版。','半年，做一个真有人用的作品，写清问题和取舍。','按一年准备，要有固定团队和导师。']};
const MAKE='coolest ssc swiftcn technovation igem aichuang aiart roblox gamegala songqingling icc whartoninvest trading diamond advx pennapps waicy aigchk castic sgadesign apai ibcol scodex hackem fll vex wro robocup'.split(' ');
window.isMake=id=>MAKE.includes(id);
const CHECK=[['zh','中文名'],['en','英文名'],['from','国家'],['time','时间'],['stage','适合年级'],['form','形式'],['mood','性质'],['fmt','赛制'],['reg','报名方式'],['award','评奖'],['q','题型'],['topic','考核类别'],['lang','语言'],['past','真题或样题'],['brief','比赛简述'],['lv','难度层级'],['prep','备赛计划'],['hist','历史'],['route','所属路线'],['link','上下游比赛'],['gx','亲子共学'],['src','来源'],['upd','核对日期']];
const BN={A:'1–5 年级',B:'6–7 年级',C:'8–9 年级',D:'10–12 年级',E:'11–12 年级冲刺'};
/* 一场比赛的全部资料；miss 是还没查到的项 */
window.atom=id=>{const c=ALL.get(id),d=DEEP[id]||{},lv=lvOf(c),R=window.routesOf?routesOf(id):[],gx=GONGXUE.filter(g=>g[4].includes(id)),k=kindOf(c),wl=c.line==='wl';
 const inR=Object.keys(BN).filter(b=>Object.values(ROUTE[b]).some(a=>a.some(r=>r[0]===id))),ov=BANDS.filter(b=>b[0]!=='E'&&c.g[0]<=b[3][1]&&c.g[1]>=b[3][0]).map(b=>b[0]),st=inR.length?inR:ov;
 const o={id,zh:zhOf(c),en:d.en||(/^[\x20-\x7e]+$/.test(c.full)?c.full:''),from:fromOf(c),time:c.s.length?c.s:null,stage:st.map(b=>BN[b]),form:c.form,mood:moodOf(c)?{f:'趣味',s:'学术',fs:'趣味和学术都有'}[moodOf(c)]:isMake(id)?'作品':wl?'':lv<=1?'趣味':'学术',
  fmt:d.fmt,reg:d.reg,award:d.award,q:d.q||(/\d+ 道|选择题|填空题/.test(c.what)?c.what:''),topic:d.topic||{math:'数学',ct:'计算思维',code:'编程',robot:'机器人',logic:'逻辑',make:'作品和项目',sci:'科学',hum:'作文和人文',art:'艺术和体育'}[k],lang:c.lang,past:d.past,brief:d.brief||c.what,lv,wl:c.wl,why:d.why||(wl?'':c.line==='math'?`我们按题目难度放在这一层：${LEVELS[lv][1]}。`:`按学习顺序放在“${LEVELS_CS[lv][0]}”这一层：${LEVELS_CS[lv][1]}。`),
  soft:d.soft,own:!!d.prep,prep:d.prep||(wl?'':PREP[isMake(id)?'make':c.line==='math'?'math':'cs'][lv]),hist:d.hist,route:R.length?R.map(r=>r.n):window.inTier?.(id)?['12 个方向共用']:[],link:R.length?R:window.inTier?.(id)||null,gx:gx.length?gx:'none',src:c.src||(c.wl?WLSRC:''),upd:d.upd||c.upd||CHECKED};
 /* 作品和黑客松没有真题；不在路线里的比赛没有上下游，都不算缺资料 */
 const NA=new Set([...(isMake(id)||['kaggle','whartonds'].includes(id)?['past']:[]),...(o.route.length?[]:['route','link'])]);
 o.miss=CHECK.filter(([f])=>!NA.has(f)).filter(([f])=>!o[f]||Array.isArray(o[f])&&!o[f].length).map(x=>x[1]);o.all=CHECK.length;return o};
})();
