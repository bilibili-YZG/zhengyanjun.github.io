/* v1.2.39 灵动细腻层：柔边粒子、灯火呼吸与火星、雪面闪晶、跑步雪沫、天光束。只做表现 */
(function(){
var TAU=Math.PI*2,cache={},flakes=[],last=0;
function mk(n){var c=document.createElement('canvas');c.width=c.height=n;return c}
/* 任意颜色的柔光点：每色只生成一次。core 越大，实心部分越大 */
function dot(col,core){var k=col+core,c=cache[k];if(c)return c;c=mk(48);var x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,48,48);
 x.globalCompositeOperation='destination-in';var r=x.createRadialGradient(24,24,0,24,24,24);r.addColorStop(0,'#000');r.addColorStop(core,'rgba(0,0,0,.85)');r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,48,48);return cache[k]=c}
function put(g,img,x,y,r,a){if(a<=0||r<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(img,x-r,y-r,r*2,r*2)}
function hash(n){var s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function cold(k){return /^(snow|icecave|t_ny)/.test(String(k))}
/* 天气：远中近三层 + 阵风摆动；近景大而虚，中景有亮芯 */
function weather(g,w,list,W,H,cx,cy,sc,t){var gust=Math.sin(t*.37)*.6+Math.sin(t*.91)*.4,a=dot(w.c,.45),b=dot(w.c,.12),i;g.save();
 for(i=0;i<list.length;i++){if(!w.leaf&&i%3===2)continue;var q=list[i],z=q.z,
  x=((q.x*W-cx*sc*z*.4+t*w.vx*z*sc+gust*26*z+Math.sin(t*(.7+z)+q.p)*9*z)%W+W)%W,
  y=((q.y*H-cy*sc*z*.3+t*w.vy*z*sc+Math.sin(t*1.3+q.p*2)*7)%H+H)%H,
  al=w.glow?.55+Math.sin(t*3+q.p)*.4:.42+z*.36,r=w.r*z*Math.max(1,sc*.8);
  if(w.leaf){g.globalAlpha=Math.min(1,.75*z);g.fillStyle=w.c;g.beginPath();g.ellipse(x,y,r*2,r*Math.max(.25,Math.abs(Math.sin(t*3+q.p))),t*1.6+q.p,0,TAU);g.fill()}
  else if(z>1.14)put(g,b,x,y,r*3.4,al*.4);
  else{put(g,a,x,y,r*1.7,al);if(w.glow)put(g,b,x,y,r*5,al*.25)}}
 g.restore()}
/* 爆出的碎屑：柔光 + 沿速度拉长 */
function parts(g,list){g.save();for(var i=0;i<list.length;i++){var p=list[i],k=Math.max(0,p.life/p.max),r=p.r*Math.max(.3,k),v=Math.hypot(p.vx,p.vy),s=1+Math.min(1.6,v/220);
 g.save();g.translate(p.x,p.y);g.rotate(Math.atan2(p.vy,p.vx));put(g,dot(p.c,.45),0,0,r*2.6,k*.25);g.scale(s,1/Math.sqrt(s));put(g,dot(p.c,.55),0,0,r*1.35,k*1.5);g.restore()}g.restore()}
var LAMP={lamppost:[.1,1],lamp:[.34,.7],lantern:[.34,.7],torch:[.36,1],partytree:[.2,.8],snowhouse:[.72,.5]};
var ground=FXScene.ground;FXScene.ground=function(g,R,P,t,vis){ground.apply(this,arguments);if(GFX.fx.sparkle===false)return;
 var now=performance.now()/1000,dt=Math.min(.05,now-last),i,j;last=now;
 var warm=dot('#ffc878',.15),spark=dot('#fff0c0',.5),ice=dot('#eaf6ff',.3),snowy=cold(R.biome);
 g.save();g.globalCompositeOperation='lighter';
 R.decor.forEach(function(d){var l=LAMP[d.kind];if(!l||(vis&&!vis(d)))return;var x=d.x+d.w/2,y=d.y+d.h*l[0],f=.9+.07*Math.sin(t*6.3+d.x)+.03*Math.sin(t*17+d.y);
  put(g,warm,x,y,46*f,.2*l[1]);put(g,spark,x,y,9*f,.4*l[1]);
  for(j=0;j<5;j++){var h=hash(d.x+j*7.3),u=(t*(.18+h*.16)+h*5)%1;put(g,spark,x+Math.sin(u*7+j*2+t)*(8+18*u),y+14-u*(38+30*h),1.4+h*1.4,Math.sin(u*Math.PI)*.75*l[1])}});
 /* 雪面闪晶：按地块固定位置，偶尔亮一下 */
 if(snowy){var m=g.getTransform(),T=R.h/R.cells.length,x0=Math.floor(-m.e/m.a/T),y0=Math.floor(-m.f/m.d/T),x1=x0+Math.ceil(g.canvas.width/m.a/T)+1,y1=y0+Math.ceil(g.canvas.height/m.d/T)+1;
  for(var cy=Math.max(1,y0);cy<=Math.min(R.cells.length-1,y1);cy++)for(var cx=Math.max(0,x0);cx<=x1;cx++){
   var v=R.cells[cy][cx],up=R.cells[cy-1][cx];if(!(v===1||v===2)||up===1||up===2)continue;
   for(j=0;j<1;j++){var n=cx*31+cy*57+j*13,a=Math.pow(Math.max(0,Math.sin(t*(1+hash(n))+hash(n+1)*TAU)),24);if(a<.05)continue;
    var sx=(cx+hash(n+2))*T,sy=cy*T+2+hash(n+3)*5,r=1.5+a*2.2;put(g,ice,sx,sy,r*1.1,a*.55);g.globalAlpha=a*.7;g.fillStyle='#fff';g.fillRect(sx-r*1.4,sy-.4,r*2.8,.8);g.fillRect(sx-.4,sy-r,.8,r*2)}}}
 g.restore();
 /* 跑动 / 冲刺带起的雪沫 */
 if(snowy&&P&&!(P.dead>0)&&P.ground&&Math.abs(P.vx)>90&&flakes.length<60&&Math.random()<dt*38)
  flakes.push({x:P.x+P.w/2-Math.sign(P.vx)*8,y:P.y+P.h-2,vx:-P.vx*(.08+Math.random()*.16),vy:-20-Math.random()*60,l:.55,r:1.5+Math.random()*2.5});
 g.save();for(i=flakes.length-1;i>=0;i--){var q=flakes[i];q.l-=dt;if(q.l<=0){flakes.splice(i,1);continue}q.vy+=170*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;put(g,ice,q.x,q.y,q.r*(1.8-q.l),q.l*1.3)}g.restore()};
/* 天光束：从主光方向斜射，缓慢明暗呼吸（仅室外） */
var shaft;function beam(){if(shaft)return shaft;shaft=mk(64);var x=shaft.getContext('2d'),gr=x.createLinearGradient(0,0,64,0);gr.addColorStop(0,'rgba(210,228,255,0)');gr.addColorStop(.5,'rgba(210,228,255,1)');gr.addColorStop(1,'rgba(210,228,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);
 x.globalCompositeOperation='destination-in';gr=x.createLinearGradient(0,0,0,64);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return shaft}
var grade=FXScene.grade;FXScene.grade=function(g,key,W,H){grade.apply(this,arguments);if(GFX.fx.light===false||!/^(snow|forest|t_ny)/.test(key))return;var t=performance.now()/1000,i;
 g.save();g.globalCompositeOperation='lighter';for(i=0;i<4;i++){g.save();g.translate(W*(.04+i*.21)+Math.sin(t*.13+i*2)*30,-20);g.rotate(-.42);g.globalAlpha=.035+.025*Math.sin(t*(.4+i*.11)+i*1.7);g.drawImage(beam(),0,0,40+(i%3)*34,H*1.05);g.restore()}g.restore()};
window.FXD={weather:weather,parts:parts,dot:dot};
})();
