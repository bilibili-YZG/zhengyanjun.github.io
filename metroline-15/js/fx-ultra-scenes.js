/* v1.3.1 极致画质 · 场景专属粒子、光影与地表纹理。只负责画，不碰玩法与数值。 */
(function(){
var U=window.ULTRA;if(!U)return;
var TAU=Math.PI*2,T=32,W=0,H=0,t=0,camX=0,camY=0,sc=1,R=null,key='snow';
var calm=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function on(k){return !window.GFX||GFX.fx[k]!==false}
function h(n){var s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function wrap(v,m){return (v%m+m)%m}
function num(n){return Math.max(1,Math.round(n*[.45,.7,1][U.tier]*(calm?.6:1)))}
var SP={};function spr(c){var s=SP[c];if(s)return s;s=document.createElement('canvas');s.width=s.height=64;var x=s.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);
 r.addColorStop(0,'rgba('+c+',1)');r.addColorStop(.4,'rgba('+c+',.45)');r.addColorStop(1,'rgba('+c+',0)');x.fillStyle=r;x.fillRect(0,0,64,64);return SP[c]=s}
function put(g,c,x,y,rx,ry,a){if(a<=.01)return;g.globalAlpha=Math.min(1,a);g.drawImage(spr(c),x-rx,y-ry,rx*2,ry*2)}
function line(g,c,a,w,x0,y0,x1,y1){g.globalAlpha=Math.max(0,Math.min(1,a));g.strokeStyle='rgb('+c+')';g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
function add(g){g.globalCompositeOperation='lighter'}
function norm(g){g.globalCompositeOperation='source-over'}
/* 与寒风系统一致的阵风节奏 */
function gust(){return Math.pow(Math.max(0,Math.sin(t*.7)+.25*Math.sin(t*2.3)),3)/1.95}

/* ---------- 通用图元 ---------- */
/* 漂移粒子：i 号在屏幕内循环，带视差 */
function pos(i,vx,vy,par){var z=.6+h(i+5)*.8;return [wrap(h(i)*(W+100)+t*vx*z-camX*sc*par*z,W+100)-50,wrap(h(i+1)*(H+100)+t*vy*z-camY*sc*par*.5,H+100)-50,z]}
function motes(g,c,n,vx,vy,r,a,sway){add(g);for(var i=0;i<num(n);i++){var p=pos(i*7,vx,vy,.5);put(g,c,p[0]+Math.sin(t*(.6+h(i))+i)*(sway||12),p[1],r*p[2],r*p[2],a*(.55+.45*Math.sin(t*2+i*1.7)))}}
function mist(g,c,n,speed,y,a){norm(g);for(var i=0;i<num(n);i++){var span=W+700,x=wrap(h(i+40)*span+t*speed*(.7+h(i))-camX*sc*(.2+.05*i),span)-350;put(g,c,x,H*(y+.09*h(i+2))+Math.sin(t*.5+i)*10,240+h(i+9)*160,34+h(i+4)*46,a)}}
var BF={};function beamFill(g,c){var k=c+'|'+H;if(BF[k])return BF[k];var gr=g.createLinearGradient(0,0,0,H*.9);gr.addColorStop(0,'rgba('+c+',1)');gr.addColorStop(1,'rgba('+c+',0)');return BF[k]=gr}
function beams(g,c,n,x0,dx,a,lean){add(g);for(var i=0;i<n;i++){var x=W*wrap(x0+i*dx-camX*sc*.00006,1.3)-W*.15+Math.sin(t*.23+i*2)*30,w=22+h(i+3)*50;
 g.fillStyle=beamFill(g,c);g.globalAlpha=a*(.65+.35*Math.sin(t*.6+i*1.9));
 g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w*2.4+lean*H,H*.9);g.lineTo(x+lean*H,H*.9);g.fill()}}
function streaks(g,c,n,speed,len,a,yk){add(g);g.lineCap='round';for(var i=0;i<num(n);i++){var z=.5+h(i+8),x=W+len-wrap(h(i)*(W+len*3)+t*speed*z,W+len*3),y=h(i+2)*H*(yk||1)+Math.sin(t*2+i)*6;
 line(g,c,a*z*.6,z*1.6,x,y,x+len*z,y-len*z*.05);line(g,c,a*z,z*2.2,x,y,x+len*z*.2,y)}}
function glowAt(g,c,x,y,r,a){add(g);put(g,c,x*W,y*H,r*Math.max(W,H),r*Math.max(W,H),a)}
function stars(g,n,a){add(g);for(var i=0;i<num(n);i++){var x=wrap(h(i)*W-camX*sc*.02,W),y=h(i+1)*H*.6,k=a*(.4+.6*Math.abs(Math.sin(t*(.4+h(i+2))+i)));put(g,'220,235,255',x,y,1.6+h(i+3)*2,1.6+h(i+3)*2,k)}}
function arcs(g,c,x,y,n,r,spin,a){add(g);for(var i=0;i<n;i++){var s=t*spin*(i%2?-1:1)+i*2.1;g.globalAlpha=a;g.strokeStyle='rgb('+c+')';g.lineWidth=1.5;g.beginPath();g.arc(x*W,y*H,r*H*(1+i*.45),s,s+1.6+h(i));g.stroke()}}
function rings(g,c,x,y,a){add(g);for(var i=0;i<3;i++){var u=wrap(t*.22+i/3,1);g.globalAlpha=a*(1-u);g.strokeStyle='rgb('+c+')';g.lineWidth=2;g.beginPath();g.arc(x*W,y*H,u*H*.8,0,TAU);g.stroke()}}
/* 翻飞的碎片：叶、花瓣、灰、岩屑 */
function flakes(g,c,n,vx,vy,r,a){norm(g);g.fillStyle='rgb('+c+')';for(var i=0;i<num(n);i++){var p=pos(i*11+3,vx,vy,.7),f=Math.sin(t*(2+h(i))+i);g.save();g.translate(p[0]+Math.sin(t+i)*18,p[1]);g.rotate(t*(h(i+2)-.5)*3+i);g.globalAlpha=a;
 g.beginPath();g.ellipse(0,0,r*p[2]*1.4,r*p[2]*(.15+.55*Math.abs(f)),0,0,TAU);g.fill();g.restore()}}
function crystals(g,c,n,vx,vy,r){add(g);for(var i=0;i<num(n);i++){var p=pos(i*13+5,vx,vy,.6),tw=Math.pow(Math.abs(Math.sin(t*(.9+h(i))+i*3)),6),s=r*p[2];
 for(var k=0;k<3;k++){var an=k*TAU/6+t*.4+i;line(g,c,.18+.7*tw,1,p[0]-Math.cos(an)*s,p[1]-Math.sin(an)*s,p[0]+Math.cos(an)*s,p[1]+Math.sin(an)*s)}if(tw>.4)put(g,c,p[0],p[1],s*2.5,s*2.5,tw*.6)}}
/* 周期性扫过的灯光（车窗、隧道灯、车灯） */
function sweep(g,c,period,dur,a,w){var u=wrap(t,period)/dur;if(u>1)return;add(g);put(g,c,W*(1.3-1.6*u),H*.45,W*w,H*.8,a*Math.sin(u*Math.PI))}
/* 夜空烟花：缓慢绽放，不做整屏闪白 */
function fireworks(g){add(g);var cols=['255,200,100','255,120,160','140,220,255'];for(var k=0;k<2+U.tier;k++){var P=3.4+k*.9,c=Math.floor((t+k*1.3)/P),u=wrap(t+k*1.3,P)/1.6;if(u>1)continue;
 var x=W*(.1+.8*h(c*3+k)),y=H*(.1+.25*h(c+k*7)),col=cols[(c+k)%3];for(var i=0;i<num(30);i++){var an=i/num(30)*TAU,d=(1-Math.pow(1-u,3))*(50+50*h(i+c));put(g,col,x+Math.cos(an)*d,y+Math.sin(an)*d+u*u*30,3.5,3.5,(1-u)*.9)}}}

/* 暴风雪真粒子：每颗雪独立速度/大小/透明度/相位，阵风只调制风速不整层平移；
   近层大而快带短拖尾，远层小而慢。粒子数随性能档 num() 缩放，上限 190。 */
var bliz=[],blizT=0;
function blizzard(g,a){
 var dt=Math.min(.05,Math.max(0,t-blizT));blizT=t;
 var want=num(190);
 while(bliz.length<want){var z=.35+Math.pow(Math.random(),1.4)*1.25;
  bliz.push({x:Math.random()*(W+80)-40,y:Math.random()*(H+40)-20,z:z,ph:Math.random()*TAU,sw:.6+Math.random()*1.8,tw:.5+Math.random()})}
 if(bliz.length>want)bliz.length=want;
 var wind=.45+a*1.15;norm(g);g.lineCap='round';
 for(var i=0;i<bliz.length;i++){var q=bliz[i];
  var vx=-(55+300*q.z)*wind*(0.82+.36*Math.sin(t*q.sw+q.ph));
  var vy=(26+95*q.z)*(0.8+.4*Math.sin(t*q.sw*.7+q.ph*2))-(a*36*q.z);
  q.x+=(vx+Math.sin(t*2.1+q.ph)*26*q.z)*dt;q.y+=vy*dt;
  if(q.x<-30){q.x=W+20+Math.random()*40;q.y=Math.random()*H}
  if(q.y>H+24){q.y=-16;q.x=Math.random()*(W+120)}
  if(q.y<-30){q.y=H+14;q.x=Math.random()*(W+120)}
  var r=.7+2.3*q.z,al=(.14+.42*q.z)*q.tw*(0.75+.45*a);
  if(q.z>.95){var tl=Math.min(26,-vx*.035);line(g,'235,246,255',al*.75,r*.85,q.x,q.y,q.x+tl,q.y-vy*.02)}
  else put(g,'238,248,255',q.x,q.y,r*1.9,r*1.9,al)}
}
/* ---------- 各场景配方：b 远景层（角色之后），f 前景层 ---------- */
var S={
 snow:{tex:'snow',b:function(g){beams(g,'255,226,180',3,.12,.3,.055,.25);mist(g,'214,232,250',4,-16,.62,.09)},
  f:function(g){var a=gust();blizzard(g,a);crystals(g,'225,245,255',16,-36,22,3.2)}},
 t_ny1:{tex:'snow',b:function(g){fireworks(g);mist(g,'150,165,225',5,-20,.7,.18)},f:function(g){motes(g,'255,196,110',26,-12,18,5,.5);crystals(g,'220,230,255',18,-30,34,2.8);flakes(g,'235,70,80',12,-30,46,3.4,.85)}},
 t_ny2:{tex:'snow',b:function(g){fireworks(g);for(var i=0;i<3;i++)beams(g,'255,210,110',1,.5,0,.07,Math.sin(t*.3+i*2.1)*.6);arcs(g,'255,214,120',.5,.2,3,.1,.25,.22)},
  f:function(g){motes(g,'255,214,110',44,6,-26,3.6,.75);flakes(g,'255,205,90',20,-16,40,2.8,.8)}},
 forest:{tex:'grass',b:function(g){beams(g,'255,238,165',5,.05,.22,.085,.3);mist(g,'170,220,180',4,8,.72,.12)},f:function(g){motes(g,'255,244,170',55,9,-9,2.6,.65,34);flakes(g,'165,215,90',14,-38,36,4,.85)}},
 redforest:{tex:'leaf',b:function(g){beams(g,'255,130,90',3,.2,.3,.07,-.2);mist(g,'200,80,80',6,14,.7,.16)},f:function(g){flakes(g,'215,66,58',34,-55,48,4.4,.9);motes(g,'255,110,80',22,10,-34,3,.7,26)}},
 underground:{tex:'crystal',b:function(g){glowAt(g,'70,220,180',.2,.8,.3,.12+.04*Math.sin(t));glowAt(g,'130,110,255',.82,.3,.28,.1+.04*Math.sin(t*1.3+2))},
  f:function(g){motes(g,'130,255,215',48,4,-16,3,.75,28);add(g);for(var i=0;i<num(12);i++){var u=wrap(t*(.5+h(i))+h(i+1),1),x=wrap(h(i+4)*W-camX*sc,W);line(g,'180,235,255',.6*(1-u*.4),1.4,x,u*u*H,x,u*u*H+6+u*16)}}},
 icecave:{tex:'ice',b:function(g){beams(g,'130,215,255',4,.1,.27,.09,.45);glowAt(g,'90,255,220',.5+.3*Math.sin(t*.2),.15,.3,.11)},f:function(g){crystals(g,'190,235,255',38,-10,26,4.2);mist(g,'190,230,255',4,-18,.88,.16)}},
 lava:{tex:'magma',b:function(g){add(g);for(var i=0;i<4;i++)put(g,'255,100,30',W*(.12+.25*i),H*1.02,W*.18,H*(.34+.07*Math.sin(t*1.7+i*2)),.2)},
  f:function(g){add(g);for(var i=0;i<num(60);i++){var u=wrap(t*(.18+h(i)*.3)+h(i+1),1),x=wrap(h(i+2)*W-camX*sc*.6,W)+Math.sin(u*9+i)*22,y=H*(1.05-u*1.1);line(g,'255,170,70',(1-u),2,x,y,x-Math.cos(u*9+i)*3,y+7)}flakes(g,'95,80,82',20,-14,30,2.6,.6)}},
 dawn:{tex:'stone',b:function(g){beams(g,'255,190,120',5,.0,.2,.08,.8);glowAt(g,'255,170,110',.85,.45,.35,.18)},f:function(g){motes(g,'255,230,190',26,26,-12,3,.6,40);
  norm(g);for(var i=0;i<num(14);i++){var p=pos(i*17,34,-10,.6);for(var k=0;k<6;k++){var a=k*TAU/6+i;line(g,'255,244,225',.55,.8,p[0],p[1],p[0]+Math.cos(a)*6,p[1]+Math.sin(a)*6)}}}},
 t_ruin:{tex:'stone',b:function(g){glowAt(g,'255,120,60',.72,.55,.4,.24);mist(g,'190,120,90',6,-40,.7,.2)},f:function(g){streaks(g,'255,190,140',18,300,44,.2);flakes(g,'70,50,48',30,-70,18,2.8,.7);motes(g,'255,150,80',20,-30,-20,2.6,.7)}},
 night:{tex:'wet',b:function(g){glowAt(g,'255,80,190',.1,.75,.25,.12);glowAt(g,'70,200,255',.9,.6,.28,.12+.03*Math.sin(t*3))},f:function(g){sweep(g,'255,240,200',7,1.8,.16,.22);streaks(g,'150,190,255',10,900,60,.18)}},
 station:{tex:'metal',b:function(g){for(var i=0;i<4;i++){var f=h(Math.floor(t*8)+i*31)>.97?.4:1;beams(g,'205,240,255',1,.2+i*.27,0,.075*f,0)}},f:function(g){motes(g,'210,245,255',34,7,5,2,.55);sweep(g,'255,226,150',9,1.4,.2,.18)}},
 metro:{tex:'metal',b:function(g){sweep(g,'255,220,160',3.6,1.1,.16,.14)},f:function(g){streaks(g,'215,230,255',22,1200,110,.28,.7)}},
 t_m1:{tex:'metal',b:function(g){glowAt(g,'255,140,80',.9,.35,.4,.2);for(var k=0;k<3;k++)sweep(g,'255,190,110',2.9+k*.7,.8,.14,.07)},f:function(g){streaks(g,'255,205,160',16,1050,100,.25,.7);motes(g,'255,190,120',20,-200,4,2.6,.6)}},
 t_m2:{tex:'metal',b:function(g){stars(g,70,.8);mist(g,'90,120,190',5,-120,.78,.18)},f:function(g){motes(g,'200,255,130',30,-170,0,3.4,.8,30);streaks(g,'150,175,255',12,950,90,.18,.6)}},
 t_m3:{tex:'metal',b:function(g){sweep(g,'255,180,90',1.7,.75,.26,.1)},f:function(g){streaks(g,'255,170,90',20,1500,150,.3);motes(g,'190,170,150',30,-260,6,1.8,.5)}},
 t_m4:{tex:'metal',b:function(g){stars(g,36,.45);glowAt(g,'255,160,170',.8,.62,.42,.17);glowAt(g,'110,150,255',.15,.2,.4,.13);mist(g,'190,190,235',5,-90,.76,.17)},f:function(g){streaks(g,'215,215,255',12,900,90,.2,.7);motes(g,'255,210,220',18,-60,-8,3,.55)}},
 lab:{tex:'circuit',b:function(g){add(g);var y=wrap(t*70,H+160)-80;put(g,'90,255,220',W/2,y,W*.8,26,.16);arcs(g,'110,240,230',.82,.28,3,.08,.5,.3)},f:function(g){motes(g,'130,255,230',30,0,-42,2.4,.7,4);
  add(g);g.fillStyle='rgb(150,255,235)';for(var i=0;i<num(18);i++){var p=pos(i*19,0,-22,.4);g.globalAlpha=.25+.3*Math.abs(Math.sin(t*3+i));g.fillRect(p[0],p[1],3,3);g.fillRect(p[0]+6,p[1],7,1.5)}}},
 chaos:{tex:'rune',b:function(g){glowAt(g,'190,70,255',.5,.35,.35,.16+.05*Math.sin(t*1.4));arcs(g,'225,140,255',.5,.35,5,.12,.45,.3)},
  f:function(g){add(g);for(var i=0;i<num(46);i++){var u=wrap(t*.14+h(i),1),a=h(i+1)*TAU+u*4,d=(1-u)*H*.75;put(g,i%3?'190,110,255':'110,210,255',W/2+Math.cos(a)*d*1.4,H*.42+Math.sin(a)*d,4,4,Math.sin(u*Math.PI)*.75)}flakes(g,'70,40,100',14,12,-26,4,.8)}},
 t_sr1:{tex:'circuit',b:function(g){for(var i=0;i<3;i++)beams(g,'110,210,255',1,.18+i*.34,0,.085,0);add(g);for(i=0;i<num(16);i++){var x=W*(.18+.34*(i%3))*1,y=H-wrap(t*(180+h(i)*140)+h(i+1)*H,H+60);line(g,'170,235,255',.7,2,x+h(i+2)*24,y,x+h(i+2)*24,y+26)}},f:function(g){motes(g,'170,225,255',24,0,-90,2.2,.6,3)}},
 t_sr2:{tex:'metal',b:function(g){stars(g,120,.95);glowAt(g,'90,160,255',.5,1.35,.6,.24);glowAt(g,'255,235,200',wrap(t*.012,1.2)-.1,.14,.1,.5)},f:function(g){flakes(g,'150,165,185',12,-9,4,3.6,.85);motes(g,'220,235,255',22,-7,3,1.8,.6,2)}},
 t_sr3:{tex:'moon',b:function(g){stars(g,100,.9);glowAt(g,'200,215,240',.18,.17,.12,.45);var a=t*.9;add(g);for(var i=0;i<14;i++)line(g,'120,255,200',.22*(1-i/14),3,W*.78,H*.72,W*.78+Math.cos(a-i*.05)*H*.4,H*.72+Math.sin(a-i*.05)*H*.4);rings(g,'120,255,200',.78,.72,.18)},
  f:function(g){motes(g,'200,200,215',40,-5,7,2,.5,6)}},
 t_sr4:{tex:'rune',b:function(g){rings(g,'255,90,150',.5,.45,.35);glowAt(g,'255,70,130',.5,.45,.22,.14+.07*Math.pow(Math.abs(Math.sin(t*1.6)),4))},f:function(g){motes(g,'255,140,180',34,0,-7,2.6,.7,3);arcs(g,'170,120,255',.5,.45,3,.3,.15,.18)}}
};
function scene(){var k=String(key);if(S[k])return S[k];var b=(window.L15&&L15.BIOMES&&L15.BIOMES[k]||{}).base;return S[b]||S.snow}
function layer(g,name){if(key==='redforest'&&/一棵树/.test(((window.L15&&L15.curLv)||{}).intro||'')&&name==='b')return;var f=scene()[name];if(!U.on||!f||!on('weather'))return;g.save();f(g);g.restore()}

/* ---------- 地表纹理：每种 6 个变体，预渲染后贴在外露的地块上 ---------- */
var TEX={};
function tex(kind){if(TEX[kind])return TEX[kind];var out=[],v;
 for(v=0;v<6;v++){var c=document.createElement('canvas');c.width=64;c.height=80;var x=c.getContext('2d'),n=v*97+kind.length*13,i;x.scale(2,2);x.translate(0,8);x.lineCap='round';
  var r=function(){return h(++n)};
  var dot=function(col,px,py,s){x.fillStyle=col;x.beginPath();x.arc(px,py,s,0,TAU);x.fill()};
  var path=function(col,w,pts){x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(pts[0],pts[1]);for(var k=2;k<pts.length;k+=2)x.lineTo(pts[k],pts[k+1]);x.stroke()};
  var crack=function(col,w){var px=4+r()*24,py=9+r()*6,p=[px,py];for(var k=0;k<4;k++){px+=(r()-.5)*10;py+=3+r()*4;p.push(Math.max(1,Math.min(31,px)),Math.min(31,py))}path(col,w,p)};
  /* 通用颗粒质感 */
  for(i=0;i<16;i++)dot(i%2?'rgba(255,255,255,.09)':'rgba(0,0,10,.16)',1+r()*30,6+r()*25,.4+r()*.9);
  if(kind==='snow'){for(i=0;i<6;i++)dot('rgba(246,251,255,.92)',3+i*5.2+r()*2,2+r()*2,2.4+r()*1.6);for(i=0;i<3;i++){var sx=4+r()*24;path('rgba(225,242,255,.75)',1.6,[sx,4,sx,7+r()*7])}for(i=0;i<8;i++)dot('#fff',r()*32,r()*5,.45);path('rgba(120,160,215,.35)',1,[1,7,10,8.5,21,7,31,8])}
  else if(kind==='grass'){for(i=0;i<15;i++){var gx=1+i*2.1,hh=3+r()*5;path(i%3?'#7fc552':'#b4e56c',1.1,[gx,3,gx+(r()-.5)*4,3-hh])}if(v%2){var fx=6+r()*20;dot(v%4===1?'#fff2a8':'#ffb0c8',fx,-3,1.8);dot('#f0a030',fx,-3,.7)}path('rgba(70,130,60,.7)',2,[0,4,8,6,17,4,32,5])}
  else if(kind==='leaf'){for(i=0;i<9;i++){x.save();x.translate(2+r()*28,1+r()*4);x.rotate(r()*3);x.fillStyle=['#c83c38','#e8703c','#8e2630'][i%3];x.beginPath();x.ellipse(0,0,3.2,1.4,0,0,TAU);x.fill();x.restore()}crack('rgba(50,10,14,.45)',1)}
  else if(kind==='crystal'){path('rgba(70,190,150,.6)',2,[0,3,9,4,18,2.5,32,4]);if(v%2){var cx=8+r()*16;for(i=-1;i<2;i++){x.fillStyle=i?'rgba(90,220,210,.85)':'#c8fff2';x.beginPath();x.moveTo(cx+i*4-2,3);x.lineTo(cx+i*6,-6+Math.abs(i)*3);x.lineTo(cx+i*4+2,3);x.fill()}}crack('rgba(120,255,220,.28)',.8)}
  else if(kind==='ice'){crack('rgba(215,245,255,.65)',.8);crack('rgba(180,225,255,.4)',.6);path('rgba(235,250,255,.55)',2.2,[5,27,19,11]);path('rgba(235,250,255,.3)',1,[12,29,25,15])}
  else if(kind==='magma'){if(v%3){crack('rgba(255,90,20,.55)',2.4);n-=8;crack('#ffd070',.8)}for(i=0;i<4;i++)dot('rgba(255,150,60,.75)',r()*30+1,r()*3+1,.8)}
  else if(kind==='stone'){path('rgba(20,10,20,.42)',1,[0,16,32,16]);path('rgba(20,10,20,.42)',1,[8+v*3,6,8+v*3,16]);path('rgba(20,10,20,.42)',1,[26-v*3,16,26-v*3,32]);path('rgba(255,225,185,.35)',1,[1,17.5,31,17.5]);crack('rgba(20,8,14,.45)',.8)}
  else if(kind==='metal'){path('rgba(0,4,14,.45)',1,[0,15,32,15]);path('rgba(220,240,255,.28)',1,[0,16.5,32,16.5]);[[4,8],[28,8],[4,27],[28,27]].forEach(function(p){dot('rgba(0,0,0,.45)',p[0]+.6,p[1]+.6,1.7);dot('rgba(215,235,255,.7)',p[0],p[1],1.2)});if(v===0)for(i=0;i<4;i++)path('rgba(255,200,60,.65)',3,[i*9,6,i*9+5,2])}
  else if(kind==='circuit'){var ya=10+r()*8,xa=8+r()*14;path('rgba(90,240,230,.5)',1,[0,ya,xa,ya,xa+6,ya+7,32,ya+7]);path('rgba(90,240,230,.3)',.8,[xa,ya,xa,30]);dot('#baffee',xa+6,ya+7,1.4);path('rgba(0,6,16,.5)',1,[0,26,32,26])}
  else if(kind==='rune'){crack('rgba(215,130,255,.55)',1);if(v%2){x.strokeStyle='rgba(240,180,255,.7)';x.lineWidth=.9;x.beginPath();x.arc(16,19,5,0,TAU*.8);x.stroke();path('rgba(240,180,255,.7)',.9,[16,12,16,26])}}
  else if(kind==='wet'){for(i=0;i<9;i++)dot('rgba(185,215,255,.5)',r()*31,r()*3+1,.6);path('rgba(120,160,230,.4)',1,[0,2,32,2]);crack('rgba(0,4,18,.45)',.9)}
  else if(kind==='moon'){for(i=0;i<3;i++){var mx=5+r()*22,my=8+r()*18,s=1.6+r()*3;dot('rgba(8,10,20,.35)',mx,my,s);x.strokeStyle='rgba(225,232,250,.35)';x.lineWidth=.8;x.beginPath();x.arc(mx,my,s,.2,2.9);x.stroke()}}
  out.push(c)}
 return TEX[kind]=out}
function solid(cx,cy){var row=R.cells[cy];if(!row)return false;var v=row[cx];return v===1||v===3||v===4||v===5}
function surface(g,room,x0,x1,y0,y1){R=room;if(!on('atmo'))return;var kind=scene().tex,set=tex(kind),a=Math.max(0,Math.floor(x0/T)),b=Math.min(R.cw-1,Math.ceil(x1/T)),c=Math.max(0,Math.floor(y0/T)),d=Math.min(R.ch-1,Math.ceil(y1/T)),cx,cy;
 g.save();
 for(cy=c;cy<=d;cy++)for(cx=a;cx<=b;cx++){if(!solid(cx,cy)||solid(cx,cy-1))continue;g.drawImage(set[Math.floor(h(cx*7+cy*131)*6)],cx*T,cy*T-8,T,40)}
 /* 雪地专属：阵风从平台边缘刮起雪沫，顺风向左飘散 */
 if(kind==='snow'&&on('weather')){var gs=gust();add(g);for(cy=c;cy<=d;cy++)for(cx=a;cx<=b;cx++){if(!solid(cx,cy)||solid(cx,cy-1))continue;var edge=!solid(cx-1,cy);if(!edge&&h(cx*3+cy*11)>.22)continue;
   for(var i=0;i<num(edge?11:5);i++){var s=cx*53+cy*17+i,u=wrap(t*(.7+h(s)*.8)+h(s+1),1),px=cx*T+h(s+2)*T-u*(34+gs*130)*(edge?1.4:1),py=cy*T+2-Math.sin(u*Math.PI)*(5+h(s+3)*(12+gs*26))+(edge?u*u*16:0);
    put(g,'235,246,255',px,py,2+u*7,1.6+u*3.5,(1-u)*(.3+gs*.6))}}}
 g.restore()}

/* ---------- 接入极致画质渲染流程 ---------- */
function after(name,fn){var f=U[name];U[name]=function(){var v=f.apply(this,arguments);fn.apply(this,arguments);return v}}
after('begin',function(room,P,w,hh,cam,s,paused){R=room;W=w;H=hh;sc=s;key=room?room.biome:'snow';var now=performance.now()/1000;if(!paused)t+=Math.min(.05,now-(last||now));last=now;camX=room?cam.x:t*30;camY=room?cam.y:0});
var last=0;
after('back',function(g){layer(g,'b')});
after('front',function(g){layer(g,'f')});
after('terrain',function(g,room,tt,x0,x1,y0,y1){if(U.on)surface(g,room,x0,x1,y0,y1)});
U.sceneKeys=Object.keys(S);
})();
