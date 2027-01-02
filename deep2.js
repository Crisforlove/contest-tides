/* 第二批细节和每场的备赛建议。soft:1＝按往届规则或公众号赛事指南整理，网页会提醒以当年通知为准 */
(()=>{
const T='2027-01-02',WX='在官网报名',A=(id,o)=>{DEEP[id]={...(DEEP[id]||{}),...o,upd:T}};
const S=(id,o)=>A(id,{...o,soft:1});
S('usamo',{reg:'不能自己报名，按 AIME 成绩邀请',q:'证明题，两天共 6 题',award:'成绩靠前的进美国队集训'});
S('aime',{reg:'不能自己报名，AMC10 或 AMC12 过线后由考点安排',award:'没有单独的奖牌，成绩决定能不能进美国数学奥赛'});
S('cmoca',{fmt:'由 COMC 高分者受邀参加，一天考完。',reg:'不能自己报名，要受邀',q:'5 道证明题，3 小时',topic:'数学证明',brief:'加拿大国家队选拔的关键一场。'});
S('amo',{fmt:'两天，受邀参加。',reg:'不能自己报名，要受邀',q:'证明题，两天共 8 题',topic:'数学证明',brief:'澳大利亚国家队选拔的一环。'});
S('cmocn',{fmt:'各省从高中联赛里选人组队，两天考完，成绩最好的进国家集训队。',reg:'不能自己报名，由省队派出',q:'6 道证明题，每天 3 道',topic:'数学证明',award:'分一、二、三等奖'});
S('imo',{fmt:'两天，每天 4.5 小时。每个国家最多 6 人。',reg:'由各国国家队派出',q:'6 道证明题，满分 42',topic:'代数、几何、组合、数论',award:'约一半选手有奖牌，金、银、铜大致是 1:2:3',brief:'中学生数学竞赛的最高一级。',hist:'1959 年在罗马尼亚第一次举办。第 68 届 2027 年在布达佩斯。'});
S('imohkc',{fmt:'一场笔试，成绩好的进香港队培训和后面的选拔。',reg:'由香港的中学推荐',topic:'代数、几何、数论、组合',brief:'香港队的第一步，只收香港学籍。'});
S('sasmo',{fmt:'一轮，一个年级一套卷。获奖的可以去 SIMOC。',q:'25 道，前 15 道选择，后 10 道填空，90 分钟',topic:'课内数学和奥数入门'});
S('chsml',{award:'各省评一、二、三等奖，成绩最好的进省队',reg:'由学校和省数学会组织报名',hist:''});
S('xiwang',{fmt:'春季个人赛，夏季团队赛。',topic:'课内数学和思维题'});
S('gauss',{q:'25 道单选，60 分钟'});S('ccc',{fmt:'一轮，分初级和高级。高级组成绩好的受邀参加加拿大计算机奥赛。',q:'每组 5 道编程题，3 小时',topic:'编程、算法'});
S('csp',{en:'Certified Software Professional, Junior / Senior',fmt:'两轮。9 月第一轮笔试，过线的 10 月下旬上机考第二轮。',reg:'在 CCF 网站报名，多由学校或机构老师带队',q:'第一轮选择和读程序，第二轮 4 道编程题',topic:'编程、算法、数据结构',award:'按省评一、二、三等级',brief:'国内信息学竞赛的入口。'});
S('noip',{en:'National Olympiad in Informatics in Provinces',fmt:'一场，11 月。要先在 CSP 提高级考到分数线。',reg:'由省里组织，CSP 过线才能报',q:'4 道编程题，4.5 小时',topic:'算法、数据结构',award:'分一、二、三等奖，一等奖可以参加省队选拔'});
S('noi',{en:'National Olympiad in Informatics',fmt:'两天上机，全国约 300 名选手参加。',reg:'由各省省队派出',q:'编程题，两天',topic:'算法、数据结构',award:'金、银、铜牌，金牌可以进国家集训队',brief:'国内信息学最高一级。'});
S('ioi',{fmt:'两天上机，每个国家最多 4 人。',reg:'由各国国家队派出',q:'编程题，每天 3 道、5 小时',topic:'算法、数据结构',award:'约一半选手有奖牌',hist:'1989 年在保加利亚第一次举办。2027 年在德国波茨坦。'});
S('usaco',{award:'没有奖牌，用铜、银、金、白金四个级别说明水平'});
S('whartonds',{fmt:'三个阶段：先交分析和预测，半决赛用幻灯片讲做法，前 5 名的队现场展示。',reg:'组队在官网报名，免费，要有老师带队',q:'分析一份体育比赛数据，做排名和预测',topic:'数据分析、统计、表达',award:'前 5 名进决赛展示',brief:'不考做题，考怎么从数据里得出结论。'});
S('whartoninvest',{fmt:'秋季做约 10 周的投资策略，前 50 名公布后，十来支队进全球决赛。',reg:'同校 4–6 人组队，由一位老师带，免费',q:'管理虚拟资金，写投资策略报告',topic:'投资、策略、写作',award:'看策略质量，不看赚了多少',brief:'沃顿商学院办给高中生的商赛。'});
S('trading',{en:'UT Dallas High School Top Trader / Stevens Trading Day',fmt:'两场分开报。达拉斯这场 6 月到 8 月线上；史蒂文斯这场 2 月线上一个月，前 25 名去现场三天。',reg:'个人在官网报名，史蒂文斯要满 15 岁',q:'用 100 万虚拟资金做交易',topic:'交易、风险控制',award:'按收益和表现排名'});
S('usaaio',{fmt:'三轮。第一轮线上，第三轮 2026 年在哈佛举行，之后选国家队。',reg:'在官网报名',topic:'机器学习的数学和编程',brief:'选拔美国队参加国际人工智能奥赛。2026 年美国队在国际赛拿了 2 金 3 银 3 铜。',q:'数学推导和写代码'});
S('noai',{en:'National Olympiad in AI, China',fmt:'先水平测试，再中国站。成绩好的进国家队选拔。',reg:'在官网报名',topic:'机器学习、编程',brief:'国际人工智能奥赛的中国区选拔。'});
S('ioai',{fmt:'个人赛加团队挑战。',reg:'由各国国家队派出',topic:'机器学习、编程',hist:'2024 年第一次举办，在保加利亚。2027 年在新加坡，由南洋理工大学等合办。'});
S('kaggle',{fmt:'每场比赛几周到三个月，线上交结果，实时排名。',reg:'注册账号就能参加；18 岁以下要家长同意，有的奖金赛不能领奖',q:'用给的数据训练模型、交预测结果',topic:'机器学习、数据分析',award:'大赛有奖牌和奖金，练习赛没有',brief:'全球最大的数据科学比赛平台，新手先从练习赛开始。'});
S('technovation',{fmt:'按 8–12、13–15、16–18 岁分三组，线上提交后逐级评选。',reg:'1–5 人组队，有导师指导，免费',q:'做一个解决社会问题的应用，再写商业计划',topic:'应用开发、产品、表达',brief:'全球中小学生的科技创业赛，原来只收女生，2027 年起加了男女都能报的混合赛道。'});
S('castic',{en:'China Adolescents Science and Technology Innovation Contest',fmt:'学校、省、全国逐级评审，8 月全国决赛。',reg:'由学校和省里推荐',q:'科技创新项目，加现场答辩',topic:'科学研究、创新',award:'分一、二、三等奖',brief:'中国科协等单位主办的国家级赛事。'});
S('ssc',{fmt:'一轮，提交后由苹果评审。2026 年在 2 月提交，3 月下旬公布。',award:'获奖者有奖品，少数优秀的受邀去苹果全球开发者大会'});
S('picoctf',{fmt:'线上两周左右，之后题目一直开放练习。',reg:'在官网注册，免费',q:'夺旗题：解密码、找网页漏洞、分析文件',topic:'网络安全、密码',award:'美国的中学队有名次奖，其他人可以参加但不领奖',brief:'卡内基梅隆大学办的，适合第一次接触网络安全。'});
S('cyberpat',{en:'CyberPatriot National Youth Cyber Defense Competition',fmt:'10 月起分几轮线上赛，成绩好的去全国决赛。',reg:'由教练注册队伍',q:'给虚拟电脑找漏洞、做加固',topic:'系统和网络安全',brief:'美国空军协会主办。'});
S('ncl',{en:'National Cyber League',fmt:'10 月练习和个人赛，11 月团队赛。',reg:'在官网报名，要交报名费',q:'九类夺旗题',topic:'密码、取证、网页和网络安全',award:'有个人和团队排名，每人拿到一份能力报告'});
S('battlecode',{fmt:'1 月一个月，中间几次冲刺赛，最后是总决赛。中学队有单独的资格赛。',reg:'组队在官网报名，免费',q:'写程序指挥一支虚拟军队',topic:'编程、策略、寻路',award:'总奖金超过 4 万美元'});
S('gamegala',{en:'GameGala',fmt:'每年春季，3 月底截止。',reg:'个人或组队，在官网提交',q:'交一个原创小游戏并演示',topic:'编程、游戏设计',brief:'从小学到高中都能参加。'});
S('roblox',{en:'Roblox National Arena',fmt:'5–6 月报名，7–8 月比赛。',q:'做一个能玩的 Roblox 游戏',topic:'游戏设计、场景搭建',brief:'用可视化工具，更看重好不好玩。'});
S('aiart',{fmt:'3–6 月报名，7–8 月比赛。',q:'用 AI 工具创作图像或视频',topic:'创意、审美',brief:'文化和旅游部艺术发展中心主办。'});
S('waicy',{en:'World Artificial Intelligence Competition for Youth',fmt:'秋季提交，12 月决赛。分 AI 创意艺术、AI 社会影响、AI 技术创新几个赛道。',reg:WX,q:'AI 作品或项目，加讲解',topic:'人工智能应用'});
S('aigchk',{en:'Hong Kong International AIGC Competition',fmt:'4 月开报，12 月底截止，次年 2 月公布。',reg:'线上提交作品',q:'数字人、动画、互动内容',topic:'AI 创作、文化'});
S('diamond',{en:'Diamond Challenge',fmt:'1 月交方案，优胜队 4 月去全球峰会路演。',reg:'2–4 人组队，在官网报名',q:'商业或社会创新方案，加路演',topic:'创业、表达',award:'有奖金和创业指导'});
S('advx',{en:'AdventureX',fmt:'一场 72–120 小时的线下黑客松。',reg:'在官网申请，要审核',q:'做一个软硬件产品并展示',topic:'产品、编程、合作',brief:'国内规模较大的青年黑客松。'});
S('pennapps',{en:'PennApps',fmt:'48 小时线下黑客松。',reg:'在官网申请',q:'做一个产品，讲给评委听',topic:'编程、产品',brief:'宾夕法尼亚大学学生办的黑客松。'});
S('hackem',{en:'HackEMinds',fmt:'线上四周，2 月初开始，3 月初截止。',reg:'在线报名，要满 13 岁',q:'按主题做一个应用、游戏或小工具',topic:'编程、设计'});
S('sgadesign',{en:'Shenzhen–Hong Kong–Macao Youth Creative Design Competition',fmt:'3 月截止并终审，5 月颁奖。',reg:'线上提交作品',q:'发明、新媒体或设计作品',topic:'设计、创意'});
S('apai',{en:'APAI Asia-Pacific Youth AI Innovation Competition',fmt:'5–9 月报名，10 月中华区决赛，次年 1–2 月亚太决赛。',reg:WX,q:'AI 编程、创意发明、机器人几类赛项',topic:'人工智能、创新',brief:'亚太人工智能教育学会等机构主办。'});
S('swiftcn',{en:'National Swift Student Showcase, China',q:'交一个 Swift 作品，分创意、探索、挑战组',topic:'应用开发、设计'});
S('igem',{fmt:'年初组队，做到 10 月，最后在全球大会展示。',reg:'由学校或机构组队注册，要有实验室和导师，费用较高',q:'合成生物学项目：实验、建模、网页、展示',topic:'生物、编程、项目管理',award:'达到标准就有金、银、铜奖，另有单项奖',brief:'最考综合能力的一个，不只是生物。'});
S('fll',{fmt:'一个赛季：地区赛、全国赛，再到国际赛。',reg:'组队报名，通常由学校或机构带',q:'乐高机器人闯关，加研究项目展示',topic:'机器人、编程、合作',brief:'FIRST 机构从 1989 年办到现在，这是给小学和初中的一档。'});
S('vex',{fmt:'一个赛季：地区赛攒名额，再进全国赛和世锦赛。',reg:'组队报名，通常由学校或机构带',q:'搭机器人，现场合作和对抗',topic:'机器人、编程、工程'});
S('wro',{fmt:'各国选拔，优胜队去国际决赛。',reg:'2–3 人组队，由所在国家的组织方报名',q:'机器人任务赛或创意作品',topic:'机器人、编程'});
S('robocup',{fmt:'各国选拔，再去世界赛。',reg:'由所在国家的组织方选拔',q:'机器人足球、救援或表演',topic:'机器人、人工智能',hist:'RoboCup 从 1997 年办起，目标是让机器人在本世纪中叶踢赢人类世界冠军。'});
S('icc',{en:'Invention Convention China',fmt:'3–5 月报名，6 月省赛，7–8 月决赛。',reg:'个人或 4 人以内组队',q:'发明作品、过程记录和答辩',topic:'发明、表达'});
S('songqingling',{en:'Soong Ching Ling Children\'s Invention Award',fmt:'2–4 月报名，8 月决赛。',q:'发明、人工智能或科技绘画作品',topic:'发明、创意'});
S('aichuang',{en:'China Youth AI Innovation Challenge',fmt:'4–6 月报名，选拔后 8 月全国决赛。',q:'AI 作品、机器人、编程',topic:'人工智能、机器人'});
S('ibcol',{en:'International Blockchain Olympiad',fmt:'1–6 月地区赛，11 月左右决赛，有中学组。',reg:'组队，通过所在地区的赛区报名',q:'白皮书和原型',topic:'区块链、密码学、方案写作'});
S('scodex',{en:'SummerCodeX',fmt:'7 月中下旬，线上。',reg:WX,q:'做一个扩展现实或区块链应用',topic:'编程、新技术'});
S('lingo',{en:'International Olympiad in Linguistics, China (IOLC)',fmt:'三步：区域站 3 小时 4 道题，成绩好的进中国站，再选国家队去国际赛。分新秀级和专业级，自己选。',reg:'在 iolc.org.cn 网上报名，个人或 2–4 人组队都行，可以跨校。这是服务方的网站，主办方官网我们没能打开。上一季 9 月 10 日开放、12 月 1 日截止，区域站 300 元一人。',q:'给几句陌生语言，自己找规律再翻译',topic:'语言、逻辑推理',brief:'不用懂外语，也不用背语法。',award:'国际赛有金、银、铜牌'});
S('wpf',{fmt:'全年八轮左右，每轮 90 分钟，想参加哪轮都行。',reg:'在官网注册，免费',q:'数独和逻辑谜题',topic:'逻辑推理',award:'按全年积分排名'});
S('gesp',{q:'选择、判断和编程题。1–4 级 2 小时，5–8 级 3 小时',award:'过一级发一级证书，全是电子证书'});
S('jaio',{award:'2027 年第一届，奖项还没公布'});
/* 每场单独的备赛建议（我们的建议，不是主办方要求） */
const P={kangaroo:'考前两周做一套对应级别的样题。先读图再算，不会的空着，答错要扣分。',cml:'练读题就够，它贴着课内。考前做两轮 6 题限时，习惯做完一组再下一组。',mathleague:'和队友一起练，先分好谁做速算、谁检查。每周一次限时口算。',zijing:'把本年级课本过一遍，再做一套填空题，练把答案写准。',amcau:'前 20 题求稳，留 20 分钟给最后 10 题。做两套旧卷就够。',seamo:'先补三块：数论、计数、几何面积。考前六周每周半套，重点练填空题。',sasmo:'前 15 道选择求快，时间留给后 10 道填空。做本年级两套旧题。',amc8:'准备三个月：第一个月补计数，第二个月补数论和几何，第三个月每周一套、40 分钟掐表。答错不扣分，不留空。',jmc:'和 AMC8 一起准备，多练两套英国卷，熟悉英文说法。答错不扣分，先保前 15 题。',gauss:'做两套官方旧题就能熟悉，重点练英文应用题。',bmmt:'组队练接力：上一棒算错，下一棒全错，所以先练准再练快。',amc10:'准备半年：代数、几何、数论、计数各一个月，最后两个月每周一套 75 分钟。目标先做稳前 15 题。',amc12:'先补三角、对数、复数，再做近五年的卷。和 AMC10 错题放一起复习。',aime:'每周一套旧题，15 道只求做对 5–7 道。答案是 0–999 的整数，每题都要验算。',usamo:'每周写两道完整证明，请老师逐句改。先从数论和不等式开始。',imc:'刷两套旧卷，专门练后 10 题里哪些该放弃，因为答错要扣分。',jmo:'每天写一道题的完整过程，念给别人听，听得懂才算写清楚。',ukmtoly:'六道大题先挑三道写满分，比六道都写一半更值。',smc:'和 AMC12 一起准备，答错扣分，没把握的不填。',bmo:'提前半年练证明。第一轮先写完整一道题，再想下一道。',cjmc:'做完 AMC8 就可以试，不用另外准备很多。',clmc:'当作 COMC 的模拟，练前两段求稳。',comc:'后 4 道证明题占一半分，考前两个月每周写两道。',cmoca:'和奥赛一样准备：每周写证明，做历年题。',pcf:'最后 5 题要直接填数字，平时就练不看选项做题。',fgh:'练把每一步理由写出来，过程分很多。',euclid:'前 7 题是课内加深，先全对。后 3 题挑会的写过程。',aimoau:'4 小时很长，先练一坐两小时不分心。答案要写理由。',amo:'由澳大利亚奥赛培训营安排，自己先做历年证明题。',simoc:'现场有团队和动手环节，去之前练一套 SASMO 复习就好。',smo:'先做初级组近三年的卷，第二轮要写证明，提前练。',xiwang:'做本年级两套旧题，熟悉填空为主的节奏。',huashu:'多轮次，先看当年的章程，再做往年华杯赛的题。',chsml:'一试求快求稳，二试要专门学奥赛四块，按两年准备。',cmocn:'进了省队以后跟队集训。',imo:'由国家队集训安排。',huaxia:'初赛贴近课内，做两套旧题。晋级后再补数论和计数。',gangao:'先做初赛旧题，拿到铜奖以上再准备晋级赛。',imohkc:'补齐代数、几何、数论、组合四块，做近五年的选拔卷。',
bebras:'玩十道样题，让孩子讲为什么。不用报班。',cat:'练画表格和画路线图。后三道大题先从小数字试起。',acsl:'一轮一个主题，考前两周学那一个主题就好。第一轮先学进制。',ilo:'认会“且、或、非、如果”这几个符号，再做真假话的题。',lingo:'每周一道，把例句列成表，先找重复的部分。',turing:'一章一章跟着做，卡住了就先看提示。全家一起玩最好。',wpf:'先只做数独那条线，挑自己会的题型拿分。',ukcc:'拖模块闯关，提前玩会循环和条件就够。',gesp:'一级一级考，别跳级。考前把这一级的官方样题做一遍。',calico:'先会循环和字符串，和队友分题，简单题先拿。',ccc:'初级组做完近五年前三题就能考，高级组要先学算法。',csp:'第一轮练读程序，第二轮每周两道旧题，注意文件读写的格式。',usaco:'铜级先练模拟和枚举，做完最近三年的铜级题再考。卡在银级就补搜索和前缀和。',noip:'按省里的训练计划走，重点是动态规划和图论。',noi:'跟省队集训。',ioi:'跟国家队集训。',usaaio:'先学 Python、线性代数和概率，再做一遍第一轮旧题。',noai:'会 Python 以后学机器学习基础，先考水平测试。',ioai:'由国家队集训安排。',jaio:'先做官方样题，补概率和读短代码。',whartonds:'找 3–4 人，先用一份公开的球赛数据练做排名，再练五分钟讲清楚。',kaggle:'先做“泰坦尼克号”和房价两个练习赛，看懂别人的公开代码。',whartoninvest:'先定分工：研究、记录、写作。每周开一次会，写下为什么买。',trading:'先用小额虚拟账户练一个月，给自己定止损规则。',picoctf:'从“通用技能”和“密码”两类开始，每天一题，把解法记下来。',cyberpat:'学 Windows 和 Linux 的基本设置，按检查清单一项项来。',ncl:'先打 picoCTF 攒经验，再用它的练习场熟悉题型。',technovation:'先访问五个人，问清楚问题，再做应用。商业计划留两周写。',castic:'提前一年定题，每周写研究记录。评审很看重过程是不是孩子自己做的。',ssc:'做一个只讲一件事的小应用，三分钟内让人明白。留一周找人试用。',diamond:'先写一页纸：谁有这个问题、怎么解决、怎么赚钱。然后练讲。',advx:'去之前准备好一套常用工具和模板，现场先做最小的能用版本。',pennapps:'和 AdventureX 一样，先定能在一天内做完的范围，留半天准备讲解。',hackem:'四周里第一周定题，第二、三周做，最后一周改和写说明。',igem:'前一年就要找好导师和实验室，提前学基础分子生物。',fll:'每周练两次，机器人任务和研究项目分开练，赛前三次完整彩排。',vex:'先搭稳底盘，再加机构。每周记录改了什么、为什么改。',wro:'按当年规则搭场地，反复跑同一条任务，先求每次都成功。',robocup:'先学传感器和循线，再选足球、救援或表演中的一项。',icc:'从家里一个小麻烦开始，做原型，留好每次失败的记录。',aichuang:'先选赛项，再按当年规则准备，别三样都报。',gamegala:'先做一关能玩的，找三个朋友试玩，再加内容。',roblox:'先玩十个同类游戏，写下好玩在哪里，再动手。',battlecode:'先让机器人会走、会采集，再想策略。每天看一次对战回放。',aiart:'先定想讲的故事，再挑工具。留下修改过程。',waicy:'先选赛道，做一份三分钟的讲解。',aigchk:'提前三个月定主题，文化资料要自己查证。',sgadesign:'从身边的人要什么开始画草图，做三个版本再选。',apai:'先看清当年赛项，再按一项准备。',swiftcn:'可以和苹果的学生挑战赛用同一件作品，按两边的要求各改一版。',ibcol:'先弄懂哈希和签名，再写两页方案说明为什么非用区块链不可。',scodex:'先会做网页，再学一个区块链或扩展现实的入门教程。'};
for(const k in P)DEEP[k]={...(DEEP[k]||{}),prep:P[k]};
/* 真题页，2027-01-01 逐个打开看过 */
const PS={jmc:['官方免费历年真题，先选比赛名','https://ukmt.org.uk/competition-papers'],jmo:['官方免费历年真题，先选比赛名','https://ukmt.org.uk/competition-papers'],imc:['官方免费历年真题，先选比赛名','https://ukmt.org.uk/competition-papers'],smc:['官方免费历年真题，先选比赛名','https://ukmt.org.uk/competition-papers'],ukmtoly:['官方免费历年真题，先选比赛名','https://ukmt.org.uk/competition-papers'],mcgmog:['官方免费历年真题，先选比赛名','https://ukmt.org.uk/competition-papers'],bmo:['官方历年真题，1993 年起','https://bmos.ukmt.org.uk/home/bmo.shtml'],cmoca:['官方历年真题和解答','https://cms.math.ca/competitions/cmo/'],cjmc:['2026 年官方解答','https://cms.math.ca/competitions/cjmc/cjmc2026/'],comc:['2026 年参考解答（非官方）','https://cms.math.ca/competitions/comc/comc2026/'],pumac:['官方历年真题','https://jason-shi-f9dm.squarespace.com/archives'],imo:['官方历年真题','https://www.imo-official.org/problems/'],usaaio:['官方历年真题','https://www.usaaio.org/usa-na-aio/past-problems'],gesp:['官方每次考试的真题','https://gesp.ccf.org.cn/101/1010/index.html'],teamscode:['往届比赛页面','https://www.teamscode.org/contests/'],battlecode:['往届规则和资料','https://battlecode.org/past.html'],turing:['往届比赛存档','https://www.maths.manchester.ac.uk/cryptography/archive.php'],ioai:['官方往届题目','https://ioai-official.org/resources/']};
for(const k in PS)if(!DEEP[k]?.past)DEEP[k]={...(DEEP[k]||{}),past:PS[k]};
/* 在哪考、考哪级、多少钱：2027-01-01 从报名页逐场抄的。页面没写的不填 */
const SC='在合作学校里考，学校可以申请线上',AF=[[1,2,'A'],[3,4,'B'],[5,6,'C'],[7,8,'D'],[9,10,'E'],[11,12,'F']];
const EX={kangaroo:{at:SC,grp:AF},cat:{at:'学校纸考、机考或线上',grp:AF},ilo:{at:'在学校机考',grp:[[5,8,'初'],[9,12,'高']]},mathleague:{at:'资格轮和全国轮在线上考'},zijing:{at:SC},amc8:{at:SC},
acsl:{at:'线上或学校机考',grp:[[3,6,'小学']]},bebras:{fee:'每人 150 元'},seamo:{at:SC,grp:[[1,1,'Pre-A'],[2,3,'A'],[4,5,'B'],[6,7,'C'],[8,9,'D'],[10,11,'E'],[12,12,'F']]},amcau:{at:SC,grp:[[1,2,'Pre-A'],[3,5,'A'],[6,7,'B'],[8,9,'C'],[10,11,'D'],[12,12,'E']]},
ukcc:{at:'线上或学校机考，线上要有带摄像头的电脑和手机',grp:[[1,6,'A'],[7,8,'B'],[9,10,'C'],[11,12,'D']]},cos:{at:'线上或学校机考',grp:[[2,4,'A'],[5,6,'B']]},imc:{at:SC},aimoau:{at:SC},cjmc:{at:SC}};
for(const k in EX)DEEP[k]={...(DEEP[k]||{}),...EX[k]};
})();
/* 第三批（2027-01-02）：逐个打开官网和百科核对，只补空白项，不改前面写过的 */
(()=>{
const W='https://en.wikipedia.org/wiki/',N=(id,o)=>{const d=DEEP[id]=DEEP[id]||{};for(const k in o)if(!d[k])d[k]=o[k];d.upd='2027-01-02'};
const CE=['官方历年真题和解答','https://cemc.uwaterloo.ca/resources/past-contests'],CUP='全校最高分、又过了奖牌线的得奖牌；有优秀证书。加拿大境内另有全国奖金。',NOI=['官网资料，历年题也能在洛谷按名字搜到','https://www.noi.cn/'];
N('seamo',{past:['官网有各组样卷下载','https://seamo-official.org/']});
N('acsl',{past:['官方样卷，四轮都有','https://www.acsl.org/get-started/study-materials']});
N('amcau',{past:['官方练习题和往年卷','https://amt.edu.au/past-papers'],hist:'1976 年先在堪培拉一带举办，1978 年推广到全国。'});
N('aimoau',{past:['官方往年卷入口','https://amt.edu.au/past-papers']});
N('cat',{past:['2025 年高级组官方样题','https://amt.edu.au/wp-content/uploads/2026/05/2025-CAT-Senior-sample-problems.pdf']});
N('ilo',{past:['斯坦福官方样题','https://logical.stanford.edu/intrologic/olympiad/samples.php'],q:'逻辑网格、推理和证明，也有生活里的谜题'});
N('gauss',{award:'本校前 25% 得优秀证书（至少 4 人参加）；年级第一另有证书（至少 10 人参加）。'});
N('pcf',{award:CUP});N('fgh',{award:CUP});
N('euclid',{award:'全校最高分、又过了奖牌线的得奖牌。加拿大前 5 名各 500 加元，再往后 10 名各 200 加元。'});
N('csmc',{en:'Canadian Senior and Intermediate Mathematics Contests',fmt:'一轮，在学校笔试。9、10 年级考中级，11、12 年级考高级。',q:'9 道题，6 道只写答案，3 道要写过程',award:'全校最高分、又过了奖牌线的得奖牌。加拿大前 5 名有奖金。'});
N('teamup',{en:'Team Up Challenge',fmt:'学校自己办，4 人一队，共四个环节。2027 年 6 月 1 日起开放题目。',reg:'由老师向滑铁卢大学订购，不能个人报名',q:'团队卷 15 题，另有三个合作环节',award:'不收成绩，也不排名，重在合作',past:CE});
N('jmo',{q:'6 道解答题，满分 60，要写过程（2025 年起）',award:'前 25% 得优异证书，再往后 40% 得优秀证书。'});
N('ukmtoly',{hist:'中级挑战由 Tony Gardiner 在 1987 年发起，1996 年起归英国数学信托。'});
N('bmo',{hist:'1965 年起就有试卷，英国国家队从这里选。'});
N('comc',{hist:'1996 年创办。'});
N('cmoca',{hist:'1969 年第一次举办。',award:'金、银、铜奖和荣誉奖，在加拿大考的有奖金。'});
N('clmc',{q:'15 道单选，分三段，满分 80，90 分钟'});
N('usaco',{hist:'1993 年由 Don Piele 教授创办。'});
N('aime',{hist:'1983 年创办。'});
N('usamo',{hist:'1972 年第一次举办，2010 年起另设低年级的 USAJMO。'});
N('amo',{hist:'澳大利亚的数学奥赛项目始于 1979 年。',past:['2020 年官方试卷和解答','https://amt.edu.au/wp-content/uploads/2020/05/AMO-2020-paper-and-solutions.pdf']});
N('chsml',{hist:'1981 年第一届，25 个省市区参加。2021 年起也叫全国中学生数学奥赛初赛或预赛。'});
N('cmocn',{hist:'1986 年 1 月从“数学冬令营”开始。'});
N('noi',{hist:'1984 年第一届，当时叫全国青少年程序设计竞赛。',past:NOI});
N('noip',{hist:'1995 年创办，2019 年停办一年，2020 年恢复，只留提高组。',past:NOI});
N('csp',{hist:'2020 年起取代原来的 NOIP 初赛。',past:NOI});
N('gesp',{past:['官网每次认证后公布真题','https://gesp.ccf.org.cn/']});
N('ioi',{past:['官方历年题目','https://ioinformatics.org/page/contests/10']});
N('picoctf',{hist:'2013 年由卡内基梅隆大学创办。',past:['官方练习场，可以做往年题','https://play.picoctf.org/practice']});
N('cyberpat',{hist:'2009 年第一次试办。'});
N('wro',{hist:'2004 年第一届。'});N('fll',{hist:'1998 年发起，1999 年第一个赛季。'});N('vex',{hist:'2007 年第一个赛季。'});
N('igem',{hist:'2003 年从麻省理工的一门课开始，2004 年变成比赛。'});N('kaggle',{hist:'2010 年 4 月上线。'});
N('robocup',{hist:'2000 年第一次办青少年组国际赛，在墨尔本。'});
N('smo',{hist:'1956 年就有了，分初级、高级和公开组。',past:['官方样题','https://sms.math.nus.edu.sg/html/download/sample_smo_questions.pdf']});
N('sasmo',{hist:'2006 年在新加坡创办。'});
N('calico',{past:['官方往年题','https://calico.cs.berkeley.edu/problems/']});
N('smt',{hist:'由斯坦福的学生数学俱乐部举办，已有 20 多年。',past:['官方往年题','https://www.stanfordmathtournament.com/past-tests/problems'],q:'简答和证明'});
const BK=['官方往年卷','https://berkeley.mt/archives/'];
N('bmt',{past:BK,q:'车轮战 9 组，每组 3 题；个人挑战分综合和专项',hist:'由伯克利的学生社团举办，已有 16 年。'});N('bmmt',{past:BK});
N('mbit',{fmt:'最多 3 人一队，按水平分三个组别。',reg:'在官网报名',q:'编程题',award:'每个组别的前几名有奖品',past:['官方往年题','https://mbit.mbhs.edu/archive']});
N('teamscode',{en:'TeamsCode Programming Contest',fmt:'线上，最多 4 人一队。',reg:'在官网报名',q:'算法编程题',award:'前几名有现金和软件等奖品',hist:'2017 年由高中生创办。',past:['官方往年比赛','https://www.teamscode.org/contests']});
N('ccl',{en:'Continental Calculus League',fmt:'一轮，160 分钟。',q:'32 道题，选择和填空，分 4 组',topic:'导数、原函数、极限',award:'学校奖按前 6 名的总分评',hist:'主办方是北美数学联盟，1980 年由两位美国数学教练创办。'});
N('jhmt',{en:'Johns Hopkins Mathematics Tournament',hist:'由约翰斯·霍普金斯大学的学生举办，已有 26 年。'});
N('arml',{past:['官方样题','http://arml.com/']});
N('cos',{q:'35–40 个闯关任务，代码越短分越高'});
N('wtmc',{fmt:'两天，4 人一队，几个环节轮着来：团队题、数字纵横、时空穿梭、接力。初中、高中组另有海报。高分队可以去英国总决战。',q:'四五个环节，多数 45 分钟',reg:'4 人组队，在阿思丹官网报名'});
})();
/* 官网：只收主办方自己的网站，逐个打开核对过（2027-01-02）。公众号文章、新闻、第三方汇总都不算。
   c.off 官网，c.enr 阿思丹的国内报名页；两样都没有就照实写没找到 */
