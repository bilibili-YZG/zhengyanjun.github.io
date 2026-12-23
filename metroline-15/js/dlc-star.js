/* 星轨十五号：剧情画面、低重力场、Boss「静默协议」的绘制。只管画。 */
(function(){
var G=window.GFX,TAU=6.283;
function h(n){var s=Math.sin(n*91.7)*43758.5453;return s-Math.floor(s)}
function circ(g,x,y,r){g.beginPath();g.arc(x,y,r,0,TAU)}
function space(g,W,H,t,a,b){var gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,W,H);for(var i=0;i<120;i++){g.globalAlpha=.3+.6*Math.abs(Math.sin(t*.8+i));g.fillStyle='#fff';g.fillRect(h(i)*W,h(i+5)*H,2,2)}g.globalAlpha=1}
function planet(g,x,y,r,a,b){var gr=g.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;circ(g,x,y,r);g.fill()}
var S={
 sr_signal:function(g,W,H,t){space(g,W,H,t,'#050a1c','#1c3060');var x=W*.5,y=H*.68;g.lineWidth=3;for(var i=0;i<6;i++){var u=(t*.35+i/6)%1;g.strokeStyle='rgba(111,240,255,'+(1-u)+')';circ(g,x,y,u*H*.55);g.stroke()}g.fillStyle='#dffbff';g.beginPath();g.roundRect(x-H*.05,y-H*.09,H*.1,H*.18,12);g.fill();g.fillStyle='#10233f';g.fillRect(x-H*.04,y-H*.07,H*.08,H*.13)},
 sr_elevator:function(g,W,H,t){space(g,W,H,t,'#03050f','#2f6f8f');planet(g,W*.5,H*1.75,H,'#7fd0ff','#123a6e');g.strokeStyle='#cfefff';g.lineWidth=4;g.beginPath();g.moveTo(W*.5,0);g.lineTo(W*.5,H*.76);g.stroke();var y=H*.8-((t*40)%(H*.8));g.fillStyle='#6b3f8f';g.beginPath();g.roundRect(W*.5-28,y,56,44,12);g.fill();g.fillStyle='#fff3b0';g.fillRect(W*.5-18,y+10,36,12)},
 sr_orbit:function(g,W,H,t){space(g,W,H,t,'#02030a','#181a45');planet(g,W*.78,H*.95,H*.5,'#8fd8ff','#0d2a55');g.save();g.translate(W*.35,H*.62);g.rotate(Math.sin(t*.2)*.08);g.strokeStyle='#b7a6ff';g.lineWidth=14;g.beginPath();g.ellipse(0,0,H*.3,H*.1,0,0,TAU);g.stroke();g.fillStyle='#e8e6ff';g.fillRect(-H*.04,-H*.14,H*.08,H*.28);for(var i=0;i<10;i++){var a=i/10*TAU+t*.5;g.fillStyle=i%2?'#ffd27a':'#6ff0ff';circ(g,Math.cos(a)*H*.3,Math.sin(a)*H*.1,4);g.fill()}g.restore()},
 sr_moon:function(g,W,H,t){space(g,W,H,t,'#000','#141a22');planet(g,W*.5,H*1.7,H,'#d8d4c8','#4a4842');var x=W*.62,y=H*.72;g.strokeStyle='#cfd6dd';g.lineWidth=5;g.beginPath();g.moveTo(x-30,y);g.lineTo(x,y-H*.3);g.lineTo(x+30,y);g.stroke();g.fillStyle=Math.sin(t*4)>0?'#ff5a5a':'#5a1a1a';circ(g,x,y-H*.3,8);g.fill()},
 sr_core:function(g,W,H,t){space(g,W,H,t,'#0a0214','#3a1040');var x=W*.5,y=H*.66;g.save();g.globalCompositeOperation='lighter';for(var i=0;i<5;i++){g.strokeStyle='rgba(255,111,216,'+(.55-i*.08)+')';g.lineWidth=6-i;g.beginPath();g.ellipse(x,y,H*(.1+i*.055),H*(.1+i*.055)*(.4+.3*Math.sin(t*.7+i)),t*.3*(i%2?1:-1)+i,0,TAU);g.stroke()}g.restore();planet(g,x,y,H*.07,'#fff','#ff6fd8')}
};
var _scene=G.scene;G.scene=function(g,k,W,H,t){if(S[k]){g.save();S[k](g,W,H,t);g.restore()}else _scene.apply(this,arguments)};
/* Boss：静默协议——一只被几道圆环锁住的眼睛 */
var _boss=G.boss;G.boss=function(g,b,t){if(b.type!=='silence')return _boss.apply(this,arguments);
 var x=b.x+b.w/2,y=b.y+b.h/2+Math.sin(t*2)*6,r=b.w*.42,hot=b.state==='wind',i;g.save();g.translate(x,y);
 G.glow(g,0,0,r*2.2,hot?'#ff5a7a':'#ff6fd8',.45);
 for(i=0;i<3;i++){g.save();g.rotate(t*(.7+i*.35)*(i%2?-1:1));g.strokeStyle=['#ff6fd8','#b7a6ff','#6ff0ff'][i];g.lineWidth=7-i*1.5;g.setLineDash([r*.9,r*.45]);circ(g,0,0,r*(1.25-i*.17));g.stroke();g.restore()}
 g.fillStyle=b.flash>0?'#fff':'#160a26';circ(g,0,0,r*.68);g.fill();
 g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,r*.5,r*(.28-(Math.sin(t*1.3)>.96?.24:0)),0,0,TAU);g.fill();
 g.fillStyle=hot?'#ff2a5a':'#7b2f8f';circ(g,b.face*r*.14,0,r*.17);g.fill();g.restore()};
