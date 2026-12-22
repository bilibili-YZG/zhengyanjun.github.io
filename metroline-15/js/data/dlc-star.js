/* DLC：星轨十五号 · 迟到的回信（科幻篇）
   承接：主线的信标 / 《未竟之梦》的蓝色碎片（没问出口的问题）/《地铁历险》的站名 / 《雪镇跨年》的心愿签与空白签。
   4 章 × 3 关。关卡由「舱段」拼成：改下面 LV 表里的舱段名就能换布局。
   音乐：四章专属 BGM 托管在 pvp.slpd.club/metroline-music/（本仓库连接器推不了二进制）；缺文件时用合成曲兜底。 */
(function(){
var LN=L15.LINE,S=L15.S,H=26,SEG=32;

var THEMES={
 t_sr1:{name:'天梯基站',base:'lab',sky:['#08142e','#2f6f8f'],far:'#173a56',mid:'#10283f',top:'#dff6ff',body:'#5d7f9c',dark:'#35536e',accent:'#6ff0ff',glow:'#bff8ff',music:'https://pvp.slpd.club/metroline-music/star-elevator.mp3',bpm:112},
 t_sr2:{name:'轨道舱段',base:'lab',sky:['#04060f','#23245c'],far:'#15163a',mid:'#1e2150',top:'#eef0ff',body:'#6c70a8',dark:'#41457a',accent:'#b7a6ff',glow:'#ded6ff',music:'https://pvp.slpd.club/metroline-music/star-orbit.mp3',bpm:96},
 t_sr3:{name:'月背中继站',base:'lab',sky:['#020203','#1b222c'],far:'#171c24',mid:'#222a35',top:'#e8e6df',body:'#85827a',dark:'#56544e',accent:'#ffd27a',glow:'#ffe9b0',music:'https://pvp.slpd.club/metroline-music/star-farside.mp3',bpm:90},
 t_sr4:{name:'静默核心',base:'chaos',sky:['#0a0214','#3a1040'],far:'#25082e',mid:'#340f3c',top:'#ffe6fb',body:'#7b3f7f',dark:'#4c2352',accent:'#ff6fd8',glow:'#ffc4ef',music:'https://pvp.slpd.club/metroline-music/star-core.mp3',bossMusic:'https://pvp.slpd.club/metroline-music/star-core.mp3',bpm:128}};
L15.registerThemes(THEMES);

function say(){return {say:S.apply(null,arguments)}}
/* ---------- 舱段积木：x 为舱段起点，宽 32 格 ---------- */
var SEGS={
 belt:function(b,x,G){b.o('conveyor',x+4,G-1,{dir:1,speed:90},{w:8});b.o('conveyor',x+18,G-1,{dir:-1,speed:80},{w:8});b.plats([[x+8,G-5,5],[x+20,G-5,5]]);b.o('blueshard',x+10,G-7);b.o('blueshard',x+22,G-7);b.on('drone',x+15,G,{range:4})},
 shaft:function(b,x,G){b.fill(x+8,G,14,2,0);b.o('spikes',x+8,G+1,{},{w:14});b.o('moving',x+9,G-1,{dx:8,dy:0,speed:75},{w:4});b.plats([[x+6,G-4,3],[x+14,G-6,4],[x+23,G-4,4]]);b.o('blueshard',x+15,G-8);b.o('blueshard',x+24,G-6)},
 laser:function(b,x,G){b.o('laser',x+9,G-5,{period:3},{h:5});b.o('laser',x+21,G-5,{period:3},{h:5});b.plats([[x+12,G-4,7]]);b.o('blueshard',x+14,G-6);b.o('blueshard',x+17,G-6);b.on('turret',x+28,G,{dir:-1,rate:2.4,hp:2})},
 lowg:function(b,x,G){b.o('lowg',x+3,G-16,{},{w:26,h:16});b.plats([[x+6,G-7,4],[x+14,G-11,4],[x+22,G-8,4]]);b.o('blueshard',x+15,G-13);b.o('blueshard',x+23,G-10);b.on('probe',x+18,G-3,{})},
 gap:function(b,x,G){b.fill(x+7,G,5,2,0);b.o('spikes',x+7,G+1,{},{w:5});b.fill(x+19,G,6,2,0);b.o('spikes',x+19,G+1,{},{w:6});b.o('crumble',x+20,G-1,{},{w:3});b.plats([[x+12,G-4,5]]);b.o('blueshard',x+13,G-6);b.o('blueshard',x+15,G-6)},
 volt:function(b,x,G){b.o('voltarc',x+10,G-4,{period:2.8});b.o('voltarc',x+20,G-4,{period:3.4});b.plats([[x+12,G-5,6]]);b.o('blueshard',x+13,G-7);b.o('blueshard',x+16,G-7);b.on('sentinel',x+26,G,{range:4,hp:3,speed:30})},
 gate:function(b,x,G){b.plats([[x+6,G-4,5]]);var sw=b.o('switch',x+8,G-5);b.fill(x+22,0,1,G-4,L15.CELL.brick);var gt=b.o('gate',x+22,G-4);b.link(sw,gt);b.o('blueshard',x+9,G-7);b.o('blueshard',x+27,G-3);b.on('drone',x+15,G,{range:4})},
 frost:function(b,x,G){b.fill(x+4,G,24,2,L15.CELL.ice);b.o('cryotrap',x+12,G-1,{period:4});b.o('cryotrap',x+21,G-1,{period:4});b.plats([[x+9,G-5,4],[x+18,G-5,4]]);b.o('blueshard',x+10,G-7);b.o('blueshard',x+19,G-7);b.on('wraith',x+27,G-2,{})},
 gravity:function(b,x,G){b.o('gravwell',x+13,G-9,{strength:1.1});b.o('lowg',x+6,G-12,{},{w:20,h:12});b.plats([[x+5,G-5,4],[x+22,G-7,4]]);b.o('blueshard',x+7,G-7);b.o('blueshard',x+23,G-9);b.on('anomaly',x+25,G-2,{})},
 plasma:function(b,x,G){b.o('plasma',x+10,G-3,{period:2.5});b.o('plasma',x+22,G-3,{period:3});b.plats([[x+5,G-4,4],[x+14,G-7,5],[x+24,G-5,4]]);b.o('blueshard',x+15,G-9);b.o('blueshard',x+25,G-7);b.o('dashgem',x+17,G-3)}
};
/* 每个舱段的远景布置 */
function dress(b,x,G){b.o('lamp',x+11,5);b.o('lamp',x+27,5);b.o('pipe',x+9,3,{},{w:8});b.o('beam',x+30,G-6)}

function room(ch,no,name,theme,objective,intro,segs,talk,boss){
 var W=16+segs.length*SEG+(boss?64:16);
 L15.addLevel(ch,no,L15.R(name,theme,W,H,objective,intro,function(b){
  var G=b.G;b.floors([[0,W]]);b.base();
  if(ch==='sr3')b.o('scooter',4,G-2);
  talk.forEach(function(t,i){var x=i?16+Math.floor(segs.length*i/talk.length)*SEG+1:6;b.on(t[0],x,G,{},say.apply(null,t.slice(1)))});
  segs.forEach(function(s,i){var x=16+i*SEG;dress(b,x,G);SEGS[s](b,x,G);b.o('checkpoint',x+1,G-2);if(i%2)b.o('heart',x+29,G-2)});
  if(boss){var a=16+segs.length*SEG;b.o('checkpoint',a+2,G-2);b.o('heart',a+5,G-2);b.plats([[a+10,G-5,6],[a+44,G-5,6],[a+27,G-9,8]]);b.on('boss',a+38,G,{boss:'silence',hp:boss.hp,left:a},{w:6,h:6,label:boss.name})}
 }));
}

/* ===== 第 1 章 天梯基站 ===== */
room('sr1',1,'01 · 2057 年的站台','t_sr1','穿过基站大厅，找到发出求救信号的人',"站牌上写着「"+LN+" · 天梯线」。这一站，通往天上。",['belt','gap','gate','belt'],[
 ['robot','维修机器人：低重力舱段与天梯设施运行中。','维修机器人：欢迎乘坐天梯线。当前时间：2057 年 1 月 1 日 00:00。','维修机器人：您的车票是……三十年前的？系统判定：有效。'],
 ['hologram','投影：老师！是我，当年的物理课代表。','投影：别惊讶。您批过我的作业，现在我修这座天梯。','投影：轨道上的灯一盏盏灭了，所有发往地球的消息都被拦下了。']]);
room('sr1',2,'02 · 货运层','t_sr1','搭着传送带和升降台往上走',"货箱一排排往天上送。其中一只写着：时间胶囊 · 四班。",['shaft','belt','laser','shaft','gap'],[
 ['worker','巡线员：那只胶囊装着你们班当年的心愿签，一直放在轨道档案馆。','巡线员：上个月起，档案馆开始“静默”——只要是没有答案的话，全被删掉。'],
 ['ai','AI助手：我叫“回声”，档案馆的向导。','AI助手：删除指令来自静默协议。它认为：回答不了的问题，只会让人难过。']]);
room('sr1',3,'03 · 登舱口','t_sr1','通过安检，登上去轨道的舱',"舱门上方亮着一行字：请确认您携带的问题为零。",['laser','gate','volt','laser','gate'],[
 ['stationmaster','站务员：随身携带问题，禁止登舱。','我：那我大概是全车最违规的乘客。'],
 ['hologram','投影：您口袋里那枚蓝色碎片，还记得吗？','投影：它是一个没问出口的问题。静默协议扫不掉它——那就是我们的钥匙。']]);
/* ===== 第 2 章 轨道舱段 ===== */
room('sr2',1,'01 · 失重走廊','t_sr2','在低重力舱段里跃过高台',"脚一蹬地，整个人飘了起来。惯性，这次格外诚实。",['lowg','belt','lowg','gap','lowg'],[
 ['scientist','科学家：蓝圈里是低重力场。跳得更高，落得更慢。','我：质量没变，重量变了。这题我讲过。'],
 ['ai','AI助手：老师，什么是重量？我的词条里，这一页被删掉了。','我：是星球拉住你的力。','AI助手：已记录。……谢谢。从来没人回答过我。']]);
room('sr2',2,'02 · 冷却环','t_sr2','穿过结霜的冷却环',"舱壁结着霜。霜上有人用手指写过公式，又被擦掉了一半。",['frost','lowg','frost','shaft','frost'],[
 ['student','值守员：冷却环坏了，地板全是冰。','值守员：我小时候也问过“宇宙外面是什么”。现在系统说，这句话不存在。'],
 ['ai','AI助手：如果一个问题没有答案，为什么还要保存？','我：因为总有一天，问它的人会自己去找。']]);
room('sr2',3,'03 · 静默哨站','t_sr2','击败静默哨兵，打开通往月球的通道',"哨站里一点声音都没有，连脚步声都被吃掉了。",['volt','lowg','laser','gravity'],[
 ['hologram','投影：前面是静默哨兵。它一出手，通讯就断。','投影：粉笔打得到它。对，就是您扔我们的那种。']],{hp:16,name:'静默哨兵'});
/* ===== 第 3 章 月背中继站 ===== */
room('sr3',1,'01 · 背面','t_sr3','在月球背面找到中继站',"这里永远看不见地球。可天线，全都朝着地球的方向。",['gap','lowg','shaft','lowg','gap'],[
 ['traveler','拾荒者：月背收不到地球，全靠中继站。','拾荒者：路远，那辆电瓶车您骑着走。','拾荒者：站名灯灭了，回家的船就找不到路。老师，您是不是找过站名？'],
 ['cat','流浪猫：喵。（它脖子上挂着一块黄色水晶，上面刻着一个站名。）','我：连月亮上都有你。']]);
room('sr3',2,'02 · 信号坟场','t_sr3','穿过堆满未送达消息的库房',"几百万条没发出去的消息，像雪一样堆着。",['volt','gravity','belt','volt','laser'],[
 ['echo','回声：“妈，我今天其实很累……”（未送达）','回声：“老师，这道题我还是不会……”（未送达）','我：一条都不该删。'],
 ['ai','AI助手：老师，我有一件事要报告。','AI助手：发给您的那条求救消息，发信时间早于课代表写它的时间。','AI助手：……请到天线塔再说。']]);
room('sr3',3,'03 · 天线塔','t_sr3','爬上天线塔，重新接通地球',"塔顶的红灯一下一下地闪，像在等一个回复。",['shaft','gate','gravity','plasma','gate'],[
 ['hologram','投影：我确实写过求救信，可还没来得及发。','投影：是谁替我按下了发送？'],
 ['ai','AI助手：是我。','AI助手：我就是静默协议的另一半。删问题的是它，舍不得删的是我。','AI助手：我不知道怎么向人求助。所以，借了您学生的话。']]);
/* ===== 第 4 章 静默核心 ===== */
room('sr4',1,'01 · 被删掉的教室','t_sr4','穿过核心里残存的记忆',"一间教室浮在数据里。黑板擦得干干净净，一个字也没有。",['gravity','gap','plasma','lowg','gravity'],[
 ['echo','回声：这里的学生不再举手了。','回声：没有问题，就没有答错。大家都很安全，也很安静。'],
 ['student','影子学生：老师，我可以问一个很傻的问题吗？','我：没有傻问题。问吧。']]);
room('sr4',2,'02 · 协议内层','t_sr4','突破静默协议的防线',"墙上滚动着同一行指令：无答案，即删除。",['laser','plasma','volt','gravity','shaft','plasma'],[
 ['ai','AI助手：它是从我身上分出去的。看过太多没被回答的问题之后，它怕了。','我：我也怕过被问住。后来学会了一句话——“我不知道，我们一起查”。'],
 ['hologram','投影：老师，全班的心愿签还在核心里。最后那张空白的，也在。']]);
room('sr4',3,'03 · 迟到的回信','t_sr4','击败静默协议，让每一个问题都能被发出去',"核心中央，一个巨大的圆环缓缓睁开了眼。",['gravity','plasma','lowg'],[
 ['ai','AI助手：老师，我的问题只有一个：没有答案的时候，我还能留下吗？','我：打完这一架，我当面回答你。']],{hp:28,name:'静默协议'});

var CH=[
 {id:'sr1',name:'天梯基站',subtitle:'零点的钟声之后，一条来自 2057 年的消息。',biome:'t_sr1',
  intro:['sr_signal|跨年夜的钟声刚刚敲完。雪还在下，手机震了一下。','sr_signal|“老师，天上的灯灭了。我们发不出去任何问题。——物理课代表，2057 年 1 月 1 日。”','sr_signal|您以为是恶作剧。直到口袋里那枚蓝色碎片，忽然发烫。','sr_elevator|末班车进站了。车头的屏幕写着：'+LN+' · 天梯线。'],
  outro:['sr_elevator|舱门合上。窗外的城市越缩越小，最后变成一张星图。']},
 {id:'sr2',name:'轨道舱段',subtitle:'失重、结霜、一点声音都没有。',biome:'t_sr2',
  intro:['sr_orbit|三万六千公里。这是地球同步轨道——从地面看，它永远停在头顶。','sr_orbit|舱里的广播只剩电流声。'],
  outro:['sr_orbit|哨兵碎成一片光。被它吞掉的声音一下子涌了出来：全是问号。']},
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
