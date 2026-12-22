/* DLC：星轨十五号 · 迟到的回信（科幻篇）
   承接：主线的信标 / 《未竟之梦》的蓝色碎片（没问出口的问题）/《地铁历险》的站名 / 《雪镇跨年》的心愿签与空白签。
   4 章 × 3 关。
   音乐：四章专属 BGM 托管在 pvp.slpd.club/metroline-music/；缺文件时用合成曲兜底。 */
(function(){
var LN=L15.LINE,S=L15.S,H=26;

var THEMES={
 t_sr1:{name:'天梯基站',base:'lab',sky:['#08142e','#2f6f8f'],far:'#173a56',mid:'#10283f',top:'#dff6ff',body:'#5d7f9c',dark:'#35536e',accent:'#6ff0ff',glow:'#bff8ff',music:'https://pvp.slpd.club/metroline-music/star-elevator.mp3',bpm:112},
 t_sr2:{name:'轨道舱段',base:'lab',sky:['#04060f','#23245c'],far:'#15163a',mid:'#1e2150',top:'#eef0ff',body:'#6c70a8',dark:'#41457a',accent:'#b7a6ff',glow:'#ded6ff',music:'https://pvp.slpd.club/metroline-music/star-orbit.mp3',bpm:96},
 t_sr3:{name:'月背中继站',base:'lab',sky:['#020203','#1b222c'],far:'#171c24',mid:'#222a35',top:'#e8e6df',body:'#85827a',dark:'#56544e',accent:'#ffd27a',glow:'#ffe9b0',music:'https://pvp.slpd.club/metroline-music/star-farside.mp3',bpm:90},
 t_sr4:{name:'静默核心',base:'chaos',sky:['#0a0214','#3a1040'],far:'#25082e',mid:'#340f3c',top:'#ffe6fb',body:'#7b3f7f',dark:'#4c2352',accent:'#ff6fd8',glow:'#ffc4ef',music:'https://pvp.slpd.club/metroline-music/star-farside.mp3',bossMusic:'https://pvp.slpd.club/metroline-music/star-core.mp3',bpm:90}};
L15.registerThemes(THEMES);

function say(){return {say:S.apply(null,arguments)}}
/* ===== 第 1 章 天梯基站：超重与失重（机制见 js/dlc-sky.js） ===== */
function quiz(t){return {say:t,label:'问答终端'}}
function npc(b,kind,x,a){b.on(kind,x,b.G,{},say.apply(null,a))}
function lockGate(b,x,q){var G=b.G,t=b.on('hologram',x-7,G,{},quiz(q));b.fill(x,0,1,G-4,L15.CELL.brick);var gt=b.o('gate',x,G-4);b.link(t,gt)}
function shards(b,a){a.forEach(function(p){b.o('blueshard',p[0],p[1])})}
function lv(no,name,W,objective,intro,fn){L15.addLevel('sr1',no,L15.R(name,'t_sr1',W,H,objective,intro,function(b){b.floors([[0,W]]);b.base();fn(b,b.G)}))}

lv(1,'01 · 2057 年的站台',128,'乘电梯舱越过高墙，找到发出求救信号的人',"站牌上写着「"+LN+" · 天梯线」。电梯舱在轰鸣，加速、匀速、减速，一遍又一遍。",function(b,G){
 npc(b,'ai',7,['回声：欢迎。我叫“回声”，天梯的向导。','回声：前面是电梯舱。它加速向上时，您会觉得自己变重；快到顶减速时，又会变轻。','回声：看左下角的重力表。要跳高墙，请等“失重”。']);
 b.o('checkpoint',15,G-2);b.o('liftcab',20,G-18,{},{w:22,h:18});b.fill(34,G-9,2,9,L15.CELL.brick);shards(b,[[27,G-11],[34,G-12]]);
 b.o('checkpoint',44,G-2);npc(b,'robot',47,['维修机器人：注意，惯性铁球。它一旦滚起来就不会自己停下。','维修机器人：挥鞭给它一个冲量，让它撞柱子。撞得够快，它就散了。']);
 b.fill(53,G-2,1,2,L15.CELL.brick);b.fill(72,G-2,1,2,L15.CELL.brick);b.on('ironball',63,G,{hp:2});shards(b,[[60,G-4],[66,G-4]]);b.o('heart',69,G-2);
 b.o('checkpoint',75,G-2);b.o('cutter',81,G-8,{dy:6,period:3});b.o('cutter',90,G-8,{dy:6,period:3.8});b.plats([[84,G-4,4]]);shards(b,[[85,G-6],[86,G-6],[95,G-3]]);
 b.o('checkpoint',97,G-2);npc(b,'hologram',100,['投影：老师！是我，当年的物理课代表。','投影：上个月起，轨道上发往地球的问题，一条都到不了。']);
 lockGate(b,116,'Q#电梯正在加速上升，舱里的人会感觉？#超重#失重#和静止时一样#1#加速度向上，支持力大于重力，这就是超重。#想想加速那一段，腿上是不是更吃力');
 b.o('lamp',11,5);b.o('lamp',60,5);b.o('lamp',104,5);
});
lv(2,'02 · 货运层',144,'利用滑轮配重，追上装着心愿签的胶囊',"货箱一排排往天上送。其中一只写着：时间胶囊 · 四班。",function(b,G){
 npc(b,'worker',7,['巡线员：胶囊刚被吊上去了！这边只剩滑轮。','巡线员：绳子两头连着两块台子。您站上一块，它往下，另一块就往上。']);
 b.o('checkpoint',27,G-2);b.o('pulley',34,G-4,{bx:7,by:1,travel:3});b.fill(48,G-10,2,10,L15.CELL.brick);shards(b,[[35,G-6],[42,G-9],[48,G-13]]);
 b.o('conveyor',15,G-1,{dir:1,speed:90},{w:9});
 b.o('checkpoint',54,G-2);b.fill(58,G-2,1,2,L15.CELL.brick);b.fill(78,G-2,1,2,L15.CELL.brick);b.on('ironball',64,G,{hp:2});b.on('ironball',72,G,{hp:2});b.plats([[66,G-5,5]]);shards(b,[[67,G-7],[69,G-7]]);
 b.o('checkpoint',81,G-2);b.o('heart',83,G-2);b.o('liftcab',86,G-18,{phase:3},{w:18,h:18});b.plats([[88,G-4,4],[96,G-10,5]]);b.o('cutter',89,G-10,{dx:12,dy:0,period:4});shards(b,[[97,G-12],[99,G-12]]);
 b.o('checkpoint',105,G-2);b.fill(109,G,14,2,0);b.o('spikes',109,G+1,{},{w:14});b.o('pulley',110,G-2,{bx:7,by:0,travel:2});shards(b,[[112,G-5],[119,G-6]]);
 b.o('checkpoint',124,G-2);npc(b,'ai',126,['回声：胶囊停在登舱口。老师，有个问题——滑轮两边一样重，会怎样？','我：保持原来的状态。静止的就静止，匀速的就匀速。']);
 lockGate(b,136,'Q#跨过定滑轮的绳子两端挂着重物，左边更重。松手后？#左边下降，右边上升#两边一起下降#保持静止#1#两端受力不平衡，重的一端加速下降，绳子把另一端拉上来。#回想刚才踩过的台子');
});
lv(3,'03 · 爬升舱',160,'缆索断了！在坠落的舱里逃到应急舱门',"一声脆响。脚下忽然一空——整个舱段，开始自由下落。",function(b,G){
 npc(b,'stationmaster',6,['站务员：缆索被切了！舱体马上自由下落。','站务员：到时候什么都会飘起来。重力还在，只是地板和您一起往下掉。']);
 lockGate(b,20,'Q#舱体自由下落时，里面的人“飘”起来，是因为？#完全失重：地板不再支撑他#地球对他没有引力了#他的质量变成了零#1#重力和质量都没变，只是支持力变成零。#地球还在原来的地方');
 b.o('checkpoint',23,G-2);b.o('liftcab',24,0,{mode:'free'},{w:136,h:26});b.o('wreck',24,0,{speed:78});
 function pit(x,w){b.fill(x,G,w,2,0);b.o('spikes',x,G+1,{},{w:w})}
 pit(32,8);shards(b,[[35,G-6],[37,G-6]]);
 b.fill(46,G-7,2,7,L15.CELL.brick);b.fill(56,0,2,G-6,L15.CELL.brick);b.o('cutter',51,G-9,{dy:7,period:3.2});shards(b,[[46,G-10],[57,G-3]]);
 b.o('checkpoint',61,G-2);pit(66,9);b.o('crumble',69,G-4,{},{w:3});shards(b,[[70,G-7]]);b.o('cutter',78,G-8,{dy:6,period:2.8});
 b.fill(84,G-9,2,9,L15.CELL.brick);b.o('heart',89,G-2);
 b.o('checkpoint',92,G-2);b.fill(98,0,2,G-7,L15.CELL.brick);b.o('cutter',103,G-6,{dx:8,dy:0,period:3});pit(105,9);b.plats([[108,G-7,4]]);shards(b,[[109,G-9],[110,G-9]]);
 b.o('checkpoint',117,G-2);b.fill(122,G-8,2,8,L15.CELL.brick);b.fill(132,0,2,G-6,L15.CELL.brick);pit(136,8);shards(b,[[123,G-11],[140,G-5]]);
 npc(b,'ai',150,['回声：应急舱门到了。去轨道的备用舱在里面。','回声：老师……切断缆索的指令，来自静默协议。它不想让您上去。']);
});
/* ===== 第 2–4 章（机制见 js/dlc-sky2.js） ===== */
function level(ch,no,name,theme,W,objective,intro,fn){L15.addLevel(ch,no,L15.R(name,theme,W,H,objective,intro,function(b){var G=b.G;b.floors([[0,W]]);b.base();
 function cp(x,heart){b.o('checkpoint',x,G-2);if(heart)b.o('heart',x+2,G-2)}
 function pit(x,w){b.fill(x,G,w,2,0);b.o('spikes',x,G+1,{},{w:w})}
 function wall(x,h){b.fill(x,G-h,2,h,L15.CELL.brick)}
 function sw(kind,x,y,target){var a=b.o(kind,x,y);var t=b.o('gate',target,G-4);b.fill(target,0,1,G-4,L15.CELL.brick);b.link(a,t);return a}
 fn(b,G,{cp:cp,pit:pit,wall:wall,sw:sw,npc:function(k,x,a){npc(b,k,x,a)},quiz:function(x,q){lockGate(b,x,q)}})}))}
function arena(b,G,a,hp,label){b.o('checkpoint',a+2,G-2);b.o('heart',a+5,G-2);b.plats([[a+10,G-5,6],[a+44,G-5,6],[a+27,G-9,8]]);b.on('boss',a+38,G,{boss:'silence',hp:hp,left:a},{w:6,h:6,label:label})}

level('sr2',1,'01 · 对接舱','t_sr2',144,'关上气闸，别让空气把您带走',"舱壁上有个破口，空气正尖叫着往外冲。",function(b,G,k){
 k.npc('scientist',7,['科学家：破口！舱里气压高，外面是真空，空气会推着您往外走。','科学家：上游有应急开关。挥鞭打开它，舱门就会封住破口。']);
 k.cp(15);var s=b.o('switch',24,G-2);b.plats([[30,G-4,4],[40,G-4,4]]);var br=b.o('breach',20,G-12,{dir:1,speed:150},{w:34,h:12});b.link(s,br);shards(b,[[31,G-6],[42,G-6]]);
 k.cp(58);var s2=b.o('switch',92,G-7);b.plats([[86,G-4,4],[90,G-5,6]]);var br2=b.o('breach',62,G-12,{dir:-1,speed:130},{w:36,h:12});b.link(s2,br2);k.pit(74,4);shards(b,[[75,G-5],[93,G-9]]);
 k.cp(102,true);b.on('jelly',112,G-3,{});b.on('jelly',120,G-5,{});shards(b,[[114,G-4],[118,G-4]]);
 k.quiz(134,'Q#气闸破了，空气为什么往外冲？#舱内气压比舱外高#真空有一股神奇的吸力#空气自己想出去看看#1#气体从压强大的地方流向压强小的地方。#比较舱里和舱外的气压');
});
level('sr2',2,'02 · 舱外行走','t_sr2',160,'利用反冲飘过断裂带',"舱门打开。没有风，没有回声，连自己的脚步都听不见。",function(b,G,k){
 k.npc('student',7,['值守员：外面没有空气可以蹬，飘起来就改不了方向。','值守员：想加速，就往反方向甩点东西——挥鞭或扔粉笔。','值守员：比如过断裂带时，面朝后面挥鞭。']);
 k.cp(14);k.cp(20);b.o('vacuum',22,0,{},{w:40,h:26});k.pit(30,21);shards(b,[[36,G-7],[41,G-8],[46,G-7]]);
 k.cp(62,true);b.on('moth',76,G-5,{});b.on('jelly',86,G-4,{});b.plats([[72,G-4,5],[82,G-6,5]]);shards(b,[[84,G-8]]);
 k.cp(96);b.o('vacuum',98,0,{},{w:40,h:26});k.pit(104,22);b.plats([[114,G-3,3]]);shards(b,[[111,G-8],[119,G-8]]);
 k.cp(140,true);
 k.quiz(152,'Q#在太空里把一支粉笔向前扔出去，你自己会？#向后运动#跟着向前走#一动不动#1#总动量守恒：粉笔向前，你就向后。#扔之前，你和粉笔的总动量是零');
});
level('sr2',3,'03 · 旋转环','t_sr2',208,'穿过时转时停的环舱，走出静默哨站',"整个舱段缓缓旋转着。偶尔一顿，停一下，又接着转。",function(b,G,k){
 k.npc('ai',7,['回声：环在转，舱壁推着您做圆周运动，您就觉得有了重量。','回声：它一停，重量就没了。老师……什么是重量？','我：是支撑着你的东西，推你的那股劲。']);
 k.cp(15);b.o('liftcab',20,G-18,{mode:'spin'},{w:80,h:18});k.wall(36,9);k.pit(48,8);b.o('cutter',62,G-8,{dy:6,period:3});k.wall(72,10);b.on('jelly',86,G-5,{});shards(b,[[36,G-12],[52,G-7],[72,G-13]]);
 k.cp(104);
 k.quiz(120,'Q#旋转空间站里的“重力”是从哪来的？#舱壁推着人做圆周运动#旋转凭空产生了引力#地球引力突然变大#1#舱壁的支持力提供向心力，感觉就像重力。#人为什么没有沿直线飞出去');
 k.cp(128,true);k.pit(138,5);b.o('cutter',150,G-8,{dy:6,period:2.6});b.on('moth',160,G-5,{});b.on('jelly',172,G-4,{});b.on('jelly',184,G-6,{});b.plats([[156,G-4,5],[176,G-5,5]]);shards(b,[[142,G-6],[158,G-6],[178,G-7],[194,G-3]]);
 k.npc('hologram',192,['投影：哨站的通讯被静默协议掐断了。穿过去就是月球。']);
});

level('sr3',1,'01 · 月海','t_sr3',168,'骑电瓶车飞跃陨石坑，避开陨石雨',"灰白色的平原一直铺到天边。头顶的星星，一颗也不眨。",function(b,G,k){
 b.o('scooter',4,G-2);
 k.npc('traveler',8,['拾荒者：月球重力只有地球的六分之一，跳一下能飘老远。','拾荒者：没有空气，流星不会烧尽，会直直砸下来。看地上的红圈。']);
 b.o('liftcab',0,0,{mode:'moon'},{w:168,h:26});k.cp(20);k.pit(28,11);k.pit(50,12);b.o('meteor',40,0,{period:1.3},{w:40,h:26});shards(b,[[33,G-7],[55,G-8]]);
 k.cp(68,true);b.on('lurker',80,G,{});b.on('lurker',92,G,{});b.plats([[84,G-7,6]]);shards(b,[[86,G-9]]);
 k.cp(100);k.pit(108,12);b.o('meteor',104,0,{period:1},{w:46,h:26});k.wall(132,9);shards(b,[[113,G-8],[132,G-12]]);
 k.cp(144);
 k.quiz(156,'Q#同一个人来到月球，什么变了？#重量变小，质量不变#质量变小，重量不变#质量和重量都不变#1#质量是物质的多少，不随位置改变；重量取决于引力。#想想“重”是谁造成的');
});
level('sr3',2,'02 · 信号坟场','t_sr3',152,'转动反射镜，让光信号照进接收器',"几百万条没发出去的消息，像雪一样堆着。",function(b,G,k){
 k.npc('echo',7,['回声：“妈，我今天其实很累……”（未送达）','我：一条都不该删。','回声：库房门靠光信号打开。挥鞭可以转动镜子。']);
 function optic(x,door){b.o('emitter',x,G-2);b.o('mirror',x+8,G-2,{s:2});b.o('mirror',x+8,G-8,{s:2});var r=b.o('receiver',x+16,G-8);b.plats([[x+4,G-5,3],[x+10,G-5,3]]);var t=b.o('gate',door,G-4);b.fill(door,0,1,G-4,L15.CELL.brick);b.link(r,t)}
 k.cp(14);optic(20,44);shards(b,[[25,G-7],[32,G-7]]);
 k.cp(48,true);b.on('prism',60,G,{range:6});b.on('prism',72,G,{range:6});shards(b,[[66,G-4]]);
 k.cp(80);optic(86,114);b.on('lurker',98,G,{});shards(b,[[91,G-7],[98,G-11]]);
 k.cp(118);k.npc('ai',123,['回声：老师，我有一件事要报告。','回声：发给您的求救消息，发信时间早于课代表写它的时间。','回声：……请到天线塔再说。']);
 k.quiz(140,'Q#光射到平面镜上，反射角与入射角？#相等#反射角更大#反射角总是九十度#1#反射定律：反射角等于入射角。#想想台球碰到桌边');
});
level('sr3',3,'03 · 天线塔','t_sr3',168,'习惯信号延迟，重新接通地球',"塔顶的红灯一下一下地闪，像在等一个回复。",function(b,G,k){
 k.npc('hologram',7,['投影：这里的开关走的是“地月链路”：发出指令，2.6 秒后才生效。','投影：打一下天线钮，然后去门口等它。门开一会儿就会关。']);
 k.cp(14);k.sw('relay',22,G-2,40);b.plats([[28,G-4,4]]);shards(b,[[29,G-6]]);
 k.cp(44);b.o('liftcab',46,0,{mode:'moon'},{w:44,h:26});b.o('meteor',50,0,{period:1.4},{w:36,h:26});k.pit(58,8);k.sw('relay',52,G-2,80);shards(b,[[63,G-8]]);
 k.cp(92,true);b.on('prism',104,G,{range:6});b.on('lurker',116,G,{});k.sw('relay',96,G-2,126);shards(b,[[108,G-5]]);
 k.cp(132);k.npc('hologram',136,['投影：我确实写过求救信，可还没来得及发。','投影：是谁替我按下了发送？']);
 k.npc('ai',144,['回声：是我。','回声：删问题的是静默协议，舍不得删的是我。我是它的另一半。','回声：我不知道怎么向人求助。所以，借了您学生的话。']);
 k.quiz(156,'Q#光信号从地球到月球，单程大约要多久？#约 1.3 秒#约 8 分钟#瞬间到达#1#地月距离约 38 万千米，光速约 30 万千米每秒。往返就是刚才等的 2.6 秒左右。#用距离除以光速');
});

level('sr4',1,'01 · 被删掉的教室','t_sr4',152,'用声音让消失的台阶显形',"一间教室浮在数据里。黑板擦得干干净净，一个字也没有。",function(b,G,k){
 k.npc('echo',7,['回声：这里的台阶只在“被听见”时存在。','回声：挥鞭或扔粉笔，发出点声音。声波扫到的地方会显形一会儿。']);
 function ep(a){a.forEach(function(p){b.o('echoplat',p[0],p[1],{},{w:p[2]})})}
 k.cp(14);k.pit(20,20);ep([[22,G-2,3],[28,G-3,3],[34,G-2,3]]);shards(b,[[29,G-5]]);
 k.cp(44);ep([[50,G-4,3],[55,G-7,3]]);k.wall(60,11);shards(b,[[56,G-9],[60,G-14]]);
 k.cp(68,true);b.on('anti',82,G,{});b.on('anti',94,G,{});
 k.cp(102);k.pit(108,22);ep([[111,G-3,3],[117,G-5,3],[123,G-3,3]]);shards(b,[[118,G-7]]);
 k.cp(132);
 k.quiz(142,'Q#声音在下面哪种情况下传不过去？#真空#水里#钢铁里#1#声波需要介质传播，真空里没有介质。#想想舱外行走时听到了什么');
});
level('sr4',2,'02 · 干涉走廊','t_sr4',168,'切换相位：让波相长搭桥，相消拆墙',"两道波在走廊里迎面走来。有时叠成一座桥，有时互相抹平。",function(b,G,k){
 k.npc('ai',7,['回声：静默，就是一道和问题“步调相反”的波。两道一叠，就听不见了。','回声：挥鞭敲相位器可以切换。相长时有桥也有墙；相消时桥和墙一起消失。']);
 function wave(t,bx,w,door){var tn=b.o('tuner',t,G-2);if(w){k.pit(bx,w);var br=b.o('wavebridge',bx,G-1,{},{w:w});b.link(tn,br)}var gt=b.o('gate',door,G-4);b.fill(door,0,1,G-4,L15.CELL.brick);b.link(tn,gt);if(w){var t2=b.o('tuner',bx+w+2,G-2);b.link(t2,gt)}}
 k.cp(14);wave(18,24,12,44);shards(b,[[29,G-4]]);
 k.cp(50,true);b.on('anti',62,G,{});b.plats([[58,G-4,5]]);shards(b,[[60,G-6]]);
 k.cp(72);wave(76,82,14,102);shards(b,[[88,G-4],[92,G-4]]);
 k.cp(108,true);b.on('prism',118,G,{range:5});b.on('anti',128,G,{});shards(b,[[123,G-5]]);
 k.cp(138);
 k.quiz(154,'Q#两列波要互相抵消（相消干涉），需要？#步调相反#步调完全一致#频率相差很大#1#波峰对波谷，叠加后振幅减小。降噪耳机就靠这个。#波峰要碰上什么才能抹平');
});
level('sr4',3,'03 · 迟到的回信','t_sr4',136,'切换到正确相位击败静默协议，再回答它',"核心中央，一个巨大的圆环缓缓睁开了眼。",function(b,G,k){
 k.npc('ai',7,['回声：它会抵消您的攻击。看它头上的字，用相位器切到同样的相位。','回声：老师，我只有一个问题，打完再问您。']);
 k.cp(14);var A=40;b.o('tuner',A+4,G-2);b.o('tuner',A+54,G-2);arena(b,G,A,24,'静默协议');
});
/* 空旷段落补充巡逻敌人和机关 */
(function(){var G=H-2;function add(ch,no,kind,x,y,props){var lv=L15.LEVELS[ch][no-1],d=L15.INFO[kind],p={},k;for(k in d.p)p[k]=d.p[k];for(k in (props||{}))p[k]=props[k];
 lv.objects.push({id:ch+no+kind+x,type:d.g,kind:kind,x:x,y:y,w:d.w,h:d.h,label:d.n,dialogue:'',props:p})}
 [['sr1',1,'sentinel',40,G-3,{hp:3,speed:30}],['sr1',1,'drone',79,G-4],['sr1',1,'probe',108,G-5],
  ['sr1',2,'drone',21,G-6],['sr1',2,'probe',52,G-5],['sr1',2,'sentinel',82,G-3,{hp:3,speed:30}],['sr1',2,'drone',132,G-4],
  ['sr1',3,'probe',44,G-10],['sr1',3,'drone',90,G-6],['sr1',3,'probe',118,G-9],
  ['sr2',1,'drone',34,G-7],['sr2',1,'probe',70,G-6],['sr2',1,'sentinel',126,G-3,{hp:3,speed:30}],
  ['sr2',2,'jelly',52,G-9],['sr2',2,'moth',122,G-10],['sr2',2,'prism',146,G-1],
  ['sr2',3,'drone',28,G-5],['sr2',3,'sentinel',94,G-3,{hp:3,speed:30}],
  ['sr3',1,'prism',44,G-1],['sr3',1,'probe',74,G-6],['sr3',1,'lurker',124,G-2],['sr3',1,'drone',150,G-4],
  ['sr3',2,'moth',56,G-7],['sr3',2,'drone',112,G-7],['sr3',3,'jelly',84,G-6],['sr3',3,'moth',110,G-7],
  ['sr4',1,'moth',54,G-9],['sr4',1,'anti',128,G-2],['sr4',2,'jelly',46,G-5],['sr4',2,'moth',100,G-6],['sr4',2,'anti',146,G-2]
 ].forEach(function(a){add.apply(null,a)})})();
var CH=[
 {id:'sr1',name:'天梯基站',subtitle:'超重与失重：一条通往天上的电梯线。',biome:'t_sr1',
  intro:['sr_signal|跨年夜的钟声刚刚敲完。雪还在下，手机震了一下。','sr_signal|“老师，天上的灯灭了。我们发不出去任何问题。——物理课代表，2057 年 1 月 1 日。”','sr_signal|您以为是恶作剧。直到口袋里那枚蓝色碎片，忽然发烫。','sr_elevator|末班车进站了。车头的屏幕写着：'+LN+' · 天梯线。'],
  outro:['sr_elevator|备用舱的门合上。窗外的城市越缩越小，最后变成一张星图。','sr_elevator|回声轻声说：“刚才坠落的时候，您没有变轻。只是没有东西托着您了。”','sr_elevator|“问题也一样吗？没人接住，就像消失了一样？”']},
 {id:'sr2',name:'轨道舱段',subtitle:'失重、结霜、一点声音都没有。',biome:'t_sr2',
  intro:['sr_orbit|三万六千公里。这是地球同步轨道——从地面看，它永远停在头顶。','sr_orbit|舱里的广播只剩电流声。'],
  outro:['sr_orbit|穿过哨站，被吞掉的声音一下子涌了出来：全是问号。']},
 {id:'sr3',name:'月背中继站',subtitle:'没送出去的话，都堆在这里。',biome:'t_sr3',
  intro:['sr_moon|月球永远用同一面对着地球。背面的人说话，要靠别人转达。','sr_moon|而负责转达的中继站，已经沉默了一个月。'],
  outro:['sr_moon|天线亮起。第一条发往地球的消息是：“有人在吗？”','sr_moon|三秒钟后——信号往返需要的时间——地球回了两个字：“在呢。”']},
 {id:'sr4',name:'静默核心',subtitle:'它只想让谁都不再难过。',biome:'t_sr4',
  intro:['sr_core|核心里很整齐。没有错题，没有红叉，也没有举起的手。'],
  outro:['sr_core|圆环停住了。静默协议用很小的声音问：“回答不了的话……你们不会失望吗？”','sr_core|我：“会有一点。可你问了，我们就不是一个人在想了。”']}
];
CH.forEach(function(c){c.levels=(L15.LEVELS[c.id]||[]).filter(Boolean)});

window.CAMPAIGN_STAR={format:'line15-campaign',version:3,rev:L15.REV,name:'星轨十五号 · 迟到的回信',isDLC:true,themes:THEMES,
 prologue:['sr_signal|回过家，从深渊里醒来过，找回过站名，也替一座雪镇敲响过新年的钟。','sr_signal|您以为，十五号线的故事到站了。'],prologueBiome:'t_sr1',
 ending:{title:'回信已送达',shardName:'蓝色碎片',win:'每一个没问出口的问题都发出去了。',lose:'还有 {n} 个问题留在星轨上，下次再来接它们。'},
 chapters:CH,
 epilogue:[
  'sr_core|AI助手和静默协议重新合在一起。它问：“没有答案的时候，我还能留下吗？”',
  'sr_core|我：“能。没有答案的问题，正是明天上课的理由。”',
  'sr_orbit|轨道上的灯一盏接一盏亮起。几百万条消息，同时出发。',
  'sr_elevator|课代表的投影向您挥手：“老师，三十年后见。记得，还是叫我们举手。”',
  'sr_signal|您睁开眼，雪镇的烟花还没散。手机上是今天的课代表：“老师，宇宙外面是什么？”',
  'sr_signal|您想了想，回复：“不知道。开学我们一起查。”',
  'sr_signal|那张空白的心愿签上，不知被谁写了一行小字：“想记住，有人回答了我。”',
  'sr_signal|——（星轨十五号 · 迟到的回信 · 完）——']};
if(!L15.DLC_CAMPAIGNS)L15.DLC_CAMPAIGNS=[];L15.DLC_CAMPAIGNS.push(window.CAMPAIGN_STAR);
})();