/* 每章专属远景：替换通用的实验室背景 */
function farside(g,W,H,t,cx,col,base,amp,f){var x,off=cx*f;g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(x=0;x<=W+24;x+=24){var u=(x+off)/130;g.lineTo(x,base+Math.sin(u)*amp+Math.sin(u*2.7)*amp*.5)}g.lineTo(W+24,H);g.fill()}
function wrap(x,w){return ((x%w)+w)%w}
var BG={
 t_sr1:function(g,W,H,t,cx){space(g,W,H,t,'#061027','#2f6f8f');var i,x;planet(g,W*.82,H*.2,H*.09,'#dff6ff','#3a7fb0');
  x=wrap(W*.55-cx*.05,W*1.4)-W*.2;g.fillStyle='rgba(200,245,255,.5)';g.fillRect(x-3,0,6,H);for(i=0;i<4;i++){g.fillStyle='#bff8ff';g.fillRect(x-9,wrap(H-t*60-i*H/4,H),18,8)}
  for(i=0;i<16;i++){var bx=wrap(i*97-cx*.18,W+200)-100,bh=H*(.18+h(i)*.3);g.fillStyle='#10283f';g.fillRect(bx,H-bh,56,bh);g.fillStyle='rgba(111,240,255,.55)';for(var y=H-bh+10;y<H;y+=18)if(h(i*31+y)>.45)g.fillRect(bx+8+(h(y+i)>.5?28:0),y,10,4)}},
 t_sr2:function(g,W,H,t,cx){space(g,W,H,t,'#02030a','#141640');planet(g,W*.5-cx*.01%60,H*1.65,H*1.02,'#9fe0ff','#0b2450');
  for(var i=0;i<6;i++){var x=wrap(i*310-cx*.2,W+420)-210;g.strokeStyle='rgba(183,166,255,.35)';g.lineWidth=12;g.beginPath();g.ellipse(x,H*.5,40,H*.42,0,0,TAU);g.stroke();g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=2;g.stroke()}},
 t_sr3:function(g,W,H,t,cx){space(g,W,H,t,'#000','#0d121a');planet(g,W*.2,H*.22,H*.07,'#9fd4ff','#1d4a80');farside(g,W,H,t,cx,'#23272f',H*.66,H*.05,.1);farside(g,W,H,t,cx,'#3a3d44',H*.78,H*.04,.25);
  for(var i=0;i<4;i++){var x=wrap(i*430-cx*.25,W+500)-250,y=H*.76;g.strokeStyle='#6b7280';g.lineWidth=3;g.beginPath();g.moveTo(x-18,y);g.lineTo(x,y-H*.24);g.lineTo(x+18,y);g.stroke();g.fillStyle=Math.sin(t*3+i)>0?'#ff6a6a':'#4a1a1a';circ(g,x,y-H*.24,4);g.fill()}},
 t_sr4:function(g,W,H,t,cx){space(g,W,H,t,'#08010f','#2e0c35');g.save();g.globalCompositeOperation='lighter';var x=W*.5-cx*.02%80,y=H*.42,i;for(i=0;i<7;i++){g.strokeStyle='rgba(255,111,216,'+(.2-i*.02)+')';g.lineWidth=3;g.beginPath();g.ellipse(x,y,H*(.12+i*.09),H*(.07+i*.055),Math.sin(t*.2+i)*.5,0,TAU);g.stroke()}
  for(i=0;i<40;i++){var px=wrap(h(i)*W*2-cx*.3,W),py=wrap(h(i+7)*H-t*(12+h(i+2)*30),H);g.fillStyle='rgba(183,166,255,'+(.12+h(i+3)*.25)+')';g.fillRect(px,py,3,8+h(i+4)*26)}g.restore()}
};
var _bg=G.drawBg;G.drawBg=function(g,key,W,H,cx,cy,sc,t){var f=BG[key];if(!f)return _bg.apply(this,arguments);g.save();f(g,W,H,t,cx);g.restore()};
/* 专属地块：舱板 / 轨道甲板 / 月岩 / 数据晶格 */
var _tile=G.drawTile;G.drawTile=function(g,set,v,x,y,open){_tile.apply(this,arguments);var k=String(L15.curBiome);if(k.indexOf('t_sr')!==0||v!==1)return;
 var T=32,px=x*T,py=y*T,n=x*13+y*31,top=open===true||(open&&open.top),i;
 if(k==='t_sr3'){g.fillStyle='#4d4c49';g.fillRect(px,py,T,T);for(i=0;i<3;i++){g.fillStyle='#3a3937';circ(g,px+5+h(n+i)*22,py+8+h(n+i+4)*20,2+h(n+i+8)*3);g.fill()}}
 else{g.fillStyle=k==='t_sr4'?'#2c1036':k==='t_sr2'?'#2a2d52':'#24435e';g.fillRect(px,py,T,T);
  /* v1.2.31 舱板去掉描边框，改成左上受光 */
  g.fillStyle='rgba(255,255,255,.08)';g.fillRect(px,py,T,3);g.fillRect(px,py,3,T);g.fillStyle='rgba(0,0,0,.26)';g.fillRect(px,py+T-3,T,3);g.fillRect(px+T-3,py,3,T);
  if(h(n)>.7){g.fillStyle=k==='t_sr4'?'rgba(255,111,216,.7)':k==='t_sr2'?'rgba(183,166,255,.65)':'rgba(111,240,255,.65)';g.fillRect(px+7,py+14,18,3)}}
 if(top){g.fillStyle=k==='t_sr4'?'#ffc4ef':k==='t_sr3'?'#e8e6df':k==='t_sr2'?'#ded6ff':'#bff8ff';g.fillRect(px,py,T,4)}};
