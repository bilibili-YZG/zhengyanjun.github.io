/* ny1-02 冰湖 —— 雪镇跨年 · 第 1 章 第 2 关（112 格宽：冰湖滑行 · 浮冰跳台 · 对岸） */
L15.addLevel('ny1',2,L15.R("02 · 冰湖",'t_ny1',112,26,"滑过冰湖，把吹散的礼物送到对岸（礼物不强制收集）","冰湖像一面镜子。礼物落在冰面上，远处的灯影一晃一晃……",function(b){
 var G=b.G,C=L15.CELL,S=L15.S;
 b.o('scooter',4,b.G-2);
 b.floors([[0,112]]);b.base();
 b.o('bunting',0,3,{},{w:24});b.o('bunting',24,3,{},{w:24});b.o('bunting',48,3,{},{w:24});b.o('bunting',72,3,{},{w:24});b.o('bunting',96,3,{},{w:16});
 b.o('snowhouse',4,G-5,{});b.o('snowhouse',102,G-5,{});b.o('partytree',24,G-6,{});b.o('partytree',82,G-6,{});b.o('firetower',90,G-6,{});
 b.o('stagebanner',100,6,{},{w:10,h:2});b.o('giftpile',108,G-1,{});b.o('balloons',36,G-4,{});b.o('balloons',72,G-4,{});
 for(var x=8;x<108;x+=16){b.o('lamp',x,5)}

 /* ---------- 湖岸 · 雪镇广场来的台阶（0-14） ---------- */
 b.on('kid',6,G,{},{say:S('小孩：冰湖结了厚厚的冰，踩上去会一直滑！','小孩：起跳前先想好落点，别在冰上急刹车～','小孩：礼花筒可以把老师「砰」地弹上天，踩上去试试！')});
 b.o('checkpoint',11,G-2);b.o('popper',15,G-1);
 b.o('gift',9,G-3);b.o('candy',11,G-3);

 /* ---------- 第一段冰面（14-52）：滑冰热身 · 冰沟上的雪花板 ---------- */
 b.fill(14,G,38,2,C.ice);
 b.plats([[16,G-4,5,5],[24,G-6,4,5],[37,G-4,5,5]]);
 b.o('gift',18,G-6);b.o('gift',26,G-8);b.o('gift',39,G-6);
 b.o('candy',20,G-6);
 b.fill(32,G,4,2,0);b.o('spikes',32,G+1,{},{w:4});
 b.plats([[31,G-2,6,5]]);b.o('gift',34,G-4);
 b.o('balloon',29,G-8,{range:6});
 b.on('snowling',43,G,{range:5});
 b.o('checkpoint',45,G-2);b.o('sparkler',47,G-3);

 /* ---------- 湖心浮冰（52-60）：三块冰台的跳跃 ---------- */
 b.fill(52,G,8,2,0);b.o('spikes',53,G+1,{},{w:7});
 b.plats([[48,G-2,5,5],[54,G-4,4,5],[59,G-2,4,5]]);
 b.o('gift',50,G-4);b.o('gift',56,G-6);b.o('gift',61,G-4);

 /* ---------- 第二段冰面（60-88）：冰台上的礼盒 · 冰窟 ---------- */
 b.fill(60,G,28,2,C.ice);
 b.plats([[63,G-5,4,5],[69,G-7,4,5],[80,G-5,5,5]]);
 b.o('gift',65,G-7);b.o('gift',71,G-9);b.o('gift',82,G-7);
 b.o('candy',64,G-7);
 b.fill(73,G,4,2,0);b.o('spikes',73,G+1,{},{w:4});
 b.plats([[72,G-2,6,5]]);b.o('gift',75,G-4);
 b.on('clown',68,G,{range:4});b.on('snowling',79,G,{range:5});
 b.o('balloon',84,G-8,{range:5});
 b.o('checkpoint',86,G-2);

 /* ---------- 对岸 · 钟楼脚下的雪坡（88-112） ---------- */
 b.fill(95,G-3,5,3,C.brick);b.on('rocketeer',97,G-3,{});
 b.o('checkpoint',92,G-2);b.o('candy',94,G-3);b.o('cake',104,G-3);
 b.o('gift',91,G-3);b.o('gift',106,G-3);
 b.on('mate',107,G,{tex:'b'},{say:S('四班同学：老师，前面就是钟楼广场！','四班同学：冰湖上的风把礼物吹得到处都是，谢谢您都捡回来啦～')});
 b.on('talkonce',102,G,{},{say:S('心愿签：“想记住下雪那天，有人把手套分了我一只。”','我：冰天雪地里，这份心意还是暖的。')});
}));