(()=>{const O={castic:'https://www.cyscc.org/castic/',diamond:'https://diamondchallenge.org/',advx:'https://www.adventure-x.cn/',pennapps:'https://pennapps.com/',waicy:'https://www.waicy.org/',cyberpat:'https://www.uscyberpatriot.org/',ncl:'https://nationalcyberleague.org/',ibcol:'https://www.ibcol.org/',scodex:'https://codecrunchglobal.vercel.app/',sgadesign:'https://shm.design/',
aichuang:'https://www.china61.org.cn/',xiwang:'http://www.hopecup.org/',songqingling:'https://sclaci.sclc2017.org/',trading:'https://www.stevens.edu/school-business-high-school-programs-trading-day',
amc8:'https://maa.org/student-programs/amc/',amc10:'https://maa.org/student-programs/amc/',amc12:'https://maa.org/student-programs/amc/',kangaroo:'https://www.aksf.org/',seamo:'https://seamo-official.org/',amcau:'https://amt.edu.au/amc',aimoau:'https://amt.edu.au/aimo',cat:'https://amt.edu.au/cat',
jmc:'https://ukmt.org.uk/junior-challenges',jmo:'https://ukmt.org.uk/junior-challenges',imc:'https://ukmt.org.uk/intermediate-challenges',ukmtoly:'https://ukmt.org.uk/intermediate-challenges',smc:'https://ukmt.org.uk/senior-challenges',mcgmog:'https://ukmt.org.uk/competitions',bmo:'https://bmos.ukmt.org.uk/',
cjmc:'https://cms.math.ca/competitions/cjmc/',clmc:'https://cms.math.ca/competitions/clmc/',comc:'https://cms.math.ca/competitions/comc/',mathleague:'https://mathleague.org/',cml:'https://www.cmleague.com/',ccl:'https://www.cmleague.com/',copo:'https://www.copernicusolympiad.com/',arml:'https://www.arml.com/',pumac:'https://pumac.princeton.edu/',smt:'https://www.stanfordmathtournament.org/',mmaths:'https://www.mmaths.org/',bmmt:'https://berkeley.mt/',bmt:'https://berkeley.mt/',jhmt:'https://math.jhu.edu/~mathclub/jhmt.html',
bebras:'https://www.bebras.org/',ukcc:'https://ukctchallenges.org/',ilo:'https://www.logicolympiad.org/',acsl:'https://www.acsl.org/',calico:'https://calico.cs.berkeley.edu/'};
window.NOTOFF=/weixin|aseeder|seedasdan|news\.cn|xinhuanet|zizzs|100xuexi|sohu|163\.com|bendibao|baike|zhihu/;
for(const c of CONTESTS){c.off=O[c.id]||(c.src&&!NOTOFF.test(c.src)?c.src:'');if(/aseeder/.test(c.src||''))c.enr=c.src}})();
/* 英文名：按主办方网页上的写法改过（2027-01-02） */
(()=>{for(const [k,v] of Object.entries({seamo:'Southeast Asian Mathematical Olympiad',xiwang:'International Hope Cup Mathematics Invitational',gangao:'Hong Kong & Macao Mathematical Olympiad Open Contest',calico:'CALICO Informatics Competition',ctmc:'Canadian Team Mathematics Contest',mmaths:'Math Majors of America Tournament for High Schools (MMATHS) / Girls in Math (GiM)',codequest:'Code Quest / CYBERQUEST',zijing:'MathConceptition',wtmc:'Team Maths Challenge (UKMT)',ukcc:'The Coding Challenge (UKCC)'}))DEEP[k]={...(DEEP[k]||{}),en:v};
const w=CONTESTS.find(c=>c.id==='wtmc');w.src=w.enr='https://aseeder.asia/ukmt-tmc/',w.off='https://ukmt.org.uk/competitions';CONTESTS.find(c=>c.id==='roblox').off='https://rna.roblox.cn/'})();

