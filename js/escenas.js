"use strict";
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,H=Math.PI/2;
const LT={manana:{sun:[.86,.8,.68],sky:[.54,.6,.68],gnd:[.46,.42,.38],bg:[.7,.86,.74]},
 tarde:{sun:[.95,.76,.52],sky:[.5,.53,.58],gnd:[.46,.37,.33],bg:[.66,.8,.62]},
 ocaso:{sun:[.86,.46,.34],sky:[.46,.38,.52],gnd:[.42,.3,.34],bg:[.93,.62,.47]},
 noche:{sun:[.2,.25,.42],sky:[.27,.3,.47],gnd:[.25,.22,.31],bg:[.17,.22,.34]},
 arena:{sun:[.42,.42,.56],sky:[.36,.36,.52],gnd:[.27,.22,.34],bg:[.07,.06,.13]},
 directo:{sun:[.3,.27,.3],sky:[.4,.36,.52],gnd:[.34,.26,.42],bg:[.16,.12,.28]}};
let LN={sun:[...LT.tarde.sun],sky:[...LT.tarde.sky],gnd:[...LT.tarde.gnd],bg:[...LT.tarde.bg]};

/* ================= Navidad ================= */
if(NAVI){LT.manana.bg=[.8,.88,.95];LT.tarde.bg=[.82,.86,.93];LN.bg=[...LT.tarde.bg]}
const ARBOL={cuarto:[1.45,3.4,.8],casa:[2.2,2.4,1.3]},FOCOS=[0xffd257,0xff5f6f,0x5fd0ff,0x7dff9a,0xff9fe0],NIEV=0xc6d6ea,NIEV2=0xe4eefa;
/* Bolitas del árbol: mismas posiciones para esferas y foquitos */
const enArbol=(n,s,f)=>{const R=rnd(s);for(let i=0;i<n;i++){const u=(i+.5)/n,y=.42+u*1.42,k=y<.88?[.38,.78,.8]:y<1.3?[.86,.6,.68]:[1.28,.42,.62],r=k[1]*(1-(y-k[0])/k[2]),a=i*2.4+R()*.5;f(Math.cos(a)*r,y,Math.sin(a)*r,i)}};
const LUCESN=[0,1].map(q=>mk(m=>enArbol(26,5,(x,y,z,i)=>i%2==q&&m.ball(.038,.045,.038,x*1.06,y,z*1.06,FOCOS[i%5],{s:8,glow:1.7})))),ESTRELLA=mk(m=>{for(let i=0;i<5;i++){const a=i*1.2566+1.5708;m.cone(.075,.2,Math.cos(a)*.05,Math.sin(a)*.05,0,0xffd23f,{s:4,rz:a-1.5708,glow:.9})}m.ball(.085,.085,.06,0,0,0,0xffe27a,{s:10,glow:1})});
function regalo(m,x,z,w,h,ry,c,l,n){const T=new Model();T.box(w,h,w,0,0,0,c,{r:.02});T.box(w+.03,.07,w+.03,0,h-.05,0,hx(c,.88),{r:.015});T.box(.07,h+.03,w+.045,0,0,0,l,{r:.008});if(!n)T.box(w+.045,h+.03,.07,0,0,0,l,{r:.008});for(const s of[-1,1])T.ball(.1,.06,.05,s*.085,h+.065,0,l,{s:10,rz:s*.45});T.ball(.035,.035,.035,0,h+.05,0,l,{s:8});if(n)for(const g of[0,H])escudo3(T,n,0,0,Math.sin(g)*(w/2+.03),h*.48,Math.cos(g)*(w/2+.03),g,Math.min(w,h)*.74,.3);bake(m,T,x,.06,z,ry)}
/* Árbol con los regalos de las marcas: cada caja lleva su logo */
function arbolN(m,k){const[x,z,q]=ARBOL[k],T=new Model();T.cyl(.11,.4,0,0,0,0x8a5a38,{s:10});T.cyl(.3,.24,0,0,0,0xd8342f,{s:18,t:.36});T.ring(.35,.03,0,.24,0,0xffd257);
  for(const[y,r,h]of[[.38,.78,.8],[.86,.6,.68],[1.28,.42,.62]]){T.cone(r,h,0,y,0,0x2f8557,{s:22});T.cone(r*.42,h*.38,0,y+h*.65,0,NIEV2,{s:18});for(let i=0;i<11;i++){const a=i*.571+y*3;T.ball(.1,.045,.1,Math.cos(a)*r*.93,y+.03,Math.sin(a)*r*.93,i%2?NIEV2:0x3a9a67,{s:7})}}
  enArbol(17,11,(a,y,b,i)=>T.ball(.062,.062,.062,a*1.05,y-.03,b*1.05,[0xe0383a,0xffc93c,0xfff3e0,0x4aa8e8][i%4],{s:10,glow:.12}));
  for(let i=0;i<T.v.length;i+=10)for(const j of[0,1,2])T.v[i+j]*=q;m.cyl(.98*q,.03,x,.05,z,0xd8342f,{s:32});m.cyl(.84*q,.035,x,.052,z,0xfff3e0,{s:32});bake(m,T,x,.06,z,0);
  const N=marcasN(),g=q>1?.5:.38,L=[0xfff3e0,0xffd257,0xffd257,0xd8342f];[[.95,.35,1,.98,.25],[.3,.98,1.12,.86,-.18],[1.02,-.38,.86,1.1,.5],[-.42,.98,.9,.8,.3]].forEach(([a,b,w,h,r],i)=>N[i]&&regalo(m,x+a*q*.95,z+b*q*.95,g*w,g*h,r,parseInt(ESC.LOGO[N[i]][0].slice(1),16),L[i],N[i]));
  regalo(m,x+q*.82,z+q*.92,g*.55,g*.5,.8,0xd8342f,0xfff3e0);regalo(m,x-q*.9,z+q*.3,g*.7,g*.55,.2,0x2f8557,0xffd257)}
/* Guirnalda con foquitos: cuelga en curvas a lo largo de una pared */
function guirnalda(m,x,y,z,largo,eje){const n=Math.max(1,Math.round(largo/1.75)),w=largo/n,P=[];for(let i=0;i<=n*8;i++){const u=i/8%1;P.push([i*w/8*(1-eje),-.2*4*u*(1-u),i*w/8*eje])}m.tubo(P,.05,x,y,z,0x2f8557);P.forEach((p,i)=>{if(i%2)m.ball(.05,.058,.05,x+p[0]+eje*.05,y+p[1]-.05,z+p[2]+(1-eje)*.05,FOCOS[(i>>1)%5],{s:8,glow:1.3})});for(let i=0;i<=n;i++){const a=x+i*w*(1-eje)+eje*.05,b=z+i*w*eje+(1-eje)*.05;for(const s of[-1,1])m.ball(eje?.05:.1,.065,eje?.1:.05,a+(eje?0:s*.09),y+.01,b+(eje?s*.09:0),0xd8342f,{s:8});m.ball(.04,.04,.04,a,y,b,0xffd257,{s:8})}}
const corona=(m,x,y,z)=>{const T=new Model();T.ring(.24,.075,0,0,0,0x2f8557,{rx:H,s:22});for(let i=0;i<10;i++){const a=i*.628;T.ball(.035,.035,.03,Math.cos(a)*.24,Math.sin(a)*.24,.07,i%2?0xe0383a:0xffd257,{s:7,glow:.3})}for(const s of[-1,1])T.ball(.1,.065,.05,s*.085,-.24,.08,0xe0383a,{s:10,rz:s*.4});bake(m,T,x,y,z,H)};
const mono=(m,x,z,q=1,ry=.78)=>{const T=new Model();T.ball(.46*q,.42*q,.46*q,0,.3*q,0,NIEV2);T.ball(.33*q,.31*q,.33*q,0,.88*q,0,NIEV2);T.ball(.24*q,.23*q,.24*q,0,1.32*q,0,NIEV2);T.cone(.05*q,.26*q,0,1.32*q,.2*q,0xf28a2e,{s:8,rx:H});for(const s of[-1,1]){T.ball(.03*q,.035*q,.02*q,s*.085*q,1.4*q,.215*q,DK,{s:8});T.tubo([[s*.28*q,.95*q,0],[s*.55*q,1.12*q,.05],[s*.68*q,1.34*q,.08]],.02*q,0,0,0,0x8a5a38)}for(const y of[.8,.95])T.ball(.035*q,.035*q,.025*q,0,y*q,.325*q,DK,{s:8});T.cyl(.27*q,.1*q,0,1.09*q,0,0xd8342f,{s:18,b:.04});T.box(.12*q,.34*q,.06*q,.14*q,.82*q,.27*q,0xd8342f,{r:.02,rx:-.1});T.cyl(.27*q,.04*q,0,1.5*q,0,DK,{s:18});T.cyl(.18*q,.26*q,0,1.52*q,0,DK,{s:18});T.cyl(.19*q,.06*q,0,1.55*q,0,0xd8342f,{s:18});bake(m,T,x,-.1,z,ry)};
const baston=(m,x,z)=>{for(let i=0;i<7;i++)m.cyl(.06,.13,x,-.1+i*.13,z,i%2?0xd8342f:0xfffaf2,{s:10,b:.004});const P=Array.from({length:9},(_,i)=>[.17-Math.cos(i*.3927)*.17,Math.sin(i*.3927)*.17,0]);for(let i=0;i<4;i++)m.tubo(P.slice(i*2,i*2+3),.06,x,.81,z,i%2?0xfffaf2:0xd8342f)};
const pino=(m,x,z,s)=>{m.cyl(.11*s,.5*s,x,-.1,z,0x7a5236,{s:8});for(const[y,r,h]of[[.25,.72,.8],[.7,.56,.72],[1.12,.4,.66]]){m.cone(r*s,h*s,x,y*s,z,0x3f8a63,{s:12});m.cone(r*s*.66,h*s*.62,x,(y+h*.42)*s,z,NIEV2,{s:12})}};
/* Todo lo navideño de tu casa y de la casa del equipo */
function navidad(m,k){if(!NAVI)return;const c=k=='cuarto',x0=c?-4.2:-8,x1=c?4.4:17,z0=c?-3.3:-8,z1=c?4.2:7;guirnalda(m,x0+.1,2.8,z0+(c?.16:.2),x1-x0-.2,0);guirnalda(m,x0+.16,2.8,z0+.2,z1-z0-.3,1);arbolN(m,k);
  if(c)corona(m,x0+.16,1.35,1.1);else{corona(m,x0+.16,1.75,-.75);for(let i=0;i<5;i++){const x=-7.55+i*.72,k=[0xd8342f,0x2f8557][i%2];m.box(.2,.3,.07,x,.4,.11,k,{r:.03});m.box(.32,.14,.07,x+.06,.3,.11,k,{r:.03});m.box(.24,.1,.09,x,.66,.11,0xfffaf2,{r:.03})}}
  mono(m,c?-1.2:3.5,z1+1.5,c?.95:1.25);for(const x of c?[-3.4,-2.4,3.3,4.2]:[-6,-3.7,-1.4,.9,6.2,8])baston(m,x,z1+.62)}
/* Nieve: cae afuera, nunca dentro de la casa. Una sola pieza que se repite hacia abajo */
const NEV={};function nieva(){if(!NAVI||toma||!/^(cuarto|casa|parque)$/.test(at))return;const g=at=='casa',M=NEV[at]||(NEV[at]=mk(m=>{const R=rnd(77),[a,b,c,d]=g?[-8.6,17.4,-8.6,7.4]:at=='cuarto'?[-4.6,4.8,-3.7,4.6]:[0,0,0,0];for(let i=0;i<(g?300:170);i++){const x=g?-15+R()*42:-12+R()*26,z=g?-14+R()*34:-11+R()*25,r=.03+R()*.035;if(x>a&&x<b&&z>c&&z<d)continue;m.ball(r,r,r,x,R()*9,z,0xffffff,{s:5,glow:.55})}})),t=calm?.3:time*.75%9;for(const y of[0,9])draw(M,calm?0:Math.sin(time*.5)*.18,y-t-.2,0)}
function brillaN(){const T=NAVI&&ARBOL[at];if(!T||toma)return;const[x,z,q]=T,p=calm?0:Math.floor(time*1.4)%3;if(p!=1)draw(LUCESN[0],x,.06,z,{s:q});if(p!=2)draw(LUCESN[1],x,.06,z,{s:q});draw(ESTRELLA,x,.06+2.02*q,z,{ry:.78+(calm?0:Math.sin(time)*.5),s:q*1.15})}
/* Nadie atraviesa el árbol: se rodea */
const rodea=a=>{const T=NAVI&&ARBOL[at];if(!T)return;const r=T[2]*.98,x=a.x-T[0],z=a.z-T[1],d=Math.hypot(x,z);if(d<r){const g=Math.atan2(z,x)+.12;a.x=T[0]+Math.cos(g)*r;a.z=T[1]+Math.sin(g)*r}};

/* ================= Exterior y cuartos ================= */
function outside(m,seed,x0,x1,z0,z1){const L=x1>9?1:0,R=rnd(seed),G=NAVI?NIEV:0x8fc47a;m.box(90,.4,90,0,-.52,0,G,{r:0});
  for(let i=0;i<26;i++)m.cyl(1+R()*2,.03,R()*40-20,-.125,R()*40-20,NAVI?NIEV2:0x9dd087,{b:.01,s:20});
  const rx=x1+3.2;m.box(3,.06,90,rx,-.13,0,0x6b6f80,{r:.01});for(let z=-24;z<24;z+=2.2)m.box(.14,.02,1,rx,-.07,z,0xfff0c2,{r:.005});for(const s of[-1,1])m.box(.7,.12,90,rx+s*1.85,-.12,0,0xd9d2c6,{r:.02});
  // casas del barrio
  const house=(x,z,c,rf,ry)=>{const T=new Model();T.box(3,2.2,2.6,0,-.1,0,c,{r:.06});T.lathe([[2.35,0],[2.35,.12],[.1,1.35],[0,1.35]],0,2.05,0,rf,{s:4,ry:Math.PI/4});T.box(.6,1.2,.08,.6,-.1,1.31,0x7a5038,{r:.03});for(const a of[-.8,.75])T.box(.7,.6,.06,a,a<0?.6:1.35,1.31,0xffe0a0,{r:.03,glow:.45});T.box(.4,.9,.4,-.8,2.4,-.3,hx(c,.8));if(NAVI){T.lathe([[1.75,0],[1.7,.12],[.1,1.02],[0,1.02]],0,2.47,0,NIEV2,{s:4,ry:Math.PI/4});for(let i=0;i<9;i++)T.ball(.07,.08,.07,-1.5+i*.375,2,1.5,FOCOS[i%5],{s:7,glow:1.4});T.ring(.17,.05,.6,.65,1.38,0x2f8557,{rx:H,s:14})}bake(m,T,x,0,z,ry)};
  const H=[0xf2c7a8,0xbfd9e8,0xf4dc9c,0xd6c3e6,0xf0b3ae],F=[0xc65b4a,0x4d7ea8,0x9a6a4a,0x6f5fa0,0x3f8f7a];
  for(let i=0;i<6;i++){house(rx+4,-13+i*5.2,H[i%5],F[(i*2)%5],-Math.PI/2);if(i<5)house(-13+i*(L?6.6:5),z0-5.5,H[(i+2)%5],F[(i+1)%5],0)}
  for(let i=0;i<3;i++)house(x0-5.5,-4+i*5.4,H[(i+1)%5],F[(i+3)%5],Math.PI/2);
  const pts=[];for(let i=0;i<900&&pts.length<46+L*22;i++){const x=R()*(34+L*11)-19,z=R()*36-17;if(x>x0-1.4&&x<x1+1.2&&z>z0-1.4&&z<z1+1.3)continue;if(Math.abs(x-rx)<2.8||x>rx||x<x0-3.4&&x>x0-8||z<z0-3.4&&z>z0-8)continue;if(pts.some(p=>Math.hypot(p[0]-x,p[1]-z)<1.8))continue;pts.push([x,z]);const s=.8+R()*.5,c=R()<.2?0xf2a65a:R()<.5?0x7dbb5e:0x62a656;
    if(NAVI)R()<.7?pino(m,x,z,s*1.1):m.ball(.4,.24,.36,x,0,z,NIEV2,{s:10});else if(R()<.7){m.cyl(.13*s,.8*s,x,-.1,z,0x96633f,{t:.1*s,s:8});m.ball(.62*s,.6*s,.62*s,x,1.15*s,z,c);m.ball(.42*s,.4*s,.42*s,x+.3*s,.9*s,z+.28*s,c);m.ball(.4*s,.38*s,.4*s,x-.28*s,1.45*s,z+.1*s,c)}else for(let k=0;k<3;k++)m.ball(.32,.28,.32,x+(k-1)*.3,.05,z+(k%2)*.16,c,{s:8})}
  for(const z of[-7,10.5]){m.cyl(.06,2.2,rx-2.1,0,z,0x4a4458,{s:8});m.ball(.2,.2,.2,rx-2.1,2.3,z,0xffe49a,{glow:.9})}}
function room(m,x0,x1,z0,z1,o){const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,h=o.h||2.4;
  m.box(w+.5,.24,d+.5,cx,-.2,cz,o.trim,{r:.06});const n=Math.round(d/.7);for(let i=0;i<n;i++)m.box(w,.06,d/n-.02,cx,.01,z0+(i+.5)*d/n,i%2?o.f1:o.f2,{r:.012});
  m.box(w+.4,h,.2,cx,0,z0-.1,o.wall,{r:.03});m.box(.2,h,d+.4,x0-.1,0,cz,hx(o.wall,.95),{r:.03});
  m.box(w,o.wh||.8,.05,cx,.03,z0+.02,o.wall2,{r:.015});m.box(.05,o.wh||.8,d,x0+.02,.03,cz,hx(o.wall2,.95),{r:.015});
  m.box(w+.5,.12,.32,cx,h-.03,z0-.1,o.trim,{r:.04});m.box(.32,.12,d+.5,x0-.1,h-.03,cz,o.trim,{r:.04})}
