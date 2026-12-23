/* 打击火花、收集爆点、冲击光环 */
(function(){
var list=[],last=0,seen=new WeakMap();
function burst(x,y,col,n,sp){if(list.length>220)return;for(var i=0;i<n;i++){var a=Math.random()*6.283,v=sp*(.3+Math.random());list.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,l:.45,c:col})}list.push({x:x,y:y,l:.25,ring:1,c:col})}
function watch(name){var f=GFX[name];if(!f)return;GFX[name]=function(g,e){if(e&&typeof e==='object'){var on=e.flash>0;if(on&&!seen.get(e)&&GFX.fx.spark!==false)burst(e.x+e.w/2,e.y+e.h/2,name==='boss'?'#ffd27a':'#fff2c0',name==='boss'?16:9,name==='boss'?260:170);seen.set(e,on)}return f.apply(GFX,arguments)}}
watch('enemy');watch('boss');
var ground=FXScene.ground;FXScene.ground=function(g,R){ground.apply(this,arguments);
 (R.shards||[]).forEach(function(o){var got=!!o.got;if(seen.has(o)&&got&&!seen.get(o))burst(o.x+16,o.y+16,'#8fe4ff',14,150);seen.set(o,got)});
 var t=performance.now()/1000,dt=Math.min(.05,t-last),i;last=t;g.save();g.globalCompositeOperation='lighter';
 for(i=list.length-1;i>=0;i--){var p=list[i];p.l-=dt;if(p.l<=0){list.splice(i,1);continue}g.globalAlpha=Math.min(1,p.l*3);
  if(p.ring){g.strokeStyle=p.c;g.lineWidth=p.l*12;g.beginPath();g.arc(p.x,p.y,(.25-p.l)*180+4,0,6.283);g.stroke();continue}
  p.vy+=500*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.strokeStyle=p.c;g.lineWidth=2.5;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.035,p.y-p.vy*.035);g.stroke();g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.014,p.y-p.vy*.014);g.stroke();if(window.FXD)g.drawImage(FXD.dot(p.c,.2),p.x-7,p.y-7,14,14)}
 g.restore()};
})();
