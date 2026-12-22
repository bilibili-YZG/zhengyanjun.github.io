/* 第 2 章重绘：暮色森林背景、苔藓泥土地块 */
(function(){
var TAU=Math.PI*2;
function h(n){var s=Math.sin(n*63.97)*43758.5453;return s-Math.floor(s)}
function oval(g,c,x,y,a,b){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()}
var bg=GFX.drawBg;GFX.drawBg=function(g,key,W,H,camX,camY,sc,time){if(key!=='forest')return bg.apply(GFX,arguments);
 var B=L15.BIOMES.forest,gr=g.createLinearGradient(0,0,0,H),i;gr.addColorStop(0,B.sky[0]);gr.addColorStop(1,B.sky[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
 [[.07,150,9,'#4d7a6a'],[.17,210,22,'#2f5549'],[.32,330,42,'#193830']].forEach(function(L,k){var off=camX*sc*L[0],s=L[1],n=Math.floor(off/s)-1,x;
  for(;n*s-off<W+s;n++){x=n*s-off+h(n+k*7)*s*.4;var tw=L[2]*(.7+h(n*5+k)*.6),top=H*(.12+k*.06)+h(n)*H*.1,sw=Math.sin(time*.9+n+k)*(2+k*2);
   g.fillStyle=L[3];g.beginPath();g.moveTo(x-tw*.8,H);g.quadraticCurveTo(x-tw*.3,H*.7,x-tw*.3+sw,top);g.lineTo(x+tw*.3+sw,top);g.quadraticCurveTo(x+tw*.3,H*.7,x+tw*.9,H);g.fill();
   for(i=0;i<4;i++)oval(g,L[3],x+sw+(h(n*9+i)-.5)*s*.8,top+(h(n*11+i)-.6)*60,s*(.16+h(n+i)*.14),s*.11)}
  if(k<2){var f=g.createLinearGradient(0,H*.55,0,H);f.addColorStop(0,'rgba(190,230,200,0)');f.addColorStop(1,'rgba(190,230,200,.2)');g.fillStyle=f;g.fillRect(0,H*.55,W,H*.45)}});
 /* 林间斜光 */
 g.save();g.globalCompositeOperation='lighter';for(i=0;i<4;i++){var x=((i*W*.31-camX*sc*.1)%(W*1.25)+W*1.25)%(W*1.25);g.fillStyle='rgba(255,240,180,'+(.045+.025*Math.sin(time*.8+i*2))+')';g.beginPath();g.moveTo(x,0);g.lineTo(x+50,0);g.lineTo(x-H*.35+130,H);g.lineTo(x-H*.35,H);g.fill()}g.restore()};
var tile=GFX.drawTile;GFX.drawTile=function(g,set,v,x,y,open){tile.apply(GFX,arguments);if(L15.curBiome!=='forest'||v!==1)return;
 var T=32,px=x*T,py=y*T,n=x*19+y*11,i;
 g.fillStyle='#4a3528';g.fillRect(px,py,T,T);for(i=0;i<4;i++)oval(g,h(n+i)>.5?'#684c38':'#392820',px+5+h(n+i+4)*22,py+5+h(n+i+8)*22,3+h(n+i)*3,2.5+h(n+i+2)*2);
 g.fillStyle='rgba(0,0,0,0)';if(open.left)g.fillRect(px,py,2,T);if(open.right)g.fillRect(px+T-2,py,2,T);if(open.down)g.fillRect(px,py+T-2,T,2);
 if(open.up){g.fillStyle='#3f8a45';g.beginPath();g.moveTo(px,py);g.lineTo(px+T,py);g.lineTo(px+T,py+9);for(i=3;i>=0;i--)g.quadraticCurveTo(px+i*8+4,py+10+h(n+i)*8,px+i*8,py+9);g.fill();g.fillStyle='#86cc5a';g.fillRect(px,py,T,4);
  for(i=0;i<3;i++){g.fillRect(px+4+i*11,py-2-h(n+i)*3,2,4)}if(h(n+20)>.8)oval(g,'#ffd6e6',px+8+h(n)*14,py+3,2.5,2.5)}};
})();