const windowZ=(m,x,z,w=1.3)=>{m.box(w,1.05,.1,x,1.05,z,W0,{r:.03});m.box(w-.18,.86,.06,x,1.14,z+.035,0x9fd4f0,{r:.02,glow:.35});m.box(.05,.86,.08,x,1.14,z+.04,W0,{r:.01});m.box(w+.16,.08,.24,x,.99,z+.08,W0,{r:.03});for(const s of[-1,1])m.box(.26,1.2,.07,x+s*(w/2+.02),1.0,z+.09,0xf2b8a0,{r:.03})};
const rug=(m,x,z,a,b,c1,c2)=>{m.box(a,.04,b,x,.055,z,c1,{r:.02});m.box(a-.3,.045,b-.3,x,.055,z,c2,{r:.02});m.box(a-.6,.05,b-.6,x,.055,z,c1,{r:.02})};
const sofa=(m,x,z,ry,c,w=2)=>{const T=new Model();T.box(w,.32,.8,0,.08,0,c,{r:.1,k:3});T.box(w,.7,.25,0,.12,-.42,hx(c,.9),{r:.11,k:3});for(const s of[-1,1])T.box(.24,.52,.85,s*w/2,.08,-.02,hx(c,.92),{r:.1,k:3});T.box(.42,.36,.14,-w/2+.42,.4,-.2,0xffd257,{r:.07,k:3,rx:-.25});bake(m,T,x,0,z,ry)};
const board=(m,x,y,z,ry,w=2)=>{const T=new Model();T.box(w,1.1,.06,0,0,0,WD,{r:.02});T.box(w-.12,.98,.04,0,.06,.025,0xfdfdf8,{r:.01});for(let i=0;i<3;i++)T.ring(.09,.012,-w/2+.4+i*.35,.75-i*.2,.06,0x3a7bd5,{rx:H,s:12});for(let i=0;i<3;i++)for(const a of[.8,-.8])T.box(.17,.022,.012,w/2-.4-i*.3,.35+i*.2,.05,0xe0584f,{rz:a,r:.004});T.box(w*.4,.018,.012,0,.5,.05,0x3a3a4a,{rz:.5,r:.004});bake(m,T,x,y,z,ry)};

/* Reloj de pared: la carátula va en el cuarto y las manecillas se dibujan aparte */
const RELOJ={};let relojK='cuarto',horaV=10;const reloj=(m,x,y,z)=>{RELOJ[relojK]=[x,y,z];m.cyl(.27,.07,x,y,z-.02,DK,{rx:H,s:26,b:.02});m.cyl(.225,.02,x,y,z+.045,0xfffdf6,{rx:H,s:26,b:.004});for(let i=0;i<12;i++){const a=i/12*6.283;m.ball(i%3?.011:.02,i%3?.011:.02,.008,x+Math.sin(a)*.185,y+Math.cos(a)*.185,z+.068,i%3?0x8a88a0:0xe0584f,{s:6})}};
const MANH=[[.12,.03,DK],[.175,.02,0xe0584f]].map(([l,w,c])=>mk(m=>m.box(w,l,.01,0,-.015,0,c,{r:.004})));
const manecillas=()=>{const p=RELOJ[at];if(p)MANH.forEach((q,i)=>draw(q,p[0],p[1],p[2]+.075+i*.008,{rz:-(i?horaV%1:horaV%12/12)*6.2832}))};
const SCN={};let sceneKey='';
const DEF={cuarto:{c:[0,.9,.3],f:[-.75,.95,-.1],w:5.75,h:5,m:1.24},casa:{c:[4.5,.8,-.5],f:[.6,.8,-2],w:14.6,h:11,m:1.5},mio:{c:[-5.5,.9,-4.7],f:[-5.7,1,-5],w:4.5,h:4.5,m:1.22},arena:{c:[.4,1.1,.4],f:[-.4,.8,-.4],w:6.4,h:5.3,m:1.25},parque:{c:[.3,.7,.3],f:[.2,.7,.2],w:4.3,h:3.7,m:1.4},gimnasio:{c:[-.1,.85,0],f:[.1,.9,.35],w:4.4,h:3.7,m:1.5}};
/* Centro del cuarto gamer dentro de la casa, medidas de la tele y de la pecera */
const TELEW=[0,.85,1.45,2.05],PECW=[0,.7,1.1,1.6];
/* Pecera de tu casa: dónde está y cuánta agua tiene. La 4 es un mueble enorme y la 5 va empotrada en la pared, sobre la cama */
const pecG=l=>l>4?{x:2.82,z:-3.04,w:2.9,y:1.36,H:.98,n:14}:l>3?{x:1.75,z:1.6,w:2.1,y:.62,H:.82,n:11}:{x:PEX,z:PEZ_,w:PECW[l],y:.62,H:.5,n:l*2+1};
/* Pecera del equipo: divide la sala de juego de la de estar y termina siendo una pared de agua */
const pecE=()=>S.K?S.K.house.pec||0:S.C?club().sede.pec:0,PEW=[0,1.1,1.7,2.3],PEH=[0,.5,.8,1.25],salaJ=()=>(S.K?S.K.house.pc:S.C?club().sede.jue:0)>0;
/* Tus cosas son las mismas en tu departamento y en tu cuarto de la gaming house: solo cambia dónde quedan */
const LUGAR={
 cuarto:{g:[-1.6,-1.35],x0:-4.2,cama:[3.45,-2.05],sala:[-1.15,2.75],mesa:[-2.55,2.75],asis:.25,pec:[1.7,1.55],masc:[3.75,3.6],plato:[2.95,3.85],arbol:[4.05,2.7],maq:[3.95,1.1,-.5],guit:[1.9,-.25],pl:[[4,-.55,1.05],[-3.85,4,.8]],cua:3.95,rob:[-.6,1.1,1.2,.45],pas:[[2.7,2.9],[.6,3.5],[3.7,3.5],[.2,1],[-.3,3.9],[2.6,.3]],banca:[2.6,2.75]},
 casa:{g:[-6.25,-6.06],x0:-8,cama:[-3.85,-6.75],sala:[-4.95,-3.3],mesa:[-6.35,-3.3],asis:.25,pec:[-3.7,-2.3],masc:[-3.6,-3.35],plato:[-3.95,-3.95],arbol:[-3.35,-4.1],maq:[-3.42,-4.95,-1.2],guit:[-7.65,-7.6],pl:[[-7.7,-5.35,.6],[-4.8,-7.65,.7]],cua:-5.55,rob:[-5.3,-4.82,.9,.08],pas:[[-4.1,-3.5],[-5.7,-4.7],[-4.15,-4.6],[-5.75,-3.3],[-4.1,-2.9],[-6.9,-4.75]],banca:[-4.1,-3.1],tw:[0,.85,1.35,1.7],pw:[0,.7,.95,1.15]}};
let U=LUGAR.cuarto,GX=-1.6,GZ=-1.35,PEX=1.7,PEZ_=1.55,SEAT={x:GX,z:GZ},CAMA={x:3.45,z:-1.95},SITIO={};
function ubica(k){U=LUGAR[k]||U;[GX,GZ]=U.g;[PEX,PEZ_]=U.pec;SEAT={x:GX,z:GZ};CAMA={x:U.cama[0],z:U.cama[1]+.1,ry:0};TOMA.cam.c=[GX+.02,1.2,GZ+.2];
  /* Dónde queda cada cosa: sirve para tocarla, para acercarse en la tienda y para celebrar la compra */
  SITIO={luces:[GX-1.2,1.75,GZ-1.9],sala:[U.sala[0]-.05,.6,U.sala[1]],tele:[U.x0+.3,1,U.sala[1]],asis:[U.mesa[0],.6,U.mesa[1]-U.asis],pecera:(p=>[p.x,p.y+p.H*.5,p.z])(pecG(S?hogar().pecera:0)),masc:[U.masc[0],.4,U.masc[1]],deco:[U.pl[0][0],.8,U.pl[0][1]],pc:[GX-1,.9,GZ+.6],mon:[GX,1,GZ+.8],per:[GX+.2,.8,GZ+.4],silla:[GX,.7,GZ-.2],cam:[GX,1.4,GZ+.7],mic:[GX+.5,.95,GZ+.5],cama:[U.cama[0],.6,U.cama[1]],arbol:ARBOL[k]&&[ARBOL[k][0],1,ARBOL[k][1]]}}
const HUES=[0,0xff5fa8,0x5fd0c5,0x8f7bf0,0x6fd06a,0xffb23e],ledC=()=>S&&HUES[hogar().hue]||(S&&S.C?S.C.c:[0xff6f8d,0x8f7bf0,0x5fd0c5,0xff5fa8,0x3fc8ff,0xffa63e][S?S.gear.pc:0]);
/* Tomas con perspectiva: hacia dónde queda la cámara, a qué apunta, media anchura y altura visibles, y distancia */
const TOMA={cam:{b:[.06,.22,1],c:[0,1.2,0],w:.86,h:1.02,d:2.9},equipo:{b:[.62,.8,1.15],c:[-7,.9,3.75],w:2.5,h:2.1,d:9.5},sala:{b:[1,.5,1],c:[-1.05,.95,2.3],w:1.5,h:1.4,d:7}};
let toma='',tk=0,VB=CB,PK=0;
/* Paneles de luz de escritorio y cámara web: crecen con cada nivel hasta un equipo de estudio */
const panelLuz=(G,x,y,z,ry,w,h,suelo)=>{const T=new Model();T.cyl(.09,.025,0,suelo-y,-.03,DK,{s:18});T.cyl(.016,y-suelo+.05,0,suelo-y,-.03,0xc8d2da,{s:10,b:.004});T.box(w+.05,h+.05,.05,0,0,0,DK,{r:.024,k:5});T.box(w,h,.014,0,.025,.026,0xfff1d2,{r:.007,glow:1.7});T.cyl(.028,.05,0,h*.5,-.075,DK,{rx:H,s:12});bake(G,T,x,y,z,ry)};
function luces2(G,l,c){if(!l)return;const w=[0,.3,.4,.5,.6,.68][l],h=[0,.3,.46,.68,.78,.88][l],y=[0,1.42,1.5,1.56,1.56,1.56][l],s=l>2?.06:.7;panelLuz(G,-.98,y,.12,.4,w,h,s);panelLuz(G,1,y,.12,-.08,w,h,s);
  /* nivel 4: reflectores con pantalla de tela; nivel 5: arco de luces, letrero y cámara de tele */
  if(l>3)for(const q of[-1,1]){const T=new Model();T.box(w+.16,h+.16,.06,0,-.05,-.05,0x24222f,{r:.03,k:3});T.box(w+.18,.03,.03,0,h+.1,.02,c,{glow:1.2,r:.008});bake(G,T,q<0?-.98:1,y,.12,q<0?.4:-.08)}
  if(l>4){const z=-1.32;for(const q of[-1,1]){G.box(.09,2.5,.09,q*1.5,.06,z,0x55536b,{r:.015});G.cyl(.2,.04,q*1.5,.05,z,DK,{s:20})}G.box(3.15,.1,.1,0,2.5,z,0x55536b,{r:.015});G.box(3.1,.025,.03,0,2.47,z+.05,c,{glow:1.5,r:.006});
   for(const x of[-1.1,-.55,.75,1.25]){const T=new Model();T.cyl(.085,.2,0,-.1,0,DK,{s:16,b:.02});T.cyl(.075,.02,0,-.115,0,0xfff1d2,{s:16,glow:2});T.box(.03,.14,.2,0,.02,0,0x55536b,{r:.01});bake(G,T,x,2.38,z-.02,0)}
   enVivo(G,.02,2.47,z+.06);{const T=new Model();for(let i=0;i<3;i++)T.box(.035,1.1,.035,Math.sin(i*2.09)*.2,0,Math.cos(i*2.09)*.2,0xc8d2da,{r:.01,rz:-Math.sin(i*2.09)*.22,rx:Math.cos(i*2.09)*-.22});T.box(.2,.2,.42,0,1.08,0,DK,{r:.04});T.cyl(.075,.16,0,1.18,-.2,0x3a3a48,{rx:-H,s:18});T.ball(.06,.06,.02,0,1.18,-.37,0x8fd0ff,{glow:.6});T.box(.04,.1,.16,.13,1.22,.08,0x7fd6ff,{r:.01,glow:.8});T.ball(.018,.018,.012,.06,1.3,-.2,0xff5a5a,{glow:1.9});bake(G,T,1.3,.06,2.05,-.55)}}}
/* Letrero EN VIVO armado con barras de luz */
function enVivo(G,x,y,z){const T=new Model(),b=(X,Y,w,h,r=0)=>T.box(w,h,.016,X,Y,.04,0xfff3f0,{r:.004,rz:r,glow:1.6});T.box(1,.27,.06,0,0,0,0xd3222f,{r:.05,k:3});T.box(1.04,.02,.02,0,-.03,0,0xff8a8a,{glow:1.4,r:.005});T.ball(.042,.042,.02,-.39,.135,.035,W0,{glow:1.8,s:14});
  const V=X=>{b(X-.03,.07,.022,.13,.2);b(X+.03,.07,.022,.13,-.2)},I=X=>b(X,.07,.024,.13);V(-.22);I(-.1);V(.02);for(const q of[-1,1]){b(.18+q*.045,.075,.022,.12);b(.18,q>0?.18:.07,.07,.022)}bake(G,T,x,y,z,0)}
/* Micrófono: de uno de escritorio a uno de radio con aro de luz */
function micro(G,l,c){if(!l){G.cyl(.05,.02,.6,.7,.46,DK,{s:14});G.cyl(.009,.15,.6,.72,.46,0xc8d2da,{s:8,b:.002});G.ball(.03,.036,.03,.6,.89,.46,0x77718a,{s:10});return}
  const q=[0,1,1.18,1.32,1.45][l];G.cyl(.05,.03,.95,.7,.72,DK,{s:12});G.cyl(.014*q,.3,.95,.72,.72,DK,{s:8,b:.004});G.box(.5,.024*q,.024*q,.73,.93,.62,l>2?0xc8d2da:DK,{ry:.42,rz:.18,r:.01});G.cyl(.052*q,.15*q,.46,.83,.52,l>3?0xe2b04a:DK,{s:14,b:.02});G.ball(.056*q,.05*q,.056*q,.46,.83+.15*q,.52,0x8a88a0,{s:12});G.ring(.054*q,.008*q,.46,.92,.52,c,{glow:1.2});
  if(l>1){G.ring(.085,.008,.46,.9,.4,DK,{rx:H,s:20});G.cyl(.08,.006,.46,.9,.4,0x4a4860,{rx:H,s:20,b:.001});G.box(.008,.1,.012,.52,.84,.44,DK,{r:.002})}if(l>2)for(const y of[.85,.99])G.ring(.085*q,.007,.46,y,.52,0xc8d2da,{s:18});if(l>3)G.ring(.105*q,.013,.46,.92,.52,c,{glow:1.9,s:24})}
/* Torre grande en el piso, con costado de vidrio y ventiladores de colores */
function torre(G,x,l,c){const h=l>4?1.02:l>3?.84:.62,K=[c,0x5fd0c5,0x8f7bf0];G.box(.34,h,.6,x,.06,.56,0x24222f,{r:.035,k:3});G.box(.27,h-.12,.02,x,.12,.865,0x15141d,{r:.01});for(let i=0;i<(l>4?4:3);i++){const y=.2+i*(h-.2)/(l>4?3.9:3.1);G.ring(.085,.016,x,y+.03,.88,K[i%3],{rx:H,glow:1.7,s:20});for(let j=0;j<4;j++)G.box(.016,.07,.008,x+Math.cos(j*1.57+i)*.035,y-.005+Math.sin(j*1.57+i)*.035,.878,K[i%3],{rz:j*1.57+i,glow:.7,r:.002})}
  G.box(.02,h-.14,.46,x+.165,.13,.56,hx(c,.6),{r:.008,glow:.6});G.box(.35,.02,.61,x,h+.04,.56,c,{glow:1.5,r:.006});if(l>3)for(const q of[-.16,.16])G.ring(.1,.014,x,h+.075,.56+q,K[q>0?1:2],{glow:1.6,s:20});
  if(l>4){G.tubo([[0,0,0],[0,.28,0],[0,.28,.3],[0,.55,.3],[0,.55,.02]],.016,x+.19,.25,.4,0x46e0ff);G.cyl(.05,.3,x+.2,.3,.72,0x46e0ff,{s:14,glow:1.1,b:.015});G.ring(.053,.008,x+.2,.45,.72,W0,{s:16})}}
