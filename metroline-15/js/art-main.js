/* 主线：通用道具重绘 + 场景氛围动画 + 主角跑跳尘土 */
(function(){
var TAU=Math.PI*2,INK='#141a33';
function h(n){var s=Math.sin(n*83.17)*43758.5453;return s-Math.floor(s)}
function path(g,p,c){g.beginPath();for(var i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='rgba(0,0,0,0)';g.lineWidth=2;g.lineJoin='round';g.stroke()}
function dot(g,c,x,y,r){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function spark(g,x,y,t,n,R){for(var i=0;i<n;i++){var a=t*1.5+i*TAU/n,p=.5+.5*Math.sin(t*5+i*2);dot(g,'rgba(255,255,255,'+p+')',x+Math.cos(a)*R,y+Math.sin(a)*R*.6,1+p)}}
var D={
shard:function(g,o,t){var x=o.x+o.w/2,y=o.y+o.h/2+Math.sin(t*2.5+o.x*.1)*3,w=Math.max(3,11*Math.abs(Math.cos(t*1.8+o.x)));GFX.glow(g,x,y,30,'#7fd8ff',.26);
 path(g,[x,y-13,x+w,y,x,y+13,x-w,y],'#58c4f5');g.fillStyle='#d8f6ff';g.beginPath();g.moveTo(x,y-10);g.lineTo(x,y);g.lineTo(x-w*.7,y);g.fill();spark(g,x,y,t,3,18)},
heart:function(g,o,t){var p=1+Math.pow(Math.max(0,Math.sin(t*5)),6)*.18;g.translate(o.x+o.w/2,o.y+o.h/2+Math.sin(t*3+o.x)*2);GFX.glow(g,0,0,28,'#ff8a9a',.4);g.scale(p,p);
 g.beginPath();g.moveTo(0,10);g.bezierCurveTo(-18,-1,-8,-15,0,-5);g.bezierCurveTo(8,-15,18,-1,0,10);g.fillStyle='#ee4d66';g.fill();g.strokeStyle='rgba(0,0,0,0)';g.lineWidth=2;g.stroke();dot(g,'#ffc2cc',-5,-4,2.4)},
checkpoint:function(g,o,t){var x=o.x+o.w/2,y=o.y,H=o.h,i;path(g,[x-2,y+8,x+2,y+8,x+2,y+H,x-2,y+H],'#8593ad');path(g,[x-9,y+H-5,x+9,y+H-5,x+12,y+H,x-12,y+H],'#5a6480');
 var top=[],bot=[];for(i=0;i<=5;i++){var u=i*4.4,wv=Math.sin(t*(o.lit?8:3)-i*1.1)*i*(o.lit?.9:.45);top.push(x+2+u,y+9+wv);bot.unshift(x+2+u,y+23+wv-i*.8)}
 path(g,top.concat(bot),o.lit?'#ffcf4a':'#6c7896');dot(g,o.lit?'#fff3b0':'#aab4cc',x,y+7,4);if(o.lit){GFX.glow(g,x,y+8,40,'#ffe27a',.4);spark(g,x,y+8,t,4,16)}},
spring:function(g,o){var x=o.x,y=o.y+o.h,w=o.w,s=Math.min(1,o.sq||0),H=15-s*7+(o.sq>0?Math.sin(o.sq*30)*3:0),i;path(g,[x+2,y-5,x+w-2,y-5,x+w-2,y,x+2,y],'#5a6480');
 g.strokeStyle='#c9d4ee';g.lineWidth=2.5;g.beginPath();for(i=0;i<=6;i++)g.lineTo(x+w*(i%2?.75:.25),y-5-H*i/6);g.stroke();path(g,[x+1,y-H-10,x+w-1,y-H-10,x+w-1,y-H-5,x+1,y-H-5],'#ff9a3d')},
spikes:function(g,o,t){var n=Math.floor(o.w/16),i,y=o.y+o.h;for(i=0;i<n;i++){var x=o.x+i*16;path(g,[x+1,y,x+8,o.y+2,x+15,y],'#8d9ab5');g.fillStyle='#eef4ff';g.beginPath();g.moveTo(x+8,o.y+4);g.lineTo(x+8,y-1);g.lineTo(x+3,y-1);g.fill();
  if(Math.sin(t*3-(o.x+i*16)*.05)>.95)dot(g,'#fff',x+8,o.y+3,2.5)}}};
var thing=GFX.thing;GFX.thing=function(g,o,t,biome){var f=D[o.kind];if(!f||o.got)return thing.apply(GFX,arguments);g.save();f(g,o,t);g.restore()};
/* 场景氛围：[匹配, 颜色, 数量, 横速, 纵速, 大小] */
var A=[[/forest/,'190,235,110',34,-22,26,3],[/lava/,'255,150,70',50,8,-55,2.2],[/underground|cave/,'130,220,255',30,4,-9,2],[/dawn|school/,'255,200,215',28,-30,20,3],[/station|train/,'255,230,170',36,-46,3,1.6]];
var bg=GFX.drawBg;GFX.drawBg=function(g,key,W,H,camX,camY,sc,time){bg.apply(GFX,arguments);if(GFX.fx.weather===false||String(key).indexOf('t_ny')===0)return;
 for(var k=0;k<A.length;k++)if(A[k][0].test(key)){var a=A[k],i;g.save();for(i=0;i<a[2];i++){var z=.5+h(i)*.9,x=((h(i+5)*W+time*a[3]*z-camX*sc*.25*z+Math.sin(time+i)*16)%W+W)%W,y=((h(i+9)*H+time*a[4]*z)%H+H)%H,p=.35+.4*Math.abs(Math.sin(time*2+i));
   g.fillStyle='rgba('+a[1]+','+p+')';g.beginPath();g.ellipse(x,y,a[5]*z,a[5]*z*.6,time*2+i,0,TAU);g.fill()}g.restore();break}};
/* 尘土 */
var dust=[],was=true,fall=0,last=0,step=0,hero=GFX.hero;
GFX.hero=function(g,o,t){if(o&&'ground' in o){var dt=Math.min(.05,Math.max(0,t-last)),x=o.x+o.w/2,y=o.y+o.h,i;last=t;
  function puff(n,sp){for(var j=0;j<n;j++)dust.push({x:x+(Math.random()-.5)*14,y:y-2,vx:(Math.random()-.5)*sp,vy:-Math.random()*30,l:.4})}
  if(o.ground&&!was&&fall>200)puff(10,190);if(!o.ground&&was&&o.vy<0)puff(5,80);step+=dt;if(o.ground&&Math.abs(o.vx)>120&&step>.09){step=0;puff(2,50)}was=o.ground;fall=o.vy;
  for(i=dust.length-1;i>=0;i--){var d=dust[i];d.l-=dt;if(d.l<=0||Math.abs(d.x-x)>600){dust.splice(i,1);continue}d.x+=d.vx*dt;d.y+=d.vy*dt;dot(g,'rgba(225,235,250,'+d.l*1.5+')',d.x,d.y,2+(.4-d.l)*9)}}
 hero.apply(GFX,arguments)};
})();
