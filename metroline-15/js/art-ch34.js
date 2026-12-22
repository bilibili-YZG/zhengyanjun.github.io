/* 第 3、4 章重绘：地下洞窟 / 冰洞 / 熔岩 的背景与地块 */
(function(){
var TAU=Math.PI*2;
function h(n){var s=Math.sin(n*29.71)*43758.5453;return s-Math.floor(s)}
function poly(g,c,p){g.beginPath();for(var i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=c;g.fill()}
/* far, near, 岩体, 岩面, 顶边, 高光 */
var P={underground:['#2b2d52','#171831','#2b2a45','#413f64','#5a6f8e','#6fe8ff'],icecave:['#355b85','#1c3456','#2d4d72','#41709a','#a9d8f2','#e8fbff'],lava:['#5a2430','#2c121a','#2e1c22','#48292c','#7a4034','#ffb03a']};
var bg=GFX.drawBg;GFX.drawBg=function(g,key,W,H,camX,camY,sc,time){var c=P[key];if(!c)return bg.apply(GFX,arguments);
 var B=L15.BIOMES[key],gr=g.createLinearGradient(0,0,0,H),i;gr.addColorStop(0,B.sky[0]);gr.addColorStop(1,B.sky[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
 [[.08,170,0],[.22,240,1]].forEach(function(L){var off=camX*sc*L[0],s=L[1],k=L[2],n=Math.floor(off/s)-2,x;
  for(;n*s-off<W+s*2;n++){x=n*s-off;var top=H*(.14+h(n+k*5)*.24+k*.04),up=H*(.72-h(n*3+k)*.2+k*.08);
   poly(g,c[k],[x-4,0,x+s+4,0,x+s*.8,H*.07,x+s*.55,top,x+s*.3,H*.08]);poly(g,c[k],[x-4,H,x+s*.2,H*.9,x+s*.45,up,x+s*.7,H*.88,x+s+4,H]);
   if(!k&&h(n*7)>.55){var cx=x+s*.45,p=.6+.4*Math.sin(time*2+n);
    if(key==='lava'){var f=g.createLinearGradient(0,top,0,H);f.addColorStop(0,'rgba(255,190,70,.9)');f.addColorStop(1,'rgba(230,60,30,.5)');g.fillStyle=f;var w=7+h(n)*9+Math.sin(time*3+n)*2;g.fillRect(cx-w/2,up,w,H-up);GFX.glow(g,cx,up,70,'#ff7a30',.35*p)}
    else{GFX.glow(g,cx,up,60,c[5],.4*p);for(i=-1;i<2;i++)poly(g,c[5],[cx+i*11-6,up+22,cx+i*17,up-14+Math.abs(i)*12,cx+i*11+6,up+22])}}}});
 if(key==='lava'){var f=g.createLinearGradient(0,H*.65,0,H);f.addColorStop(0,'rgba(255,100,30,0)');f.addColorStop(1,'rgba(255,100,30,'+(.3+.07*Math.sin(time*2))+')');g.fillStyle=f;g.fillRect(0,H*.65,W,H*.35)}};
var tile=GFX.drawTile;GFX.drawTile=function(g,set,v,x,y,open){tile.apply(GFX,arguments);var c=P[L15.curBiome];if(!c||v!==1)return;
 var T=32,px=x*T,py=y*T,n=x*23+y*5,i;g.fillStyle=c[2];g.fillRect(px,py,T,T);
 var mx=px+10+h(n)*12,my=py+10+h(n+1)*12;poly(g,c[3],[px+1,py+2,mx,py+1,mx-3,my,px+2,my+4]);poly(g,c[3],[mx+2,my+2,px+T-1,my-4,px+T-2,py+T-2,mx-1,py+T-1]);
 if(L15.curBiome==='lava'&&h(n+2)>.6){g.strokeStyle='#ff8a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(px+4,py+T-5);g.lineTo(mx,my);g.lineTo(px+T-5,py+8+h(n)*8);g.stroke()}
 g.fillStyle='rgba(0,0,0,0)';if(open.left)g.fillRect(px,py,2,T);if(open.right)g.fillRect(px+T-2,py,2,T);if(open.down){poly(g,c[2],[px+6,py+T,px+16,py+T,px+11,py+T+5+h(n+3)*6])}
 if(open.up){g.fillStyle=c[4];g.fillRect(px,py,T,7);for(i=0;i<3;i++)poly(g,c[4],[px+i*11,py+6,px+i*11+10,py+6,px+i*11+5,py+9+h(n+i)*5]);g.fillStyle=c[5];g.globalAlpha=.75;g.fillRect(px,py,T,2);g.globalAlpha=1}};
})();