/* La cámara va aparte porque en la toma del directo tú la estás viendo desde ahí */
function camara3(m,l,y,c){if(!l)return;const T=new Model();
  if(l<3){const s=l>1?1.25:1;T.box(.26*s,.1*s,.1*s,0,.03,0,DK,{r:.045*s,k:5});T.cyl(.045*s,.04,0,.08*s,-.04*s,0x4a5a78,{rx:-H,s:20});T.ball(.026*s,.026*s,.014,0,.08*s,-.085*s,0x8fd0ff,{glow:.5});T.ball(.012,.012,.008,.09*s,.08*s,-.055*s,0xff5a5a,{glow:1.6});T.box(.09,.05,.08,0,-.01,.01,DK,{r:.015});if(l>1)T.box(.2,.012,.02,0,.155,0,c,{r:.004,glow:1.3})}
  else{T.cyl(.018,.2,0,-.12,.02,0xc8d2da,{s:10,b:.004});T.box(.36,.24,.17,0,.06,0,DK,{r:.05,k:5});T.box(.15,.07,.12,0,.28,0,DK,{r:.025});T.cyl(.105,.2,0,.18,-.08,0x3a3a48,{rx:-H,s:26});T.cyl(.112,.035,0,.18,-.2,c,{rx:-H,s:26,glow:.5});T.ball(.082,.082,.03,0,.18,-.28,0x8fd0ff,{glow:.5});T.box(.26,.16,.012,0,.1,.088,0x7fd6ff,{r:.005,glow:.9});T.ball(.02,.02,.012,.14,.27,.09,0xff5a5a,{glow:1.8});T.cyl(.03,.26,-.13,.34,.1,0x55536b,{rx:-H,s:14})}
  bake(m,T,0,y,.93,0)}
/* Tu cuarto gamer: el mismo en tu departamento y en la gaming house */
function gamer(m,g,h,c,C,X){const lz=h.luces>0,pared=lz?0x4a3f78:0xbfae97,en=X!=null;
  const G=new Model();if(!en){G.box(5.3,2.72,.05,-.02,.05,-1.93,pared,{r:.01});G.box(.05,2.72,3.8,-2.56,.05,-.03,hx(pared,.85),{r:.01});G.box(5.3,.9,.05,-.02,.05,-1.89,hx(pared,.72),{r:.02});if(lz)G.box(5.25,.035,3.7,0,.055,-.08,0x3a3258,{r:.01});G.box(.1,.75,1.9,2.66,.05,-1,W0,{r:.03});
  const z=-1.86;if(lz)G.box(5,.045,.05,0,2.62,z,c,{glow:1.5,r:.01});if(lz)G.box(5,.03,.05,0,.96,z,0x5fd0c5,{glow:1.1,r:.01});if(h.luces>1){G.box(.05,.04,3.6,-2.5,2.62,-.08,c,{glow:1.5,r:.01});G.box(5.2,.03,.05,0,.075,1.74,c,{glow:1.5,r:.01})}
  /* nivel 4: triángulos de luz en la pared izquierda; nivel 5: ecualizador de barras */
  if(h.luces>3)[[-1.35,1.5,0],[-1.05,1.72,1],[-.75,1.5,2],[-.45,1.72,0],[-.15,1.5,1],[-1.05,1.28,2],[-.45,1.28,1]].forEach(([q,y,k],i)=>G.cyl(.2,.04,-2.53,y+.2,q,[c,0x8f7bf0,0x5fd0c5][k],{s:3,rz:-H,rx:i%2?0:Math.PI,b:.012,glow:1}));
  if(h.luces>4)for(let i=0;i<15;i++)G.box(.05,.2+Math.abs(Math.sin(i*1.9))*.62,.11,-2.51,.14,-1.7+i*.24,[c,0x8f7bf0,0x5fd0c5][i%3],{r:.02,glow:1.5});
  [[-1.500,2.2,0],[-1.240,1.75,1],[-1.020,2.2,1],[-1.500,1.3,2],[-.76,1.75,0],[-1.98,2.2,2],[-1.98,1.3,0],[-1.74,1.75,1],[-2.22,1.75,1]].slice(0,[0,4,7,9,9,9][h.luces]).forEach(([x,y,k])=>G.cyl(.27,.04,x,y,z-.04,[c,0x8f7bf0,0x5fd0c5][k],{s:6,rx:H,b:.02,glow:[.75,.6,.5][k]}));
  if(C)escudo3(G,C.n,C.c,C.ek,.02,2.12,z,0,.86,.5);else if(!lz){poster(G,-.75,1.5,z,.0,0x8fa6b8,0xf0c36a,1);poster(G,.35,1.42,z,.03,0xc98d6b,W0,2)}else{G.ring(.36,.022,.02,2.08,z+.02,0xff8fb8,{rx:H,glow:1.5,s:26});G.box(.3,.03,.03,.02,2.06,z+.02,0xffe08a,{glow:1.5});G.box(.03,.3,.03,-.05,1.93,z+.02,0xffe08a,{glow:1.5});for(const q of[[.12,2.14],[.2,2.04]])G.ball(.035,.035,.02,q[0],q[1],z+.02,0x8ee6ff,{glow:1.5,s:10})}
  shelf(G,1.42,-1.75,0,1.42);G.box(1.4,.07,.32,1.42,1.98,-1.75,WD);for(let i=0;i<4;i++)G.box(.09,.24+(i%2)*.06,.2,.9+i*.11,2.05,-1.75,[0xf0708a,0x5fd0c5,0xffc93c,0x8f7bf0][i],{r:.01});if(h.deco)plant(G,1.85,-1.75,.55,2.05);
  }else{/* en la gaming house los cinco cuartos miden lo mismo: 5 de ancho y 6.2 de fondo; el escritorio va a la izquierda y la cama a la derecha */
   const o=.75;G.box(4.92,2.72,.05,o,.05,-1.93,pared,{r:.01});G.box(4.92,.9,.05,o,.05,-1.89,hx(pared,.72),{r:.02});if(lz)G.box(4.92,.035,6.1,o,.055,1.16,0x3a3258,{r:.01});
   const z=-1.86;if(lz)G.box(4.8,.045,.05,o,2.62,z,c,{glow:1.5,r:.01});if(lz)G.box(4.8,.03,.05,o,.96,z,0x5fd0c5,{glow:1.1,r:.01});if(h.luces>1)G.box(4.8,.03,.05,o,.075,4.16,c,{glow:1.5,r:.01});if(h.luces>3)for(let i=0;i<9;i++)G.box(.09,.14+Math.abs(Math.sin(i*1.9))*.5,.05,1.95+i*.14,1.02,z,[c,0x8f7bf0,0x5fd0c5][i%3],{r:.02,glow:1.4});
   [[-1.4,2.2,0],[-1.14,1.75,1],[-.88,2.2,1],[-1.4,1.3,2],[-.62,1.75,0],[-.88,1.3,2]].slice(0,[0,3,5,6,6,6][h.luces]).forEach(([x,y,k])=>G.cyl(.27,.04,x,y,z-.02,[c,0x8f7bf0,0x5fd0c5][k],{s:6,rx:H,b:.02,glow:[.75,.6,.5][k]}));
   if(C)escudo3(G,C.n,C.c,C.ek,.02,2.12,z,0,.86,.5);shelf(G,1.42,-1.75,0,1.42);G.box(1.4,.07,.32,1.42,1.98,-1.75,WD);for(let i=0;i<4;i++)G.box(.09,.24+(i%2)*.06,.2,.9+i*.11,2.05,-1.75,[0xf0708a,0x5fd0c5,0xffc93c,0x8f7bf0][i],{r:.01});if(h.deco)plant(G,1.85,-1.75,.55,2.05);if(lz)poster(G,2.65,1.5,-1.88,0,c,W0,1)}
  chair(G,0,.06,0,0,g.silla,c);
  const ew=en?2.06:2.5,ex=en?0:.05,tx=en?-.82:-1.02;G.box(ew,.07,.92,ex,.63,.66,g.pc>1?0x3b3458:WD,{r:.03});G.box(ew-.04,.025,.02,ex,.65,1.125,c,{glow:1.2,r:.008});G.box(ew-.1,.58,.04,ex,.05,1.05,g.pc>1?0x2f2949:WD2,{r:.02});G.box(.62,.012,.34,-.3,.70,.44,hx(c,.45),{r:.005});G.box(.5,.035,.2,.2,.7,.43,g.per?DK:0xe9e0d2,{r:.015});
  for(let r=0;r<4;r++)for(let i=0;i<11;i++)G.box(.036,.02,.036,-.01+i*.042,.731,.365+r*.043,g.per?DK:0xffffff,{r:.007});if(g.per>1)G.box(.48,.012,.18,.2,.729,.43,c,{r:.004,glow:1.1});if(g.per>2)for(const q of[-1,1])G.box(.62,.014,.012,-.3,.702,.44+q*.17,c,{r:.003,glow:1.5});if(g.per>3){G.box(1.5,.01,.44,-.05,.7,.44,0x211f2c,{r:.004});for(const q of[-1,1])G.box(1.5,.016,.014,-.05,.7,.44+q*.225,[0x5fd0c5,c][(q+1)/2],{r:.004,glow:1.7});for(let r=0;r<4;r++)for(let i=0;i<11;i++)G.box(.03,.008,.03,-.01+i*.042,.75,.365+r*.043,[c,0xff8fb8,0xffd257,0x5fd0c5,0x8f7bf0][(i+r)%5],{r:.003,glow:1.1})}
  micro(G,g.mic??1,c);if(g.pc>3)G.box(ew-.3,.02,.05,ex,.1,1.02,c,{glow:1.8,r:.006});
  if(g.pc>3||g.mon>3)torre(G,en?-1.3:-1.44,g.pc,c);else{G.box(.26,.5,.4,tx,.7,.62,g.pc>1?DK:0x6b6584,{r:.03});for(let i=0;i<(g.pc>0?3:1);i++)G.ring(.066,.013,tx,.79+i*.155,.83,[c,0x5fd0c5,0x8f7bf0][i],{rx:H,glow:1.4,s:16})}if(!en)G.cyl(.055,.12,-.72,.7,.86,W0,{s:12,b:.01});
  if(!en&&h.pet!='gato'&&h.masc<3){G.ball(.06,.06,.055,.74,.75,.92,0xffc93c,{s:10});G.ball(.07,.07,.065,.74,.85,.92,0xffd98a,{s:10});for(const s of[-1,1]){G.cone(.024,.06,.74+s*.04,.9,.92,0xffd98a,{s:6});G.ball(.009,.012,.006,.74+s*.026,.862,.983,DK,{s:6})}}
  luces2(G,g.cam,c);bake(m,G,en?X:GX,0,GZ,0)}
/* En la gaming house tu cuarto es como el de los demás: tele, escritorio pequeño con tu setup y la cama con su decoración. De tu casa solo viajan el setup y las mascotas */
const nivCuarto=()=>S.K?S.K.house.dor:club().sede.sala,luzE=()=>S.K?Math.max(S.K.house.pc,S.K.house.est):club().sede.luz;
const hogarV=()=>at=='casa'?{...VACIA,luces:luzE(),tele:1+Math.min(2,nivCuarto()),masc:hogar().masc,pet:hogar().pet,hue:hogar().hue}:hogar();
/* La sala de la casa ya sirve para ver repeticiones juntos; si no, cada quien las ve en su cuarto */
const salaE=()=>S.K?S.K.house.tac&&S.K.house.sala:club().sede.tele&&club().sede.sala;
/* i: 0 a 3 los compañeros, 4 tú. dor: nivel del cuarto */
function cuartoE(m,x,i,dor,lz,k,mio){const z=-3.3,tv=LUGAR.casa.tw[1+Math.min(2,dor)],y=dor>1?.72:.5,B=x+2.4;
  /* tele */
  m.box(.46,.4,1.1+tv*.5,x-1.41,.05,z,dor?DK:WD,{r:.03});m.box(.07,tv*.56+.1,tv+.1,x-1.51,y,z,DK,{r:.02});if(!mio)m.box(.02,tv*.56,tv,x-1.465,y+.05,z,[0x7fd6ff,0xffb35c,0x5fd0a5,0xc7a4ff][i],{r:.008,glow:.6});
  m.box(.2,.06,.3,x-1.33,.45,z+.42,0x55536b,{r:.02});if(dor)for(const q of[-1,1])m.box(.2,.62,.2,x-1.4,.06,z+q*(.85+tv*.3),DK,{r:.03});
  /* cama, buró y lámpara */
  bed(m,B,-6.75,mio?S.gear.cama:dor,k);m.ball(.2,.14,.11,B-.24,.62,-7.2,hx(k,1.2),{rx:-.3});m.ball(.17,.12,.1,B+.26,.6,-7.12,0xffd257,{rx:-.3});
  m.box(.46,.46,.44,x+1.42,.05,-7.58,WD,{r:.04});lamp(m,x+1.42,-7.58,.51,.42);
  /* pared de la cama: tira de foquitos, banderín y fotos */
  for(let j=0;j<10;j++){const u=j/9,q=u*2-1;m.ball(.035,.042,.035,x+1.5+u*1.65,2.2+q*q*.26,-7.86,[0xffe08a,0xffb0c8,0x9be8df][j%3],{s:8,glow:1.5})}
  if(!lz)poster(m,B+.25,1.32,-7.9,.03,k,0xffe3b0,i%2+1);for(const[a,b,q]of[[-.62,1.62,0],[-.42,1.36,1],[-.76,1.3,2]])m.box(.16,.19,.015,B+a,b,-7.88,[0xfff6e6,0xffe1ea,0xe3f1ff][q],{rz:(q-1)*.1,r:.005});
  /* tapetes */
  rug(m,B-.05,-5.15,1.5,.8,hx(k,.85),0xfff0dc);if(dor)rug(m,x+.45,-3.35,2.3,1.7,hx(k,.8),0xfff0dc);if(dor)m.ball(.4,.17,.4,x+.6,.2,-3.3,hx(k,1.1));if(dor>1)plant(m,x+2.9,-2.35,.85);if(dor>2)plant(m,x-1.35,-5.1,.6);
  /* lo que le gusta a cada quien, junto a la cama */
  const a=x+2.85,b=-4.25;
  if(i==0){m.box(.4,.4,1.2,x+2.95,.06,-4.1,WD,{r:.04});for(let j=0;j<9;j++)m.box(.24,.24+(j%3)*.04,.09,x+2.95,.46,-4.55+j*.11,[0xe0584f,0x4a86d8,0xf2b632,0x5fae62,0x8a78d6][j%5],{r:.01})}
  if(i==1){m.ball(.3,.27,.24,a,.32,b,0xc98a5f);m.ball(.22,.21,.2,a,.72,b+.03,0xc98a5f);for(const s of[-1,1]){m.ball(.08,.08,.05,a+s*.16,.9,b+.03,0xc98a5f);m.ball(.02,.025,.015,a+s*.08,.76,b+.22,DK)}m.ball(.09,.07,.05,a,.67,b+.21,0xf0dcc0)}
  if(i==2){m.ball(.24,.24,.24,a-.05,.3,b,0xf2843c);m.tubo(Array.from({length:24},(_,j)=>[0,Math.sin(j/23*6.283)*.243,Math.cos(j/23*6.283)*.243]),.007,a-.05,.3,b,DK);m.box(.08,1.5,.08,x+3.05,.05,b-.55,0x55536b);m.box(.06,.6,.8,x+3,1.4,b-.55,W0,{r:.02});m.ring(.2,.018,x+2.78,1.5,b-.55,0xe0584f)}
  if(i==3){m.ball(.24,.28,.07,a,.4,b,0x3f8f7a,{rx:-.2});m.ball(.18,.19,.07,a,.72,b-.06,0x3f8f7a,{rx:-.2});m.box(.06,.74,.05,a,.8,b-.15,WD2,{rx:-.2,r:.01});m.box(.55,.6,.32,a,.05,b+.75,DK,{r:.05});m.cyl(.19,.03,a,.34,b+.92,0x55536b,{rx:H,s:24})}
  if(i==4){const T=new Model();T.box(.66,1.4,.56,0,0,0,0x5a3fb0,{r:.05});T.box(.56,.4,.04,0,.82,.28,0x7fd6ff,{r:.01,glow:.9});T.box(.66,.18,.28,0,.58,.34,DK,{r:.04,rx:.2});T.cyl(.015,.12,-.14,.76,.38,W0,{s:6,b:.003});T.ball(.035,.035,.035,-.14,.89,.38,0xff5f5f,{s:8,glow:.6});T.box(.6,.16,.05,0,1.23,.28,k,{r:.02,glow:1.1});bake(m,T,x+2.88,.05,-4.2,-H)}}
/* Sala por desbloquear: piso de obra con cinta, cajas, escalera y pintura */
function obra(m,x,z,w,d){m.box(w,.025,d,x,.055,z,0xb7b0bd,{r:.008});const a=(n,f)=>{for(let i=0;i<n;i++)f((i+.5)/n-.5,i%2)};for(const q of[-1,1]){a(Math.round(w*2.4),(u,k)=>m.box(w/Math.round(w*2.4),.012,.11,x+u*w,.08,z+q*(d/2-.06),k?0xffca3a:DK,{r:.003}));a(Math.round(d*2.4),(u,k)=>m.box(.11,.012,d/Math.round(d*2.4),x+q*(w/2-.06),.08,z+u*d,k?0xffca3a:DK,{r:.003}))}
  const A=x-w/2+.5,B=z-d/2+.5,C=x+w/2-.45,D=z+d/2-.45;m.box(.6,.45,.55,A,.06,B,0xd9a066,{ry:.25,r:.02});m.box(.42,.34,.42,A+.03,.51,B,0xe0b07a,{ry:-.3,r:.02});m.cyl(.13,.2,C,.06,D,0xe9edf2,{s:16,b:.02});m.cyl(.115,.01,C,.255,D,0x5fa8e0,{s:16,b:.002});m.cyl(.13,.2,C-.34,.06,D+.06,0xe9edf2,{s:16,b:.02});m.cyl(.115,.01,C-.34,.255,D+.06,0xf0708a,{s:16,b:.002});
  for(const[p,q]of[[C,B],[A,D]]){m.cone(.14,.38,p,.09,q,0xf2713c,{s:14});m.box(.32,.03,.32,p,.06,q,0xf2713c,{r:.01});m.cyl(.085,.06,p,.2,q,W0,{s:14,t:.07})}}