/* 2027-01-02 两位 AI 评审后，对着主办方网页改的 */
(()=>{const U=(id,o)=>{DEEP[id]={...(DEEP[id]||{}),...o}};
U('diamond',{fmt:'1 月交方案，2 月公布晋级，入围的队 4 月去现场决赛。',reg:'2–4 人组队，要有一位满 21 岁的成年人做指导，在官网报名',past:undefined});
U('cmoca',{award:'金、银、铜奖和荣誉奖。',reg:'不能自己报名，要受邀。2 月 18 日中午（美东时间）前完成登记'});
U('comc',{fmt:'加拿大国家队的首轮选拔。中国区页面写，达到分数线的中国学生可以受邀参加第二轮；加拿大数学会的正式选拔限加拿大籍或在加拿大长住、读书的学生。'});
U('usaaio',{zh:'北美人工智能奥赛',en:'USA–North America AI Olympiad (USA-NA-AIO)',fmt:'三轮，每一轮都要有人现场监考。第三轮 2026 年在哈佛举行，之后选国家队。',q:'第一轮分两部分：推导 60 分钟，写代码 75 分钟',reg:'在官网报名，自己找监考老师'});
U('jaio',{award:'分最高荣誉、高荣誉、荣誉三档，分数线还没公布',q:'40 道单选，60 分钟，满分 300。答对 7.5 分，不答 1.5 分，答错 0 分',reg:'在官网报名，自己找监考老师，还要装监考软件、准备两个摄像头'});
U('usaco',{fmt:'铜、银、金、白金四级，每级考过了升级。一季三场线上赛，全球都能考；之后的 US Open 只邀请美国选手。'});
U('ilo',{q:'10 道交互题，逻辑网格、推理和证明，在学校机考'});
U('aimoau',{brief:'澳大利亚数学联合会主办，和澳洲 AMC 是两场比赛，可以直接报。国内 9 月考，比 AMC 早一个月。'});
U('amcau',{fmt:'一轮，按年级分 6 级。',award:'一等奖前 3%，二等奖前 20%，三等奖前 55%；12 年级是 5%、25%、60%。分年级评。'});
U('bmo',{fmt:'两轮。英国约前 100 名进第二轮，中国学生按当年划的分数线晋级。英国国家队从第二轮里选。'});
U('smc',{q:'22 道单选加 3 道填空，90 分钟。先给 25 分，答对加 4 分，答错扣 1 分，满分 125'});
U('imc',{q:'25 道单选，60 分钟。第 16–20 题答错扣 1 分，第 21–25 题扣 2 分'});
U('ukmtoly',{fmt:'IMC 的进阶轮：8 年级及以下考 Cayley，9 年级考 Hamilton，10 年级考 Maclaurin。'});
U('amc10',{q:'25 道单选，75 分钟，满分 150。答对 6 分，不答 1.5 分，答错 0 分'});
U('amc12',{q:'25 道单选，75 分钟，满分 150。答对 6 分，不答 1.5 分，答错 0 分'});
U('seamo',{why:'一到两个年级共用一套卷，分年级评奖。前面多是课内题，后面的填空题才是奥数题型。所以它的难度是 2，不是 5：名字里有“奥林匹克”，不等于难到奥赛。'});
U('trading',{fmt:'两场分开报。史蒂文斯场 2 月线上交易，前 30 名受邀 4 月 30 日去学校决赛；达拉斯场 6 月到 8 月线上。',fee:'史蒂文斯场每人 25 美元，不退'});
U('moems',{reg:'由学校、机构或在家上学的家庭组队，每队最多 35 人；个人报名有限制',award:'金针前 2%，银针是第 3%–10%，绣章前 50%'});
U('mathleague',{reg:'同校组队，3–8 年级 4 人，9–12 年级 6 人。在阿思丹网站或小程序报名，也可以由学校统一报'});
U('xinxi',{fmt:'先地区复赛，再全国总决赛。',reg:'在官网报名，免费，主办方不委托任何机构代报',upd:'2027-01-02'});
U('ssc',{q:'交一个三分钟能体验完的应用，要能离线运行，内容用英文，压缩包不超过 500 MB'});
U('swiftcn',{prep:'自己一个人做的作品，可以按两边的要求各改一版。团队作品不能拿去交苹果的学生挑战赛。'})})();

