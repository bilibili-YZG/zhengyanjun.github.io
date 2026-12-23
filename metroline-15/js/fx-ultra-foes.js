/* v1.3.0 极致画质 · 敌人 / Boss / NPC 轮廓光（只在极致档生效）。紧跟 art-polish.js 加载，早于会记录状态的特效层。 */
(function(){
if(!window.ULTRARim)return;
function wrap(name){var f=GFX[name];if(!f)return;GFX[name]=function(g,first){
 var K=Array.prototype.slice.call(arguments),self=this,e=first;
 if(name==='npc')e={x:K[2],y:K[3],w:K[4],h:K[5]};
 if(!(window.ULTRA&&ULTRA.on&&e&&e.w>0&&e.h>0&&e.type!=='midnight'&&e.type!=='paradox'&&g.getTransform))return f.apply(this,arguments);
 var p=Math.max(e.w,e.h)*.6+28;if(e.w+p*2>520||e.h+p*2>520)return f.apply(this,arguments);
 ULTRARim(g,e.x-p,e.y-p,e.w+p*2,e.h+p*2,function(x){K[0]=x;f.apply(self,K)})}}
wrap('enemy');wrap('boss');wrap('npc');
})();
