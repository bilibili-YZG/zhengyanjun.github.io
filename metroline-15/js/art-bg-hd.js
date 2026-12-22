/* v1.2.19 第 2–5 章背景重绘：森林、地下洞窟、熔岩。无描边，越远越淡 */
(function(){
function h(n){var s=Math.sin(n*78.233)*43758.5453;return s-Math.floor(s)}
function lin(g,x0,y0,x1,y1,c){var r=g.createLinearGradient(x0,y0,x1,y1);for(var i=0;i<c.length;i++)r.addColorStop(i/(c.length-1),c[i]);return r}
function fill(g,c,p){g.beginPath();for(var i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=c;g.fill()}
function glow(g,x,y,r,c,a){var q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(1,'rgba('+c+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
function each(W,off,s,fn){for(var i=Math.floor(off/s)-2;i*s-off<W+s*2;i++)fn(i*s-off,i)}
var S={
dawn:function(g,W,H,c,t){g.fillStyle=lin(g,0,0,0,H,['#3b3a7a','#b76a8e','#ffb56b','#ffe2a6']);g.fillRect(0,0,W,H);
 var sx=W*.22,sy=H*.56;glow(g,sx,sy,H*.7,'255,214,150',.75);g.fillStyle='#fff1cf';g.beginPath();g.arc(sx,sy,H*.075,0,6.283);g.fill();
 each(W,c*.03+t*4,330,function(x,i){var y=H*(.12+h(i)*.22);g.fillStyle='rgba(255,196,170,.4)';for(var j=0;j<4;j++){g.beginPath();g.ellipse(x+j*34,y+h(i+j)*9,46,11,0,0,6.283);g.fill()}});
 [[.08,88,'#8a5a86',.52],[.17,120,'#5a3a66',.62],[.28,170,'#332244',.74]].forEach(function(L,k){each(W,c*L[0],L[1],function(x,i){
  var top=H*(L[3]+h(i+k*11)*.14),w=L[1]*(.55+h(i+2)*.35),j,q;fill(g,L[2],[x,H,x,top,x+w,top,x+w,H]);fill(g,'rgba(255,184,130,.3)',[x,top,x+4,top,x+4,H,x,H]);
  if(k)for(j=0;j<4;j++)for(q=0;q<3;q++)if(h(i*7+j*3+q+k)>.66){g.fillStyle='rgba(255,216,140,.7)';g.fillRect(x+9+q*w*.28,top+12+j*22,5,8)}})})},
forest:function(g,W,H,c,t){g.fillStyle=lin(g,0,0,0,H,['#245e5c','#77b98a','#e4f0b4']);g.fillRect(0,0,W,H);glow(g,W*.18,H*.12,H*.75,'255,244,190',.6);
 [[.06,130,'#6fa58a',.3],[.13,170,'#3f7d66',.2],[.24,230,'#24564a',.08]].forEach(function(L,k){each(W,c*L[0],L[1],function(x,i){
  var cx=x+h(i+k*7)*L[1]*.6,w=9+k*8+h(i)*8,top=H*(L[3]+h(i+3)*.14);
  fill(g,L[2],[cx-w*.5,H,cx-w*.28,top,cx+w*.28,top,cx+w*.6,H]);
  g.fillStyle=L[2];for(var j=0;j<4;j++){g.beginPath();g.ellipse(cx+(j-1.5)*w*1.5,top+h(i+j)*22,w*2,w*1.25,0,0,6.283);g.fill()}
  fill(g,'rgba(255,240,180,.14)',[cx-w*.28,top,cx-w*.08,top,cx-w*.12,H,cx-w*.5,H])})});
 each(W,c*.09,260,function(x,i){var a=.1+.05*Math.sin(t*.6+i);fill(g,lin(g,0,0,0,H*.85,['rgba(255,246,190,'+a+')','rgba(255,246,190,0)']),[x,0,x+40,0,x+170,H*.85,x+70,H*.85])})},
underground:function(g,W,H,c,t){g.fillStyle=lin(g,0,0,0,H,['#081a22','#16403f','#2f6354']);g.fillRect(0,0,W,H);
 [[.07,150,'#1d4a49'],[.15,200,'#123334'],[.26,270,'#0a2025']].forEach(function(L,k){each(W,c*L[0],L[1],function(x,i){
  var a=H*(.16+h(i+k)*.24),b=H*(.12+h(i+k+9)*.2),w=30+h(i+5)*45;
  fill(g,L[2],[x-w,0,x+w,0,x+w*.2,a]);fill(g,L[2],[x+L[1]*.5-w,H,x+L[1]*.5,H-b,x+L[1]*.5+w,H]);
  if(k===1&&h(i+2)>.55){var mx=x+L[1]*.5,p=.3+.12*Math.sin(t*2+i);glow(g,mx,H-b,46,'110,255,214',p);fill(g,'#a8ffe4',[mx-6,H-b+2,mx,H-b-7,mx+6,H-b+2])}})})},
lava:function(g,W,H,c,t){g.fillStyle=lin(g,0,0,0,H,['#170a14','#43161c','#a83c22']);g.fillRect(0,0,W,H);
 [[.06,240,'#5a2028',.34],[.14,200,'#3a121e',.52],[.25,280,'#220a14',.68]].forEach(function(L,k){each(W,c*L[0],L[1],function(x,i){
  var top=H*(L[3]+h(i+k*5)*.16),s=L[1],px=x+s*(.3+h(i)*.4);
  fill(g,L[2],[x-s*.4,H,px-22,top,px+18,top+8,x+s*1.4,H]);fill(g,'rgba(255,120,60,.16)',[px+18,top+8,x+s*1.4,H,px+30,H]);
  if(k===1&&h(i+7)>.6)fill(g,lin(g,0,top,0,H,['#ffd070','rgba(255,90,30,.2)']),[px-3,top+4,px+3,top+4,px+9,H,px-5,H])})});
 var p=.45+.1*Math.sin(t*1.7);g.fillStyle=lin(g,0,H*.62,0,H,['rgba(255,110,30,0)','rgba(255,130,40,'+p+')']);g.fillRect(0,H*.62,W,H*.38)}};
var bg=GFX.drawBg;GFX.drawBg=function(g,key,W,H,camX,camY,sc,time){var f=S[key];if(!f)return bg.apply(GFX,arguments);g.save();f(g,W,H,camX*sc,time);g.restore()};
/* 倦怠骑士：逆光光晕和脚下阴影（本体造型沿用原画） */
var boss=GFX.boss;GFX.boss=function(g,o,t){if(o&&o.type==='knight'&&!o.ghost){g.save();var x=o.x+o.w/2;glow(g,x,o.y+o.h*.4,o.h*1.1,'255,170,120',.32);g.fillStyle='rgba(20,8,30,.35)';g.beginPath();g.ellipse(x,o.y+o.h,o.w*.75,o.w*.14,0,0,6.283);g.fill();g.restore()}boss.apply(GFX,arguments)};
})();
