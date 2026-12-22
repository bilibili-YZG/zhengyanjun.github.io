/* 第 1 章重绘：雪山松林背景、积雪冻土地块 */
(function(){
function h(n){var s=Math.sin(n*41.73)*43758.5453;return s-Math.floor(s)}
function poly(g,c,p){g.beginPath();for(var i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=c;g.fill()}
var bg=GFX.drawBg;GFX.drawBg=function(g,key,W,H,camX,camY,sc,time){if(key!=='snow')return bg.apply(GFX,arguments);
 var B=L15.BIOMES.snow,gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,B.sky[0]);gr.addColorStop(1,B.sky[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
 var off=camX*sc*.06,s=260,i=Math.floor(off/s)-1,x,top;
 for(;i*s-off<W+s;i++){x=i*s-off;top=H*(.3+h(i)*.18);poly(g,'#7f93bd',[x-90,H,x+s*.5,top,x+s+90,H]);poly(g,'#667aa8',[x+s*.5,top,x+s+90,H,x+s*.62,H]);
  poly(g,'#eef5ff',[x+s*.38,top+(H-top)*.17,x+s*.5,top,x+s*.63,top+(H-top)*.18,x+s*.56,top+(H-top)*.13,x+s*.51,top+(H-top)*.2,x+s*.45,top+(H-top)*.13])}
 [[.15,.72,'#506592','#aebfe0',58,90],[.3,.86,'#2c3d66','#cfdcf4',84,140]].forEach(function(L,k){var off=camX*sc*L[0],s=L[4],i=Math.floor(off/s)-2,j;
  poly(g,L[2],[0,H*L[1],W,H*L[1],W,H,0,H]);
  for(;i*s-off<W+s*2;i++){var x=i*s-off+h(i+k*9)*30,th=L[5]*(.6+h(i*3+k)*.8),b=H*L[1]+8,sw=Math.sin(time*1.4+i)*3;
   for(j=0;j<3;j++){var ty=b-th+j*th*.24,by=ty+th*.46,r=th*(.14+j*.08),t=sw*(1-j/3);poly(g,L[2],[x+t,ty,x+r,by,x-r,by]);poly(g,L[3],[x+t,ty,x+r*.55,ty+(by-ty)*.55,x,ty+(by-ty)*.4,x-r*.55,ty+(by-ty)*.55])}}})};
var tile=GFX.drawTile;GFX.drawTile=function(g,set,v,x,y,open){tile.apply(GFX,arguments);if(L15.curBiome!=='snow'||v!==1)return;
 var T=32,px=x*T,py=y*T,n=x*13+y*7,i;
 g.fillStyle='#34446a';g.fillRect(px,py,T,T);
 for(i=0;i<2;i++){var o=((y*2+i)%2)*11+h(n+i)*4;g.fillStyle=h(n+i+3)>.5?'#475a86':'#40527c';g.fillRect(px+1,py+i*16+1,o+8,14);g.fillRect(px+o+11,py+i*16+1,T-o-12,14);g.fillStyle='rgba(200,225,255,.22)';g.fillRect(px+1,py+i*16+1,o+8,2)}
 g.fillStyle='rgba(0,0,0,0)';if(open.left)g.fillRect(px,py,2,T);if(open.right)g.fillRect(px+T-2,py,2,T);if(open.down){g.fillRect(px,py+T-2,T,2);if(h(n+9)>.5)poly(g,'#bfe0ff',[px+8,py+T-2,px+14,py+T-2,px+11,py+T+7])}
 if(open.up){g.fillStyle='#b9d2f5';g.beginPath();g.moveTo(px,py);g.lineTo(px+T,py);g.lineTo(px+T,py+10);for(i=3;i>=0;i--)g.quadraticCurveTo(px+i*8+4,py+11+h(n+i)*7,px+i*8,py+10);g.fill();g.fillStyle='#f6faff';g.fillRect(px,py,T,6)}};
})();