/* Sala, tele, pecera, mascota y decoración; en es 1 dentro de la gaming house */
function muebles(m,h,c,en){
  const sc=[0x8f9bb8,0x5a8fd8,0x5a8fd8,0x6a5fc0][h.sala];if(h.sala){rug(m,U.mesa[0],U.mesa[1],1.9,2.4,hx(sc,.8),0xfff0dc);sofa(m,U.sala[0],U.sala[1],-H,sc,en?[1,1.5,1.8,2][h.sala]:[1,1.6,2.1,2.3][h.sala]);m.box(.6,.34,.9,U.mesa[0],.06,U.mesa[1],WD,{r:.05});if(h.sala>1){m.cyl(.09,.05,U.mesa[0],.4,U.mesa[1]+.25,W0,{s:12});if(!en)plant(m,-.95,4,.7)}if(h.sala>2&&!en){sofa(m,-2.55,4,Math.PI,sc,1.3);m.cyl(.3,.32,-2.6,.06,1.35,0xffc93c,{s:18})}}else{m.ball(.42,.16,.42,U.sala[0]-.55,.18,U.sala[1]+.05,0xe58a5a);m.box(.5,.07,.5,U.mesa[0]+.05,.06,U.mesa[1]+.55,0xe9d3ae,{ry:.3,r:.02});m.box(.48,.07,.48,U.mesa[0]+.07,.13,U.mesa[1]+.57,0xd9b98a,{ry:.1,r:.02})}
  /* tele: la imagen se dibuja aparte para que cambie de canal */
  if(h.tele){const w=(U.tw||TELEW)[h.tele],x0=U.x0,z=U.sala[1];m.box(.46,.4,1.1+w*.5,x0+.34,.05,z,h.tele>1?DK:WD,{r:.03});m.box(.07,w*.56+.1,w+.1,x0+.24,h.tele>2?.72:.5,z,DK,{r:.02});if(h.tele>1)m.box(.12,.08,w*.7,x0+.46,.46,z,0x55536b,{r:.03});if(h.tele>2)for(const q of[-1,1]){m.box(.04,1.25,.05,x0+.1,.72,z+q*1.2,c,{glow:1.5,r:.01});m.box(.24,.9,.24,x0+.32,.06,z+q*1.32,DK,{r:.03})}}else{m.box(.6,.45,.6,U.x0+.6,.05,U.sala[1]-.35,0xd9a066,{ry:.3,r:.02});m.box(.45,.35,.45,U.x0+.6,.5,U.sala[1]-.33,0xd9b98a,{ry:.7,r:.02})}
  /* asistente de voz */
  if(h.asis){const y=h.sala?.4:.06;const x=U.mesa[0],z=U.mesa[1]-U.asis;m.cyl(.085,.15,x,y,z,0x4a4860,{s:16,b:.03});m.ring(.07,.012,x,y+.155,z,c,{glow:1.8,s:16});if(h.asis>1&&!en){m.box(.04,.24,.36,2.4,.55,-2.78,DK,{ry:-1.2,r:.02});m.box(.02,.2,.32,2.42,.57,-2.76,0x9fd4ff,{ry:-1.2,r:.01,glow:.8})}}
  /* pecera */
  if(h.pecera>3){const p=pecG(h.pecera);if(h.pecera<5)m.box(p.w+.12,.56,.56,p.x,.05,p.z,W0,{r:.04});else{m.box(p.w+.3,p.H+.36,.1,p.x,p.y-.14,-3.27,0x3a3550,{r:.03});for(const q of[-.1,p.H+.15])m.box(p.w+.26,.03,.04,p.x,p.y+q,-3.2,c,{glow:1.4,r:.01})}bake(m,acuario(p.w,p.H,h.pecera<5?.46:.3),p.x,p.y-.06,p.z,0)}
  else if(h.pecera){const w=(U.pw||PECW)[h.pecera];m.box(w+.1,.5,.5,PEX,.05,PEZ_,h.pecera>1?W0:WD,{r:.03});m.box(w,.06,.42,PEX,.55,PEZ_,DK,{r:.01});m.box(w-.04,.05,.38,PEX,.6,PEZ_,0xf2dca4,{r:.01});m.box(w-.02,.52,.03,PEX,.6,PEZ_-.19,0x4fb0e6,{r:.005,glow:.55});for(const q of[-1,1])for(const e of[-1,1])m.box(.025,.55,.025,PEX+q*(w/2-.015),.58,PEZ_+e*.19,DK,{r:.004});m.box(w,.05,.12,PEX,1.13,PEZ_-.13,DK,{r:.01});m.box(w-.1,.02,.08,PEX,1.115,PEZ_-.12,0xcff2ff,{glow:1.6,r:.004});for(let i=0;i<2+h.pecera*2;i++)m.ball(.025,.1+(i%3)*.04,.025,PEX-w/2+.12+i*(w-.24)/(1+h.pecera*2),.7+(i%3)*.04,PEZ_-.08,[0x5fae62,0x7cc173,0xf0708a][i%3],{s:8});if(h.pecera>1){m.box(.14,.16,.12,PEX+w*.2,.64,PEZ_,0xc9b8a0,{r:.03});m.cone(.09,.1,PEX+w*.2,.8,PEZ_,0xe0584f,{s:6})}}
  /* mascota */
  if(h.masc){const[x,z]=U.masc;m.cyl(.36,.1,x,.06,z,0x8a78d6,{s:20});m.cyl(.27,.06,x,.12,z,0xfff0dc,{s:20});if(h.masc>1){for(const q of[0,1])m.cyl(.1,.06,U.plato[0]+q*.26,.06,U.plato[1],q?0x4a86d8:0xe0584f,{s:14});m.ball(.08,.08,.08,U.plato[0]-.35,.14,U.plato[1]-.4,0xf0c04e,{s:10})}if(h.masc>2){const[a,b]=U.arbol;m.cyl(.06,1.1,a,.06,b,0xd9b98a,{s:10});m.box(.5,.07,.5,a,.06,b,0x8a78d6,{r:.03});m.box(.5,.07,.5,a,1.12,b,0x8a78d6,{r:.03})}}
  /* decoración */
  if(h.deco){for(const[x,z,q]of U.pl)plant(m,x,z,q)}if(h.deco>1){const[x,z]=U.guit;m.ball(.2,.24,.06,x,.36,z+.05,0xc4503c,{rx:-.2});m.ball(.15,.16,.06,x,.62,z,0xc4503c,{rx:-.2});m.box(.05,.62,.04,x,.7,z-.08,WD2,{rx:-.2,r:.01});poster(m,U.x0+.07,1.3,U.cua,H,0x3f8f7a,0xffd257,2)}
  if(h.deco>2){const T=new Model();T.box(.7,1.5,.6,0,0,0,0x5a3fb0,{r:.04});T.box(.6,.42,.04,0,.88,.3,0x7fd6ff,{r:.01,glow:.9});T.box(.7,.2,.3,0,.62,.36,DK,{r:.03,rx:.2});T.cyl(.015,.12,-.15,.82,.4,W0,{s:6,b:.003});T.ball(.035,.035,.035,-.15,.95,.4,0xff5f5f,{s:8,glow:.6});T.box(.66,.18,.06,0,1.36,.29,c,{r:.02,glow:1.2});bake(m,T,U.maq[0],.05,U.maq[1],U.maq[2])}}
