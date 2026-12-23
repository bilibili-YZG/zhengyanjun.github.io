/* v1.3.14 背景细化：阁楼、第三章设施/洞窟、熔岩、森林、校园。
   每个场景预渲染成 1280×720 的三层循环图块（左右无缝），每帧只平移贴图，再叠少量动画。只负责画。 */
(function(){
var TAU=Math.PI*2,PW=1280,PH=720,cache={},n=0;
function h(i){var s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function r(a,b){return a+h(++n)*(b-a)}
function lin(g,x0,y0,x1,y1,c){var q=g.createLinearGradient(x0,y0,x1,y1);for(var i=0;i<c.length;i++)q.addColorStop(i/(c.length-1),c[i]);return q}
function box(g,c,x,y,w,hh){g.fillStyle=c;g.fillRect(x,y,w,hh)}
function rr(g,c,x,y,w,hh,k){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,hh,k);g.fill()}
function oval(g,c,x,y,a,b){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b==null?a:b,0,0,TAU);g.fill()}
function poly(g,c,p){g.fillStyle=c;g.beginPath();for(var i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()}
function line(g,c,w,p){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();for(var i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()}
function halo(g,x,y,rad,rgb,a){var q=g.createRadialGradient(x,y,0,x,y,rad);q.addColorStop(0,'rgba('+rgb+','+a+')');q.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=q;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
/* 画一层：fn 里的东西在左右各重复一次，保证接缝处完整 */
function layer(seed,fn){var c=document.createElement('canvas');c.width=PW;c.height=PH;var g=c.getContext('2d');
 for(var o=-PW;o<=PW;o+=PW){g.save();g.translate(o,0);n=seed;fn(g);g.restore()}return c}
/* ---------- 通用造型 ---------- */
function rock(g,c,x,y,w,hh,dir){var p=[x-w/2,y],i,m=7;for(i=1;i<m;i++){var u=i/m,a=1-Math.abs(u-.5)*2;p.push(x-w/2+w*u+r(-w*.05,w*.05),y+dir*hh*(.25+.75*a)*r(.65,1.05))}p.push(x+w/2,y);poly(g,c,p)}
function crystalCluster(g,x,y,s,c1,c2,rgb){halo(g,x,y-s,s*3,rgb,.28);for(var i=-2;i<=2;i++){var hh=s*r(1,2.2)*(1-Math.abs(i)*.18),dx=i*s*.45;poly(g,c1,[x+dx-s*.22,y,x+dx+i*s*.16,y-hh,x+dx+s*.22,y]);poly(g,c2,[x+dx-s*.22,y,x+dx+i*s*.16,y-hh,x+dx,y])}}
function pipe(g,x0,y,x1,d,c,hi){box(g,c,x0,y,x1-x0,d);box(g,hi,x0,y+d*.18,x1-x0,d*.16);box(g,'rgba(0,0,0,.28)',x0,y+d*.72,x1-x0,d*.28);for(var x=x0+40;x<x1;x+=160){rr(g,c,x,y-4,14,d+8,3);box(g,hi,x+2,y-4,3,d+8)}}
function vpipe(g,x,y0,y1,d,c,hi){box(g,c,x,y0,d,y1-y0);box(g,hi,x+d*.2,y0,d*.16,y1-y0);for(var y=y0+50;y<y1;y+=130){rr(g,c,x-4,y,d+8,12,3)}}
function gauge(g,x,y,s){oval(g,'#6d8c93',x,y,s);oval(g,'#d9e6e2',x,y,s*.76);var a=r(3.6,5.8);line(g,'#b0433a',2,[x,y,x+Math.cos(a)*s*.62,y+Math.sin(a)*s*.62]);oval(g,'#22363c',x,y,2.5)}
function cabinet(g,x,y,w,hh){rr(g,'#1c343d',x,y,w,hh,5);box(g,'#2a4a54',x+4,y+4,w-8,hh-8);box(g,'#122228',x+12,y+14,w-24,hh*.28);for(var i=0;i<4;i++)line(g,['#62e8c0','#f0c060','#62b8e8'][i%3],2,[x+18,y+22+i*9,x+18+r(12,w-40),y+22+i*9]);
 for(var j=0;j<3;j++)for(var k=0;k<Math.floor((w-24)/16);k++)oval(g,['#1a3a3a','#58d8a0','#e8a048','#1a3a3a'][Math.floor(r(0,4))],x+18+k*16,y+hh*.52+j*14,3.4)}
/* ---------- 深渊回响 · 冰洞（竖井关卡：上下左右都循环） ---------- */
function layer2(seed,fn){var c=document.createElement('canvas');c.width=PW;c.height=PH;var g=c.getContext('2d');
 for(var oy=-PH;oy<=PH;oy+=PH)for(var ox=-PW;ox<=PW;ox+=PW){g.save();g.translate(ox,oy);n=seed;fn(g);g.restore()}return c}
function lump(g,c,x,y,a,b){var p=[],i,m=11;for(i=0;i<m;i++){var u=i/m*TAU,q=r(.65,1.2);p.push(x+Math.cos(u)*a*q,y+Math.sin(u)*b*q)}poly(g,c,p);return p}
function facet(g,x,y,a,b,base,hi){var p=lump(g,base,x,y,a,b);for(var i=0;i<p.length;i+=4){var j=(i+2)%p.length;poly(g,i%8?hi:'rgba(8,30,60,.22)',[x+r(-a,a)*.25,y+r(-b,b)*.25,p[i],p[i+1],p[j],p[j+1]])}}
function icicles(g,x,y,m,w){for(var i=0;i<m;i++){var u=x+r(-w,w),v=y+r(-10,14),s=r(5,13),l=r(26,110);poly(g,'rgba(170,222,248,.5)',[u-s,v,u+s,v,u+r(-4,4),v+l]);poly(g,'rgba(235,250,255,.45)',[u-s,v,u-s*.25,v,u,v+l*.85])}}
function icecave(){return {sky:['#0a1830','#163a5e','#2b6288'],tall:1,layers:[[.05,layer2(307,function(g){
   for(var i=0;i<20;i++)facet(g,r(0,PW),r(0,PH),r(90,210),r(70,170),'rgba(58,118,160,.34)','rgba(150,215,245,.12)');
   for(i=0;i<6;i++)halo(g,r(0,PW),r(0,PH),r(100,190),'110,220,255',.16)})],
  [.13,layer2(331,function(g){
   /* 斜向冰柱 */
   [[120,60,210,520],[640,300,560,760],[1020,-40,1110,380]].forEach(function(p){var w=r(26,44);poly(g,'rgba(120,190,225,.45)',[p[0]-w*1.7,p[1],p[0]+w*1.7,p[1],(p[0]+p[2])/2+w*.6,(p[1]+p[3])/2,p[2]+w*1.6,p[3],p[2]-w*1.6,p[3],(p[0]+p[2])/2-w*.6,(p[1]+p[3])/2]);line(g,'rgba(230,250,255,.35)',5,[p[0]-w*.5,p[1]+20,(p[0]+p[2])/2-w*.2,(p[1]+p[3])/2,p[2]-w*.4,p[3]-20])});
   [[260,170],[830,110],[1140,540],[420,590],[760,450]].forEach(function(p,i){var a=r(90,150),b=r(34,58);icicles(g,p[0],p[1]+b*.6,6,a*.7);facet(g,p[0],p[1],a,b,'#1b4a70','rgba(160,220,250,.2)');lump(g,'rgba(232,248,255,.6)',p[0],p[1]-b*.72,a*.62,b*.2);
     if(i%2===0)crystalCluster(g,p[0]+r(-40,40),p[1]-b*.7,r(14,24),'#6fd0f0','#d8faff','140,230,255')})})],
  [.26,layer2(353,function(g){[[40,330],[690,30],[930,650]].forEach(function(p){var a=r(80,130),b=r(50,90);icicles(g,p[0],p[1]+b*.6,4,a*.6);facet(g,p[0],p[1],a,b,'#0c2947','rgba(110,180,225,.16)')})})]],
  live:function(g,W,H,k,t){for(var i=0;i<22;i++){var x=(h(i)*W+Math.sin(t*.5+i)*26+W)%W,y=(h(i+5)*H+t*(8+h(i+9)*14))%H;oval(g,'rgba(220,245,255,'+(.25+.3*Math.abs(Math.sin(t+i)))+')',x,y,1.6*k)}}}}
/* ---------- 冰窖阁楼 ---------- */
function attic(){return {sky:['#132039','#23405e','#3b627c'],layers:[[.06,layer(11,function(g){
  /* 冰砖墙 */
  for(var j=0;j<18;j++)for(var i=0;i<14;i++){var x=i*96-(j%2)*48+((j%2&&i===0)?PW/14*0:0),y=j*40;rr(g,'rgba(150,205,240,'+(.05+h(j*31+(i%13))*.1)+')',i*(PW/13)-(j%2)*48,y+2,PW/13-5,36,5);box(g,'rgba(225,245,255,.09)',i*(PW/13)-(j%2)*48+6,y+5,PW/13-30,2)}
  /* 拱形冰窗：夜空、月亮、远山 */
  [180,820].forEach(function(wx,k){var y=190;rr(g,'#4a3a30',wx-10,y-10,160,230,[80,80,8,8]);g.save();g.beginPath();g.roundRect(wx,y,140,210,[70,70,4,4]);g.clip();box(g,lin(g,0,y,0,y+210,['#0b1433','#3a6490']),wx,y,140,210);
   for(var s=0;s<26;s++)oval(g,'rgba(255,255,255,'+r(.3,.9)+')',wx+r(0,140),y+r(0,130),r(.6,1.6));if(!k){halo(g,wx+96,y+54,44,'220,235,255',.5);oval(g,'#eef6ff',wx+96,y+54,17)}
   poly(g,'#8fb8d8',[wx,y+210,wx+30,y+128,wx+64,y+180,wx+104,y+116,wx+140,y+170,wx+140,y+210]);poly(g,'#e8f6ff',[wx+30,y+128,wx+19,y+158,wx+31,y+150,wx+43,y+157]);poly(g,'#e8f6ff',[wx+104,y+116,wx+90,y+142,wx+104,y+136,wx+117,y+141]);g.restore();
   box(g,'#4a3a30',wx+67,y,6,210);box(g,'#4a3a30',wx,y+108,140,6);rr(g,'#f2faff',wx-14,y+210,168,13,6);
   poly(g,lin(g,0,y+220,0,720,['rgba(170,220,255,.14)','rgba(170,220,255,0)']),[wx+10,y+220,wx+130,y+220,wx+250,720,wx+40,720])});
 })],[.14,layer(23,function(g){
  /* 木架、货箱、木桶、麻袋、冰块 */
  function crate(x,y,s){rr(g,'#5a4232',x,y,s,s,3);box(g,'#76573f',x+4,y+4,s-8,s-8);line(g,'#4a3428',5,[x+6,y+6,x+s-6,y+s-6]);box(g,'#e6f5ff',x-2,y-4,s+4,6)}
  function barrel(x,y){rr(g,'#6a4a34',x,y,54,72,16);box(g,'#3a3f4c',x,y+16,54,6);box(g,'#3a3f4c',x,y+50,54,6);for(var i=12;i<50;i+=12)box(g,'rgba(0,0,0,.18)',x+i,y+2,2,68);oval(g,'#e6f5ff',x+27,y+3,24,5)}
  function ice(x,y,w,hh){rr(g,'rgba(160,220,250,.55)',x,y,w,hh,7);rr(g,'rgba(230,248,255,.45)',x+5,y+5,w*.4,hh-12,4);line(g,'rgba(255,255,255,.5)',2,[x+w*.6,y+6,x+w*.5,y+hh*.5,x+w*.72,y+hh-6])}
  [40,520,940].forEach(function(x,k){box(g,'#3f2d22',x,380,12,340);box(g,'#3f2d22',x+248,380,12,340);[462,566].forEach(function(y){box(g,'#66483a',x-12,y,284,13);box(g,'rgba(230,245,255,.55)',x-12,y-4,284,5)});
    var cx=x+18;while(cx<x+220){var t=Math.floor(r(0,3));if(t===0){crate(cx,402,54);cx+=66}else if(t===1){ice(cx,414,66,44);cx+=78}else{oval(g,'#a89070',cx+24,438,25,23);poly(g,'#a89070',[cx+14,420,cx+24,404,cx+34,420]);line(g,'#6a5240',3,[cx+13,419,cx+35,419]);cx+=60}}
    cx=x+20;while(cx<x+215){if(r(0,1)<.5){barrel(cx,492);cx+=68}else{crate(cx,520,44);crate(cx+6,478,40);cx+=62}}
    ice(x+30,640,92,70);ice(x+126,664,70,48);barrel(x+196,640)});
  /* 绳索与提灯 */
  [360,780,1180].forEach(function(x){line(g,'#2a2018',3,[x,90,x,250]);halo(g,x,276,110,'255,196,110',.34);rr(g,'#3a2a20',x-16,250,32,8,3);rr(g,'#ffd489',x-12,258,24,32,6);box(g,'#fff1c8',x-4,263,8,21);box(g,'#3a2a20',x-1,258,3,32);rr(g,'#3a2a20',x-16,290,32,7,3)});
 })],[.24,layer(37,function(g){
  /* 屋架与冰锥 */
  box(g,'#33241c',0,0,PW,62);box(g,'rgba(230,245,255,.35)',0,62,PW,4);
  [0,426,853].forEach(function(x){line(g,'#3b2a20',20,[x,66,x+213,4,x+426,66]);line(g,'#3b2a20',14,[x+213,8,x+213,66]);line(g,'#3b2a20',11,[x+106,36,x+213,66,x+320,36]);box(g,'#3b2a20',x-12,56,24,110);poly(g,'#3b2a20',[x-60,62,x-12,62,x-12,120]);poly(g,'#3b2a20',[x+60,62,x+12,62,x+12,120])});
  for(var i=0;i<58;i++){var x=r(0,PW),l=r(14,58);poly(g,'rgba(212,240,255,.85)',[x-6,64,x+6,64,x,64+l]);line(g,'rgba(255,255,255,.7)',1.5,[x-2,68,x,64+l*.7])}
 })]]}}
/* ---------- 第三章设施 ---------- */
function wall(g){for(var i=0;i<8;i++)for(var j=0;j<5;j++){var x=i*160,y=40+j*140;rr(g,'rgba(70,125,135,'+(.1+h(i*7+j)*.12)+')',x+3,y+3,154,134,6);box(g,'rgba(180,240,240,.07)',x+8,y+7,144,3);[[12,14],[148,14],[12,126],[148,126]].forEach(function(p){oval(g,'rgba(160,220,225,.25)',x+p[0],y+p[1],2.6)})}}
function hazard(g,y){box(g,'#b8922f',0,y,PW,16);for(var x=0;x<PW;x+=32)poly(g,'#1a242a',[x,y+16,x+16,y,x+30,y,x+14,y+16])}
function service(kind){return {sky:['#0b171f','#173540','#2a5350'],layers:[[.05,layer(41,function(g){wall(g);
   [200,840].forEach(function(x){oval(g,'#10252c',x,190,92);oval(g,'#32585f',x,190,80);oval(g,'#0a171c',x,190,70);halo(g,x,190,66,'110,210,220',.3);for(var a=0;a<12;a++)line(g,'#2a4a52',3,[x,190,x+Math.cos(a*TAU/12)*78,190+Math.sin(a*TAU/12)*78])});
   [80,390,720,1100].forEach(function(x){vpipe(g,x,0,720,26,'#1d3b44','rgba(160,230,230,.16)')})})],
  [.13,layer(53,function(g){
   if(kind==='pump'){[60,480,900].forEach(function(x){rr(g,'#2c5560',x,260,190,330,[90,90,14,14]);box(g,'rgba(200,250,250,.14)',x+28,300,18,260);box(g,'rgba(0,0,0,.25)',x+140,300,36,270);for(var y=330;y<580;y+=80)box(g,'#4a7a84',x-4,y,198,11);
      rr(g,'#0d2a34',x+70,360,50,150,12);box(g,'#38c0d8',x+76,400+r(0,40),38,66);box(g,'rgba(255,255,255,.25)',x+80,368,6,134);gauge(g,x+160,290,20);vpipe(g,x+80,590,720,34,'#3a6a74','rgba(220,255,255,.2)')});
     pipe(g,0,196,PW,40,'#447782','rgba(220,255,255,.28)');pipe(g,0,620,PW,30,'#35606c','rgba(220,255,255,.2)');
     [320,745,1170].forEach(function(x){vpipe(g,x,236,620,30,'#3d6c78','rgba(220,255,255,.22)');oval(g,'#c2574a',x+15,430,30);oval(g,'#173038',x+15,430,20);for(var a=0;a<4;a++)line(g,'#c2574a',5,[x+15,430,x+15+Math.cos(a*TAU/4)*26,430+Math.sin(a*TAU/4)*26])})}
   else if(kind==='factory'){box(g,'#35565e',0,150,PW,22);box(g,'#213c44',0,172,PW,7);for(var x=0;x<PW;x+=80)line(g,'#2a474f',5,[x,150,x+40,172,x+80,150]);
     [150,610,1020].forEach(function(x){rr(g,'#4a6870',x-30,172,60,28,5);line(g,'#d0933a',24,[x,198,x+r(40,90),300]);var ex=x+r(40,90),ey=300;line(g,'#e0a548',18,[ex,ey,ex-r(30,80),390]);var tx=ex-55;oval(g,'#4a6870',ex,ey,17);oval(g,'#22363c',ex,ey,7);line(g,'#8fb0b8',6,[tx-14,384,tx-24,414]);line(g,'#8fb0b8',6,[tx+8,384,tx+18,414])});
     box(g,'#1c3239',0,540,PW,16);box(g,'#46666e',0,540,PW,4);for(x=20;x<PW;x+=64){oval(g,'#4a6a72',x,572,17);oval(g,'#1c3239',x,572,7)}for(x=40;x<PW;x+=213){var s=r(56,84);rr(g,'#8a6a42',x,540-s,s*1.15,s,4);box(g,'#c09a5a',x+s*.45,540-s,s*.22,s);box(g,'rgba(0,0,0,.2)',x,540-s*.35,s*1.15,s*.35)}
     box(g,'#16282e',0,590,PW,130);hazard(g,590);[240,700,1140].forEach(function(x){cabinet(g,x,616,120,104)})}
   else{[30,210,660,850].forEach(function(x){cabinet(g,x,400+r(-20,30),150,340)});
     pipe(g,0,232,PW,30,'#3f6a70','rgba(220,255,250,.22)');pipe(g,0,286,PW,18,'#8a6a42','rgba(255,230,190,.25)');
     [420,1060].forEach(function(x){rr(g,'#213d46',x,330,200,250,10);box(g,'#0c1e25',x+14,344,172,118);g.save();g.beginPath();g.rect(x+14,344,172,118);g.clip();g.strokeStyle='#59e0b8';g.lineWidth=2.5;g.beginPath();for(var u=0;u<=172;u+=6)g.lineTo(x+14+u,404+Math.sin(u*.09)*26*Math.sin(u*.021+x));g.stroke();g.restore();for(var k=0;k<4;k++)gauge(g,x+34+k*44,500,17);for(k=0;k<8;k++)rr(g,k%3?'#4f7c84':'#d0933a',x+20+k*21,536,14,26,3)})}
   g.strokeStyle='rgba(8,18,22,.85)';g.lineWidth=5;for(var c=0;c<3;c++){g.beginPath();for(var x2=0;x2<=PW;x2+=16)g.lineTo(x2,96+c*16+Math.sin(x2/PW*TAU*3+c*2)*11);g.stroke()}})],
  [.26,layer(67,function(g){[0,640].forEach(function(x){box(g,'#0b181e',x,0,30,720);for(var y=40;y<720;y+=90){line(g,'#1a333b',5,[x+3,y,x+27,y+70])}box(g,'rgba(160,230,230,.12)',x+2,0,3,720)});box(g,'#0b181e',0,0,PW,40);hazard(g,40)})]],
  live:function(g,W,H,k,t,cx){for(var i=0;i<6;i++){var x=((i*260+90-cx*.13*1)%(PW*k)+PW*k)%(PW*k),on=.5+.5*Math.sin(t*3+i*1.9);if(x>W+20)continue;halo(g,x,118*k,70*k,'255,196,100',.14+.14*on);box(g,'rgba(255,220,150,'+(.55+.4*on)+')',x-14*k,110*k,28*k,9*k)}}}}
/* ---------- 孢子温室 ---------- */
function greenhouse(){return {sky:['#0a1c22','#14423c','#2c6a4e'],layers:[[.05,layer(71,function(g){
   for(var x=0;x<PW;x+=160){poly(g,'rgba(150,230,200,.07)',[x+6,60,x+154,60,x+154,620,x+6,620]);line(g,'rgba(215,255,235,.13)',6,[x+30,110,x+70,300]);box(g,'#1f4a44',x,40,7,600)}
   [60,240,430,620].forEach(function(y){box(g,'#1f4a44',0,y,PW,6)});for(x=0;x<PW;x+=320){line(g,'#1f4a44',8,[x,60,x+160,0,x+320,60])}
   for(var i=0;i<26;i++){var u=r(0,PW),hh=r(80,230);line(g,'#1a4a3c',7,[u,640,u+r(-20,20),640-hh]);for(var j=0;j<4;j++)oval(g,'#1d5442',u+r(-34,34),640-hh+r(-10,80),r(18,34),r(8,14))}})],
  [.14,layer(83,function(g){
   function shroom(x,y,s,c,c2,rgb){halo(g,x,y-s*1.5,s*2.4,rgb,.26);poly(g,'#cfe8dc',[x-s*.18,y,x-s*.11,y-s*1.5,x+s*.11,y-s*1.5,x+s*.18,y]);g.fillStyle=c;g.beginPath();g.ellipse(x,y-s*1.5,s,s*.66,0,Math.PI,0);g.fill();oval(g,c2,x,y-s*1.5,s*.92,s*.13);for(var i=0;i<5;i++)oval(g,'rgba(255,255,255,.6)',x+r(-s*.6,s*.6),y-s*1.5-r(s*.1,s*.45),r(2,s*.11))}
   function frond(x,y,l,c){for(var a=-2;a<=2;a++){var ex=x+a*l*.38,ey=y-l+Math.abs(a)*l*.28;g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+a*l*.1,y-l*.9,ex,ey);g.stroke();for(var j=1;j<6;j++){var u=j/6,px=x+(ex-x)*u*u+a*l*.1*2*u*(1-u),py=y-2*u*(1-u)*l*.9+(ey-y)*u*u;oval(g,c,px-7,py,8,3);oval(g,c,px+7,py,8,3)}}}
   [90,330,610,880,1120].forEach(function(x,i){var y=600;rr(g,'#6a4a3a',x-62,y,124,62,[4,4,18,18]);rr(g,'#8a6248',x-70,y-6,140,14,4);if(i%2){shroom(x-28,y,r(30,44),'#8a6ad0','#b8a0f0','180,150,255');shroom(x+30,y,r(46,70),'#3fb89a','#8ff0c8','140,255,200')}else{frond(x,y,r(100,160),'#4f9a68');shroom(x+38,y,r(18,26),'#e08a6a','#ffc0a0','255,170,130')}});
   for(var v=0;v<16;v++){var vx=r(0,PW),l=r(70,250),pts=[],k;for(k=0;k<=8;k++)pts.push(vx+Math.sin(k*.9+v)*9,40+l*k/8);line(g,'#2f7050',3,pts);for(k=1;k<=8;k++)oval(g,k%2?'#4f9a68':'#68b87c',pts[k*2]+(k%2?8:-8),pts[k*2+1],9,4.5)}
   box(g,'#17312c',0,662,PW,58);box(g,'#4a8a74',0,662,PW,4)})],
  [.26,layer(89,function(g){box(g,'#0c2320',0,0,PW,34);[0,640].forEach(function(x){box(g,'#0c2320',x,0,18,720)});for(var i=0;i<4;i++){var x=160+i*320;line(g,'#0c2320',5,[x,30,x,120]);poly(g,'#1c4a40',[x-46,150,x-20,118,x+20,118,x+46,150]);halo(g,x,158,80,'170,255,220',.28);oval(g,'#e0fff0',x,150,34,5)}})]]}}
/* ---------- 洞窟 / 母巢 ---------- */
function cavern(nest){return {sky:nest?['#0d1420','#1e2e38','#3a4a40']:['#081826','#123a4a','#245a5a'],layers:[[.05,layer(97,function(g){
   for(var i=0;i<16;i++)oval(g,'rgba(60,120,130,'+r(.06,.14)+')',r(0,PW),r(100,620),r(70,190),r(50,130));
   for(i=0;i<13;i++){rock(g,'#2a6470',i*100+r(-30,30),0,r(90,190),r(90,300),1);rock(g,'#2a6470',i*100+r(-30,30),720,r(130,260),r(90,280),-1)}
   for(i=0;i<5;i++){var x=i*260+r(0,120);poly(g,'#225662',[x-46,0,x+46,0,x+17,290,x+22,430,x+58,720,x-58,720,x-22,430,x-17,290]);box(g,'rgba(140,220,220,.09)',x-14,0,6,720)}})],
  [.13,layer(nest?113:101,function(g){
   for(var i=0;i<9;i++){var x=i*145+r(-40,40);rock(g,'#0a222c',x,0,r(70,160),r(60,230),1);rock(g,'#0a222c',x+r(30,90),720,r(130,230),r(70,200),-1)}
   for(i=0;i<9;i++){var rx=r(0,PW),l=r(100,300),p=[],k;for(k=0;k<=7;k++)p.push(rx+Math.sin(k*1.3+i)*13+k*r(-2,3),l*k/7);line(g,'#2a3a34',r(3,7),p);line(g,'#2a3a34',2,[p[6],p[7],p[6]+r(-40,40),p[7]+r(20,50)])}
   if(nest){g.strokeStyle='rgba(210,240,220,.16)';g.lineWidth=1.5;[180,720,1100].forEach(function(x){var y=r(140,260),a;for(a=0;a<10;a++){line(g,'rgba(210,240,220,.14)',1.3,[x,y,x+Math.cos(a*TAU/10)*150,y+Math.sin(a*TAU/10)*150])}for(var q=1;q<6;q++){g.strokeStyle='rgba(210,240,220,.13)';g.beginPath();for(a=0;a<=10;a++)g.lineTo(x+Math.cos(a*TAU/10)*q*26,y+Math.sin(a*TAU/10)*q*26);g.stroke()}});
     [90,330,540,860,1040,1210].forEach(function(x){var y=r(590,650),s=r(30,58);halo(g,x,y-s,s*2.6,'150,255,150',.28);oval(g,'#3a6a52',x,y-s,s*.7,s);oval(g,'rgba(180,255,170,.4)',x-s*.15,y-s*1.15,s*.34,s*.55);line(g,'rgba(210,255,200,.3)',1.5,[x-s*.3,y-s*1.6,x+s*.05,y-s*1.1,x-s*.1,y-s*.5]);line(g,'rgba(210,255,200,.3)',1.5,[x+s*.05,y-s*1.1,x+s*.4,y-s*.85]);for(var k=0;k<4;k++)line(g,'#2c5040',5,[x,y-s*.2,x+(k-1.5)*s*.8,y+r(10,36)])})}
   else{[110,420,690,980,1200].forEach(function(x,i){crystalCluster(g,x,r(560,660),r(20,40),i%2?'#5ad0c8':'#7a8ae8',i%2?'#b8fff0':'#c0caff',i%2?'110,255,220':'150,160,255')});
     [260,860].forEach(function(x){crystalCluster(g,x,r(380,460),16,'#4ab0c0','#a0f0f0','110,220,255');rr(g,'#0f2e38',x-44,r(450,462),88,14,7)})}
   for(i=0;i<12;i++){var mx=r(0,PW),my=r(640,700),s=r(6,14);box(g,'#9ab8b0',mx-2,my-s,4,s*1.4);g.fillStyle=nest?'#6ab07a':'#4aa8b0';g.beginPath();g.ellipse(mx,my-s,s,s*.7,0,Math.PI,0);g.fill();halo(g,mx,my-s,s*3,'140,255,220',.22)}})],
  [.27,layer(131,function(g){for(var i=0;i<6;i++){var x=i*215+r(-30,30);rock(g,'#06161d',x,0,r(70,150),r(40,120),1);rock(g,'#06161d',x+90,720,r(110,220),r(30,90),-1)}})]]}}
/* ---------- 熔岩 ---------- */
function lava(){return {sky:['#14070f','#3d0f16','#8a2a1a'],layers:[[.04,layer(151,function(g){
   var x=430;halo(g,x,250,260,'255,120,50',.42);poly(g,'#6a2224',[x-420,720,x-190,420,x-78,262,x-44,276,x-6,256,x+34,278,x+80,260,x+180,400,x+430,720]);
   poly(g,'#8a3228',[x-6,258,x-190,420,x-120,430,x-40,330]);g.globalAlpha=.75;line(g,'#ff7a28',4,[x-6,262,x-14,310,x-4,352,x-12,410]);line(g,'#ff6a20',2.5,[x+30,276,x+56,330,x+58,372]);g.globalAlpha=1;line(g,'#ffb050',4,[x-40,276,x-6,262,x+34,282,x+74,264]);
   for(var i=0;i<14;i++)oval(g,'rgba(60,24,30,'+r(.25,.5)+')',x+r(-50,90)+i*9,230-i*17+r(-14,14),r(26,58),r(18,36));
   poly(g,'#3a1018',[760,720,900,430,960,470,1040,350,1120,470,1180,440,1330,720])})],
  [.12,layer(163,function(g){
   /* 玄武岩柱群、断裂石拱、锁链 */
   function cols(x,base,m){for(var i=0;i<m;i++){var w=34,hh=r(70,250)*(1-Math.abs(i-m/2)/m),u=x+i*w;box(g,'#32101a',u,base-hh,w-2,hh+200);box(g,'#5a1c20',u,base-hh,11,hh+200);poly(g,'#8a3424',[u,base-hh,u+9,base-hh-9,u+w-11,base-hh-9,u+w-2,base-hh]);for(var y=base-hh+34;y<720;y+=r(40,80))box(g,'#1c060c',u,y,w-2,3)}}
   cols(40,610,6);cols(520,650,4);cols(1000,590,7);
   var x=730;box(g,'#4a141a',x,330,44,390);box(g,'#4a141a',x+190,400,44,320);rr(g,'#66201e',x-10,318,64,18,3);rr(g,'#66201e',x+180,388,64,18,3);g.strokeStyle='#4a141a';g.lineWidth=34;g.beginPath();g.arc(x+117,338,95,Math.PI,Math.PI*1.68);g.stroke();
   for(var y=350;y<700;y+=44){box(g,'#1c060c',x,y,44,3);box(g,'#1c060c',x+190,y+20,44,3)}
   [[280,200],[660,160],[1190,250]].forEach(function(c){for(var y=0;y<c[1];y+=17){g.strokeStyle='#1d0a10';g.lineWidth=5;g.beginPath();g.ellipse(c[0],y,(y/17)%2?7:2.5,11,0,0,TAU);g.stroke()}rr(g,'#22090f',c[0]-20,c[1],40,30,6);halo(g,c[0],c[1]+15,44,'255,130,50',.4);box(g,'#ff9a40',c[0]-10,c[1]+8,20,13)})})],
  [.25,layer(179,function(g){for(var i=0;i<9;i++){var x=i*145+r(-40,40);rock(g,'#17050b',x,0,r(60,150),r(50,170),1);var hh=r(40,130);rock(g,'#17050b',x+60,720,r(100,210),hh,-1);line(g,'rgba(255,110,40,.55)',2,[x+52,720-hh*.6,x+66,720-hh*.3,x+58,720-hh*.1])}})]],
  live:function(g,W,H,k,t,cx){var span=PW*k,i,j;[[200,.12,330],[620,.12,400],[1085,.12,300]].forEach(function(f,q){var x=((f[0]*k-cx*f[1])%span+span)%span;if(x>W+40)return;var y=f[2]*k;
    box(g,lin(g,0,y,0,H,['rgba(255,208,110,.85)','rgba(255,90,30,.55)']),x-7*k,y,14*k,H-y);for(j=0;j<7;j++){var u=(t*.55+j/7+q*.3)%1;oval(g,'rgba(255,240,180,.75)',x+Math.sin(j*3)*3*k,y+u*(H-y),2.6*k,13*k)}halo(g,x,H*.93,90*k,'255,150,60',.4)});
   box(g,lin(g,0,H*.66,0,H,['rgba(255,110,30,0)','rgba(255,130,40,'+(.4+.1*Math.sin(t*1.7))+')']),0,H*.66,W,H*.34)}}}
/* ---------- 森林 ---------- */
function forest(){
 function leaves(g,x,y,rad,C){oval(g,C[0],x,y+rad*.16,rad,rad*.66);oval(g,C[1],x-rad*.08,y,rad*.82,rad*.55);for(var i=0;i<34;i++){var a=r(0,TAU),d=Math.sqrt(r(0,1));oval(g,C[i%4===0?2:(i%2?1:0)],x+Math.cos(a)*d*rad*1.08,y+Math.sin(a)*d*rad*.72,r(5,12),r(4,8))}}
 function tree(g,x,top,w,bark,hi,C){g.fillStyle=bark;g.beginPath();g.moveTo(x-w*1.5,720);g.quadraticCurveTo(x-w*.45,660,x-w*.42,520);g.lineTo(x-w*.3,top);g.lineTo(x+w*.3,top);g.lineTo(x+w*.44,520);g.quadraticCurveTo(x+w*.5,660,x+w*1.7,720);g.fill();
  if(hi){line(g,hi,w*.12,[x-w*.22,top+30,x-w*.3,500,x-w*.5,660]);for(var y=top+40;y<660;y+=r(30,70))line(g,'rgba(0,0,0,.22)',2.5,[x+r(-w*.25,w*.2),y,x+r(-w*.25,w*.25),y+r(14,40)]);if(r(0,1)<.5){oval(g,'#132e26',x,r(380,540),w*.18,w*.3)}}
  [-1,1].forEach(function(d){var by=top+r(60,240),ex=x+d*(w/2+r(40,90));g.strokeStyle=bark;g.lineWidth=w*.2;g.beginPath();g.moveTo(x,by+34);g.quadraticCurveTo(x+d*w,by+10,ex,by-20);g.stroke();leaves(g,ex,by-28,r(30,50),C)});
  leaves(g,x,top+r(-10,20),w*2+r(20,50),C);leaves(g,x+r(-60,60),top+r(30,80),w+r(20,40),C)}
 return {sky:['#245e5c','#6fb489','#dcecaa'],layers:[[.05,layer(191,function(g){
   poly(g,'#86bc9c',[0,500,140,360,300,450,470,300,640,440,800,330,980,460,1130,370,1280,500,1280,720,0,720]);
   for(var i=0;i<22;i++)tree(g,i*60+r(-18,18),r(170,300),r(9,16),'#5f9a80',null,['#5f9a80','#6aa888','#80bc94']);
   box(g,lin(g,0,420,0,720,['rgba(225,244,190,0)','rgba(225,244,190,.55)']),0,420,PW,300)})],
  [.13,layer(211,function(g){for(var i=0;i<9;i++)tree(g,i*142+r(-35,35),r(110,230),r(20,34),'#2f6450','rgba(170,230,160,.22)',['#2c6248','#3e8056','#64a866']);
   box(g,lin(g,0,520,0,720,['rgba(200,232,165,0)','rgba(200,232,165,.3)']),0,520,PW,200);for(i=0;i<30;i++)leaves(g,r(0,PW),r(668,712),r(30,62),['#27563e','#35704a','#55945a'])})],
  [.27,layer(233,function(g){[150,760].forEach(function(x){tree(g,x+r(-60,60),r(30,80),r(40,56),'#123a2e','rgba(150,215,140,.2)',['#123c2c','#1c5238','#2f6e44'])});
   for(var i=0;i<20;i++)leaves(g,i*66+r(-20,20),r(-16,30),r(40,70),['#103628','#184a32','#2a6440']);
   for(i=0;i<10;i++){var vx=r(0,PW),l=r(60,190),p=[],k;for(k=0;k<=8;k++)p.push(vx+Math.sin(k+i)*7,30+l*k/8);line(g,'#1a4a34',2.5,p);for(k=1;k<=8;k++)oval(g,'#2a6440',p[k*2]+(k%2?7:-7),p[k*2+1],8,4)}
   for(i=0;i<26;i++){var fx=r(0,PW),fl=r(34,76),a;for(a=-3;a<=3;a++){g.strokeStyle='#1c5238';g.lineWidth=4;g.beginPath();g.moveTo(fx,724);g.quadraticCurveTo(fx+a*9,720-fl,fx+a*22,720-fl*.55+Math.abs(a)*6);g.stroke()}}
   for(i=0;i<9;i++){var mx=r(0,PW),s=r(8,15);box(g,'#e8e0c0',mx-3,712-s,6,s+8);g.fillStyle='#d06a4a';g.beginPath();g.ellipse(mx,712-s,s,s*.7,0,Math.PI,0);g.fill();oval(g,'#fff4d8',mx-s*.35,712-s*1.35,2.4)}})]]}}
/* ---------- 校园 ---------- */
var LIT=['#ffd896','#ffc478','#fff0c0','#7a5684','#6a4a78'];
function win(g,x,y,w,hh){var c=LIT[Math.floor(r(0,5))];box(g,'#43294f',x-3,y-3,w+6,hh+6);box(g,c,x,y,w,hh);box(g,'rgba(255,255,255,.22)',x+2,y+2,w*.3,hh-4);box(g,'#43294f',x+w/2-1,y,2,hh);if(r(0,1)<.22)poly(g,'rgba(190,90,110,.75)',[x,y,x+w*.45,y,x,y+hh])}
function school(){return {sky:['#3b3a7a','#b76a8e','#ffb56b','#ffe2a6'],back:function(g,W,H,k,t){var x=W*.22,y=H*.52;halo(g,x,y,H*.55,'255,214,150',.55);oval(g,'#fff1cf',x,y,H*.07)},
  layers:[[.04,layer(251,function(g){
   for(var i=0;i<9;i++){var cx=r(0,PW),cy=r(90,260);for(var j=0;j<6;j++)oval(g,'rgba(255,190,175,.28)',cx+j*30,cy+r(-10,10),r(34,66),r(9,18))}
   var x=0;while(x<PW){var w=r(34,80),hh=r(60,190);box(g,'#a36b90',x,540-hh,w,hh+180);if(r(0,1)<.25){box(g,'#a36b90',x+w/2-2,520-hh,4,22)}for(var y=550-hh;y<520;y+=18)for(var u=x+7;u<x+w-8;u+=14)if(r(0,1)>.75)box(g,'rgba(255,222,170,.55)',u,y,5,7);x+=w+r(2,14)}})],
  [.11,layer(269,function(g){var B='#7c4c7c',D='#5e3866',T='#9a6490';
   /* 钟楼教学楼 */
   box(g,B,40,380,330,340);box(g,T,32,370,346,14);for(var a=0;a<5;a++)for(var b=0;b<7;b++)if(b!==3)win(g,58+b*45,400+a*50,24,30);
   box(g,B,164,270,82,110);poly(g,D,[152,272,205,212,258,272]);box(g,D,203,184,4,30);oval(g,'#fff0cc',205,322,28);oval(g,T,205,322,3);line(g,D,4,[205,322,205,304]);line(g,D,4,[205,322,219,330]);
   /* 体育馆拱顶 */
   g.fillStyle=D;g.beginPath();g.ellipse(560,500,160,100,0,Math.PI,0);g.fill();for(var q=-3;q<=3;q++)line(g,T,3,[560+q*44,500-Math.sqrt(1-q*q/13.5)*98,560+q*48,500]);box(g,B,400,498,320,222);for(b=0;b<7;b++)win(g,418+b*43,520,26,52);
   /* 宿舍楼：阳台、晾衣 */
   box(g,B,780,330,230,390);box(g,T,772,320,246,13);for(a=0;a<6;a++){for(b=0;b<4;b++){win(g,798+b*55,350+a*56,30,30)}box(g,T,784,384+a*56,222,5);for(b=0;b<4;b++)if(r(0,1)<.4){line(g,D,1.5,[794+b*55,374+a*56,834+b*55,374+a*56]);box(g,['#f0e0e0','#e08870','#8ab0d0'][Math.floor(r(0,3))],800+b*55,374+a*56,11,15);box(g,['#f0e0e0','#d0a0c0'][Math.floor(r(0,2))],816+b*55,374+a*56,10,11)}}
   rr(g,D,840,272,62,48,8);line(g,D,5,[850,320,850,300]);line(g,D,3,[960,320,960,262,942,276]);line(g,D,3,[960,262,978,276]);
   /* 图书馆与水塔 */
   box(g,D,1060,420,200,300);poly(g,T,[1048,422,1160,368,1272,422]);for(b=0;b<5;b++){box(g,T,1076+b*40,434,13,200);win(g,1094+b*40,450,16,60)}
   line(g,D,5,[724,500,736,370]);line(g,D,5,[768,500,756,370]);rr(g,D,718,316,56,58,10);
   /* 电线 */
   g.strokeStyle='rgba(60,34,72,.7)';g.lineWidth=2;for(var l=0;l<3;l++){g.beginPath();for(var p=0;p<=PW;p+=20)g.lineTo(p,236+l*20+Math.sin((p%426)/426*Math.PI)*26);g.stroke()}[0,426,852].forEach(function(p){box(g,D,p+2,220,8,420);box(g,D,p-14,232,40,5)})})]]}}
function facade(){return {sky:['#7d4f66','#a8687a','#c88a80'],layers:[[.16,layer(283,function(g){
   /* 砖墙 */
   for(var j=0;j<60;j++){box(g,'rgba(60,24,50,.28)',0,j*12,PW,2);for(var x=(j%2)*20;x<PW;x+=40)box(g,'rgba(60,24,50,.24)',x,j*12,2,12);for(var q=0;q<5;q++)box(g,'rgba(255,190,160,.1)',Math.floor(r(0,32))*40+(j%2)*20+3,j*12+3,35,8)}
   for(var fy=0;fy<4;fy++){var y=fy*180;box(g,'#d0a0a0',0,y+150,PW,11);box(g,'rgba(50,20,45,.35)',0,y+161,PW,9);
    for(var i=0;i<5;i++){var wx=i*256+56,wy=y+34;rr(g,'#d8aca4',wx-12,wy-14,128,12,3);box(g,'#4a2a48',wx-6,wy-3,116,100);var lit=r(0,1)<.62;box(g,lin(g,0,wy,0,wy+94,lit?['#fff0c0','#ffbe70']:['#8a6a9c','#523a68']),wx,wy,104,94);
     var kind=Math.floor(r(0,5));if(kind===0){poly(g,'rgba(200,90,100,.85)',[wx,wy,wx+40,wy,wx+12,wy+94,wx,wy+94]);poly(g,'rgba(200,90,100,.85)',[wx+104,wy,wx+64,wy,wx+92,wy+94,wx+104,wy+94])}
     else if(kind===1){box(g,'#3f5a50',wx+12,wy+14,80,46);line(g,'rgba(235,255,240,.7)',2,[wx+22,wy+28,wx+66,wy+28]);line(g,'rgba(235,255,240,.6)',2,[wx+22,wy+42,wx+52,wy+42])}
     else if(kind===2){oval(g,'rgba(70,40,66,.8)',wx+32,wy+56,13);rr(g,'rgba(70,40,66,.8)',wx+14,wy+68,38,26,[14,14,0,0])}
     else if(kind===3){for(var s=8;s<94;s+=11)box(g,'rgba(240,225,215,.55)',wx,wy+s-8,104,6)}
     poly(g,'rgba(255,255,255,.16)',[wx+62,wy,wx+86,wy,wx+44,wy+94,wx+20,wy+94]);box(g,'#4a2a48',wx+50,wy,4,94);box(g,'#4a2a48',wx,wy+44,104,4);rr(g,'#e0b4a8',wx-14,wy+97,132,9,3);
     if(r(0,1)<.3){rr(g,'#e8ddd8',wx+120,wy+56,52,36,4);oval(g,'#8a7a84',wx+136,wy+74,12);for(s=0;s<4;s++)box(g,'#8a7a84',wx+153,wy+62+s*7,14,3)}
     else if(r(0,1)<.4){for(s=0;s<3;s++){var px=wx+16+s*34;rr(g,'#a85a48',px,wy+85,18,13,2);oval(g,'#5a8a5a',px+9,wy+81,12,8);oval(g,'#e86a80',px+6+s*3,wy+76,3)}}}}
   [28,540,1052].forEach(function(x){vpipe(g,x,0,720,13,'#8a6a80','rgba(255,235,225,.3)')})})],
  [.3,layer(293,function(g){box(g,'#3f2344',0,0,26,720);box(g,'rgba(255,200,160,.3)',23,0,3,720);for(var i=0;i<70;i++){var y=r(0,720),x=26+r(-14,40)*(1-r(0,1)*.5);oval(g,['#365a40','#4a7048','#5a8450'][i%3],x,y,r(6,13),r(4,8))}})]]}}
function pick(key,name){
 if(key==='icecave')return ['icecave',icecave];
 if(key==='snow')return /冰窖/.test(name)?['attic',attic]:null;
 if(key==='underground'){if(/温室/.test(name))return ['green',greenhouse];if(/母巢/.test(name))return ['nest',function(){return cavern(true)}];if(/蝙蝠/.test(name))return ['cave',function(){return cavern(false)}];
  var k=/水泵/.test(name)?'pump':/车间/.test(name)?'factory':'service';return [k,function(){return service(k)}]}
 if(key==='lava')return ['lava',lava];
 if(key==='forest')return ['forest',forest];
 if(key==='dawn')return /外墙/.test(name)?['facade',facade]:['school',school];
 return null}
var bg=GFX.drawBg;GFX.drawBg=function(g,key,W,H,camX,camY,sc,time){
 var p=W>0&&H>0&&pick(key,((window.L15&&L15.curLv)||{}).name||'');
 if(!p)return bg.apply(GFX,arguments);
 var S=cache[p[0]]||(cache[p[0]]=p[1]()),k=Math.max(H/PH,.5),w=PW*k,hh=PH*k,cx=camX*sc,t=time,i;
 g.save();box(g,lin(g,0,0,0,H,S.sky),0,0,W,H);if(S.back)S.back(g,W,H,k,t);
 for(i=0;i<S.layers.length;i++){var L=S.layers[i],x=-(((cx*L[0])%w)+w)%w;
  if(i===S.layers.length-1&&S.live)S.live(g,W,H,k,t,cx);
  if(!S.tall){for(;x<W;x+=w)g.drawImage(L[1],Math.floor(x),Math.floor(H-hh),Math.ceil(w)+1,Math.ceil(hh));continue}
  /* 竖井：纵向也按视差循环铺满 */
  for(var y0=-(((camY*sc*L[0])%hh)+hh)%hh;x<W;x+=w)for(var y=y0;y<H;y+=hh)g.drawImage(L[1],Math.floor(x),Math.floor(y),Math.ceil(w)+1,Math.ceil(hh)+1)}
 g.restore()};
})();
