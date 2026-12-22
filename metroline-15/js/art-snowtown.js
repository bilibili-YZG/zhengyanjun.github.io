/* 雪镇重绘（第 1 批）：背景、雪屋、彩树、钟楼、路灯、彩带 */
(function(){
var TAU=Math.PI*2,INK='#141a33';
function h(n){var s=Math.sin(n*57.31)*43758.5453;return s-Math.floor(s)}
function poly(g,c,p,line){g.beginPath();for(var i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=c;g.fill();if(line){g.strokeStyle='rgba(0,0,0,0)';g.lineWidth=2;g.lineJoin='round';g.stroke()}}
function rect(g,c,x,y,w,hh,line){poly(g,c,[x,y,x+w,y,x+w,y+hh,x,y+hh],line)}
function dot(g,c,x,y,r){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function snow(g,x,y,w,d){g.fillStyle='#f2f8ff';g.beginPath();g.moveTo(x,y);var n=Math.max(2,Math.round(w/16));for(var i=0;i<n;i++)g.quadraticCurveTo(x+w*(i+.5)/n,y+d*(1.4+h(x+i)),x+w*(i+1)/n,y+2);g.lineTo(x+w,y-3);g.lineTo(x,y-3);g.fill()}
function win(g,x,y,w,hh){rect(g,'#ffcf73',x,y,w,hh,1);rect(g,'#fff0b8',x+2,y+2,w/2-3,hh/2-3);g.fillStyle=INK;g.fillRect(x+w/2-1,y,2,hh);g.fillRect(x,y+hh/2-1,w,2);snow(g,x-2,y+hh+1,w+4,3)}
var D={
snowhouse:function(g,o){var x=o.x,y=o.y,w=o.w,H=o.h,c=['#9d5b52','#4f6696','#8a5a78','#4d7a72'][Math.floor(h(x)*4)],m=y+H*.44;
 rect(g,'#5a3a3a',x+w*.7,y+H*.08,w*.1,H*.26,1);snow(g,x+w*.68,y+H*.09,w*.14,3);
 rect(g,c,x+w*.08,m,w*.84,H*.56,1);g.fillStyle='rgba(10,14,40,.3)';g.fillRect(x+w*.68,m,w*.24,H*.56);
 g.fillStyle='rgba(0,0,0,.18)';for(var i=1;i<5;i++)g.fillRect(x+w*.08,m+H*.56*i/5,w*.84,1.5);
 poly(g,'#33314f',[x-4,m+4,x+w*.5,y+H*.06,x+w+4,m+4],1);poly(g,'#f2f8ff',[x-4,m+1,x+w*.5,y+H*.03,x+w+4,m+1,x+w*.84,m-4,x+w*.5,y+H*.16,x+w*.16,m-4]);
 win(g,x+w*.16,y+H*.58,w*.2,H*.18);win(g,x+w*.64,y+H*.58,w*.2,H*.18);
 rect(g,'#4a2c2a',x+w*.42,y+H*.66,w*.16,H*.34,1);dot(g,'#ffd96a',x+w*.54,y+H*.83,2);
 for(i=0;i<6;i++){var ix=x+w*(.04+i*.17);poly(g,'#cfe6ff',[ix,m+4,ix+5,m+4,ix+2.5,m+10+h(x+i)*9])}},
partytree:function(g,o,t){var x=o.x+o.w/2,y=o.y,w=o.w,H=o.h,i,j;rect(g,'#4a2f28',x-5,y+H*.82,10,H*.18,1);
 for(i=2;i>=0;i--){var top=y+H*(.04+i*.2),bot=y+H*(.42+i*.22),r=w*(.27+i*.11),s=Math.sin(t*1.6+i+x)*2;
  poly(g,['#2f7563','#276254','#1f5047'][i],[x+s,top,x+r,bot,x+r*.45,bot-6,x,bot+2,x-r*.45,bot-6,x-r,bot],1);snow(g,x-r*.8,bot-7,r*.7,3);
  for(j=0;j<4;j++){var a=(j+.5)/4,lx=x-r*.7+r*1.4*a,ly=bot-9-Math.sin(a*3.14)*6,col=['#ff6b6b','#ffd75e','#6fd3ff','#ff9ee0'][(i+j)%4];g.globalAlpha=.3;dot(g,col,lx,ly,6);g.globalAlpha=.6+.4*Math.abs(Math.sin(t*3+i*2+j));dot(g,col,lx,ly,2.8);g.globalAlpha=1}}
 dot(g,'#ffe27a',x,y+H*.04,5)},
lamp:function(g,o,t){var x=o.x+o.w/2,y=o.y,H=o.h;rect(g,'#2b3150',x-2.5,y+H*.3,5,H*.7,1);rect(g,'#2b3150',x-9,y+H-5,18,5,1);
 poly(g,'#ffd57a',[x-9,y+H*.1,x+9,y+H*.1,x+6,y+H*.34,x-6,y+H*.34],1);dot(g,'#fff6d0',x,y+H*.22,3+Math.sin(t*11+x)*.6);poly(g,'#33314f',[x-13,y+H*.11,x,y-2,x+13,y+H*.11],1);snow(g,x-9,y+H*.07,18,2)},
bunting:function(g,o,t){var x=o.x,y=o.y+4,w=o.w,i,n=Math.max(3,Math.floor(w/22));g.strokeStyle='#c9d4ee';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+w/2,y+26,x+w,y);g.stroke();
 for(i=0;i<n;i++){var u=(i+.5)/n,fx=x+w*u,fy=y+52*u*(1-u),s=4+Math.sin(t*5+i*.8+x)*4;poly(g,['#e8505b','#ffc94d','#4fb6e8','#8fd67a'][i%4],[fx-6,fy,fx+6,fy,fx-s,fy+15],1)}},
clocktower:function(g,o,t){var x=o.x,y=o.y,w=o.w,H=o.h,cx=x+w/2,r=w*.23,cy=y+H*.36,i;
 rect(g,'#66598a',x+w*.18,y+H*.22,w*.64,H*.78,1);g.fillStyle='rgba(10,14,40,.3)';g.fillRect(cx+w*.14,y+H*.22,w*.18,H*.78);
 g.fillStyle='rgba(255,255,255,.1)';for(i=0;i<26;i++)g.fillRect(x+w*(.2+h(i)*.5),y+H*(.5+h(i+40)*.47),w*.09,3);
 poly(g,'#33314f',[x+w*.08,y+H*.23,cx,y,x+w*.92,y+H*.23],1);poly(g,'#f2f8ff',[cx-w*.13,y+H*.075,cx,y,cx+w*.13,y+H*.075,cx,y+H*.06]);snow(g,x+w*.08,y+H*.23,w*.84,4);
 dot(g,'#c9973a',cx,cy,r+5);dot(g,'#fff6dc',cx,cy,r);g.strokeStyle='#2a2030';g.lineCap='round';for(i=0;i<2;i++){var a=t*(i?.05:.6)-1.2;g.lineWidth=i?4:2;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*r*(i?.5:.78),cy+Math.sin(a)*r*(i?.5:.78));g.stroke()}
 win(g,cx-w*.1,y+H*.56,w*.2,H*.1);rect(g,'#3c2a3e',cx-w*.14,y+H*.8,w*.28,H*.2,1);snow(g,x+w*.14,y+H*.52,w*.72,4)}};
var thing=GFX.thing;GFX.thing=function(g,o,t,biome){var f=D[o.kind];if(f&&String(biome).indexOf('t_ny')===0){g.save();f(g,o,t);g.restore()}else thing.apply(GFX,arguments)};
var bg=GFX.drawBg;GFX.drawBg=function(g,key,W,H,camX,camY,sc,time){if(String(key).indexOf('t_ny')!==0)return bg.apply(GFX,arguments);
 var B=L15.BIOMES[key],gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,B.sky[0]);gr.addColorStop(1,B.sky[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
 [[.08,.62,'#3a4778',220],[.16,.74,'#2a345f',160]].forEach(function(L,k){var off=camX*sc*L[0],s=L[3],i=Math.floor(off/s)-1;
  for(;i*s-off<W+s;i++){var x=i*s-off,top=H*(L[1]-.18-h(i+k*30)*.12);poly(g,L[2],[x-s*.4,H,x+s*.5,top,x+s*1.4,H]);poly(g,k?'#8fa3d0':'#b7c8ec',[x+s*.36,top+(H-top)*.16,x+s*.5,top,x+s*.64,top+(H-top)*.16,x+s*.53,top+(H-top)*.11,x+s*.45,top+(H-top)*.17])}});
 var off=camX*sc*.3,s=86,i=Math.floor(off/s)-1;for(;i*s-off<W+s;i++){var x=i*s-off,hh=40+h(i)*55,y=H*.9-hh;rect(g,'#1c2448',x+8,y,66,H-y);poly(g,'#161c3a',[x,y+2,x+41,y-30,x+82,y+2]);poly(g,'#c4d5f5',[x+14,y-8,x+41,y-30,x+68,y-8,x+41,y-21]);
  for(var j=0;j<4;j++)if(h(i*7+j)>.4){g.fillStyle='rgba(255,200,110,.85)';g.fillRect(x+20+(j%2)*30,y+12+(j>1)*22,9,11)}}};
})();
/* 第 2 批：礼物、糖果、气球束、雪团怪、气球怪 */
(function(){
var TAU=Math.PI*2,INK='#141a33';
function oval(g,c,x,y,a,b,line){g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fillStyle=c;g.fill();if(line){g.strokeStyle='rgba(0,0,0,0)';g.lineWidth=2;g.stroke()}}
function ball(g,c,x,y,a,b){oval(g,c,x,y,a,b,1);oval(g,'rgba(20,30,80,.18)',x+a*.18,y+b*.25,a*.66,b*.6);oval(g,'rgba(255,255,255,.6)',x-a*.38,y-b*.4,a*.22,b*.17)}
function eyes(g,x,y,d,r,angry){for(var i=-1;i<2;i+=2){oval(g,INK,x+i*d,y,r,r*1.25);oval(g,'#fff',x+i*d-r*.3,y-r*.4,r*.35,r*.35);if(angry){g.strokeStyle='#2a2030';g.lineWidth=2;g.beginPath();g.moveTo(x+i*(d+r*1.4),y-r*2.6);g.lineTo(x+i*(d-r),y-r*1.5);g.stroke()}}}
var D={
gift:function(g,o,t){if(o.got)return;var w=o.w*.82,H=o.h*.68,x=o.x+(o.w-w)/2,y=o.y+o.h-H-3+Math.sin(t*2.6+o.x)*2.5,k=Math.floor(o.x/32+o.y/32)%4,c=['#d8434f','#3f7fd1','#38a37a','#9a5cc4'][(k+4)%4];
 GFX.glow(g,x+w/2,y+H/2,w*1.3,'#ffe9a0',.3);g.lineWidth=2;g.strokeStyle='rgba(0,0,0,0)';g.fillStyle=c;g.fillRect(x,y,w,H);g.strokeRect(x,y,w,H);
 g.fillStyle='rgba(10,14,40,.25)';g.fillRect(x+w*.66,y,w*.34,H);g.fillStyle=c;g.fillRect(x-2,y-4,w+4,8);g.strokeRect(x-2,y-4,w+4,8);
 g.fillStyle='#ffd966';g.fillRect(x+w*.42,y-4,w*.16,H+4);oval(g,'#ffd966',x+w*.34,y-8,w*.18,4.5,1);oval(g,'#ffd966',x+w*.66,y-8,w*.18,4.5,1);oval(g,'#ffefb0',x+w/2,y-6,3.5,3.5,1)},
candy:function(g,o,t){var x=o.x+o.w/2,y=o.y+o.h/2+Math.sin(t*3+o.x)*2;g.save();g.translate(x,y);g.rotate(Math.sin(t*2+o.x)*.25);g.fillStyle='#ffd1e2';g.strokeStyle='rgba(0,0,0,0)';g.lineWidth=2;
 for(var i=-1;i<2;i+=2){g.beginPath();g.moveTo(i*6,0);g.lineTo(i*14,-6);g.lineTo(i*14,6);g.closePath();g.fill();g.stroke()}ball(g,'#ff6f9f',0,0,8,8);g.strokeStyle='#fff';g.beginPath();g.arc(0,0,4,t,t+4);g.stroke();g.restore()},
balloons:function(g,o,t){var x=o.x+o.w/2,y=o.y+o.h;[[-13,.62,'#ff6a80'],[12,.7,'#5fc0f0'],[0,.88,'#ffc94d']].forEach(function(b,i){var bx=x+b[0]+Math.sin(t*1.7+i*2+x)*4,by=y-o.h*b[1];g.strokeStyle='rgba(230,238,255,.7)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+b[0],(y+by)/2+8,bx,by+13);g.stroke();ball(g,b[2],bx,by,11,13)})}};
var thing=GFX.thing;GFX.thing=function(g,o,t,biome){var f=D[o.kind];if(f&&String(biome).indexOf('t_ny')===0){g.save();f(g,o,t);g.restore()}else thing.apply(GFX,arguments)};
var enemy=GFX.enemy;GFX.enemy=function(g,e,t,biome){var k=e.kind||e.type;if(String(biome).indexOf('t_ny')!==0||(k!=='snowling'&&k!=='balloon'))return enemy.apply(GFX,arguments);
 var x=e.x+e.w/2,by=e.y+e.h,r=e.w*.52,low=e.cs==='crouch';g.save();
 if(k==='snowling'){var s=low?.72:e.air?1.12:1,bob=low?Math.sin(t*45)*1.5:0;g.translate(x+bob,by);g.scale(2-s,s);var c=e.flash>0?'#fff':'#e8f3ff';
  oval(g,'#56648f',-r*.5,-3,r*.34,4,1);oval(g,'#56648f',r*.5,-3,r*.34,4,1);ball(g,c,0,-e.h*.46,r,e.h*.44);
  oval(g,'#d8434f',0,-e.h*.84,r*.72,e.h*.14,1);oval(g,'#fff',-(e.face||1)*r*.55,-e.h*1.0,4,4,1);eyes(g,(e.face||1)*4,-e.h*.54,r*.32,2.6,1);
  g.fillStyle=INK;g.beginPath();g.arc((e.face||1)*4,-e.h*.32,low?5:3,0,Math.PI);g.fill()}
 else{var sw=e.swell||0,cy=e.y+e.h/2+Math.sin(t*3+e.x)*3,rr=r*(1+sw*.35),sh=sw>.05?Math.sin(t*50)*2:0,col=e.flash>0?'#ffffff':e.col||'#ff6a80';
  g.strokeStyle='#e6eeff';g.lineWidth=1.5;g.beginPath();g.moveTo(x,cy+rr);g.quadraticCurveTo(x+Math.sin(t*4)*8,cy+rr+9,x,cy+rr+17);g.stroke();ball(g,col,x+sh,cy,rr,rr*1.12);eyes(g,x+sh+(e.face||1)*3,cy-2,rr*.33,2.5,sw>.05)}
 g.restore()};
})();
