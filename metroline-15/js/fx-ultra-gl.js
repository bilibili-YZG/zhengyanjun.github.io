/* v1.3.0 极致画质 · GPU 后期层：动态光源 + 地形软阴影、体积光、泛光、冲击波扭曲、热浪、色差、电影调色、暗角。
   只读取画好的画面做后期，不碰玩法与数值。WebGL 不可用时整层自动跳过。 */
(function(){
var cv=null,gl=null,dead=false,tier=-1,P={},tex={},levels=[],sw=0,sh=0,buf=null,occW=0,occH=0;
/* 分档：光照缓冲比例 / 灯数 / 阴影步数 / 泛光层数 */
var TIER=[{ls:.26,nl:8,st:8,bl:3},{ls:.36,nl:14,st:14,bl:4},{ls:.5,nl:22,st:22,bl:5}];
var VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
var HEAD='#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nvarying vec2 v;\n';
var NOISE='float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}\n';
/* v.y 向上；世界坐标 y 向下 */
function lightFS(c){return HEAD+NOISE+
'uniform sampler2D occ;uniform vec4 lp['+c.nl+'];uniform vec4 lc['+c.nl+'];uniform vec2 org,view,room,sun;uniform float useOcc;\n'+
'float solid(vec2 w){return texture2D(occ,w/room).r*useOcc;}\n'+
'void main(){vec2 w=org+vec2(v.x,1.-v.y)*view;float here=solid(w);float j=hash(gl_FragCoord.xy);vec3 sum=vec3(0.);\n'+
' for(int i=0;i<'+c.nl+';i++){vec4 a=lp[i];if(a.z<=0.)continue;vec2 d=a.xy-w;float k=1.-length(d)/a.z;if(k<=0.)continue;float s=1.;\n'+
'  if(here<.5&&a.w>0.){for(int n=0;n<'+c.st+';n++){float t=(float(n)+j)/float('+c.st+');s*=1.-.55*solid(w+d*t*.93);}s=mix(1.,s,a.w);}else s=mix(1.,.55,here);\n'+
'  sum+=lc[i].rgb*(k*k*lc[i].a*s);}\n'+
' float sv=1.;for(int n=0;n<'+c.st+';n++){float t=(float(n)+j)/float('+c.st+');sv*=1.-.5*solid(w+sun*(10.+t*230.))*(1.-t*.6);}\n'+
' gl_FragColor=vec4(sum*.5,sv);}';}
var BRIGHT=HEAD+'uniform sampler2D a,b;uniform float th;uniform vec2 px;\n'+
'vec3 pick(vec2 u){vec3 c=texture2D(a,u).rgb;float m=max(c.r,max(c.g,c.b)),l=dot(c,vec3(.3,.59,.11)),s=m-min(c.r,min(c.g,c.b));float e=max(0.,mix(l,m,clamp(s*1.6,0.,1.))-th)/(1.-th+.001);return c*e*e;}\n'+
'void main(){vec3 c=(pick(v+px*vec2(-.5,-.5))+pick(v+px*vec2(.5,-.5))+pick(v+px*vec2(-.5,.5))+pick(v+px*vec2(.5,.5)))*.25;c+=texture2D(b,v).rgb*.035;gl_FragColor=vec4(c,1.);}';
var DOWN=HEAD+'uniform sampler2D a;uniform vec2 px;void main(){vec3 c=texture2D(a,v).rgb*4.;c+=texture2D(a,v-px).rgb+texture2D(a,v+px).rgb+texture2D(a,v+vec2(px.x,-px.y)).rgb+texture2D(a,v-vec2(px.x,-px.y)).rgb;gl_FragColor=vec4(c/8.,1.);}';
var UP=HEAD+'uniform sampler2D a,b;uniform vec2 px;void main(){vec3 c=texture2D(a,v+vec2(-px.x*2.,0.)).rgb+texture2D(a,v+vec2(px.x*2.,0.)).rgb+texture2D(a,v+vec2(0.,px.y*2.)).rgb+texture2D(a,v+vec2(0.,-px.y*2.)).rgb;'+
'c+=(texture2D(a,v+vec2(-px.x,px.y)).rgb+texture2D(a,v+px).rgb+texture2D(a,v+vec2(px.x,-px.y)).rgb+texture2D(a,v-px).rgb)*2.;gl_FragColor=vec4(c/12.*.82+texture2D(b,v).rgb*.6,1.);}';
var FINAL=HEAD+NOISE+
'uniform sampler2D scene,light,bloom,occ;uniform vec2 org,view,room,sunP,res;uniform vec3 amb,sunC,shadowT,hiT;\n'+
'uniform vec4 wave[6];uniform vec4 heat[4];uniform vec4 punch;uniform float time,rays,bloomK,ca,vig,useOcc,lit,sat,con;\n'+
'void main(){vec2 u=v;float asp=res.x/res.y;\n'+
' if(punch.z>0.){u=punch.xy+(u-punch.xy)*(1.-punch.z);}\n'+
' float edge=0.;\n'+
' for(int i=0;i<6;i++){vec4 s=wave[i];if(s.w<=0.)continue;vec2 d=u-s.xy;d.x*=asp;float l=length(d),x=(l-s.z)/.045;if(abs(x)<1.&&l>.001){float a=(1.-x*x)*s.w;u-=vec2(d.x/asp,d.y)/l*a*.028;edge+=a;}}\n'+
' for(int i=0;i<4;i++){vec4 h=heat[i];if(h.w<=0.)continue;float dy=u.y-h.z;if(u.x>h.x-.02&&u.x<h.y+.02&&dy>-.02&&dy<h.w){float f=(1.-dy/h.w)*smoothstep(h.x-.02,h.x+.02,u.x)*(1.-smoothstep(h.y-.02,h.y+.02,u.x));u.x+=sin(u.y*190.-time*7.)*.0022*f;u.y+=sin(u.x*140.+time*5.)*.0016*f;}}\n'+
' vec2 cd=(u-.5);float cc=ca*(.35+dot(cd,cd)*2.)+edge*.006;\n'+
' vec3 c=vec3(texture2D(scene,u-cd*cc).r,texture2D(scene,u).g,texture2D(scene,u+cd*cc).b);\n'+
' vec4 L=texture2D(light,u);vec3 li=L.rgb*2.;li/=1.+max(li.r,max(li.g,li.b))*.9;float sv=L.a;\n'+
' vec2 w=org+vec2(u.x,1.-u.y)*view;float here=texture2D(occ,w/room).r*useOcc;\n'+
' if(lit>0.){vec3 base=amb*mix(vec3(.9,.92,1.),vec3(1.),sv);c=c*base+c*li*.7*(1.-c*.6)+li*.055*(1.-here*.7);}\n'+
' if(rays>0.){vec2 d=u-sunP;d.x*=asp;float ang=atan(d.y,d.x),l=length(d);\n'+
'  float s=sin(ang*23.+time*.21)+sin(ang*41.-time*.33)*.7+sin(ang*11.+time*.11)*.8;s=smoothstep(.15,2.1,s);\n'+
'  float f=smoothstep(.04,.3,l)*(1.-smoothstep(.35,1.45,l));\n'+
'  c+=sunC*(s*f*rays*sv*sv*(1.-here*.8))*(1.-c*.55);\n'+
'  c+=sunC*(exp(-l*4.6)*rays*.5)*(1.-here)*(1.-c*.6);}\n'+
' vec3 bl=texture2D(bloom,u).rgb*bloomK;c=1.-(1.-clamp(c,0.,1.))*(1.-clamp(bl*.68,0.,.85));\n'+
' c+=vec3(edge*.07);\n'+
' c=mix(c,c*c*(3.-2.*c),con);\n'+
' float y=dot(c,vec3(.3,.59,.11));c=mix(vec3(y),c,sat);\n'+
' c+=shadowT*(1.-y)*(1.-y)+hiT*y*y;\n'+
' float r=length(cd*vec2(1.,.92));c*=1.-vig*smoothstep(.38,.82,r);\n'+
' c+=(hash(gl_FragCoord.xy+fract(time)*91.)-.5)*.018;\n'+
' gl_FragColor=vec4(c,1.);}';
function sh_(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
function prog(fs){var p=gl.createProgram();gl.attachShader(p,sh_(35633,VS));gl.attachShader(p,sh_(35632,fs));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));
 var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS),i;for(i=0;i<n;i++){var a=gl.getActiveUniform(p,i),k=a.name.replace('[0]','');u[k]=gl.getUniformLocation(p,a.name)}return {p:p,u:u}}
