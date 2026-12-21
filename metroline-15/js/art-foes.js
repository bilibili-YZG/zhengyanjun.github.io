/* 主线怪物重绘：纸飞机、呼啦圈、影子、扫帚。按原有状态 e.cs 给出前摇提示 */
(function(){
var TAU=Math.PI*2,INK='#141a33';
function poly(g,c,p){g.beginPath();for(var i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=INK;g.lineWidth=2;g.lineJoin='round';g.stroke()}
function oval(g,c,x,y,a,b){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()}
function eyes(g,x,y,d,c){for(var i=-1;i<2;i+=2){oval(g,c,x+i*d,y,3,4);oval(g,'#fff',x+i*d-1,y-1.5,1.1,1.1)}}
function warn(g,x,y,t){var s=1+Math.sin(t*20)*.15;oval(g,'#ffdf4a',x,y,8*s,8*s);g.fillStyle=INK;g.fillRect(x-1.5,y-5,3,6);g.fillRect(x-1.5,y+3,3,3)}
var D={
paperplane:function(g,e,t,w,H){var cs=e.cs,d=e.face||1,f=e.flash>0;g.rotate(cs==='dive'||cs==='batted'?(e.ang!=null?e.ang-(d<0?Math.PI:0):d*.5):Math.sin(t*3+e.x*.01)*.12);if(cs==='batted')g.rotate(t*18);g.scale(d,1);
 if(cs==='dive'){g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2;for(var i=-1;i<2;i++){g.beginPath();g.moveTo(-w*.6,i*6);g.lineTo(-w*1.2,i*6);g.stroke()}}
 poly(g,f?'#fff':'#b9c7e6',[w*.6,0,-w*.5,H*.42,-w*.22,0]);poly(g,f?'#fff':'#f7faff',[w*.6,0,-w*.55,-H*.45,-w*.22,0]);eyes(g,w*.06,-H*.1,4,cs==='aim'?'#e3263c':INK);return cs==='aim'},
hoop:function(g,e,t,w,H){var cs=e.cs,R=Math.min(w,H)*.48,i;g.rotate(cs==='batted'?t*20:e.spin!=null?e.spin:t*(cs==='sweep'?14:3));
 var col=e.flash>0?['#fff','#fff']:['#ef4e6a','#ffd45a'];g.lineWidth=9;g.strokeStyle=INK;g.beginPath();g.arc(0,0,R,0,TAU);g.stroke();g.lineWidth=6;for(i=0;i<10;i++){g.strokeStyle=col[i%2];g.beginPath();g.arc(0,0,R,i*TAU/10,(i+1.05)*TAU/10);g.stroke()}
 eyes(g,0,-R*.1,R*.28,cs==='raise'?'#e3263c':INK);return cs==='raise'},
shadow:function(g,e,t,w,H){var sleep=e.cs==='sleep',rise=e.cs==='rise',s=sleep?.4:1,i;g.globalAlpha*=e.alpha!=null?e.alpha:1;g.translate(0,H/2);g.scale(1+(1-s)*.5,s);
 g.beginPath();g.moveTo(-w*.55,0);g.bezierCurveTo(-w*.55,-H*1.3,w*.55,-H*1.3,w*.55,0);for(i=4;i>0;i--)g.quadraticCurveTo(-w*.55+w*1.1*(i-.5)/4,-7-Math.sin(t*6+i)*4,-w*.55+w*1.1*(i-1)/4,0);
 g.fillStyle=e.flash>0?'#fff':'#24173d';g.fill();g.strokeStyle='#9a6fe0';g.lineWidth=2;g.stroke();
 if(sleep){g.strokeStyle='#c9a8ff';g.beginPath();g.moveTo(-9,-H*.5);g.lineTo(-3,-H*.5);g.moveTo(3,-H*.5);g.lineTo(9,-H*.5);g.stroke()}else{eyes(g,(e.face||1)*3,-H*.62,w*.17,'#ffdf6a')}return rise},
broom:function(g,e,t,w,H){var cs=e.cs,d=e.face||1;g.translate(0,H/2);g.scale(d,1);g.rotate(cs==='raise'?-.75+Math.sin(t*40)*.04:cs==='sweep'?.8:Math.sin(t*4)*.1);
 if(cs==='sweep'){g.strokeStyle='rgba(255,240,200,.6)';g.lineWidth=6;g.beginPath();g.arc(0,-H*.4,H*.65,-.2,1.5);g.stroke()}
 poly(g,'#a8713f',[-3,-H,3,-H,3,-H*.35,-3,-H*.35]);poly(g,e.flash>0?'#fff':'#e8bd55',[-w*.25,-H*.4,w*.25,-H*.4,w*.48,0,w*.16,-4,0,0,-w*.16,-4,-w*.48,0]);poly(g,'#c93848',[-w*.27,-H*.44,w*.27,-H*.44,w*.27,-H*.36,-w*.27,-H*.36]);eyes(g,2,-H*.24,w*.12,cs==='raise'?'#e3263c':INK);return cs==='raise'}};
var enemy=GFX.enemy;GFX.enemy=function(g,e,t,biome){var f=D[e.kind];if(!f)return enemy.apply(GFX,arguments);var x=e.x+e.w/2,y=e.y+e.h/2;g.save();g.translate(x,y);var a=f(g,e,t,e.w,e.h);g.restore();if(a)warn(g,x,e.y-14,t)};
})();