/* 低重力场 */
function zones(g,list,t){list.forEach(function(z){g.save();g.fillStyle='rgba(110,200,255,.07)';g.strokeStyle='rgba(150,220,255,.45)';g.setLineDash([10,8]);g.lineDashOffset=t*20;g.beginPath();g.roundRect(z.x,z.y,z.w,z.h,24);g.fill();g.stroke();
 g.fillStyle='rgba(190,235,255,.7)';var n=Math.floor(z.w*z.h/9000);for(var i=0;i<n;i++){var y=z.y+z.h-((t*(14+h(i)*26)+h(i+3)*z.h)%z.h);circ(g,z.x+h(i+9)*z.w,y,1.5+h(i+1)*1.5);g.fill()}g.restore()})}
/* 静默协议专属招式「静默脉冲」：收缩预警圈之后放出一圈慢速弹幕，留有一个缺口 */
function pulse(g,b,t){if(b.state!=='wind'||b.atk!=='pulse')return;var x=b.x+b.w/2,y=b.y+b.h*.45,u=Math.max(0,b.timer)/.9;g.save();g.strokeStyle='rgba(255,111,216,'+(1-u*.6)+')';g.lineWidth=4;g.setLineDash([12,8]);circ(g,x,y,40+u*150);g.stroke();g.restore()}
/* Boss 封场屏障（v1.3.4）：左右两道半透明能量帘，粉色数据流向上飘，不是硬边框 */
function seal(g,R,t){var b=R.boss;if(!b||!b.started||b.dead||b.state==='dying'||!b.p||b.p.right==null)return;var T=32,lx=(b.p.left||0)*T,rx=b.p.right*T,H=R.h,col=b.type==='midnight'?'255,210,63':'255,111,216',col2=b.type==='midnight'?'255,240,180':'255,196,239';
 [lx,rx].forEach(function(x,side){g.save();var gr=g.createLinearGradient(x-26,0,x+26,0);gr.addColorStop(0,'rgba('+col+',0)');gr.addColorStop(.5,'rgba('+col+',.20)');gr.addColorStop(1,'rgba('+col+',0)');g.fillStyle=gr;g.fillRect(x-26,0,52,H);
  g.globalCompositeOperation='lighter';for(var i=0;i<26;i++){var yy=H-((t*(36+h(i+side*40)*70)+h(i+3+side)*H)%H);g.fillStyle='rgba('+col2+','+(.18+h(i+7)*.4)+')';g.fillRect(x-14+h(i+11+side*7)*28,yy,3,10+h(i+5)*30)}
  g.strokeStyle='rgba('+col+',.55)';g.lineWidth=2;g.setLineDash([14,10]);g.lineDashOffset=-t*46;g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();g.restore()})}
window.STARX={zones:zones,pulse:pulse,seal:seal};
})();
