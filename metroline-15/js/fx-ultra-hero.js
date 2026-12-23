/* v1.3.0 极致画质 · 角色轮廓光（只在极致档生效）。必须紧跟 gfx7.js 加载：这里包住的是最底层的主角画法。
   不画任何影子和倒影，只在朝向光源的边缘补一道亮边。 */
(function(){
var a=document.createElement('canvas'),ax=a.getContext('2d'),b=document.createElement('canvas'),bx=b.getContext('2d');
/* 把 paint 画到离屏，再贴回 g，并按光源方向加亮边。box 为世界坐标包围盒 */
function rim(g,x,y,w,h,paint){
 var L=(window.ULTRA&&ULTRA.rimLight(x+w/2,y+h/2))||{dx:-.7,dy:-.7,c:'200,225,255',a:.7};
 var s=g.getTransform().a||1,cw=Math.min(1024,Math.ceil(w*s)),ch=Math.min(1024,Math.ceil(h*s));
 if(a.width<cw||a.height<ch){a.width=b.width=Math.max(a.width,cw);a.height=b.height=Math.max(a.height,ch)}
 ax.setTransform(1,0,0,1,0,0);ax.globalCompositeOperation='source-over';ax.clearRect(0,0,cw+2,ch+2);ax.setTransform(s,0,0,s,-x*s,-y*s);
 ax.save();paint(ax);ax.restore();
 g.drawImage(a,0,0,cw,ch,x,y,cw/s,ch/s);
 var off=2.4*s;
 bx.setTransform(1,0,0,1,0,0);bx.globalCompositeOperation='copy';bx.drawImage(a,0,0,cw,ch,0,0,cw,ch);
 bx.globalCompositeOperation='destination-out';bx.drawImage(a,0,0,cw,ch,-L.dx*off,-L.dy*off,cw,ch);
 bx.globalCompositeOperation='source-in';bx.fillStyle='rgb('+L.c+')';bx.fillRect(0,0,cw,ch);
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=L.a;g.drawImage(b,0,0,cw,ch,x,y,cw/s,ch/s);g.restore()}
window.ULTRARim=rim;
var hero=GFX.hero;
GFX.hero=function(g,o){
 if(!(window.ULTRA&&ULTRA.on&&o&&o.hp!==undefined&&o.w>0&&g.getTransform))return hero.apply(this,arguments);
 var K=Array.prototype.slice.call(arguments),self=this,pad=o.ride?70:44,al=K[4]==null?1:K[4];
 if(al<.99)return hero.apply(this,arguments);
 rim(g,o.x-pad,o.y-pad,o.w+pad*2,o.h+pad*2,function(x){K[0]=x;hero.apply(self,K)})};
})();
