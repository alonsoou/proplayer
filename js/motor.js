"use strict";
/* ================= Motor 3D mínimo (WebGL2, sin librerías), base de Migas y Compañía con matrices para personajes articulados ================= */
const $=i=>document.getElementById(i);
const cv=$('gl'),gl=cv.getContext('webgl2',{antialias:true,alpha:true});
if(!gl){$('dock').textContent='Este navegador no permite WebGL2, necesario para el 3D.';throw Error('WebGL2')}
const V=`#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 c;
uniform mat4 VP,LP,M;out vec3 N,W;out vec4 C,L;
void main(){vec4 w=M*vec4(p,1.);W=w.xyz;vec3 q=vec3(dot(M[0].xyz,M[0].xyz),dot(M[1].xyz,M[1].xyz),dot(M[2].xyz,M[2].xyz));N=mat3(M)*(n/q);C=c;L=LP*vec4(W+normalize(N)*.03,1.);gl_Position=VP*w;}`;
const F=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 N,W;in vec4 C,L;uniform sampler2DShadow Z;uniform vec3 SUN,SC,SKY,GND,F;uniform float SH;uniform vec4 PL[4];uniform vec3 PC[4];out vec4 o;
void main(){vec3 n=normalize(N);float d=max(dot(n,SUN),0.),s=1.;
if(SH>.5){vec3 q=L.xyz*.5+.5;if(all(greaterThan(q,vec3(0)))&&all(lessThan(q,vec3(1)))){s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(Z,vec3(q.xy+vec2(i,j)*.00075,q.z-.0012));s/=9.;}}
vec3 a=mix(GND,SKY,n.y*.5+.5);float rim=pow(1.-max(dot(n,F),0.),3.)*.1;
for(int i=0;i<4;i++){vec3 v=PL[i].xyz-W;float r=length(v);a+=PC[i]*max(dot(n,v/r)*.7+.3,0.)*pow(max(1.-r/PL[i].w,0.),2.);}
vec3 k=C.rgb*(a+SC*d*s+rim)+C.rgb*C.a;
k=k/(1.+max(k-.8,0.)*.5);o=vec4(pow(k,vec3(1./2.2)),1.);}`;
const VS=`#version 300 es
layout(location=0) in vec3 p;uniform mat4 VP,M;void main(){gl_Position=VP*M*vec4(p,1.);}`;
const FS=`#version 300 es
precision lowp float;void main(){}`;
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
  gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a)}return{p,u}}
const P=prog(V,F),PS=prog(VS,FS),SM=2048;
const tex=gl.createTexture(),fb=gl.createFramebuffer();
gl.bindTexture(gl.TEXTURE_2D,tex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SM,SM);
for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
gl.enable(gl.DEPTH_TEST);

const lin=h=>[16,8,0].map(s=>Math.pow((h>>s&255)/255,2.2));
/* Cuántos lados lleva una curva: más cuanto más grande es, para que no se le noten las esquinas */
const LISO=(s,r)=>Math.max(s,Math.min(30,Math.round(11+r*52)));
/* Constructor de modelos: junta cajas redondeadas, esferas y tornos en una sola malla */
class Model{
  constructor(){this.v=[];this.i=[];this.g=[];this.off=[0,0,0]}
  at(x,y,z){this.off=[x,y,z];return this}
  put(pos,nor,idx,col,o){this.g.push(this.v.length/10,this.i.length);const b=this.v.length/10,c=lin(col),e=o.glow||0,{x=0,y=0,z=0,rx=0,ry=0,rz=0}=o,[X,Y,Z]=this.off;
    const R=(p)=>{let[a,b,c]=p,s=Math.sin(rx),k=Math.cos(rx);[b,c]=[b*k-c*s,b*s+c*k];s=Math.sin(rz);k=Math.cos(rz);[a,b]=[a*k-b*s,a*s+b*k];s=Math.sin(ry);k=Math.cos(ry);return[a*k+c*s,b,c*k-a*s]};
    pos.forEach((p,i)=>{const q=R(p),n=R(nor[i]);this.v.push(q[0]+x+X,q[1]+y+Y,q[2]+z+Z,...n,...c,e)});for(const i of idx)this.i.push(b+i);return this}
  box(w,h,d,x,y,z,col,o={}){ // y es la base
    const r=Math.min(o.r??.05,w/2,h/2,d/2),k=o.k||(r>.045?4:2),pos=[],nor=[],idx=[],lo=[],la=[];
    for(let q=0;q<4;q++)for(let i=0;i<=k;i++)lo.push([(q+i/k)*Math.PI/2,q]);
    for(let q=0;q<2;q++)for(let i=0;i<=k;i++)la.push([(-1+q+i/k)*Math.PI/2,q]);
    const A=lo.length;
    for(const[t,h2]of la)for(const[f,q]of lo){const n=[Math.cos(t)*Math.cos(f),Math.sin(t),Math.cos(t)*Math.sin(f)];nor.push(n);
      pos.push([(q==0||q==3?1:-1)*(w/2-r)+n[0]*r,(h2?1:-1)*(h/2-r)+n[1]*r,(q<2?1:-1)*(d/2-r)+n[2]*r])}
    for(let j=0;j<la.length-1;j++)for(let i=0;i<A;i++){const a=j*A+i,b=j*A+(i+1)%A;idx.push(a,a+A,b,b,a+A,b+A)}
    const t=(la.length-1)*A,g=k+1;idx.push(t,t+2*g,t+g,t,t+3*g,t+2*g,0,g,2*g,0,2*g,3*g);
    return this.put(pos,nor,idx,col,{...o,x,y:y+h/2,z})}
  ball(rx,ry,rz,x,y,z,col,o={}){const s=2*Math.ceil(LISO(o.s||12,Math.max(rx,ry,rz))/2),pos=[],nor=[],idx=[],H=s/2;
    for(let j=0;j<=H;j++)for(let i=0;i<=s;i++){const t=(j/H-.5)*Math.PI,f=i/s*2*Math.PI,n=[Math.cos(t)*Math.cos(f),Math.sin(t),Math.cos(t)*Math.sin(f)];pos.push([n[0]*rx,n[1]*ry,n[2]*rz]);const m=[n[0]/rx,n[1]/ry,n[2]/rz],l=Math.hypot(...m);nor.push(m.map(a=>a/l))}
    for(let j=0;j<H;j++)for(let i=0;i<s;i++){const a=j*(s+1)+i,b=a+s+1;idx.push(a,b,a+1,a+1,b,b+1)}
    return this.put(pos,nor,idx,col,{...o,x,y,z})}
  lathe(pr,x,y,z,col,o={}){const s=(o.s||16)<7&&!o.liso?o.s:LISO(o.s||16,Math.max(...pr.map(p=>p[0]))),pos=[],nor=[],idx=[];
    for(let j=0;j<pr.length-1;j++){const[a,b]=[pr[j],pr[j+1]],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,B=pos.length;
      for(let i=0;i<=s;i++){const f=i/s*2*Math.PI,c=Math.cos(f),t=Math.sin(f);for(const q of[a,b]){pos.push([q[0]*c,q[1],q[0]*t]);nor.push([dy/l*c,-dx/l,dy/l*t])}}
      for(let i=0;i<s;i++){const k=B+i*2;idx.push(k,k+1,k+2,k+2,k+1,k+3)}}
    return this.put(pos,nor,idx,col,{...o,x,y,z})}
  cyl(r,h,x,y,z,col,o={}){const b=Math.min(o.b??.03,r/2,h/2),t=o.t??r;return this.lathe([[0,0],[r-b,0],[r,b],[t,h-b],[t-b,h],[0,h]],x,y,z,col,o)}
  cone(r,h,x,y,z,col,o={}){return this.lathe([[0,0],[r*.94,0],[r,h*.06],[.02,h],[0,h]],x,y,z,col,{...o,liso:(o.s||16)>4})}
  ring(r,w,x,y,z,col,o={}){const s=LISO(18,r),p=[];for(let i=0;i<s;i++){const a=i/s*6.2832;p.push([Math.cos(a)*r,0,Math.sin(a)*r])}return this.tubo(p,w,x,y,z,col,{...o,cierra:1})}
  /* Tubo continuo que pasa por una lista de puntos: para sonrisas, diademas, cables y aros */
  tubo(P,w,x,y,z,col,o={}){const n=P.length,k=w>.03?12:8,pos=[],nor=[],idx=[],cie=o.cierra,at=i=>P[cie?(i+n)%n:Math.max(0,Math.min(n-1,i))],m=cie?n+1:n;let up=[0,1,0];
    for(let i=0;i<m;i++){const a=at(i-1),b=at(i+1),t=norm(b.map((v,j)=>v-a[j]));if(Math.abs(dot(up,t))>.95)up=Math.abs(t[1])>.9?[1,0,0]:[0,1,0];const s=norm(cross(up,t)),u=cross(t,s);up=u;const c=at(i);
      for(let q=0;q<=k;q++){const f=q/k*6.2832,v=[0,1,2].map(j=>s[j]*Math.cos(f)+u[j]*Math.sin(f));nor.push(v);pos.push(c.map((e,j)=>e+v[j]*w))}}
    for(let i=0;i<m-1;i++)for(let q=0;q<k;q++){const a=i*(k+1)+q,b=a+k+1;idx.push(a,b,a+1,a+1,b,b+1)}
    return this.put(pos,nor,idx,col,{...o,x,y,z})}
  done(){const a=gl.createVertexArray();gl.bindVertexArray(a);this.b=[gl.createBuffer(),gl.createBuffer()];gl.bindBuffer(gl.ARRAY_BUFFER,this.b[0]);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(this.v),gl.STATIC_DRAW);
    [[3,0],[3,12],[4,24]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,40,o)});
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.b[1]);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(this.i),gl.STATIC_DRAW);gl.bindVertexArray(null);
    this.a=a;this.n=this.i.length;this.v=this.i=null;return this}
  /* Trozos [de vértice, de índice, a vértice, a índice] y copia de algunos de ellos */
  *trozos(){const g=this.g;for(let j=0;j<g.length;j+=2)yield[g[j],g[j+1],g[j+2]??this.v.length/10,g[j+3]??this.i.length]}
  copia([a,i,b,k]){const m=this,n=m.src,d=m.v.length/10;for(let q=a*10;q<b*10;q++)m.v.push(n.v[q]);for(let q=i;q<k;q++)m.i.push(n.i[q]-a+d)}
  free(){gl.deleteVertexArray(this.a);this.b.forEach(b=>gl.deleteBuffer(b))}
}
const mk=f=>{const m=new Model();f(m);return m.done()};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const basis=f=>{f=norm(f);const r=norm(cross([0,1,0],f));return{f,r,u:cross(f,r)}};
/* k es 1/distancia de la cámara: con 0 la vista es isométrica y con más hay perspectiva */
const ortho=({f,r,u},c,w,h,d,k=0)=>new Float32Array([r[0]/w,u[0]/h,-f[0]/d,-k*f[0],r[1]/w,u[1]/h,-f[1]/d,-k*f[1],r[2]/w,u[2]/h,-f[2]/d,-k*f[2],-dot(r,c)/w,-dot(u,c)/h,dot(f,c)/d,1+k*dot(f,c)]);
const CB=basis([1,.88,1]),LB=basis([-.25,1.25,.85]),PB=basis([.28,.16,1]);
/* Matrices 4x4 por columnas: T·Ry·Rx·Rz·S */
const mat=(x,y,z,ry=0,rx=0,rz=0,sx=1,sy=sx,sz=sx)=>{const a=Math.sin(ry),b=Math.cos(ry),c=Math.sin(rx),d=Math.cos(rx),e=Math.sin(rz),f=Math.cos(rz);
  return new Float32Array([(b*f+a*c*e)*sx,d*e*sx,(-a*f+b*c*e)*sx,0,(-b*e+a*c*f)*sy,d*f*sy,(a*e+b*c*f)*sy,0,a*d*sz,-c*sz,b*d*sz,0,x,y,z,1])};
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const ID=mat(0,0,0);
let Q=[];const drawM=(m,M)=>Q.push([m,M]);
const draw=(m,x,y,z,o={})=>drawM(m,mat(x,y,z,o.ry||0,o.rx||0,o.rz||0,o.sx||o.s||1,o.sy||o.s||1,o.sz||o.s||1));
const flush=u=>{let l;for(const q of Q){if(q[0]!==l)gl.bindVertexArray((l=q[0]).a);gl.uniformMatrix4fv(u.M,false,q[1]);gl.drawElements(gl.TRIANGLES,l.n,gl.UNSIGNED_INT,0)}};
const PLB=new Float32Array(16),PCB=new Float32Array(12);
function light(L,sh,pl=[],F=CB.f){const u=P.u;gl.uniform3fv(u.SUN,LB.f);gl.uniform3fv(u.SC,L.sun);gl.uniform3fv(u.SKY,L.sky);gl.uniform3fv(u.GND,L.gnd);gl.uniform3fv(u.F,F);gl.uniform1f(u.SH,sh);gl.uniform1i(u.Z,0);
  for(let i=0;i<4;i++){const p=pl[i]||[0,-99,0,1,0,0,0];PLB.set(p.slice(0,4),i*4);PCB.set(p.slice(4,7),i*3)}gl.uniform4fv(u.PL,PLB);gl.uniform3fv(u.PC,PCB)}