/* 第二位 AI 的核查，核实过的 */
(()=>{const U=(id,o)=>{DEEP[id]={...(DEEP[id]||{}),...o}};
U('castic',{fmt:'先省赛，再全国赛。全国赛现场给任务，考知识应用、动手和团队协作。省赛怎么比，看本省科协的通知。',q:'现场科技挑战任务，个人和团队都有',award:'全国赛不再分一、二、三等奖，前 10% 拿中国科协主席奖',prep:'全国赛是现场给任务，平时多练动手和临场分工。想参加，先问学校和本省科协今年怎么选拔。'});
U('ccl',{why:'考的是大学先修的微积分，要先学完 AP 微积分的内容。',prep:'跟着 AP 微积分的进度学，考前一个月每周限时做一套旧卷。'});
U('aimoau',{why:'4 小时做 10 道题，最后两题要写完整过程，初中竞赛的内容得学完整。',q:'8 道填整数答案，2 道写完整过程，满分 35',prep:'4 小时很长，先练一坐两小时不分心。后两题要写理由，平时就练把过程写全。'});
U('whartonds',{fmt:'三个阶段：先交分析和预测，半决赛用幻灯片讲做法，前 5 名的队线上直播展示。'});
U('calico',{fmt:'一轮，线上，初中和高中分开排名。主办方春季和秋季各办一场，这里写的是国内能报的秋季场。'});
U('ccc',{fmt:'一轮，分初级和高级。高级组成绩好的受邀参加加拿大计算机奥赛，主要邀请在加拿大读书的学生。'});
U('ncl',{fmt:'春季和秋季各一季，每季都有练习、个人赛和团队赛。'});
U('csp',{hist:'2019 年开办，那年 NOIP 停办；2020 年 NOIP 恢复后，要先有 CSP-S 成绩才能报 NOIP。'});
U('noip',{award:'分一、二、三等奖。各省按成绩选省队，门槛各省不同'});
U('cos',{prep:'先把报名送的 75 道练习题做一遍，弄懂顺序、循环和条件就够。'});
U('cipher',{prep:'先学凯撒密码、替换密码和数字母出现的次数，再做官网往年的关卡。'});
U('aidasai',{prep:'先看当年的通知选好赛道，再按那条赛道准备。第一届刚办过，旧题很少。'});
U('lingo',{reg:'在 iolc.org.cn 网上报名，个人或 2–4 人组队都行，可以跨校。上一季 9 月 10 日开放、12 月 1 日截止，区域站 300 元一人。'});
const c=CONTESTS.find(c=>c.id==='lingo');c.off='https://ioling.org/';c.reg2='https://iolc.org.cn/'})();
