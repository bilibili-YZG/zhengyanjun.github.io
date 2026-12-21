/* ny1-03 灯会长街 —— 雪镇跨年 · 第 1 章 第 3 关（120 格宽：彩灯、屋顶与彩带门） */
L15.addLevel('ny1',3,L15.R("03 · 灯会长街",'t_ny1',120,26,"穿过挂满彩灯的灯会长街，把礼物送往钟楼广场（礼物不强制收集）","灯会长街的灯笼一串接一串亮起来。可街上的彩带门，正跟着鼓点一开一合……",function(b){
 var G=b.G,C=L15.CELL,S=L15.S;
 b.o('scooter',4,b.G-2);
 b.floors([[0,120]]);b.base();
 b.o('bunting',0,3,{},{w:24});b.o('bunting',24,3,{},{w:24});b.o('bunting',48,3,{},{w:24});b.o('bunting',72,3,{},{w:24});b.o('bunting',96,3,{},{w:24});
 b.o('snowhouse',2,G-5,{});b.o('snowhouse',110,G-5,{});b.o('partytree',16,G-6,{});b.o('partytree',58,G-6,{});b.o('partytree',99,G-6,{});
 b.o('stagebanner',5,6,{},{w:10,h:2});b.o('stagebanner',104,6,{},{w:10,h:2});b.o('balloons',47,G-4,{});b.o('balloons',88,G-4,{});
 for(var x=4;x<118;x+=8){b.o('lamp',x,5)}

 /* ---------- 街口（0-18）：气球叔叔的提醒 ---------- */
 b.on('seller',6,G,{},{say:S('气球叔叔：欢迎来到灯会长街！今晚的彩灯比往年都亮。','气球叔叔：路边的彩带门每隔几秒就合拢一次，门边闪黄光的时候就先别冲。','气球叔叔：屋顶上有烟花射手，落下来的星星可以用剑弹开哦！')});
 b.o('checkpoint',12,G-2);b.o('gift',9,G-3);b.o('candy',15,G-3);
 b.plats([[15,G-4,5]]);b.o('gift',17,G-6);
 b.on('toysoldier',24,G,{range:5});

 /* ---------- 第一串灯笼与屋顶（18-56） ---------- */
 b.plats([[26,G-6,5],[36,G-4,4]]);b.o('gift',28,G-8);b.o('gift',37,G-6);
 b.o('balloon',32,G-5,{range:5});
 b.o('lightstring',32,G-9,{period:3.2,phase:0},{h:8});
 /* 第一道彩带门：砖檐下的彩带门 */
 b.fill(40,G-9,4,4,C.brick);
 b.o('ribbongate',41,G-5,{period:4,phase:0},{h:5});
 b.fill(44,G-4,7,4,C.brick);b.on('rocketeer',46,G-4,{});b.o('gift',49,G-6);
 b.on('kid',52,G,{},{say:S('小孩：第一道彩带门打开啦！屋顶上的礼物拿到了吗？','小孩：彩带门、彩灯串、烟花……长街的节目一年比一年热闹！')});
 b.o('checkpoint',53,G-2);b.o('sparkler',51,G-3);

 /* ---------- 灯市（56-90）：高台、彩带门与烟花 ---------- */
 b.plats([[57,G-5,5],[65,G-8,4],[74,G-5,5]]);
 b.o('gift',59,G-7);b.o('gift',67,G-10);b.o('gift',76,G-7);
 b.o('candy',61,G-7);b.o('cake',73,G-3);
 b.o('balloon',62,G-5,{range:5});b.o('balloon',72,G-10,{range:5});
 b.on('clown',70,G,{range:4});b.on('toysoldier',60,G,{range:6});
 b.o('lightstring',70,G-10,{period:3.2,phase:0.5},{h:8});
 /* 第二道彩带门 */
 b.fill(80,G-10,4,5,C.brick);
 b.o('ribbongate',81,G-5,{period:4,phase:0.5},{h:5});
 b.o('checkpoint',86,G-2);b.o('candy',88,G-3);

 /* ---------- 街尾（90-120）：钟楼的灯已经看得见了 ---------- */
 b.fill(90,G-4,6,4,C.brick);b.on('rocketeer',92,G-4,{});b.o('gift',94,G-6);
 b.o('checkpoint',99,G-2);
 b.plats([[101,G-4,5],[108,G-7,4]]);
 b.o('gift',103,G-6);b.o('gift',109,G-9);b.o('sparkler',110,G-3);
 b.on('clown',103,G,{range:4});
 b.o('balloons',112,G-4,{});
 b.on('mate',114,G,{tex:'c'},{say:S('四班同学：灯会长街走完啦！灯笼一盏盏亮到街尾了！','四班同学：前面的巷子里全是礼炮和烟花，要踩着节拍过去哦～')});
 b.on('talkonce',56,G,{},{say:S('心愿签：“想记住晚自习停电时，全班小声唱的那首歌。”','我：灯灭了，记忆反倒亮着。')});
}));
