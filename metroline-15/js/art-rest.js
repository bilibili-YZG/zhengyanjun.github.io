/* 第 5 章背景地块、怪物/Boss 动效、阵风围巾、雪镇余下装饰 */
(function(){
var TAU=Math.PI*2,INK='#141a33';
function h(n){var s=Math.sin(n*71.3)*43758.5453;return s-Math.floor(s)}
function box(g,c,x,y,w,H,line){g.fillStyle=c;g.fillRect(x,y,w,H);if(line){g.strokeStyle='rgba(0,0,0,0)';g.lineWidth=2;g.strokeRect(x,y,w,H)}}
function dot(g,c,x,y,r){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
/* far, near, 岩体, 面板, 灯色 */
var P={dawn:['#9a7fa8','#66577f','#5c5272','#7a6d8e','#ffe2a0'],redforest:['#5a2838','#32121f','#3c2028','#56303a','#ff8a6a']};
var bg=GFX.drawBg;GFX.drawBg=function(g,key,W,H,camX,camY,sc,time){var c=P[key];if(!c)return bg.apply(GFX,arguments);
 var B=L15.BIOMES[key],gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,B.sky[0]);gr.addColorStop(1,B.sky[1]);box(g,gr,0,0,W,H);
 [[.08,110,0],[.22,170,1]].forEach(function(L){var off=camX*sc*L[0],s=L[1],k=L[2],n=Math.floor(off/s)-1,x,i;
  for(;n*s-off<W+s;n++){x=n*s-off;var top=H*(.3+k*.2+h(n+k*9)*.25);box(g,c[k],x+6,top,s*.8,H-top);box(g,c[k],x+s*.3,top-18,s*.2,18);
   for(i=0;i<10;i++)if(h(n*13+i+k)>.55){g.globalAlpha=.35+.4*(.5+.5*Math.sin(time*1.5+n*3+i));box(g,c[4],x+16+(i%3)*s*.22,top+14+Math.floor(i/3)*24,7,10);g.globalAlpha=1}}})};
var tile=GFX.drawTile;GFX.drawTile=function(g,set,v,x,y,open){tile.apply(GFX,arguments);var c=P[L15.curBiome];if(!c||v!==1)return;var T=32,px=x*T,py=y*T,i;
 box(g,c[2],px,py,T,T);box(g,c[3],px+2,py+2,T-4,T-4);box(g,'rgba(255,255,255,.12)',px+2,py+2,T-4,2);for(i=0;i<4;i++)dot(g,c[2],px+6+(i%2)*20,py+6+(i>1)*20,1.8);
 if(open.left)box(g,INK,px,py,2,T);if(open.right)box(g,INK,px+T-2,py,2,T);if(open.up){box(g,c[1],px,py,T,7);box(g,c[4],px,py,T,3)}};
/* 呼吸起伏 + 受击抖动 */
function live(name,skip){var f=GFX[name];GFX[name]=function(g,e,t){if(!e||e.type===skip)return f.apply(GFX,arguments);var x=e.x+e.w/2,y=e.y+e.h,s=Math.sin(t*4+e.x*.02)*(name==='boss'?.025:.04),j=e.flash>0?Math.sin(t*80)*3:0;
 g.save();g.translate(x+j,y);g.scale(1-s,1+s);g.translate(-x,-y);f.apply(GFX,arguments);g.restore()}}
live('enemy');live('boss','midnight');
/* 雪地围巾：阵风里飘起 */
var hero=GFX.hero,ph=0,dir=1,lt=0;GFX.hero=function(g,o,t){var b=String(L15.curBiome);if(o&&'ground' in o&&(b==='snow'||b.indexOf('t_ny')===0)){
  var dt=Math.max(0,Math.min(.05,t-lt)),gu=.5+.5*Math.sin(t*.7),x=o.x+o.w/2,y=o.y+o.h*.4,i;lt=t;
  ph+=dt*(6+gu*3);dir+=((o.face||1)-dir)*Math.min(1,dt*10);
  g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle='#d8434f';g.lineWidth=5;g.beginPath();g.moveTo(x,y);
  for(i=1;i<=6;i++)g.lineTo(x-dir*i*(3.2+gu),y+Math.sin(ph-i*.7)*i*.55+i*(1.3-gu*.8));g.stroke();g.restore()}
 hero.apply(GFX,arguments)};
var D={cake:function(g,o,t){var x=o.x,y=o.y+o.h,w=o.w,H=o.h,i;for(i=0;i<3;i++){var ww=w*(1-i*.24),xx=x+(w-ww)/2,yy=y-H*.26*(i+1);box(g,['#e58aa4','#f4c27a','#e58aa4'][i],xx,yy,ww,H*.26,1);box(g,'#fff6ee',xx,yy,ww,5)}
  box(g,'#6fd3ff',x+w/2-2,y-H*.95,4,H*.17,1);GFX.glow(g,x+w/2,y-H,18,'#ffcf6a',.6);dot(g,'#ffdf7a',x+w/2+Math.sin(t*9),y-H,3.5)},
stagebanner:function(g,o,t){var x=o.x,y=o.y,w=o.w,H=o.h,i;box(g,'#a8303f',x,y+4,w,H*.6,1);box(g,'#ffd966',x,y+4,w,5);for(i=0;i<w/18;i++){var sx=x+9+i*18,s=Math.sin(t*3+i)*2;dot(g,'#ffd966',sx+s,y+H*.6+10,4);dot(g,i%2?'#fff3b0':'#ffb347',sx,y+15,2.5)}},
firetower:function(g,o,t){var x=o.x,y=o.y,w=o.w,H=o.h,i;g.strokeStyle='#59648c';g.lineWidth=4;g.beginPath();g.moveTo(x+4,y+H);g.lineTo(x+w*.35,y+H*.2);g.moveTo(x+w-4,y+H);g.lineTo(x+w*.65,y+H*.2);for(i=1;i<4;i++){g.moveTo(x+w*(.12+i*.06),y+H*(1-i*.22));g.lineTo(x+w*(.88-i*.06),y+H*(1-i*.22))}g.stroke();
  box(g,'#a8303f',x+w*.22,y+H*.08,w*.56,H*.14,1);box(g,'#eef5ff',x+w*.2,y+H*.06,w*.6,4);GFX.glow(g,x+w/2,y+H*.06,30+Math.sin(t*5)*6,'#ffd27a',.4)}};
var thing=GFX.thing;GFX.thing=function(g,o,t,biome){var f=D[o.kind];if(f&&String(biome).indexOf('t_ny')===0){g.save();f(g,o,t);g.restore()}else thing.apply(GFX,arguments)};
})();