const NADA={pc:0,mon:0,per:0,silla:0,cam:0,mic:0,cama:0},VACIA={luces:0,sala:0,tele:0,asis:0,pecera:0,masc:0,deco:0,hue:0},COLCHA=[0xe58a5a,0x4a86d8,0xd9534a,0x3f8f7a,0x6a5fc0,0x2f5fb8];
const BUILD={
 /* Tu casa: cuarto gamer al fondo a la izquierda, recámara a la derecha y sala al frente */
 cuarto(m){const g=S?S.gear:NADA,h=S?hogar():VACIA,nv=S?casaNv():0,c=ledC(),x0=-4.2,x1=4.4,z0=-3.3,z1=4.2;outside(m,41,x0,x1,z0,z1);
  room(m,x0,x1,z0,z1,{trim:W0,f1:[0xc9a27c,0xdba673,0xd9ab7e,0xe0b88f,0xb98a63,0x9a7258][nv],f2:[0xbf9771,0xd09a66,0xcfa070,0xd8ae83,0xae7f59,0x8f684f][nv],wall:[0xd8cdb8,0xaed4d6,0xc5d6ee,0xf0dcc8,0xdcd6f0,0xeae6f6][nv],wall2:[0xb9ab93,0x5f9fa8,0x6f8fc4,0xd08f72,0x8a7cc4,0x6a5fc0][nv],h:2.85});
  gamer(m,g,h,c,null);
  /* recámara */
  if(h.pecera<5)windowZ(m,2.3,z0+.05,1.2);bed(m,3.45,-2.05,g.cama,COLCHA[g.cama]);m.box(.5,.5,.5,2.4,.05,-2.95,WD,{r:.04});lamp(m,2.4,-2.95,.55,.45);if(h.deco&&h.pecera<5)poster(m,3.75,1.35,z0+.06,0,0xe0584f,0xffe3b0,1);
  if(h.pecera<5)reloj(m,3.03,2.3,z0+.05);if(h.sala>1)rug(m,2.6,-.75,1.9,1,0xf2b8a0,0xfff0dc);
  /* puerta y sala */
  m.box(.08,1.75,.95,x0+.05,.05,1.1,0xfff3e0,{r:.02});m.ball(.05,.05,.05,x0+.13,.9,1.42,0xf2b632,{s:8});
  muebles(m,h,c,0);navidad(m,'cuarto')},
 /* Gaming house del equipo: un cuarto por jugador, sala de juego, sala, comedor y cocina.
    La del equipo que te fichó mejora con SEDE y la de tu club con HOUSE */
 casa(m){const K=S.K,C=S.C,pt=patioNv(),c=K?K.c:C.c,t=K?K.t:C.t,n=K?K.n:C.n,ek=K?K.e:undefined,h=K?K.house:null,D=K?{jue:h.pc,sala:h.sala,tele:h.tac,coc:h.coc,luz:Math.max(h.pc,h.est),gym:h.gym,pec:h.pec}:club().sede,dor=K?h.dor:D.sala,x0=-8,x1=17,z0=-8,z1=7;outside(m,83,x0,x1,z0,z1);
  room(m,x0,x1,z0,z1,{trim:W0,f1:[0xd2b48c,0xd9a873,0xc79a6c,0xb98a63][t],f2:[0xc8a97f,0xcf9c66,0xbd9063,0xae7f59][t],wall:0xf6e4cc,wall2:hx(c,.95),h:2.85});
  const muro=(w,d,x,z,q=.85)=>{m.box(w,q,d,x,.05,z,0xfbeedb,{r:.03});m.box(w+.05,.05,d+.05,x,q+.03,z,W0,{r:.02})};
  /* cinco cuartos iguales; el primero es el tuyo, con tu setup y tus cosas */
  gamer(m,S.gear,{luces:D.luz,deco:0,masc:0},ledC(),{n,c,ek},GX);cuartoE(m,GX,4,dor,D.luz,COLCHA[S.gear.cama],1);
  CUARTOS.forEach((q,i)=>{const k=[0x8a78d6,0xf2a03d,0x4a86d8,0xf0708a][i],x=q.x,l=D.jue,g={pc:l,mon:Math.min(2,l),per:Math.min(2,l),silla:l,cam:0};
   gamer(m,g,{luces:D.luz,deco:0,masc:0},k,{n,c,ek},x);{const T=new Model();pantallas(T,g,k);bake(m,T,x,0,GZ,0)}cuartoE(m,x,i,dor,D.luz,k)});
  for(let i=0;i<5;i++){const x=-5.5+5*i;if(i<4)muro(.12,6.1,x+2.5,-4.92);muro(3.3,.12,x+(i==2?.8:-.8),-1.82,.55)}muro(4,.12,-6,0);
  /* patio: empieza con lodo y basura; se limpia, llega el billar y al final la alberca */
  {const X=12.9;muro(.12,2.4,8.6,1.6,.5);muro(.12,1.9,8.6,5.9,.5);
   if(!pt){const Q=rnd(9),lodo=[0x7a5638,0x94704a,0x6d4a30,0x8a6644];m.box(8.1,.03,6.5,X,.045,3.6,0x86603f,{r:.01});
    for(let i=0;i<30;i++)m.ball(.35+Q()*.6,.035+Q()*.04,.3+Q()*.45,X-3.5+Q()*7,.075,.95+Q()*5.4,lodo[i%4],{s:14});
    for(const[x,z,a,b]of[[11.6,3.7,.75,.45],[14.6,2.7,.6,.4],[13.4,5.7,.85,.42],[10.2,5.6,.45,.35]]){m.ball(a+.12,.03,b+.1,x,.095,z,0x5e4230,{s:20});m.ball(a,.03,b,x,.105,z,0x8fa3ad,{s:20,glow:.12});m.ball(a*.4,.012,b*.22,x-a*.25,.131,z-b*.3,0xd3e2ea,{s:12,glow:.35})}
    for(let i=0;i<12;i++){const x=X-3.7+Q()*7.4,z=i%2?.7+Q()*.8:5.9+Q()*.75;for(let j=0;j<4;j++)m.cone(.035,.2+Q()*.16,x+(j-1.5)*.05,.07,z+(j%2)*.05,[0x6f9a4a,0x87ad55][j%2],{s:5,rz:(j-1.5)*-.22})}
    const bolsa=(x,z,q)=>{m.ball(.3*q,.27*q,.29*q,x,.27*q,z,0x35334a,{s:14});m.ball(.17*q,.13*q,.17*q,x+.05*q,.5*q,z,0x35334a,{s:12});m.cone(.09*q,.14*q,x+.06*q,.58*q,z,0x45435e,{s:8});m.ring(.06*q,.014,x+.06*q,.6*q,z,0xe0584f)};
    bolsa(10,1.2,1.15);bolsa(10.55,1.5,.95);bolsa(9.75,1.8,.85);bolsa(15,5.45,1.1);bolsa(14.5,5.1,.8);
    const lata=(x,z,r,k)=>{m.cyl(.06,.17,x,.13,z,k,{rz:H,ry:r,s:12,b:.012});m.cyl(.045,.176,x,.13,z,0xd8dde2,{rz:H,ry:r,s:12,b:.005})};lata(12.2,2.2,.4,0xe0584f);lata(12.6,2.65,1.3,0x4a86d8);lata(11,2.6,2.2,0x5fae62);lata(13.9,4.2,.9,0xf2b632);lata(10.8,4.6,.2,0xe0584f);
    m.box(.7,.42,.55,15.7,.06,1.4,0xc08a54,{ry:.35,r:.02});m.box(.36,.02,.5,16.1,.44,1.3,0xb07c49,{ry:.35,rz:-.5,r:.005});m.box(.5,.06,.5,12.75,.09,2.1,0xe9d3ae,{ry:.5,r:.012});m.ball(.17,.02,.17,12.75,.155,2.1,0xe0a34a,{s:14});
    m.ring(.34,.13,13.2,.18,1.25,0x2f2e3c);m.ring(.34,.13,13.32,.42,1.3,0x3a3948);m.box(2.1,.06,.24,14.4,.1,4.1,0xa9835a,{ry:.35,rz:.03,r:.01});m.box(1.6,.06,.2,14.5,.16,4,0x8f6d49,{ry:-.5,r:.01});
    {const T=new Model();T.box(.5,.07,.5,0,.36,0,0xd9d2c6,{r:.03});T.box(.5,.55,.06,0,.42,-.23,0xd9d2c6,{r:.03});for(const[a,b]of[[-.2,-.2],[.2,-.2],[.2,.2]])T.box(.05,.36,.05,a,0,b,0xb9b2a6);for(let i=0;i<T.v.length;i+=10){/* silla volcada */const y=T.v[i+1],z=T.v[i+2],n=T.v[i+4],q=T.v[i+5];T.v[i+1]=z+.3;T.v[i+2]=-y;T.v[i+4]=q;T.v[i+5]=-n}bake(m,T,16.1,.05,3.6,.5)}
   }else{m.box(8.1,.03,6.5,X,.055,3.6,0xf1e6d2,{r:.01});for(let i=0;i<9;i++)m.box(8.1,.012,.03,X,.078,.7+i*.72,0xd9c9ad,{r:.004});
    if(pt<3){m.box(6.4,.06,3.1,X+.2,.06,4.85,0x86c06c,{r:.03});const Q=rnd(4);for(let i=0;i<16;i++){const x=X-2.8+Q()*6,z=3.5+Q()*2.7;m.cyl(.01,.1,x,.11,z,0x5fae62,{s:5,b:.002});m.ball(.05,.045,.05,x,.23,z,[0xffd257,0xff9fc0,W0,0xc9a6f0][i%4],{s:8})}}
    else{m.box(6.6,.3,3.5,X+.2,.05,4.75,0xfdfbf4,{r:.1,k:4});m.box(6,.04,2.9,X+.2,.33,4.75,0x46bfe6,{r:.015,glow:.3});m.ball(.2,.2,.2,X+1.9,.52,5.5,0xffca3a);for(const q of[-.18,.18])m.tubo([[0,0,.25],[0,.42,.25],[0,.52,.12],[0,.42,0],[0,-.1,0]],.022,X-3.02+.2,.3,4.75+q*1.4,0xc8d2da)}
    TUMB.forEach(([x,z])=>{m.box(.68,.16,1.5,x,.16,z+.35,W0,{r:.06});m.box(.66,.1,1.5,x,.3,z+.35,c,{r:.05,k:3});m.box(.66,.12,.75,x,.32,z-.48,c,{r:.05,k:3,rx:-.75});for(const a of[-.26,.26])for(const b of[-.2,.95])m.box(.06,.16,.06,x+a,.05,z+b,0xc8d2da)});
    m.cyl(.04,2.1,X+1.95,.05,1.1,W0,{s:12});m.cyl(.16,.05,X+1.95,.05,1.1,DK,{s:20});m.lathe([[1.05,0],[.06,.42],[0,.42]],X+1.95,1.85,1.1,c,{s:28});plant(m,16.5,1.2,1.1);plant(m,9.2,6.4,1);if(pt>1)plant(m,16.5,-1.1,1.1)}}
  /* billar */
  if(pt>1){const X=11.4,Z=-.55;m.box(2.3,.22,1.25,X,.55,Z,WD2,{r:.05});m.box(2.05,.03,1,X,.76,Z,0x2f8f6b,{r:.01});for(const a of[-1,1])for(const b of[-.48,.48])m.box(.13,.55,.13,X+a,.03,Z+b,WD2,{r:.02});for(const a of[-.98,0,.98])for(const b of[-.46,.46])m.ball(.06,.02,.06,X+a,.79,Z+b,DK);for(let i=0;i<6;i++)m.ball(.045,.045,.045,X+.35+(i>0)*.09+(i>2)*.09,.835,Z+[0,-.05,.05,-.1,0,.1][i],[0xf2b632,0xe0584f,0x4a86d8,0x8a78d6,DK,0xf2843c][i]);m.ball(.045,.045,.045,X-.55,.835,Z+.08,W0);m.cyl(.014,1.2,X-1.25,.84,Z+.2,0xe9d3ae,{rz:-H,s:8,b:.003})}
  /* sala de juego: aquí se juegan los cuartos de final */
  if(!D.jue)obra(m,-6.1,3.6,3.7,6.5);else m.box(3.7,.03,6.6,-6.1,.055,3.6,0x3a3d58,{r:.01});if(D.jue>3)for(let i=0;i<5;i++)m.box(3.5,.02,.04,-6.1,.075,1+i*1.3,c,{glow:1.3,r:.004});if(D.luz>1)for(const q of[-1,1])m.box(.05,.03,6.6,-6.1+q*1.84,.07,3.6,c,{glow:1.2,r:.005});
  if(D.jue)BS.forEach((q,i)=>{chair(m,q.x,.06,q.z,H,D.jue,c);desk(m,q.x+.02,.06,q.z,H,{pc:D.jue,mon:D.jue,per:D.jue,cam:0,top:D.jue>1?0x3b3440:WD},c,1.24)});
  escudo3(m,n,c,ek,x0+.1,1.42,3.55,H,1.3,D.luz>2?.7:.3);if(D.luz){m.box(.06,.08,6.3,x0+.06,2.35,3.6,c,{r:.02,glow:1.1});for(const q of[.9,6.2])for(const[a,b]of[[0,1.9],[-.25,1.47],[.25,1.47]])m.cyl(.24,.04,x0+.05,b,q+a,a?0x8f7bf0:c,{s:6,rz:-H,b:.02,glow:.7})}
  if(D.luz>2)m.ring(.8,.03,x0+.12,2.07,3.55,c,{rz:H,glow:1.7});
  /* las marcas que los patrocinan */
  conMarcas().sp.filter(s=>ESC.LOGO[s.n]).slice(0,4).forEach((s,i)=>escudo3(m,s.n,0,0,x0+.1,1.42,[4.72,2.38,5.4,1.7][i],H,.62,.45));
  /* la pecera del equipo ocupa ese muro */
  if(!D.pec)muro(.12,2.3,-3.35,5.75);else{const w=PEW[D.pec],H_=PEH[D.pec],r=(2.3-w)/2;if(r>.1)for(const q of[-1,1])muro(.12,r,-3.35,5.75+q*(w+r)/2);m.box(.52,.5,w+.08,-3.35,.05,5.75,D.pec>1?0x3a3550:WD,{r:.03});bake(m,acuario(w,H_,.44),-3.35,.58,5.75,H);if(D.pec>2){for(const q of[-1,1])m.box(.56,2,.12,-3.35,.05,5.75+q*1.21,W0,{r:.03});m.box(.56,.16,2.54,-3.35,1.96,5.75,W0,{r:.03});m.box(.03,.04,2.3,-3.05,1.93,5.75,c,{glow:1.5,r:.008})}}muro(.12,.9,-3.35,.5);
  /* sala con tele: análisis y convivencia */
  if(!D.sala)obra(m,-.95,2.9,3.3,3.9);
  {const X=-2.9,Z=2.6,w=[0,1.3,1.75,2.15][D.tele],y=D.tele>1?.62:.5,sc=hx(c,.8);if(D.tele){m.box(.42,.42,w*.95,X,.05,Z,D.tele>1?DK:WD,{r:.03});m.box(.07,w*.56+.1,w+.1,X+.02,y,Z,DK,{r:.02});m.box(.02,w*.56,w,X+.06,y+.05,Z,0x3a8a5c,{r:.008,glow:.55});
   for(const q of[-1,1]){m.box(.012,.03,w*.7,X+.074,y+.05+w*(q<0?.09:.47),Z,0xf3dfae,{glow:.6,r:.004});m.box(.012,w*.4,.03,X+.074,y+.05+w*.08,Z+q*w*.34,0xf3dfae,{glow:.6,r:.004})}for(let i=0;i<8;i++)m.ball(.012,.035,.035,X+.08,y+.05+w*(.12+(i*23)%32/100),Z+((i*37)%50/50-.5)*w*.6,i%2?0xff6f5f:0x6fb4ff,{glow:.9});
   if(D.tele>2)for(const q of[-1,1])m.box(.22,.95,.22,X+.05,.05,Z+q*1.3,DK,{r:.05})}else if(D.sala){m.box(.6,.45,.6,X+.2,.05,Z,0xd9a066,{ry:.3,r:.02});m.box(.45,.35,.45,X+.2,.5,Z,0xd9b98a,{ry:.7,r:.02})}
   if(D.sala){rug(m,-.95,Z,2.6,3.1,hx(c,.75),0xfff0dc);sofa(m,.3,Z,-H,sc,[0,1.9,2.2,2.5][D.sala]);m.box(.55,.34,1,-1,.06,Z,WD,{r:.05});m.cyl(.05,.12,-1,.4,Z-.25,W0,{s:16})}
   if(D.sala>1)sofa(m,-1.1,4.5,Math.PI,sc,1.7);if(D.sala>2){plant(m,.35,4.55,.95);m.ball(.32,.19,.32,-1.1,.21,1.05,0xffc93c)}}
  /* cocina y comedor */
  if(!D.coc){obra(m,5.4,.35,5.4,3.3);m.box(.62,.06,.62,5,.06,.55,0xe9d3ae,{ry:.3,r:.012});m.cyl(.25,.02,5,.12,.55,0xf2a03d,{s:24,b:.006});for(let i=0;i<5;i++)m.cyl(.04,.012,5+Math.cos(i*1.26)*.15,.14,.55+Math.sin(i*1.26)*.15,0xc4503c,{s:12,b:.003})}
  else{const k=D.coc,z=-1.3,Z=.55,kc=k?0xf6f1e6:0xd9c3a0;m.box(4,.8,.62,5.4,.05,z,kc,{r:.04});m.box(4.1,.07,.7,5.4,.85,z,k>1?0x5d6478:WD,{r:.025});m.box(.62,.44,.04,4.6,.25,z+.31,DK,{r:.02});m.box(.46,.26,.02,4.6,.33,z+.335,0xffb35c,{r:.01,glow:.6});m.cyl(.15,.17,4.6,.92,z,0xe0584f,{s:14});m.box(.5,.03,.36,5.7,.915,z,0xc8d2da,{r:.012});m.tubo([[0,0,0],[0,.22,0],[0,.28,.05],[0,.28,.13],[0,.24,.17]],.018,5.7,.92,z-.2,0xc8d2da);
   m.box(.8,1.55,.68,7.45,.05,z,k?0xe0584f:0xe9e4da,{r:.08,k:5});m.box(.04,.42,.05,7.12,.85,z+.36,0xd8dde2,{r:.015});if(k>1){for(let i=0;i<4;i++)m.ball(.075,.075,.075,6.35+(i%2)*.15,.98,z-.08+(i>1)*.15,[0xe0584f,0xf2a03d,0x7cc173,0xf2b632][i]);m.box(.34,.36,.3,3.75,.92,z,DK,{r:.05});m.box(.2,.06,.02,3.75,1.14,z+.15,0x5fd0c5,{r:.01,glow:.8})}
   if(k>2){m.box(2.2,.8,.6,5.2,.05,2.35,W0,{r:.04});m.box(2.35,.07,.72,5.2,.85,2.35,0x5d6478,{r:.025});for(let i=0;i<3;i++)m.cyl(.19,.58,4.45+i*.75,.05,2.95,hx(c,.9),{s:20})}
   if(k>3){m.box(1.1,.32,.6,4.6,1.75,z,0xc8d2da,{r:.04});m.box(.5,.75,.4,4.6,2.05,z-.08,0xc8d2da,{r:.03});m.box(.9,.02,.3,4.6,1.74,z,0xfff1d2,{glow:1.4,r:.005});m.box(.86,1.95,.7,7.45,.04,z,0xaeb8c4,{r:.06,k:4});for(const q of[-.06,.06])m.box(.03,.8,.04,7.45+q,.75,z+.37,0x5d6478,{r:.01});m.box(.22,.16,.02,7.2,1.35,z+.36,0x7fd6ff,{glow:.9,r:.006});for(let i=0;i<3;i++){m.cyl(.008,.55,4.45+i*.75,1.95,2.35,DK,{s:6,b:.001});m.lathe([[.17,0],[.05,.16],[0,.16]],4.45+i*.75,1.8,2.35,c,{s:20});m.ball(.06,.05,.06,4.45+i*.75,1.82,2.35,0xffe7b0,{glow:1.6,s:10})}for(const q of[2.9,3.25,6.9])m.box(.28,.5,.26,q<4?q+.15:q-.1,.92,z,q<3?0xe0584f:0x5fd0c5,{r:.05})}
   m.cyl(.92,.08,5,.62,Z,k>1?W0:WD,{s:36,b:.025});m.cyl(.09,.58,5,.05,Z,WD2);m.cyl(.32,.03,4.95,.7,Z,0xe9d3ae,{s:28,b:.01});m.cyl(.28,.02,4.95,.725,Z,0xf2a03d,{s:28,b:.006});for(let i=0;i<5;i++)m.cyl(.045,.012,4.95+Math.cos(i*1.26)*.16,.742,Z+Math.sin(i*1.26)*.16,0xc4503c,{s:14,b:.003});for(let i=0;i<3;i++)m.cyl(.045,.13,5.45+(i%2)*.13,.7,Z-.2+i*.17,[0xe0584f,0x5fd0c5,0xffd257][i],{s:14,b:.012});
   for(let i=0;i<5;i++){const a=i*1.257+.3;m.cyl(.19,.38,5+Math.cos(a)*1.25,.05,Z+Math.sin(a)*1.25,hx(c,.9),{s:20})}}
  /* gimnasio propio, para cualquier equipo */
  muro(.12,2.7,4.2,5.6);if(!D.gym)obra(m,6.35,5.45,3.9,2.7);else{const g=D.gym;m.box(4,.05,2.75,6.35,.055,5.45,0x54586e,{r:.02});m.box(.42,.12,1.2,5.2,.4,5.4,0xe0584f,{r:.05});for(const z of[4.95,5.85])m.box(.34,.36,.08,5.2,.05,z,DK);m.box(.3,.5,1.5,7.85,.05,5.4,DK,{r:.03});for(let i=0;i<4;i++)m.ball(.12,.12,.12,7.85,.64,4.85+i*.38,[0x4a86d8,0xf2b632,0x5fae62,0xe0584f][i]);
   if(g>1){m.box(.08,1.9,.08,6.9,.05,6.55,DK,{r:.01});m.box(.08,.08,.5,6.9,1.9,6.35,DK,{r:.01});m.cyl(.17,.8,6.9,.85,6.15,0xe0584f,{s:16,b:.05});m.cyl(.012,.3,6.9,1.62,6.15,DK,{s:6,b:.002});m.box(1.1,.04,.6,5.75,.085,6.45,0x8a78d6,{r:.015})}
   if(g>2){const T=new Model();T.box(.7,.13,1.5,0,0,0,DK,{r:.04});T.box(.5,.02,1.36,0,.13,0,0x77758f,{r:.005});for(const q of[-.31,.31])T.box(.05,.95,.05,q,.1,.66,0xc8d2da,{r:.01});T.box(.72,.28,.08,0,.98,.68,DK,{r:.03,rx:-.3});T.box(.48,.17,.02,0,1.05,.63,0x5fd0c5,{r:.005,rx:-.3,glow:.9});bake(m,T,6.4,.06,4.95,-H)}
   if(g>3){m.box(.06,1.55,2.5,4.3,.1,5.6,DK,{r:.02});m.box(.02,1.42,2.36,4.345,.16,5.6,0xbfe0ee,{r:.01,glow:.35});m.box(.04,.04,2.5,4.34,1.68,5.6,c,{glow:1.6,r:.01});for(const q of[-.5,.5])m.box(.07,1.5,.07,7.2+q*.6,.05,4.35,0xc8d2da,{r:.01});m.cyl(.022,1.3,7.85,1.25,4.35,0xe8edf2,{rz:H,s:8,b:.004});for(const s of[-1,1]){m.cyl(.2,.09,7.2+s*.5+.045,1.25,4.35,0xe0584f,{rz:H,s:20});m.cyl(.15,.07,7.2+s*.59+.035,1.25,4.35,0x4a86d8,{rz:H,s:18})}}}
  if(!K&&D.sala<2){m.box(.6,.42,.6,2.6,.05,5.9,0xe0b07a,{ry:-.3,r:.02})}
  else if(!K){/* patio de juegos: ping-pong y maquinita */
   {const X=2.25,Z=5.6;m.box(2.9,.07,1.6,X,.68,Z,0x2f7f6b,{r:.02});m.box(2.9,.012,.03,X,.752,Z,W0,{r:.004});for(const q of[-.78,.78])m.box(2.9,.012,.03,X,.752,Z+q,W0,{r:.004});m.box(.03,.16,1.7,X,.75,Z,W0,{r:.008});for(const a of[-1.2,1.2])for(const b of[-.6,.6])m.box(.08,.65,.08,X+a,.04,Z+b,DK,{r:.02});m.cyl(.11,.02,X+.9,.76,Z-.3,0xe0584f,{s:22,b:.006});m.cyl(.11,.02,X-.85,.76,Z+.3,0x4a86d8,{s:22,b:.006});m.ball(.03,.03,.03,X+.6,.79,Z+.05,W0)}
   if(t>0){const T=new Model();T.box(.7,1.5,.6,0,0,0,c,{r:.06});T.box(.58,.42,.04,0,.88,.3,0x7fd6ff,{r:.02,glow:.9});T.box(.7,.2,.3,0,.62,.36,DK,{r:.05,rx:.2});T.box(.62,.16,.06,0,1.3,.29,0xffca3a,{r:.03,glow:1});bake(m,T,7.4,.05,2.6,-H)}if(t>1){m.ball(.42,.2,.42,-1.9,.22,6.3,0xffc93c);m.ball(.42,.2,.42,-.9,.22,6.4,0x5fd0c5)}}
  else{
   /* estudio */
   if(!h.est)obra(m,1.8,5.9,2.5,1.9);else{m.box(2.1,.05,1.7,1.7,.05,5.9,DK,{r:.02});m.box(2.1,1.15,.1,1.7,.05,5.02,hx(c,.9),{r:.04});m.ball(.24,.24,.03,1.7,.75,5.09,W0);m.cyl(.03,.95,2.95,.05,6.4,DK,{s:12});m.box(.22,.17,.28,2.95,1,6.35,DK,{r:.04,ry:-.8});if(h.est>1)for(const a of[.55,2.85])panelLuz(m,a,1.05,5.35,a<1?.5:-.5,.3,.42,.06);if(h.est>2)m.box(1.7,.07,.05,1.7,1.24,5.02,0xff6f8d,{glow:1.4,r:.02})}
   /* gimnasio */
   if(h.gym){m.box(3.3,.05,2.6,6,.055,5.4,0x54586e,{r:.02});m.box(.42,.12,1.2,5.2,.4,5.4,0xe0584f,{r:.05});for(const z of[4.95,5.85])m.box(.34,.36,.08,5.2,.05,z,DK);m.box(.3,.5,1.5,7.6,.05,5.4,DK,{r:.03});for(let i=0;i<4;i++)m.ball(.12,.12,.12,7.6,.64,4.85+i*.38,[0x4a86d8,0xf2b632,0x5fae62,0xe0584f][i]);if(h.gym>1){m.cyl(.17,.75,6.5,.6,6.4,0xe0584f,{s:14});m.cyl(.05,.6,6.5,.05,6.4,DK)}if(h.gym>2){m.box(.7,.12,1.5,6.35,.08,4.9,DK,{r:.04});m.box(.6,.75,.06,6.35,.2,4.2,DK);m.box(.4,.2,.03,6.35,.85,4.24,0x5fd0c5,{glow:.9})}}
   /* tienda del club */
   if(h.mer){m.box(.5,1.3,1.9,7.65,.05,2.4,WD,{r:.04});for(let i=0;i<4+h.mer*2;i++)m.box(.3,.34,.26,7.42,.15+Math.floor(i/4)*.42,1.75+(i%4)*.42,[c,W0,DK][i%3],{r:.06});m.box(.06,.26,1.6,7.4,1.33,2.4,c,{glow:.4,r:.02})}else{m.box(.7,.5,.6,7.3,.05,2.4,0xd9a066,{ry:.3});m.box(.5,.4,.5,7.2,.55,2.45,0xd9b98a,{ry:.7})}}
  if(D.sala&&!D.pec)plant(m,-2.85,6.6,1);if(pt)plant(m,8.5,-1.3,.85);if(D.coc)plant(m,7.6,-.5,1);lamp(m,1.1,.9);reloj(m,2,NAVI?2.2:2.52,z0+.16);navidad(m,'casa')},
 /* Parque: una pista alrededor del lago */
 parque(m){const R=rnd(17);m.box(120,.4,120,0,-.4,0,NAVI?NIEV:0x8fc47a,{r:0});for(let i=0;i<30;i++)m.cyl(.7+R()*1.6,.02,R()*26-13,-.005,R()*26-13,NAVI?NIEV2:0x9dd087,{b:.005,s:18});
  m.lathe([[4.05,0],[4.05,.05],[2.55,.05],[2.55,0]],0,0,0,0xe2b98a,{s:56});m.lathe([[4.15,0],[4.15,.07],[4.03,.07],[4.03,0]],0,0,0,W0,{s:56});m.lathe([[2.57,0],[2.57,.07],[2.45,.07],[2.45,0]],0,0,0,W0,{s:56});
  for(let i=0;i<22;i++){const a=i/22*6.283;m.box(.03,.012,.36,Math.cos(a)*3.3,.052,Math.sin(a)*3.3,W0,{ry:-a,r:.004})}
  m.cyl(1.75,.05,0,0,0,0x6fc3e8,{s:36,glow:.12});for(let i=0;i<16;i++){const a=i*.393+R()*.1;m.ball(.17+R()*.08,.1,.15,Math.cos(a)*1.8,.04,Math.sin(a)*1.8,i%2?0xc9c4bb:0xb5aea4,{s:8})}for(const[x,z]of[[-.7,.6],[.5,-.9],[.9,.5]]){m.cyl(.17,.02,x,.05,z,0x5fae62,{s:12,b:.005});m.ball(.05,.05,.05,x,.09,z,0xff9fc0,{s:8})}
  const arbol=(x,z,s,c)=>{if(NAVI)return pino(m,x,z,s*1.15);m.cyl(.13*s,.9*s,x,-.02,z,0x96633f,{t:.1*s,s:8});m.ball(.66*s,.62*s,.66*s,x,1.3*s,z,c);m.ball(.44*s,.42*s,.44*s,x+.32*s,1.02*s,z+.28*s,c);m.ball(.42*s,.4*s,.42*s,x-.3*s,1.62*s,z+.1*s,c)};
  const P=[];for(let i=0;i<700&&P.length<44;i++){const x=R()*26-15,z=R()*26-15,d=Math.hypot(x,z),fr=x+z>1;if(d<5.2||fr&&d<8.5||P.some(p=>Math.hypot(p[0]-x,p[1]-z)<1.9)||Math.hypot(x+3.9,z+3.9)<2)continue;P.push([x,z]);arbol(x,z,.9+R()*.55,R()<.22?0xf2a65a:R()<.5?0x7dbb5e:0x62a656)}
  for(let i=0;i<34;i++){const a=R()*6.283,d=4.5+R()*2.2,x=Math.cos(a)*d,z=Math.sin(a)*d;m.ball(.05,.05,.05,x,.08,z,[0xffd257,0xff9fc0,W0,0xc9a6f0][i%4],{s:6});m.cyl(.01,.08,x,0,z,0x5fae62,{s:5,b:.002})}
  const banca=(x,z,ry)=>{const T=new Model();T.box(1.1,.06,.36,0,.32,0,WD,{r:.02});T.box(1.1,.26,.05,0,.44,-.18,WD,{r:.02});for(const q of[-.42,.42])T.box(.06,.34,.34,q,0,0,DK,{r:.01});bake(m,T,x,0,z,ry)};banca(-4.75,.6,H);banca(.6,-4.75,0);banca(-3.3,3.75,2.45);
  for(const[x,z]of[[-4.8,1.7],[1.7,-4.8]]){m.cyl(.05,2,x,0,z,0x4a4458,{s:8});m.ball(.17,.17,.17,x,2.1,z,0xffe49a,{glow:.7})}
  /* puesto de aguas frescas */
  {const T=new Model();T.box(1.7,.8,.7,0,0,0,0xf6f1e6,{r:.04});T.box(1.8,.06,.8,0,.8,0,WD,{r:.02});for(const q of[-.8,.8])T.box(.06,1.9,.06,q,0,.3,WD2,{r:.01});for(let i=0;i<6;i++)T.box(.32,.07,1.1,-.8+i*.32,1.9,.05,i%2?W0:0xe0584f,{r:.02,rx:.18});for(let i=0;i<3;i++){T.cyl(.13,.34,-.5+i*.5,.86,0,[0xf0708a,0xf2b632,0x9ed08a][i],{s:14,glow:.15});T.cyl(.14,.03,-.5+i*.5,1.2,0,W0,{s:14,b:.01})}bake(m,T,-3.9,0,-3.9,Math.PI/4)}},
 gimnasio(m){const x0=-3.4,x1=3.5,z0=-2.9,z1=3;outside(m,23,x0,x1,z0,z1);room(m,x0,x1,z0,z1,{trim:W0,f1:0x5b6078,f2:0x565b72,wall:0xf3e3cf,wall2:0xe0584f,h:2.6});
  // espejo y pesas
  m.box(3.3,1.5,.05,1.15,.75,z0+.05,W0,{r:.02});m.box(3.18,1.38,.03,1.15,.81,z0+.075,0xbfe0ee,{r:.01,glow:.25});for(const x of[.3,1.5])m.box(.05,1.2,.012,x,.9,z0+.1,W0,{rz:-.5,r:.004,glow:.4});
  for(const y of[.2,.62]){m.box(2.9,.07,.42,1.15,y,z0+.4,DK,{r:.02});for(let i=0;i<6;i++){const x=-.05+i*.48,c=[0x4a86d8,0xf2b632,0x5fae62,0xe0584f,0x8a78d6,0x5fd0c5][i];for(const q of[-.11,.11])m.cyl(.1,.09,x+q+.045,y+.17,z0+.4,c,{rz:H,s:12,b:.015});m.cyl(.03,.18,x+.09,y+.17,z0+.4,0xc8d2da,{rz:H,s:8,b:.004})}}for(const x of[-.35,2.65])m.box(.07,.7,.4,x,.05,z0+.4,DK,{r:.02});
  // caminadoras
  for(const z of CAM){const T=new Model();T.box(.72,.13,1.6,0,0,0,DK,{r:.04});T.box(.52,.02,1.45,0,.13,0,0x77758f,{r:.005});for(const q of[-.32,.32])T.box(.05,.95,.05,q,.1,.7,0xc8d2da,{r:.01});T.box(.74,.3,.08,0,.98,.72,DK,{r:.03,rx:-.3});T.box(.5,.18,.02,0,1.05,.67,0x5fd0c5,{r:.005,rx:-.3,glow:.9});bake(m,T,-2.45,.05,z,-H)}
  // costal, banco y tapetes
  m.box(.08,2.3,.08,2.95,.05,-1.3,DK,{r:.01});m.box(.08,.08,.8,2.95,2.28,-.95,DK,{r:.01});m.cyl(.015,.35,2.95,1.95,-.65,DK,{s:5,b:.003});m.cyl(.2,.95,2.95,1,-.65,0xc4503c,{s:16,b:.06});
  m.box(1.7,.04,1.5,.1,.055,.75,0x3a3f58,{r:.02});m.box(.8,.05,1.7,2.4,.055,1.7,0x8a78d6,{r:.02});m.ball(.34,.34,.34,2.75,.4,2.5,0xffc93c,{s:18});m.box(.35,.1,1.05,-1.1,.4,2.2,0xe0584f,{r:.04});for(const z of[1.85,2.55])m.box(.28,.36,.08,-1.1,.05,z,DK,{r:.01});
  poster(m,x0+.07,1.2,1.9,H,0xf2b632,0xe0584f,2);poster(m,x0+.07,1.2,-2.2,H,0x4a86d8,W0,1);plant(m,-3,2.6,.9);reloj(m,-1.5,1.75,z0+.05)},
 arena(m){const D=0x2a2540;m.box(60,.4,60,0,-.6,0,0x1d1930,{r:0});m.box(11,.5,11,0,-.25,0,D,{r:.08});m.box(10.6,.05,10.6,0,.24,0,0x3b3560,{r:.02});
  for(const s of[0,1]){const T=new Model(),c=s?ARC[1]:ARC[0];T.box(6.6,.06,.08,.9,.27,5.35,c,{glow:1.3,r:.01});T.box(9.6,3.3,.2,0,.2,-5.2,0x211d36,{r:.05});T.box(5.4,2.1,.06,.7,.95,-5.07,hx(c,.55),{r:.04,glow:.5});T.box(5.1,.12,.03,.7,1.15,-5.03,c,{glow:1.3,r:.01});escudo3(T,ARC[s?4:3]||'',c,s?0:ARC[5],.7,2.1,-5,0,1.75,.6);for(let i=0;i<6;i++)T.box(.12,2.9,.08,-4.4+(i>2?i*.28+7.7:i*.28),.3,-5.05,i%2?c:0x5a5480,{glow:i%2?1:.2,r:.02});bake(m,T,0,0,0,s?0:H)}
  for(let k=0;k<2;k++)for(let i=0;i<5;i++){const p=AS[k][i],ry=k?0:H;chair(m,p.x,.29,p.z,ry,3,ARC[k]);desk(m,p.x+(k?0:.02),.29,p.z,ry,{pc:0,mon:1,per:2,cam:0,top:0x4b4570},ARC[k],1.06)}
  for(let i=0;i<4;i++){const a=[[-5.2,-5.2],[5.4,-5.2],[-5.2,5.4]][i%3];m.box(.3,4.6,.3,a[0],-.2,a[1],0x4a4568,{r:.02})}
  if(ARC[2]){m.cyl(.45,.55,1.7,.27,1.7,0x5b3b32,{s:20});m.cyl(.5,.08,1.7,.8,1.7,0xf4bf3a,{s:20,glow:.4})}}
};
/* Asientos */
const patioNv=()=>S.K?S.K.house.patio||0:S.C?club().sede.patio:0,BASURA=[[10.1,1.35],[14.9,5.3],[12.5,2.4]];
const CAM=[-1.3,.1],AN=[[.2,2.6,-H],[.2,1.95,-H],[.2,3.25,-H],[-1.45,4.42,Math.PI],[-.75,4.42,Math.PI]],CO=[0,1,2,3,4].map(i=>[5+Math.cos(i*1.257+.3)*1.12,.55+Math.sin(i*1.257+.3)*1.12,Math.atan2(-Math.cos(i*1.257+.3),-Math.sin(i*1.257+.3))]);
const TUMB=[[10,1.2],[13,1.2],[14.3,1.2],[15.4,1.2]],BS=[0,1,2,3,4].map(i=>({x:-7.05,z:1+i*1.3})),CUARTOS=[0,1,2,3].map(i=>({x:-1.25+5*i})),AS=[[0,1,2,3,4].map(i=>({x:-2.9,z:-1.25+i*1.1})),[0,1,2,3,4].map(i=>({x:-1.25+i*1.1,z:-2.9}))];
let ARC=[0x4a86d8,0xe0584f,0],crowd=null;
function buildCrowd(){if(crowd)return;const R=rnd(5);crowd=[0,1,2,3].map(g=>mk(m=>{for(let r=0;r<3;r++)for(let i=0;i<15;i++){if((i+r*2)%4!=g)continue;for(const s of[0,1]){const u=-4.8+i*.82+R()*.2,v=7+r*1.1,x=s?u:v,z=s?v:u,y=-.5+r*.05,c=[0x6f5fa0,0x4d7ea8,0xa85a6a,0x5a8a7a,0x8a7a5a][Math.floor(R()*5)];m.ball(.24,.32,.2,x,y+.25,z,c,{s:8});m.ball(.2,.2,.2,x,y+.68,z,SKIN[Math.floor(R()*5)],{s:9});m.ball(.215,.18,.215,x-(s?0:-.03),y+.74,z+(s?.03:0),HAIRC[Math.floor(R()*7)],{s:9});if(R()<.55)m.cyl(.025,.34,x+.2,y+.75,z,s?ARC[1]:ARC[0],{s:6,glow:1.4,b:.005,rz:-.2})}}}))}
/* Estreno: lo que cambió al comprar algo no aparece de golpe, brinca a su lugar por grupos.
   Se compara trozo por trozo el modelo nuevo con el anterior; estreno es el punto [x,y,z] donde quedó la compra */
