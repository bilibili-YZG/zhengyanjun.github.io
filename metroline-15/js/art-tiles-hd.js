/* v1.2.17 地块质感：左上受光、右侧和底部渐暗、细颗粒，无描边。地块只烘焙一次，不占帧时间 */
(function(){
var T=32,tile=GFX.drawTile;
function h(n){var s=Math.sin(n*12.9898)*43758.5453;return s-Math.floor(s)}
function band(g,x0,y0,x1,y1,c0,c1,x,y,w,hh){var r=g.createLinearGradient(x0,y0,x1,y1);r.addColorStop(0,c0);r.addColorStop(1,c1);g.fillStyle=r;g.fillRect(x,y,w,hh)}
GFX.drawTile=function(g,set,v,x,y,open){tile.apply(GFX,arguments);if(v!==1||!open)return;
 var px=x*T,py=y*T,n=x*31+y*17,i,L='rgba(255,246,228,',D='rgba(8,8,32,';
 for(i=0;i<7;i++){g.fillStyle=h(n+i)>.5?L+'.09)':D+'.16)';g.fillRect(px+2+h(n+i*3)*27,py+9+h(n+i*7)*20,1+h(i+n)*2.4,1.4)}
 if(open.left)band(g,px,0,px+9,0,L+'.34)',L+'0)',px,py,9,T);
 if(open.right)band(g,px+T,0,px+T-11,0,D+'.46)',D+'0)',px+T-11,py,11,T);
 if(open.down)band(g,0,py+T,0,py+T-13,D+'.55)',D+'0)',px,py+T-13,T,13);
 if(open.up){band(g,0,py+8,0,py+19,D+'.3)',D+'0)',px,py+8,T,11);g.fillStyle=L+'.6)';g.fillRect(px,py,T,1.6);
  if(h(n+5)>.6){g.fillStyle=L+'.85)';g.fillRect(px+4+h(n)*22,py+2.5,2,1.4)}}};
})();
