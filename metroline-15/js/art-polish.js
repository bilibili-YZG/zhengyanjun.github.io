/* 全部怪物、Boss、NPC：保留原画，只加体积光影（顶部受光、底部冷色暗面），不描边 */
(function(){
var c=document.createElement('canvas'),x=c.getContext('2d');
function wrap(name){var f=GFX[name];if(!f)return;GFX[name]=function(g,first){var e=first;
 var npc=name==='npc',K=arguments;if(npc)e={x:K[2],y:K[3],w:K[4],h:K[5]};
 if(!e||!(e.w>0)||!(e.h>0)||e.type==='midnight')return f.apply(GFX,arguments);
 var s=g.getTransform().a||1,p=Math.max(e.w,e.h)+24,W=e.w+p*2,H=e.h+p*2,cw=Math.ceil(W*s),ch=Math.ceil(H*s);
 if(c.width<cw)c.width=cw;if(c.height<ch)c.height=ch;
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(s,0,0,s,-(e.x-p)*s,-(e.y-p)*s);
 var a=Array.prototype.slice.call(K);a[0]=x;x.save();f.apply(GFX,a);x.restore();
 x.save();x.globalCompositeOperation='source-atop';var gr=x.createLinearGradient(0,e.y,0,e.y+e.h);
 gr.addColorStop(0,'rgba(255,240,215,.28)');gr.addColorStop(.45,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(20,24,70,.34)');x.fillStyle=gr;x.fillRect(e.x-p,e.y-p,W,H);
 var side=x.createLinearGradient(e.x,0,e.x+e.w,0);side.addColorStop(0,'rgba(255,255,255,.1)');side.addColorStop(1,'rgba(10,10,40,.16)');x.fillStyle=side;x.fillRect(e.x-p,e.y-p,W,H);x.restore();
 g.drawImage(c,0,0,cw,ch,e.x-p,e.y-p,cw/s,ch/s)}}
wrap('enemy');wrap('boss');wrap('npc');
})();