let estreno=null,nuevos=[],moniT=-9;const LLAVES={},brinco=t=>calm||t>1.6?1:t<=0?.001:Math.max(.001,1-Math.exp(-5.5*t)*Math.cos(13*t));
function rebuild(k){const f=BUILD[k];relojK=k;ubica(k);const m=new Model(),V=LLAVES[k],L=LLAVES[k]=new Set(),E=estreno&&V&&!calm?estreno:null,G=new Map(),fijo=E?new Model():null;estreno=null;f(m);
  for(const o of nuevos)o.m.free();nuevos=[];
  for(const q of m.trozos()){const a=q[0]*10,b=q[2]*10-10,v=m.v,c=q[2]-q[0]+':'+[v[a],v[a+1],v[a+2],v[b],v[b+1],v[b+2],v[a+6],v[a+7],v[a+8]].map(x=>Math.round(x*500));L.add(c);if(!E)continue;
    let g=fijo;if(!V.has(c)){const n=[9,9,9],x=[-99,-99,-99];n.fill(99);for(let i=a;i<=b;i+=10)for(let j=0;j<3;j++){n[j]=Math.min(n[j],v[i+j]);x[j]=Math.max(x[j],v[i+j])}const X=(n[0]+x[0])/2,Z=(n[2]+x[2])/2;
      if(x[0]-n[0]<3.4&&x[2]-n[2]<3.4&&Math.hypot(X-E[0],Z-E[2])<5.5){const id=Math.round(X/1.5)+'_'+Math.round(Z/1.5);g=G.get(id);if(!g&&G.size<14){g=new Model();g.src=m;g.y=99;g.c=[X,Z];G.set(id,g)}if(g)g.y=Math.min(g.y,n[1]);else g=fijo}}
    g.src=m;g.copia(q)}
  if(SCN[k])SCN[k].free();const fin=o=>{o.src=null;return o.done()};SCN[k]=E?fin(fijo):m.done();
  nuevos=[...G.values()].sort((a,b)=>a.c[0]+a.c[1]-b.c[0]-b.c[1]).map((g,i)=>({k,t:time+.12+i*.07,c:g.c,y:g.y,m:fin(g)}))}
