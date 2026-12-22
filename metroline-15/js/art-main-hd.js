/* v1.2.12 主线怪物重制：无描边，左上主光，用明暗面分体积 */
(function(){
var TAU=Math.PI*2;
function h(n){var s=Math.sin(n*57.31)*43758.5453;return s-Math.floor(s)}
function path(g,p){g.beginPath();for(var i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath()}
function poly(g,c,p){path(g,p);g.fillStyle=c;g.fill()}
function lin(g,x0,y0,x1,y1,c){var r=g.createLinearGradient(x0,y0,x1,y1);for(var i=0;i<c.length;i++)r.addColorStop(i/(c.length-1),c[i]);return r}
function oval(g,c,x,y,a,b){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()}
function eyes(g,x,y,d,c){for(var i=-1;i<2;i+=2){oval(g,c,x+i*d,y,2.8,3.8);oval(g,'#fff',x+i*d-1,y-1.4,1,1.2)}}
function arc(g,c,w,r,a,b,y){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.arc(0,y||0,r,a,b);g.stroke()}
var D={
paperplane:function(g,e,t,w,H){var cs=e.cs,d=e.face||1,f=e.flash>0,i;
 g.rotate(cs==='dive'||cs==='batted'?(e.ang!=null?e.ang-(d<0?Math.PI:0):d*.5):Math.sin(t*3+e.x*.01)*.12);if(cs==='batted')g.rotate(t*18);g.scale(d,1);
 if(cs==='dive')for(i=-1;i<2;i++)poly(g,lin(g,-w*1.3,0,-w*.5,0,['rgba(255,255,255,0)','rgba(255,255,255,.55)']),[-w*1.3,i*7,-w*.5,i*7-1.5,-w*.5,i*7+1.5]);
 poly(g,f?'#fff':lin(g,0,0,0,H*.45,['#7f8fc0','#b4c1e4']),[w*.62,0,-w*.5,H*.44,-w*.2,H*.05]);
 poly(g,f?'#fff':lin(g,-w*.4,-H*.5,w*.3,H*.1,['#ffffff','#e3ebfb','#c3d0ee']),[w*.62,0,-w*.58,-H*.48,-w*.22,H*.03]);
 poly(g,f?'#fff':'#5f6da0',[w*.62,0,-w*.22,H*.03,-w*.34,H*.16]);
 eyes(g,w*.05,-H*.12,4,cs==='aim'?'#e3263c':'#27315a');return cs==='aim'},
hoop:function(g,e,t,w,H){var cs=e.cs,R=Math.min(w,H)*.46,i,f=e.flash>0;
 g.save();g.rotate(cs==='batted'?t*20:e.spin!=null?e.spin:t*(cs==='sweep'?14:3));g.lineCap='butt';
 for(i=0;i<10;i++){g.strokeStyle=f?'#fff':i%2?'#f6c653':'#e14a68';g.lineWidth=8;g.beginPath();g.arc(0,0,R,i*TAU/10,(i+1.05)*TAU/10);g.stroke()}g.restore();
 /* 固定不转的受光与背光 */
 arc(g,'rgba(40,10,60,.32)',8,R,-.3,2.1);arc(g,'rgba(255,255,255,.75)',2.4,R+1.6,3.4,4.6);
 eyes(g,0,-R*.08,R*.28,cs==='raise'?'#e3263c':'#3a2148');return cs==='raise'},
shadow:function(g,e,t,w,H){var sleep=e.cs==='sleep',s=sleep?.4:1,i;g.globalAlpha*=e.alpha!=null?e.alpha:1;g.translate(0,H/2);g.scale(1+(1-s)*.5,s);
 oval(g,'rgba(120,80,210,.22)',0,-H*.4,w*.75,H*.62);
 g.beginPath();g.moveTo(-w*.55,0);g.bezierCurveTo(-w*.55,-H*1.3,w*.55,-H*1.3,w*.55,0);for(i=4;i>0;i--)g.quadraticCurveTo(-w*.55+w*1.1*(i-.5)/4,-7-Math.sin(t*6+i)*4,-w*.55+w*1.1*(i-1)/4,0);
 g.fillStyle=e.flash>0?'#fff':lin(g,-w*.5,-H,w*.45,0,['#6a4aa8','#2c1b4a','#150d28']);g.fill();
 oval(g,'rgba(200,170,255,.35)',-w*.18,-H*.78,w*.16,H*.07);
 if(sleep){arc(g,'#c9a8ff',2,4,.2,2.9,-H*.5)}else eyes(g,(e.face||1)*3,-H*.6,w*.17,'#ffd45a');return e.cs==='rise'},
broom:function(g,e,t,w,H){var cs=e.cs,d=e.face||1,i,f=e.flash>0;g.translate(0,H/2);g.scale(d,1);g.rotate(cs==='raise'?-.75+Math.sin(t*40)*.04:cs==='sweep'?.8:Math.sin(t*4)*.1);
 if(cs==='sweep'){arc(g,'rgba(255,238,200,.3)',12,H*.62,-.2,1.5,-H*.4);arc(g,'rgba(255,248,225,.75)',3,H*.67,0,1.3,-H*.4)}
 var L=-d;
 poly(g,lin(g,L*4,0,-L*4,0,['#d99c62','#7a4a2a']),[-3,-H,3,-H,3,-H*.36,-3,-H*.36]);
 poly(g,f?'#fff':lin(g,L*w*.45,-H*.4,-L*w*.45,0,['#ffe08a','#e0ac45','#9c6a2c']),[-w*.24,-H*.4,w*.24,-H*.4,w*.48,0,w*.16,-4,0,0,-w*.16,-4,-w*.48,0]);
 for(i=-3;i<4;i++)poly(g,'rgba(120,75,25,.35)',[i*w*.055,-H*.34,i*w*.13,-4,i*w*.13+1.6,-4]);
 poly(g,lin(g,L*w*.3,0,-L*w*.3,0,['#e85a66','#8e2038']),[-w*.27,-H*.45,w*.27,-H*.45,w*.28,-H*.36,-w*.28,-H*.36]);
 eyes(g,2,-H*.25,w*.12,cs==='raise'?'#e3263c':'#43260f');return cs==='raise'}};
function body(g,c,f,x,y,a,b){oval(g,f?'#fff':c,x,y,a,b);if(f)return;var r=g.createRadialGradient(x-a*.4,y-b*.5,0,x,y,Math.max(a,b)*1.15);r.addColorStop(0,'rgba(255,255,255,.42)');r.addColorStop(.45,'rgba(255,255,255,0)');r.addColorStop(1,'rgba(12,8,40,.38)');oval(g,r,x,y,a,b)}
var M={
slime:function(g,e,t,w,H,f,biome){var q=1+Math.sin(t*6+e.x*.1)*.09,c=GFX.B(biome).accent;g.translate(0,H/2);g.scale(1/q,q);
 g.beginPath();g.ellipse(0,0,w/2,H+4,0,Math.PI,0);g.closePath();g.fillStyle=f?'#fff':c;g.fill();if(!f){g.fillStyle=lin(g,-w*.35,-H,w*.35,0,['rgba(255,255,255,.45)','rgba(255,255,255,0)','rgba(10,30,60,.42)']);g.fill()}
 oval(g,'rgba(255,255,255,.7)',-w*.2,-H*.82,w*.09,H*.11);eyes(g,1,-H*.5,6,'#17323a')},
bee:function(g,e,t,w,H,f){var k=Math.sin(t*50)*.5+.5;g.scale(e.face||1,1);oval(g,'rgba(225,240,255,.6)',-5,-12-k*3,6,10);oval(g,'rgba(255,255,255,.75)',6,-12+k*3,6,10);
 body(g,'#ffc93a',f,0,0,14,10);g.fillStyle='#3a2a3a';g.fillRect(-5,-9,3.6,18);g.fillRect(2,-9.5,3.6,19);poly(g,'#3a2a3a',[-13,-2,-19,1,-13,3]);eyes(g,9,-2,3,'#8e1830')},
turret:function(g,e,t,w,H,f){poly(g,lin(g,-w/2,0,w/2,H/2,['#8996a6','#3b4553']),[-w*.46,H/2,-w*.36,-H*.05,w*.36,-H*.05,w*.46,H/2]);
 body(g,'#8d9baa',f,0,0,w*.34,w*.34);g.rotate(e.aim||0);g.fillStyle=lin(g,0,-4,0,4,['#7b8794','#252c36']);g.fillRect(0,-4,w*.7,8);var on=e.charge>0;g.fillStyle=on?'#ff6a4a':'#ffd28a';g.fillRect(w*.62,-3,5,6);if(on)GFX.glow(g,0,0,24,'#ff6a4a',.5)},
guard:function(g,e,t,w,H,f){var on=e.windup>0;g.translate(on?Math.sin(t*40)*1.5:0,H/2);g.scale(e.face||1,1);
 poly(g,'#38414e',[-9,-14,-2,-14,-2,0,-9,0]);poly(g,'#4b5665',[2,-14,9,-14,9,0,2,0]);
 poly(g,f?'#fff':lin(g,-12,-40,12,-12,['#c3ced9','#93a1b0','#566272']),[-12,-36,-8,-40,8,-40,12,-36,10,-12,-10,-12]);
 body(g,'#8491a0',f,0,-47,10,10);g.fillStyle=on?'#ff4a3a':'#ff9a62';g.fillRect(-1,-49,10,3.4);if(on)GFX.glow(g,4,-47,16,'#ff4a3a',.6)},
ghost:function(g,e,t,w,H,f){var i;g.globalAlpha*=e.alpha==null?.85:e.alpha;g.translate(0,Math.sin(t*3+e.x)*3);GFX.glow(g,0,0,36,'#c8b8ff',.4);
 g.beginPath();g.arc(0,-2,w/2,Math.PI,0);for(i=3;i>=0;i--)g.lineTo(-w/2+i*w/3+w/6,w/2+(i%2?-3:4));g.closePath();g.fillStyle=f?'#fff':lin(g,-w/2,-w/2,w/2,w/2,['#f7f3ff','#cfc0ff','#8a78c8']);g.fill();
 eyes(g,0,-2,5.5,'#2b2250');oval(g,'#2b2250',0,8,3,2.2)},
frog:function(g,e,t,w,H,f){var q=e.air?1.14:.92+Math.sin(t*3+e.x)*.04,i;g.translate(0,H/2);g.scale(e.face||1,1);g.scale(1/q,q);
 for(i=-1;i<2;i+=2)body(g,'#4f9a3e',f,i*w*.28,-4,9,5);body(g,'#6fc455',f,0,-12,w*.38,12);oval(g,'#c4f3a4',0,-6,w*.2,5.5);
 for(i=-1;i<2;i+=2){body(g,'#6fc455',f,i*7,-22,5.5,5.5);oval(g,'#fff',i*7+1,-23,3.2,3.2);oval(g,'#17301a',i*7+2,-23,1.6,2)}},
bat:function(g,e,t,w,H,f){var k=Math.sin(t*(e.state==='dive'?32:14))*7,i;g.scale(e.face||1,1);
 for(i=-1;i<2;i+=2)poly(g,f?'#fff':lin(g,0,-10,i*22,8,['#7d68a4','#392b55']),[i*5,-3,i*14,-11-k,i*24,-5-k,i*19,1-k*.4,i*14,-1,i*10,6,i*5,4]);
 body(g,'#6c5a8a',f,0,0,9,9);poly(g,'#5b4978',[-7,-6,-6,-15,-2,-8]);poly(g,'#4a3a66',[2,-8,6,-15,7,-6]);eyes(g,1,-1,3.6,'#c8283c')}};
var enemy=GFX.enemy;GFX.enemy=function(g,e,t,biome){var f=D[e.kind],m=M[e.kind];if(m){g.save();g.translate(e.x+e.w/2,e.y+e.h/2);m(g,e,t,e.w,e.h,e.flash>0,biome);g.restore();return}if(!f)return enemy.apply(GFX,arguments);var x=e.x+e.w/2;g.save();g.translate(x,e.y+e.h/2);var warn=f(g,e,t,e.w,e.h);g.restore();
 if(warn){var y=e.y-14,s=1+Math.sin(t*20)*.12;oval(g,'rgba(255,205,60,.3)',x,y,13*s,13*s);oval(g,'#ffd84a',x,y,7.5*s,7.5*s);g.fillStyle='#5a2b10';g.fillRect(x-1.4,y-4.5,2.8,5.5);g.fillRect(x-1.4,y+2.5,2.8,2.6)}};

/* 雪原背景：低角度暖光、三层雪山、双色松林、地平线薄雾 */
var bg=GFX.drawBg;GFX.drawBg=function(g,key,W,H,camX,camY,sc){if(key!=='snow')return bg.apply(GFX,arguments);
 g.fillStyle=lin(g,0,0,0,H,['#3f6f9e','#8fbcd8','#f3e3d8']);g.fillRect(0,0,W,H);
 var r=g.createRadialGradient(W*.16,H*.2,0,W*.16,H*.2,H*.6);r.addColorStop(0,'rgba(255,240,210,.85)');r.addColorStop(.12,'rgba(255,225,190,.35)');r.addColorStop(1,'rgba(255,220,190,0)');g.fillStyle=r;g.fillRect(0,0,W,H);
 [[.04,.26,330,'#c3d3e8','#93abce','#eef2fa'],[.08,.4,270,'#9db4d4','#6c86b3','#f8f6f8'],[.14,.56,230,'#7593bb','#4b6691','#eaf0f9']].forEach(function(m,k){
  var off=camX*sc*m[0],s=m[2],i=Math.floor(off/s)-2,x,px,top,cap;
  for(;i*s-off<W+s*2;i++){x=i*s-off;px=x+s*(.35+h(i+k*9)*.3);top=H*(m[1]+h(i*3+k)*.14);
   poly(g,m[3],[x-s*.45,H,px,top,px+s*.08,H]);poly(g,m[4],[px,top,x+s*1.45,H,px+s*.08,H]);
   cap=(H-top)*.22;var a=(px-x+s*.45)/(H-top),b=(x+s*1.45-px)/(H-top);
   poly(g,m[5],[px,top,px-a*cap,top+cap,px-a*cap*.4,top+cap*.72,px,top+cap*1.05]);
   poly(g,m[3],[px,top,px,top+cap*1.05,px+b*cap*.35,top+cap*.7,px+b*cap*.8,top+cap*.8])}
  g.fillStyle=lin(g,0,H*(m[1]+.2),0,H,['rgba(235,236,244,0)','rgba(235,236,244,.45)']);g.fillRect(0,H*.4,W,H*.6)});
 var off=camX*sc*.24,i=Math.floor(off/58)-1,x,th,y,j,q,tw;
 for(;i*58-off<W+60;i++){x=i*58-off+h(i)*26;th=H*(.1+h(i+4)*.13);y=H*.93+h(i+8)*H*.04;
  for(j=0;j<3;j++){q=y-th*(.22+j*.27);tw=th*(.3-j*.065);poly(g,'#456a86',[x-tw,q,x,q-th*.42,x,q-th*.04]);poly(g,'#2c4a68',[x,q-th*.42,x+tw,q,x,q-th*.04]);poly(g,'rgba(240,247,255,.85)',[x,q-th*.42,x-tw*.45,q-th*.19,x-tw*.1,q-th*.23])}
  g.fillStyle='#35536f';g.fillRect(x-2,y-th*.24,4,th*.3)}
 g.fillStyle=lin(g,0,H*.82,0,H,['rgba(225,238,250,0)','#dbe9f5']);g.fillRect(0,H*.82,W,H*.18)};
})();