function texture(filter){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filter||gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,filter||gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function target(w,h){var t=texture();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);var f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return {t:t,f:f,w:w,h:h}}
function free(x){if(x){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f)}}
function init(n){
 if(dead)return false;
 try{
  if(!gl){cv=document.createElement('canvas');gl=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,premultipliedAlpha:false,powerPreference:'high-performance'});
   if(!gl)throw new Error('no webgl');
   cv.addEventListener('webglcontextlost',function(e){e.preventDefault();dead=true},false);
   cv.addEventListener('webglcontextrestored',function(){dead=false;gl=null;tier=-1;P={};tex={};levels=[];sw=0;buf=null;occW=0},false);
   var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
   tex.scene=texture();tex.occ=texture();P.bright=prog(BRIGHT);P.down=prog(DOWN);P.up=prog(UP);P.fin=prog(FINAL)}
  if(n!==tier){var lp=prog(lightFS(TIER[n]));if(P.light)gl.deleteProgram(P.light.p);P.light=lp;tier=n;sw=0;buf={lp:new Float32Array(TIER[n].nl*4),lc:new Float32Array(TIER[n].nl*4),w:new Float32Array(24),h:new Float32Array(16)}}
  return true
 }catch(e){console.warn('极致画质：GPU 后期不可用，改用 2D 效果。',e&&e.message);dead=true;return false}}