const estrena=()=>{for(const o of nuevos)if(o.k==at){const t=time-o.t,b=brinco(t),d=calm?0:Math.max(0,1-t*3.2)**2*.9;drawM(o.m,mat(o.c[0]*(1-b),o.y*(1-b)+d,o.c[1]*(1-b),0,0,0,b))}};
function setScene(k,force){const sig=k+(NAVI&&ARBOL[k]?marcasN():'')+JSON.stringify(k=='cuarto'?[S&&S.gear,S&&hogar()]:k=='casa'?[S.gear,hogar(),S.K?[S.K.n,S.K.house,S.K.c,S.K.e,S.K.t]:[S.C.n,S.C.c,S.C.t,club().sede],conMarcas().sp.map(s=>s.n)]:ARC);if(sig==sceneKey&&!force)return;if(k=='arena'&&crowd&&sig!=sceneKey){crowd.forEach(c=>c.free());crowd=null}const ch=k!=sceneKey.split(/[\[{]/)[0];sceneKey=sig;at=k;rebuild(k);if(k=='arena')buildCrowd();if(ch){zoom=1;pan=[0,0];actors={};mood3d=null}}
/* Los escudos se dibujan aparte y llegan un instante después */
ESC.avisar(()=>{if(SCN[at])rebuild(at)});
/* Sin equipo vives en tu departamento; con equipo, en la gaming house. vista: 0 tu cuarto, 1 toda la casa */
let vista=0;const homeScene=()=>S.K||S.C?'casa':'cuarto',enCasa=()=>at=='casa'&&vista==1,miC=()=>S.K?S.K.c:S.C?S.C.c:SHIRT[S.me.look.sh];

/* ================= Actores ================= */
let at='cuarto',time=0,zoom=1,pan=[0,0],puffs=[],conf=[],actors={},mood3d=null,act=null,draft=null,arena=null;
function actor(id,l,c,t){let a=actors[id];const same=a&&a.k==t.k;if(!a)a=actors[id]={x:t.x,z:t.z,ry:t.ry||0,ph:Object.keys(actors).length*1.7};a.k=t.k;
  const dx=t.x-a.x,dz=t.z-a.z,d=Math.hypot(dx,dz);
  if(d>.06&&!calm){const v=Math.min(d,(at=="casa"?5.5:d>3?4.2:2.8)*DT);a.x+=dx/d*v;a.z+=dz/d*v;rodea(a);let q=Math.atan2(dx,dz)-a.ry;q=Math.atan2(Math.sin(q),Math.cos(q));a.ry+=q*Math.min(1,DT*12);person(l,c,a.x,fl(),a.z,a.ry,'walk',time+a.ph);return false}
  a.x=t.x;a.z=t.z;if(t.hide)return true;let q=(t.ry||0)-a.ry;q=Math.atan2(Math.sin(q),Math.cos(q));a.ry+=q*Math.min(1,DT*10);person(l,c,a.x,fl()+(t.y||0),a.z,t.p=='sleep'?t.ry||0:a.ry,t.p,time+a.ph);return true}
const fl=()=>at=='arena'?.29:.06;let DT=.016;
const seat=(p,pose,ry=H)=>({k:'s'+pose,x:p.x,z:p.z,ry,p:pose});
/* Lugar y pose según la acción en curso */
const juntos=()=>salaJ()&&(toma=='equipo'||act=='eaim'),animo=()=>gesto=='sufre'?'sad':'cheer';
function placeMe(){const k=act,h=hogarV(),duerme={k:'cama',x:CAMA.x,z:CAMA.z,ry:CAMA.ry,p:'sleep',y:.47},sillon=p=>({k:'sofa',x:U.sala[0]-.1,z:U.sala[1],ry:-H,p,y:-.02});
  if(toma=='cam')return seat(SEAT,'stream',0);
  if(at=='casa'){if(k=='eanal'&&!salaE())return enCama(-6.25,k);if(juntos()||toma=='sala'||/^(eanal|econv|kspon|kscout)$/.test(k||''))return lugarE(S.me.role,0)}
  if(k=='mac')return sillon('watch');if(k=='rest'||k=='noche')return duerme;if(k)return seat(SEAT,'stream',0);if(S.energy<15)return seat(SEAT,'sad',0);
  /* Sin nada que hacer se mueve por su cuarto según lo que haya */
  const q=Math.floor(time/13)%4;if(q==1&&at=='casa')return enCama(-6.25,'borde');if(q==1&&h.sala)return sillon('sit');if(q==2&&h.pecera)return at=='casa'?{k:'pez',x:PEX,z:PEZ_-.62,ry:0,p:'stand'}:(p=>h.pecera>4?{k:'pez',x:2.3,z:-1.5,ry:2.9,p:'stand'}:{k:'pez',x:p.x-.2,z:p.z+.75,ry:Math.PI,p:'stand'})(pecG(h.pecera));if(q==3&&h.masc)return{k:'pet',x:U.banca[0],z:U.banca[1],ry:.9,p:'sip'};return seat(SEAT,'stream',0)}
/* Sentado en la orilla de la cama, viendo la tele de su cuarto */
const enCama=(x,k)=>({k,x:x+1.92,z:-5.95,ry:-.92,p:'watch',y:.07});
/* Dónde se pone cada quien en la gaming house; tú siempre tienes el mejor asiento. i es su cuarto */
const cuartoDe=r=>[0,1,2,3,4].filter(x=>x!=S.me.role).indexOf(r);
function lugarE(r,i){const k=act,yo=r==S.me.role&&(!S.K||S.K.ros.includes(S.me)),j=yo?0:r<S.me.role?r+1:r,c=CUARTOS[i<0||r==S.me.role?0:i];
  if(k=='eanal'&&!salaE()&&r!=S.me.role)return enCama(c.x,k);
  if(k=='eanal')return{k,x:AN[j][0],z:AN[j][1],ry:AN[j][2],p:'watch',y:-.02};
  if(k=='econv')return{k,x:CO[j][0],z:CO[j][1],ry:CO[j][2],p:['sip','talk','stand','talk','sip'][j]};
  if(toma=='sala'){const q=[0,-1,1,-2,2][j];return{k:'vivo',x:-.95+q*.4,z:2.25-q*.4+Math.abs(q)*.05,ry:H/2,p:yo?gesto=='juega'?'talk':'cheer':gesto=='celebra'||gesto=='saluda'?'cheer':j%2?'talk':'stand'}}
  if((k=='kspon'||k=='kscout')&&r==S.me.role)return{k,x:7,z:6.2,ry:H,p:'stand',hide:1};
  if(juntos())return seat(BS[r],/^(celebra|sufre|saluda)$/.test(gesto)?animo():'type');
  /* tu titular suplente duerme en el sofá: los cuatro cuartos son de los demás */
  if(r==S.me.role)return k=='noche'&&salaE()?{k,x:.25,z:2.6,ry:-H,p:'sit',y:-.02}:salaJ()?seat(BS[r],'type'):{k:'pasillo',x:2.2,z:-.9,ry:.5,p:'sip'};
  if(k=='noche')return{k,x:c.x+2.4,z:-6.65,ry:0,p:'sleep',y:.47};
  if(!k){const q=Math.floor(time/17+i*1.7)%7,D=S.K?S.K.house:club().sede;if(q==6&&D.gym&&i==1)return D.gym>2?{k:'ca',x:6.36,z:4.95,ry:-H,p:'run',y:.14}:{k:'ba',x:5.25,z:5.4,ry:H,p:'sit',y:.02};if(q==2&&D.pec&&i>1)return{k:'pe'+i,x:-2.55,z:5.3+(i-2)*.9,ry:-H,p:'stand'};if(q==5&&patioNv())return{k:'al'+i,x:TUMB[i][0],z:TUMB[i][1],ry:0,p:'sit',y:-.03};if(q==0&&D.coc)return{k:'co'+i,x:CO[i][0],z:CO[i][1],ry:CO[i][2],p:'sip'};if(q==3&&i<3&&D.sala)return{k:'an'+i,x:AN[i][0],z:AN[i][1],ry:AN[i][2],p:'sit',y:-.02}}
  return seat({x:c.x,z:GZ},'type',0)}
/* Ejercicio: a es el ángulo en la pista, y la altura del salto y obs los obstáculos {t: segundo en que llegan, r: 0 falta, 1 saltado, -1 tirado} */
const ejer={t:0,a:-.6,y:0,eq:0,obs:[]},VPAR=.52,VGYM=2.3,GDIR=H;
const VALLA=[0xe0584f,0x4a86d8,0xf2b632,0x5fae62].map(c=>mk(m=>{for(const s of[-1,1])m.box(.07,.4,.07,s*.42,0,0,W0,{r:.015});m.box(.98,.13,.06,0,.27,0,c,{r:.02});for(const x of[-.26,.26])m.box(.13,.135,.065,x,.27,0,W0,{r:.01});for(const s of[-1,1])m.box(.09,.04,.36,s*.42,0,0,DK,{r:.01})}));
const PISTA=mk(m=>{m.box(1.12,.03,3.3,0,0,.55,0x3a3f58,{r:.02});for(const s of[-1,1])m.box(.05,.035,3.3,s*.5,0,.55,W0,{r:.005})}),RAYA=mk(m=>m.box(.09,.012,.36,0,0,0,0xffd257,{r:.003,glow:.2}));
const comps=()=>(plantel()||[]).filter(p=>p&&p!==S.me&&(S.K||p.role!=S.me.role));
const PESA=mk(m=>{m.cyl(.022,1.3,.65,0,0,0xc8d2da,{rz:H,s:8,b:.004});for(const s of[-1,1]){m.cyl(.19,.09,s*.52+.045,0,0,0xe0584f,{rz:H,s:18});m.cyl(.14,.07,s*.6+.035,0,0,0x4a86d8,{rz:H,s:16})}});
const PATO=mk(m=>{m.ball(.13,.09,.18,0,.05,0,W0,{s:12});m.ball(.07,.075,.07,0,.18,.13,W0,{s:10});m.cone(.03,.07,0,.17,.19,0xf2a03d,{s:6,rx:H});for(const s of[-1,1])m.ball(.009,.012,.009,s*.045,.2,.185,DK,{s:6})});
const GENTEP=[{skin:3,hair:2,hc:0,gl:0,beard:0,hs:0},{skin:0,hair:6,hc:4,gl:0,beard:1,hs:0},{skin:4,hair:3,hc:0,gl:2,beard:0,hs:0}];
function ejercita(){const e=ejer,c=S.K?S.K.c:S.C?S.C.c:SHIRT[S.me.look.sh];
  if(at=='parque'){const corre=(l,k,a,r,t,y=0)=>person(l,k,Math.cos(a)*r,.05+y,Math.sin(a)*r,-a,'run',t);
    corre(S.me.look,c,e.a,3.3,e.t,e.y);
    /* los demás saltan solos cuando les toca */
    if(e.eq)comps().forEach((p,i)=>{const d=.27*(i+1),y=Math.max(0,...e.obs.map(o=>1-(((o.t-e.t)*VPAR+d)/.2)**2))*.62;corre(p.look,c,e.a-d,3.3+(i%2?.36:-.36),e.t+i*.37,y)});
    e.obs.forEach((o,i)=>{const d=(o.t-e.t)*VPAR,a=e.a+d;if(d<2.6&&d>-1.6)draw(VALLA[i%4],Math.cos(a)*3.3,.05,Math.sin(a)*3.3,{ry:-a,rx:o.r<0?1.35:0,s:1.15*Math.min(1,(2.6-d)*4,(d+1.6)*4)})});
    mark3(Math.cos(e.a)*3.3,1.85+e.y,Math.sin(e.a)*3.3);
    const b=-time*(calm?0:.13)+2.2;person(GENTEP[0],0x8a78d6,Math.cos(b)*4.45,0,Math.sin(b)*4.45,Math.PI-b,'walk',time*.7);draw(PERRO,Math.cos(b-.15)*4.4,0,Math.sin(b-.15)*4.4,{ry:Math.PI-b,s:1.1});
    person(GENTEP[1],0x5fae62,-3.75,.12,-4.35,Math.PI/4,'talk',time);
    for(let i=0;i<3;i++){const p=time*(calm?0:.25)+i*2.1,r=.75+i*.25;draw(PATO,Math.cos(p)*r,.05+(calm?0:Math.sin(time*2+i)*.01),Math.sin(p)*r,{ry:-p})}
    pan=[Math.cos(e.a)*2.7,Math.sin(e.a)*2.7]}
  else{const x=.1,z=.75,dx=Math.sin(GDIR),dz=Math.cos(GDIR);draw(PISTA,x,.06,z,{ry:GDIR});person(S.me.look,c,x,.1+e.y,z,GDIR,'run',e.t);mark3(x,1.9+e.y,z);
    for(let i=0;i<4;i++){const d=2.05-(e.t*VGYM+i*.8)%3.2;draw(RAYA,x+dx*d,.092,z+dz*d,{ry:GDIR,s:Math.min(1,(2.1-d)*5,(d+1.15)*5)})}
    e.obs.forEach((o,i)=>{const d=(o.t-e.t)*VGYM;if(d<2.1&&d>-1.1)draw(VALLA[i%4],x+dx*d,.1,z+dz*d,{ry:GDIR,rx:o.r<0?-1.35:0,s:Math.max(.01,Math.min(1,(2.1-d)*4,(d+1.1)*4))})});
    const g=e.eq?comps():[],l=(i,o)=>g[i]?g[i].look:GENTEP[i],k=(i,o)=>g[i]?c:[0x8a78d6,0x5fae62,0xf2a03d][i];CAM.forEach((q,i)=>person(l(i),k(i),-2.35,.21,q,-H,'run',time*.8+i));person(l(2),k(2),2.35,.06,1.7,.6,'lift',calm?0:time*.8);{const q=Math.sin(.6),w=Math.cos(.6),d=(MANO[0]-2.35)*q+(MANO[2]-1.7)*w;draw(PESA,2.35+q*d,MANO[1],1.7+w*d,{ry:.6})}if(g[3])person(g[3].look,c,-1.1,.06,1.45,.6,'cheer',time*.5+1)}}
function drawActors(){
  if(draft&&!S){person(draft.look,SHIRT[draft.look.sh],1.1,.09,1.1,.75+Math.sin(time*.5)*.25,'stand',time,1.35);draw(CAT,2.2,.1,1.9,{ry:.4});return}
  manecillas();if(at=='parque'||at=='gimnasio')return ejercita();
  if(at=='cuarto'||at=='casa'){const h=hogarV(),cam=toma=='cam',me=actor('me',{...S.me.look,hs:cam?1:S.me.look.hs},miC(),placeMe()),u=gesto=='celebra'||gesto=='sufre',en=me&&actors.me.k=='sstream'&&!u;
    draw(RATON,en?MANO[0]:GX-.27,.715,en?Math.max(GZ+.36,MANO[2]+.03):GZ+.42,{ry:.1});if(!cam||tk<.3){const b=brinco(time-moniT);drawM(monis(),mat(GX,.7*(1-b),GZ+.9*(1-b),0,0,0,b))}patioVivo();
    S.troph.slice(-3).forEach((t,i)=>draw(TROPHY[t.g],GX+(U.rep||1.42)+i*.2,2.05,GZ-(U.rep?1.86:1.75),{s:.6}));vida(h,cam);
    if(at=='casa'&&!cam){const K=S.K,m=K?K.ros:S.C.mates,c=miC();for(let r=0;r<5;r++){const p=m[r];if(p&&p!==S.me&&(K||r!=S.me.role))actor('m'+r+p.nick,p.look,c,lugarE(r,cuartoDe(r)))}
      if(vista&&actors.me&&!/^(sleep|cama)$/.test(actors.me.k)&&placeMe().p!='sleep'&&!placeMe().hide)mark3(actors.me.x,1.75,actors.me.z);
      if((!K||K.staff.coach)&&toma!='sala')actor('co',COACH,0x4a4f68,act=='eanal'?{k:act,x:-2.35,z:4.1,ry:2.2,p:'talk'}:juntos()?{k:'d',x:-5.35,z:[1.6,3.6,5.6][Math.floor(time/7)%3],ry:-H,p:'talk'}:{k:'c'+(Math.floor(time/9)%3),x:[salaJ()?-4.6:-2.4,1.6,2.6][Math.floor(time/9)%3],z:[salaJ()?3.6:-.3,-1.2,3.9][Math.floor(time/9)%3],ry:[salaJ()?-H:.8,.6,-.8][Math.floor(time/9)%3],p:'talk'});
      S.troph.slice(-9).forEach((t,i)=>draw(TROPHY[t.g],-7.72,.06,.35+i*.4-(i>2?0:0),{ry:H,s:.7}))}}
  if(at=='arena'&&arena){for(const k of[0,1])for(let i=0;i<5;i++){const p=AS[k][i],o=arena[k][i];if(!o)continue;let q='type',y=0;if(mood3d!=null)q=(mood3d==k)?'cheer':'sad';const back=q=='cheer'?.0:0;person(o.look,ARC[k],p.x-(k?0:back),.29+y,p.z,k?0:H,q,time+i*1.3+k);if(o.me)mark3(p.x,2+(mood3d===k?.2:0),p.z)}
    crowd.forEach((c,g)=>draw(c,0,calm?0:Math.abs(Math.sin(time*(mood3d!=null?7:2.6)+g*1.6))*(mood3d!=null?.22:.05),0));if(ARC[2])draw(TROPHY[ARC[2]-1],1.7,.88,1.7,{ry:.75+time*.4,s:1.25})}}
/* Monitores: la cámara web ocupa su lugar, por eso se guardan al acercarse */
let moni=null,moniK='';function monis(){const g=S.gear,k=g.mon+'-'+g.pc+'-'+g.cam+ledC();if(k!=moniK){if(moni){moni.free();if(estreno)moniT=time}moniK=k;moni=mk(m=>pantallas(m,g,ledC()))}return moni}
function pantallas(m,g,c){
  /* nivel 4: curvo al centro y uno a cada lado; nivel 5: dos verticales y barra de luz */
  if(g.mon>3){const L=g.mon>4,k=[0x9cc7ff,0xc7a4ff,0x8ee6d0],P=(x,z,ry,w,h,y,q)=>{const T=new Model();T.box(w,h,.045,0,0,0,DK,{r:.018});T.box(w-.04,h-.05,.018,0,.025,-.026,q,{r:.008,glow:.95});T.box(w*.8,.02,.016,0,h*.45,.028,c,{glow:1.5,r:.004});bake(m,T,x,y,z,ry)};
   m.box(.34,.03,.2,0,.7,.92,DK,{r:.01});m.box(.06,.14,.05,0,.7,.96,DK);P(0,.95,0,.46,.42,.8,k[0]);for(const q of[-1,1]){P(q*.36,.915,q*-.2,.32,.42,.8,k[0]);if(L){P(q*.67,.79,q*-.62,.3,.56,.74,k[q<0?1:2])}else P(q*.69,.79,q*-.6,.4,.33,.82,k[q<0?1:2]);m.box(.05,.1,.05,q*.69,.7,.82,DK)}
   if(L){m.box(1.15,.03,.03,0,1.24,.95,c,{glow:1.8,r:.008});m.box(1.15,.03,.03,0,.77,.96,0x5fd0c5,{glow:1.6,r:.008})}return camara3(m,g.cam,1.25,c)}
  const w=.62+g.mon*.1;m.box(.24,.03,.18,0,.7,.92,DK);m.box(.05,.14,.05,0,.7,.95,DK);m.box(w,.36+g.mon*.03,.05,0,.8,.94,g.mon?DK:0xcfc6b8,{r:.02});m.box(w-.05,.31+g.mon*.03,.02,0,.825,.912,0x9cc7ff,{r:.01,glow:.9});if(g.mon)m.box(w*.5,.025,.02,0,.96,.97,c,{glow:1.3});camara3(m,g.cam,.8+.36+g.mon*.03,c);if(g.mon>1){m.box(.44,.32,.05,.68,.8,.82,DK,{r:.02,ry:-.5});m.box(.4,.27,.02,.67,.825,.79,0xc7a4ff,{r:.01,ry:-.5,glow:.8})}}
/* Lo que se mueve en casa: tele, peces, mascotas y robot */
const casaT={canal:0,comida:-9,salto:-9};
function mascota(id,mod,i){const n=U.pas.length,q=U.pas[(Math.floor(time/8+i*.5)+i*2)%n],a=actors[id]||(actors[id]={x:q[0],z:q[1],ry:.6}),dx=q[0]-a.x,dz=q[1]-a.z,d=Math.hypot(dx,dz),j=time-casaT.salto;let y=.06;
  if(d>.08&&!calm){const v=Math.min(d,1.3*DT);a.x+=dx/d*v;a.z+=dz/d*v;rodea(a);let r=Math.atan2(dx,dz)-a.ry;r=Math.atan2(Math.sin(r),Math.cos(r));a.ry+=r*Math.min(1,DT*7);y+=Math.abs(Math.sin(time*11))*.05}
  if(j<.9&&!calm)y+=Math.abs(Math.sin(j*7))*.28;draw(mod,a.x,y,a.z,{ry:a.ry,sy:1+(calm?0:Math.sin(time*2.4)*.015),s:1.15})}
/* El patio también se mueve: moscas en la basura, flotador y patos en la alberca */
const MOSCA=mk(m=>{m.ball(.022,.018,.03,0,0,0,DK,{s:6});for(const s of[-1,1])m.ball(.025,.004,.014,s*.026,.016,0,0xdfe6f2,{s:6})}),DONA=mk(m=>{m.ring(.3,.1,0,0,0,0xff7f9f);for(let i=0;i<6;i++)m.ball(.05,.03,.05,Math.cos(i*1.047)*.3,.085,Math.sin(i*1.047)*.3,W0,{s:8})}),OLA=mk(m=>m.box(.8,.008,.035,0,0,0,0xd6f6ff,{glow:.5,r:.003}));
function patioVivo(){if(at!='casa'||toma=='cam')return;const n=patioNv(),t=calm?0:time,e=pecE();
  if(e)peces(-3.35,.62,5.75,PEW[e],PEH[e],3+e*4,1);if(toma)return;
  if(!n)for(let i=0;i<7;i++){const[x,z]=BASURA[i%3],a=t*(1.7+i*.3)+i*2;draw(MOSCA,x+Math.cos(a)*(.28+i%3*.1),.75+Math.sin(t*3+i)*.12+(i%2)*.16,z+Math.sin(a*1.2)*.3,{ry:-a})}
  if(n>2){for(let i=0;i<8;i++){const p=(t*.12+i*.37)%1;draw(OLA,10.7+i*.62,.373,3.7+((i*37%20)/10+Math.sin(t*.8+i)*.1),{sx:.4+Math.sin(p*Math.PI)*.8})}draw(DONA,11.7+Math.sin(t*.35)*.5,.42+Math.sin(t*1.6)*.015,4.6+Math.cos(t*.27)*.35,{ry:t*.2});for(let i=0;i<2;i++){const a=t*.3+i*.5;draw(PATO,14.3+Math.cos(a)*.9,.36+Math.sin(t*2+i)*.01,4.8+Math.sin(a)*.7,{ry:-a})}}}
/* Cardumen dentro de una pecera; gira: la pecera mira hacia +x */
function peces(x,y,z,w,H_,n,gira){const v=time-casaT.comida<4?2.6:.7;for(let i=0;i<n;i++){const p=time*(calm?0:v*(.35+i%5*.11))+i*2.1,u=Math.sin(p)*(w/2-.14),o=-.05+(i%3)*.05,b=y+H_*(.3+((i*37)%60)/100)+Math.sin(p*1.7)*.02,r=Math.cos(p)>0;draw(PEZ[i%3],gira?x+o:x+u,b,gira?z-u:z+o,{ry:gira?(r?Math.PI:0):r?H:-H,s:1.1+(i%4)*.22})}}
function vida(h,cam){if(h.tele){const w=(U.tw||TELEW)[h.tele];draw(PANT[(casaT.canal+(calm?0:Math.floor(time/5)))%4],U.x0+.285,(h.tele>2?.72:.5)+.05,U.sala[1],{ry:H,s:w})}
  if(h.pecera>3){const p=pecG(h.pecera);peces(p.x,p.y,p.z,p.w,p.H,p.n)}else if(h.pecera){const w=(U.pw||PECW)[h.pecera]/2-.1,v=time-casaT.comida<4?2.6:.7;for(let i=0;i<h.pecera*2+1;i++){const p=time*(calm?0:v*(.6+i*.13))+i*2.1,x=Math.sin(p)*w;draw(PEZ[i%3],PEX+x,.74+(i%4)*.09+Math.sin(p*1.7)*.02,PEZ_-.05+(i%3)*.06,{ry:Math.cos(p)>0?H:-H,s:1.15})}}
  if(h.asis>2){const p=calm?1:time*.35;draw(ROBOT,U.rob[0]+Math.cos(p)*U.rob[2],.055,U.rob[1]+Math.sin(p)*U.rob[3],{ry:-p})}
  const ga=h.pet=='gato'||h.masc>2,pe=h.pet=='perro'||h.masc>2;if(!h.masc)return;
  if(cam){if(ga)draw(CAT,GX+.64,.7,GZ+.8,{ry:.5+(calm?0:Math.sin(time*.8)*.15),s:.85});if(pe)draw(PERRO,GX-.92,.52+(calm?0:Math.abs(Math.sin(time*3))*.02),GZ-.35,{ry:.5,s:1.3})}else{if(ga)mascota('gato',CAT,0);if(pe)mascota('perro',PERRO,1)}}
const RATON=mk(m=>{m.ball(.045,.032,.066,0,.01,0,0xf4f2fa,{s:14});m.box(.006,.012,.05,0,.036,.02,DK,{r:.002});m.ball(.008,.012,.014,0,.043,.03,0xff6f8d,{s:6,glow:1.2})});
const COACH={skin:1,hair:0,hc:1,gl:1,beard:1,hs:0};
const ARROW=mk(m=>m.lathe([[0,-.14],[.1,.06],[.05,.05],[0,.05]],0,0,0,0xffd257,{s:4,glow:.8}));
const mark3=(x,y,z)=>draw(ARROW,x,y+(calm?0:Math.sin(time*3)*.05),z,{ry:time});

/* ================= Cámara y dibujo ================= */
/* mira: punto del cuarto al que se va la cámara mientras pasa algo ahí */
let mira=null,zoomA=0,DV=null;
let cw,ch,hw,hh,cen,wide=false,SX=0,SY=0,YD=null;
/* Entre tu cuarto y toda la casa la cámara viaja en lugar de saltar */
function encuadre(){const D=at=='casa'&&!vista?DEF.mio:DEF[at];if(!DV||DV.at!=at||calm)return DV={...D,at};const k=1-Math.exp(-DT*5),l=(a,b)=>a+(b-a)*k;for(const q of['c','f'])DV[q]=DV[q].map((v,i)=>l(v,D[q][i]));for(const q of['w','h','m'])DV[q]=l(DV[q],D[q]);return DV}
function camera(){if(zoomA)zoom+=(zoomA-zoom)*(calm?1:Math.min(1,DT*4));cw=cv.clientWidth;ch=cv.clientHeight;const d=Math.min(devicePixelRatio||1,2),w=Math.round(cw*d),h=Math.round(ch*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
  const bar=document.body.classList.contains('bar1');wide=innerWidth>=880&&!bar&&!document.body.classList.contains('enmenu');const D=encuadre(),dk=$('dock').getBoundingClientRect(),x1=wide?dk.left-8:cw,y0=(wide?20:document.body.classList.contains('juego')?14:Math.min(58,ch*.1))+Math.max(0,$('hud').offsetTop-10),y1=wide?ch-10:Math.max(YD=calm||YD==null||wide?dk.top:YD+(dk.top-YD)*Math.min(1,DT*9),ch*.3),z=draft&&!S?.5:1;
  /* En vertical se recorta un poco el cuarto y se centra donde ocurre la acción */
  const sw=x1/(2*D.w*z),sh=(y1-y0)/(2*D.h*z),crop=cl(sh/sw,1,D.m),c=draft&&!S?[1.1,1.02,1.1]:D.c.map((v,i)=>v+(D.f[i]-v)*(D.m>1?(crop-1)/(D.m-1):0)),sc=Math.min(sw*crop,sh*1.05)*zoom;hw=cw/2/sc;hh=ch/2/sc;const ox=(cw/2-x1/2)/sc,oy=((y0+y1)/2-ch/2)/sc;
  if(mira){const k=calm?1:Math.min(1,DT*4);pan=pan.map((v,i)=>v+(mira[i]-c[i*2]-v)*k)}
  const b=[c[0]+pan[0],c[1],c[2]+pan[1]];VB=CB;PK=SX=SY=0;const T=TOMA[toma];
  if(!T||draft&&!S){cen=b.map((v,i)=>v+CB.r[i]*ox+CB.u[i]*oy);tk=0;return}
  /* Paso suave de la vista isométrica a la toma */
  tk=calm?1:Math.min(1,tk+DT*1.6);const e=tk*tk*(3-2*tk),mz=(p,q)=>p+(q-p)*e,s2=Math.min(x1/(2*T.w*(wide&&toma?1.22:1)),(y1-y0)/(2*T.h));VB=basis(norm([1,.88,1]).map((v,i)=>mz(v,norm(T.b)[i])));PK=e/T.d;
  const s=Math.exp(mz(Math.log(sc),Math.log(s2*zoom)));hw=cw/2/s;hh=ch/2/s;cen=b.map((v,i)=>mz(v,T.c[i]+(wide&&toma?[0,0,.25][i]:0)));
  /* El encuadre se corre en pantalla, sin mover la cámara: así nunca se mete en los muebles */
  SX=x1/cw-1;SY=1-(y0+y1)/ch}
const proj=(x,y,z)=>{const p=[x-cen[0],y-cen[1],z-cen[2]];const w=Math.max(.1,1-PK*dot(p,VB.f));return[(dot(p,VB.r)/hw/w+1+SX)*cw/2,(1-SY-dot(p,VB.u)/hh/w)*ch/2]};
const unproj=(sx,sy,y)=>{const a=(sx/cw*2-1-SX)*hw,b=(1-sy/ch*2-SY)*hh,p=cen.map((v,i)=>v+VB.r[i]*a+VB.u[i]*b),t=(y-p[1])/VB.f[1];return p.map((v,i)=>v+VB.f[i]*t)};
const burst=(x,y,z,n=10)=>{for(let i=0;i<n;i++){const a=i/n*6.28;puffs.push({x,y,z,vx:Math.cos(a)*1.3,vy:.9,vz:Math.sin(a)*1.3,t:0,l:.7})}};
const confetti=()=>{for(let i=0;i<90;i++)conf.push({x:R(-4,5),y:R(4,8),z:R(-4,5),r:R(6),c:RI(0,3),v:R(.9,1.8)})};
/* La hora corre suave hasta horaObj, o hasta la hora de la partida; al amanecer salta */
let horaObj=null,horaR=1;
function step3(dt){LP=at=='casa'?LPG:LPC;DT=dt;time+=dt;if(S){const h=horaObj??hora();horaV=h<horaV-.01?h:Math.min(h,horaV+dt*(horaObj!=null?horaR:6))}puffs=puffs.filter(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;return p.t<p.l});conf=conf.filter(p=>{p.y-=p.v*dt;p.r+=dt*4;return p.y>.1});
  const T=LT[at=='arena'?at:toma=='cam'?'directo':!S?'tarde':act=='noche'||horaV>=20.5?'noche':horaV>=17.7?'ocaso':horaV<13?'manana':'tarde'],k=Math.min(1,dt*3);for(const q in LN)for(let i=0;i<LN[q].length;i++)LN[q][i]+=(T[q][i]-LN[q][i])*k}
const nightK=()=>1-Math.min(1,Math.max(0,(LN.sun[0]-.2)/.7));
function lamps(){const n=nightK(),g=(r,a,b)=>[r*n,a*n,b*n];
  if(toma=='cam'){const c=S.C||S.K?lin(miC()):[1,.25,.5],p=calm?1:1+Math.sin(time*1.3)*.12;return[[GX+.25,1.75,GZ+2.1,4.2,1.5+nv(S.gear.cam)*.15,1.35+nv(S.gear.cam)*.14,1.25+nv(S.gear.cam)*.12],[GX-1.5,1.7,GZ-1.2,3.2,...c.map(v=>v*1.7*p+.15)],[GX+1.7,1.9,GZ-1.1,3,.5,.55,1.5*p],[GX+.9,1,GZ+.9,2,.2,.7,.9]]}
  if(at=='cuarto'){const h=S?hogar():{luces:0,tele:0},c=lin(ledC()),k=.35+n*.9,l=h.luces*.22;return[[GX-.6,1.7,GZ-.8,4,...c.map(v=>(v*1.6+.2)*k)],[2.4,1.4,-2.6,4.5,...g(1.6,1.05,.5)],[-2.4,1.8,2.7,4.6,...c.map((v,i)=>(h.tele?[.3,.45,.7][i]:.2)*(.3+n)+[.9,.6,.32][i]*n+v*l*n)],[2.6,2,2.2,5,...c.map((v,i)=>[.8,.55,.3][i]*n+v*l*(.2+n))]]}
  if(at=='parque')return[];if(at=='gimnasio')return[[0,2.2,1,5,.35,.3,.22],[1,1.8,-2,4,.3,.35,.4]];
  if(at=='casa'){const c=lin(ledC()),k=.3+n*.9;return[[GX-.4,1.7,GZ-.2,vista?5:4.6,...c.map(v=>(v*1.5+.25)*k)],vista?[6,2.4,1.5,13,...g(1.7,1.15,.6)]:[-2.4,2,-1,8,...g(1.7,1.15,.6)],[-6.2,1.7,3.6,5.5,...lin(miC()).map(v=>(v*1.2+.3)*n)],vista?[8,2.2,-5,13,...g(1.3,.95,.6)]:[-4.2,1.7,-3.4,5,...g(1.5,1,.55)]]}
  const c=k=>lin(ARC[k]).map(v=>v*1.9+.25);return[[-2,2.6,1.2,7,...c(0)],[1.2,2.6,-2,7,...c(1)],[1.7,3,1.7,6,1,.9,.7]]}
const LPC=ortho(LB,[0,0,0],14,14,40),LPG=ortho(LB,[4.5,0,-.5],19,19,54);let LP=LPC;
function render(){camera();Q=[];drawM(SCN[at],ID);estrena();drawActors();brillaN();for(const p of puffs)draw(PUFF,p.x,p.y,p.z,{s:Math.sin(Math.min(1,p.t/p.l*1.1+.1)*Math.PI)*.95+.02});for(const p of conf)draw(CONF[p.c],p.x,p.y,p.z,{ry:p.r,rx:p.r*.7});
  gl.useProgram(PS.p);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(PS.u.VP,false,LP);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);flush(PS.u);gl.disable(gl.POLYGON_OFFSET_FILL);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(P.p);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...LN.bg,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const vp=ortho(VB,cen,hw,hh,60,PK);for(let i=0;i<16;i+=4){vp[i]+=SX*vp[i+3];vp[i+1]+=SY*vp[i+3]}gl.uniformMatrix4fv(P.u.VP,false,vp);gl.uniformMatrix4fv(P.u.LP,false,LP);light(LN,1,lamps(),VB.f);nieva();/* los copos no hacen sombra */flush(P.u)}
/* Miniaturas y retratos con el mismo motor */
const TH={},LTH={sun:[.95,.8,.62],sky:[.55,.57,.62],gnd:[.48,.42,.42]};
function shot(fn,cy,s,B=CB){const w=cv.width,h=cv.height,z=132;cv.width=cv.height=z;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,z,z);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(P.p);gl.uniformMatrix4fv(P.u.VP,false,ortho(B,[0,cy,0],s,s,9));gl.uniformMatrix4fv(P.u.LP,false,LP);light(LTH,0,[],B.f);Q=[];fn();flush(P.u);const c=document.createElement('canvas');c.width=c.height=z;c.getContext('2d').drawImage(cv,0,0);cv.width=w;cv.height=h;return c}
const TB=basis([.45,.35,1]);
const clone=t=>{const c=document.createElement('canvas');c.width=c.height=132;c.getContext('2d').drawImage(t,0,0);c.setAttribute('aria-hidden','true');return c};
const icon=k=>{TH[k]=TH[k]||(()=>{const m=mk(IC[k]);return shot(()=>drawM(m,ID),k=='mando'?.24:k=='mouse'?.16:.28,{mouse:.33,libro:.38,cam:.38,taco:.38}[k]||.44,TB)})();return clone(TH[k])};
/* Retrato de carta: un poco más lejos para que quepan la corona y los picos */
const faceC=(l,c)=>{const k='c'+JSON.stringify(l)+c;TH[k]=TH[k]||shot(()=>{const p=parts(l,c);drawM(p.torso,mat(0,-.37,0));drawM(p.head,ID)},.3,.52,PB);return clone(TH[k])};
const face=(l,c)=>{const k=JSON.stringify(l)+c;TH[k]=TH[k]||shot(()=>{const p=parts(l,c);drawM(p.torso,mat(0,-.37,0));drawM(p.head,ID)},.24,.43,PB);return clone(TH[k])};