function resize(w,h){if(w===sw&&h===sh)return;sw=w;sh=h;cv.width=w;cv.height=h;var c=TIER[tier],i;
 free(tex.light);levels.forEach(function(l){free(l.d);free(l.u)});levels=[];
 tex.light=target(Math.max(2,Math.round(w*c.ls)),Math.max(2,Math.round(h*c.ls)));
 for(i=0;i<c.bl;i++){var lw=Math.max(2,w>>(i+1)),lh=Math.max(2,h>>(i+1));levels.push({d:target(lw,lh),u:target(lw,lh)})}
 gl.bindTexture(gl.TEXTURE_2D,tex.scene);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,w,h,0,gl.RGB,gl.UNSIGNED_BYTE,null)}
function bind(unit,t){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t)}
function use(pr,out){gl.useProgram(pr.p);gl.bindFramebuffer(gl.FRAMEBUFFER,out?out.f:null);gl.viewport(0,0,out?out.w:sw,out?out.h:sh);return pr.u}
function draw(){gl.drawArrays(gl.TRIANGLES,0,3)}
/* S: {tier,org,view,room,occ:{data,w,h}|null,lights:[[x,y,r,r,g,b,i,shadow]],theme,sunP,sunDir,waves,heats,punch,ca,time,lit,rays,bloom,vig} */
function render(src,S){
 if(!init(S.tier)||gl.isContextLost())return null;
 var w=src.width,h=src.height;if(w<2||h<2)return null;resize(w,h);
 var c=TIER[tier],th=S.theme,i,u;
 gl.disable(gl.BLEND);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
 bind(0,tex.scene);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);try{gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGB,gl.UNSIGNED_BYTE,src)}catch(e){dead=true;gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);return null}
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
 bind(3,tex.occ);var o=S.occ;
 if(o){if(o.w!==occW||o.h!==occH){occW=o.w;occH=o.h;gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,o.w,o.h,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,o.data)}else gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,o.w,o.h,gl.LUMINANCE,gl.UNSIGNED_BYTE,o.data)}
 else if(!occW){occW=occH=1;gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,1,1,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,new Uint8Array([0]))}
 /* 1 光照 */
 buf.lp.fill(0);buf.lc.fill(0);
 for(i=0;i<S.lights.length&&i<c.nl;i++){var l=S.lights[i];buf.lp.set([l[0],l[1],l[2],l[7]],i*4);buf.lc.set([l[3],l[4],l[5],l[6]],i*4)}
 u=use(P.light,tex.light);gl.uniform1i(u.occ,3);gl.uniform4fv(u.lp,buf.lp);gl.uniform4fv(u.lc,buf.lc);gl.uniform2f(u.org,S.org[0],S.org[1]);gl.uniform2f(u.view,S.view[0],S.view[1]);gl.uniform2f(u.room,S.room[0],S.room[1]);gl.uniform2f(u.sun,S.sunDir[0],S.sunDir[1]);gl.uniform1f(u.useOcc,o?1:0);draw();
 /* 2 泛光 */
 u=use(P.bright,levels[0].d);bind(0,tex.scene);bind(1,tex.light.t);gl.uniform1i(u.a,0);gl.uniform1i(u.b,1);gl.uniform1f(u.th,th.th);gl.uniform2f(u.px,1/w,1/h);draw();
 for(i=1;i<levels.length;i++){u=use(P.down,levels[i].d);bind(0,levels[i-1].d.t);gl.uniform1i(u.a,0);gl.uniform2f(u.px,1/levels[i-1].d.w,1/levels[i-1].d.h);draw()}
 var prev=levels[levels.length-1].d;
 for(i=levels.length-2;i>=0;i--){u=use(P.up,levels[i].u);bind(0,prev.t);bind(1,levels[i].d.t);gl.uniform1i(u.a,0);gl.uniform1i(u.b,1);gl.uniform2f(u.px,.5/prev.w,.5/prev.h);draw();prev=levels[i].u}
 /* 3 合成 */
 buf.w.fill(0);for(i=0;i<S.waves.length&&i<6;i++)buf.w.set(S.waves[i],i*4);
 buf.h.fill(0);for(i=0;i<S.heats.length&&i<4;i++)buf.h.set(S.heats[i],i*4);
 u=use(P.fin,null);bind(0,tex.scene);bind(1,tex.light.t);bind(2,prev.t);bind(3,tex.occ);
 gl.uniform1i(u.scene,0);gl.uniform1i(u.light,1);gl.uniform1i(u.bloom,2);gl.uniform1i(u.occ,3);
 gl.uniform2f(u.org,S.org[0],S.org[1]);gl.uniform2f(u.view,S.view[0],S.view[1]);gl.uniform2f(u.room,S.room[0],S.room[1]);gl.uniform2f(u.sunP,S.sunP[0],S.sunP[1]);gl.uniform2f(u.res,w,h);
 gl.uniform3fv(u.amb,th.amb);gl.uniform3fv(u.sunC,th.sunC);gl.uniform3fv(u.shadowT,th.shadow);gl.uniform3fv(u.hiT,th.hi);
 gl.uniform4fv(u.wave,buf.w);gl.uniform4fv(u.heat,buf.h);gl.uniform4fv(u.punch,S.punch);
 gl.uniform1f(u.time,S.time%1000);gl.uniform1f(u.rays,S.rays);gl.uniform1f(u.bloomK,S.bloom);gl.uniform1f(u.ca,S.ca);gl.uniform1f(u.vig,S.vig);gl.uniform1f(u.useOcc,o?1:0);gl.uniform1f(u.lit,S.lit);gl.uniform1f(u.sat,th.sat);gl.uniform1f(u.con,th.con);
 draw();return cv}
function gpu(){try{var c=document.createElement('canvas'),x=c.getContext('webgl');if(!x)return '';var e=x.getExtension('WEBGL_debug_renderer_info'),n=String(x.getParameter(e?e.UNMASKED_RENDERER_WEBGL:x.RENDERER));var l=x.getExtension('WEBGL_lose_context');if(l)l.loseContext();return n}catch(e){return ''}}
window.ULTRAGL={render:render,gpu:gpu,get ok(){return !dead},reset:function(){if(!gl)dead=false}};
})();
