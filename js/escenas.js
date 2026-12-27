"use strict";
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,H=Math.PI/2;
const LT={manana:{sun:[.86,.8,.68],sky:[.54,.6,.68],gnd:[.46,.42,.38],bg:[.7,.86,.74]},
 tarde:{sun:[.95,.76,.52],sky:[.5,.53,.58],gnd:[.46,.37,.33],bg:[.66,.8,.62]},
 ocaso:{sun:[.86,.46,.34],sky:[.46,.38,.52],gnd:[.42,.3,.34],bg:[.93,.62,.47]},
 noche:{sun:[.2,.25,.42],sky:[.27,.3,.47],gnd:[.25,.22,.31],bg:[.17,.22,.34]},
 arena:{sun:[.42,.42,.56],sky:[.36,.36,.52],gnd:[.27,.22,.34],bg:[.07,.06,.13]},
 directo:{sun:[.3,.27,.3],sky:[.4,.36,.52],gnd:[.34,.26,.42],bg:[.16,.12,.28]}};
let LN={sun:[...LT.tarde.sun],sky:[...LT.tarde.sky],gnd:[...LT.tarde.gnd],bg:[...LT.tarde.bg]};

/* ================= Exterior y cuartos ================= */
function outside(m,seed,x0,x1,z0,z1){const R=rnd(seed),G=0x8fc47a;m.box(90,.4,90,0,-.52,0,G,{r:0});
  for(let i=0;i<26;i++)m.cyl(1+R()*2,.03,R()*40-20,-.125,R()*40-20,0x9dd087,{b:.01,s:20});
  const rx=x1+3.2;m.box(3,.06,90,rx,-.13,0,0x6b6f80,{r:.01});for(let z=-24;z<24;z+=2.2)m.box(.14,.02,1,rx,-.07,z,0xfff0c2,{r:.005});for(const s of[-1,1])m.box(.7,.12,90,rx+s*1.85,-.12,0,0xd9d2c6,{r:.02});
  // casas del barrio
  const house=(x,z,c,rf,ry)=>{const T=new Model();T.box(3,2.2,2.6,0,-.1,0,c,{r:.06});T.lathe([[2.35,0],[2.35,.12],[.1,1.35],[0,1.35]],0,2.05,0,rf,{s:4,ry:Math.PI/4});T.box(.6,1.2,.08,.6,-.1,1.31,0x7a5038,{r:.03});for(const a of[-.8,.75])T.box(.7,.6,.06,a,a<0?.6:1.35,1.31,0xffe0a0,{r:.03,glow:.45});T.box(.4,.9,.4,-.8,2.4,-.3,hx(c,.8));bake(m,T,x,0,z,ry)};
  const H=[0xf2c7a8,0xbfd9e8,0xf4dc9c,0xd6c3e6,0xf0b3ae],F=[0xc65b4a,0x4d7ea8,0x9a6a4a,0x6f5fa0,0x3f8f7a];
  for(let i=0;i<6;i++){house(rx+4,-13+i*5.2,H[i%5],F[(i*2)%5],-Math.PI/2);if(i<5)house(-13+i*5,z0-5.5,H[(i+2)%5],F[(i+1)%5],0)}
  for(let i=0;i<3;i++)house(x0-5.5,-4+i*5.4,H[(i+1)%5],F[(i+3)%5],Math.PI/2);
  const pts=[];for(let i=0;i<900&&pts.length<46;i++){const x=R()*34-19,z=R()*36-17;if(x>x0-1.4&&x<x1+1.2&&z>z0-1.4&&z<z1+1.3)continue;if(Math.abs(x-rx)<2.8||x>rx||x<x0-3.4&&x>x0-8||z<z0-3.4&&z>z0-8)continue;if(pts.some(p=>Math.hypot(p[0]-x,p[1]-z)<1.8))continue;pts.push([x,z]);const s=.8+R()*.5,c=R()<.2?0xf2a65a:R()<.5?0x7dbb5e:0x62a656;
    if(R()<.7){m.cyl(.13*s,.8*s,x,-.1,z,0x96633f,{t:.1*s,s:8});m.ball(.62*s,.6*s,.62*s,x,1.15*s,z,c);m.ball(.42*s,.4*s,.42*s,x+.3*s,.9*s,z+.28*s,c);m.ball(.4*s,.38*s,.4*s,x-.28*s,1.45*s,z+.1*s,c)}else for(let k=0;k<3;k++)m.ball(.32,.28,.32,x+(k-1)*.3,.05,z+(k%2)*.16,c,{s:8})}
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
const DEF={cuarto:{c:[0,.9,.3],f:[-.75,.95,-.1],w:5.75,h:5,m:1.24},base:{c:[-.1,.8,.1],f:[-1.3,.8,-.5],w:5.7,h:4.9,m:1.4},casa:{c:[-.3,.8,.2],f:[-1.6,.8,-.5],w:8.6,h:6.7,m:1.5},arena:{c:[.4,1.1,.4],f:[-.4,.8,-.4],w:6.4,h:5.3,m:1.25},parque:{c:[.3,.7,.3],f:[.2,.7,.2],w:4.3,h:3.7,m:1.4},gimnasio:{c:[-.1,.85,0],f:[.1,.9,.35],w:4.4,h:3.7,m:1.5}};
/* Centro del cuarto gamer dentro de la casa, medidas de la tele y de la pecera */
const GX=-1.6,GZ=-1.35,TELEW=[0,.85,1.45,2.05],PECW=[0,.7,1.1,1.6],PEX=1.7,PEZ_=1.55;
const HUES=[0,0xff5fa8,0x5fd0c5,0x8f7bf0,0x6fd06a,0xffb23e],ledC=()=>S&&HUES[hogar().hue]||(S&&S.C?S.C.c:[0xff6f8d,0x8f7bf0,0x5fd0c5,0xff5fa8][S?S.gear.pc:0]);
/* Tomas con perspectiva: hacia dónde queda la cámara, a qué apunta, media anchura y altura visibles, y distancia */
const TOMA={cam:{b:[.06,.22,1],c:[GX+.02,1.2,GZ+.2],w:.86,h:1.02,d:2.9},equipo:{b:[.45,.8,1.3],c:[-2.6,.95,.62],w:1.74,h:1.6,d:8},club:{b:[.45,.8,1.3],c:[-5,.95,-.66],w:1.84,h:1.7,d:8.4}};
let toma='',tk=0,VB=CB,PK=0;
const BUILD={
 /* Tu casa: cuarto gamer al fondo a la izquierda, recámara a la derecha y sala al frente */
 cuarto(m){const g=S?S.gear:{pc:0,mon:0,per:0,silla:0,cam:0,cama:0},h=S?hogar():{luces:0,sala:0,tele:0,asis:0,pecera:0,masc:0,deco:0,hue:0},nv=S?casaNv():0,C=S&&S.C,c=ledC(),x0=-4.2,x1=4.4,z0=-3.3,z1=4.2,pared=0x4a3f78;outside(m,41,x0,x1,z0,z1);
  room(m,x0,x1,z0,z1,{trim:W0,f1:[0xc9a27c,0xdba673,0xd9ab7e,0xe0b88f,0xb98a63,0x9a7258][nv],f2:[0xbf9771,0xd09a66,0xcfa070,0xd8ae83,0xae7f59,0x8f684f][nv],wall:[0xd8cdb8,0xaed4d6,0xc5d6ee,0xf0dcc8,0xdcd6f0,0xeae6f6][nv],wall2:[0xb9ab93,0x5f9fa8,0x6f8fc4,0xd08f72,0x8a7cc4,0x6a5fc0][nv],h:2.85});
  /* cuarto gamer */
  const G=new Model();G.box(5.3,2.72,.05,-.02,.05,-1.93,pared,{r:.01});G.box(.05,2.72,3.8,-2.56,.05,-.03,hx(pared,.85),{r:.01});G.box(5.3,.9,.05,-.02,.05,-1.89,hx(pared,.72),{r:.02});G.box(5.25,.035,3.7,0,.055,-.08,0x3a3258,{r:.01});G.box(.1,.75,1.9,2.66,.05,-1,W0,{r:.03});
  const z=-1.86;G.box(5,.045,.05,0,2.62,z,c,{glow:1.5,r:.01});if(h.luces>0)G.box(5,.03,.05,0,.96,z,0x5fd0c5,{glow:1.1,r:.01});if(h.luces>1){G.box(.05,.04,3.6,-2.5,2.62,-.08,c,{glow:1.5,r:.01});G.box(5.2,.03,.05,0,.075,1.74,c,{glow:1.5,r:.01})}
  [[-1.500,2.2,0],[-1.240,1.75,1],[-1.020,2.2,1],[-1.500,1.3,2],[-.76,1.75,0],[-1.98,2.2,2],[-1.98,1.3,0],[-1.74,1.75,1],[-2.22,1.75,1]].slice(0,3+h.luces*2).forEach(([x,y,k])=>G.cyl(.27,.04,x,y,z-.04,[c,0x8f7bf0,0x5fd0c5][k],{s:6,rx:H,b:.02,glow:[.75,.6,.5][k]}));
  if(C)escudo3(G,C.n,C.c,undefined,.02,2.12,z,0,.86,.5);else{G.ring(.36,.022,.02,2.08,z+.02,0xff8fb8,{rx:H,glow:1.5,s:26});G.box(.3,.03,.03,.02,2.06,z+.02,0xffe08a,{glow:1.5});G.box(.03,.3,.03,-.05,1.93,z+.02,0xffe08a,{glow:1.5});for(const q of[[.12,2.14],[.2,2.04]])G.ball(.035,.035,.02,q[0],q[1],z+.02,0x8ee6ff,{glow:1.5,s:10})}
  shelf(G,1.42,-1.75,0,1.42);G.box(1.4,.07,.32,1.42,1.98,-1.75,WD);for(let i=0;i<4;i++)G.box(.09,.24+(i%2)*.06,.2,.9+i*.11,2.05,-1.75,[0xf0708a,0x5fd0c5,0xffc93c,0x8f7bf0][i],{r:.01});if(h.deco)plant(G,1.85,-1.75,.55,2.05);
  chair(G,0,.06,0,0,g.silla,c);
  G.box(2.5,.07,.92,.05,.63,.66,g.pc>1?0x3b3458:WD,{r:.03});G.box(2.46,.025,.02,.05,.65,1.125,c,{glow:1.2,r:.008});G.box(2.4,.58,.04,.05,.05,1.05,g.pc>1?0x2f2949:WD2,{r:.02});G.box(.62,.012,.34,-.3,.70,.44,hx(c,.45),{r:.005});G.box(.5,.035,.2,.2,.7,.43,g.per?DK:0xe9e0d2,{r:.015});
  for(let r=0;r<4;r++)for(let i=0;i<11;i++)G.box(.036,.02,.036,-.01+i*.042,.731,.365+r*.043,g.per?DK:0xffffff,{r:.007});if(g.per>1)G.box(.48,.012,.18,.2,.729,.43,c,{r:.004,glow:1.1});
  G.cyl(.05,.03,.95,.7,.72,DK,{s:12});G.cyl(.014,.3,.95,.72,.72,DK,{s:8,b:.004});G.box(.5,.024,.024,.73,.93,.62,DK,{ry:.42,rz:.18,r:.01});G.cyl(.052,.15,.46,.83,.52,DK,{s:14,b:.02});G.ball(.056,.05,.056,.46,.98,.52,0x8a88a0,{s:12});G.ring(.054,.008,.46,.92,.52,c,{glow:1.2});
  G.box(.26,.5,.4,-1.02,.7,.62,g.pc>1?DK:0x6b6584,{r:.03});for(let i=0;i<(g.pc>0?3:1);i++)G.ring(.066,.013,-1.02,.79+i*.155,.83,[c,0x5fd0c5,0x8f7bf0][i],{rx:H,glow:1.4,s:16});G.cyl(.055,.12,-.72,.7,.86,W0,{s:12,b:.01});
  if(h.pet!='gato'&&h.masc<3){G.ball(.06,.06,.055,.74,.75,.92,0xffc93c,{s:10});G.ball(.07,.07,.065,.74,.85,.92,0xffd98a,{s:10});for(const s of[-1,1]){G.cone(.024,.06,.74+s*.04,.9,.92,0xffd98a,{s:6});G.ball(.009,.012,.006,.74+s*.026,.862,.983,DK,{s:6})}}
  if(g.cam>1){G.cyl(.015,1.5,-1.45,.05,.9,DK,{s:6});G.ring(.2,.025,-1.45,1.7,.9,0xfff3d6,{rx:H,ry:.5,glow:1.4})}bake(m,G,GX,0,GZ,0);
  /* recámara */
  windowZ(m,2.3,z0+.05,1.2);bed(m,3.45,-2.05,g.cama,[0xe58a5a,0x4a86d8,0xd9534a,0x3f8f7a][g.cama]);m.box(.5,.5,.5,2.4,.05,-2.95,WD,{r:.04});lamp(m,2.4,-2.95,.55,.45);if(h.deco)poster(m,3.75,1.35,z0+.06,0,0xe0584f,0xffe3b0,1);
  reloj(m,3.03,2.3,z0+.05);if(h.sala>1)rug(m,2.6,-.75,1.9,1,0xf2b8a0,0xfff0dc);
  /* puerta y sala */
  m.box(.08,1.75,.95,x0+.05,.05,1.1,0xfff3e0,{r:.02});m.ball(.05,.05,.05,x0+.13,.9,1.42,0xf2b632,{s:8});
  const sc=[0x8f9bb8,0x5a8fd8,0x5a8fd8,0x6a5fc0][h.sala];if(h.sala){rug(m,-2.55,2.75,1.9,2.4,hx(sc,.8),0xfff0dc);sofa(m,-1.15,2.75,-H,sc,[1,1.6,2.1,2.3][h.sala]);m.box(.6,.34,.9,-2.55,.06,2.75,WD,{r:.05});if(h.sala>1){m.cyl(.09,.05,-2.55,.4,3.0,W0,{s:12});plant(m,-.95,4,.7)}if(h.sala>2){sofa(m,-2.55,4,Math.PI,sc,1.3);m.cyl(.3,.32,-2.6,.06,1.35,0xffc93c,{s:18})}}else{m.ball(.42,.16,.42,-1.7,.18,2.8,0xe58a5a);m.box(.5,.07,.5,-2.5,.06,3.3,0xe9d3ae,{ry:.3,r:.02});m.box(.48,.07,.48,-2.48,.13,3.32,0xd9b98a,{ry:.1,r:.02})}
  /* tele: la imagen se dibuja aparte para que cambie de canal */
  if(h.tele){const w=TELEW[h.tele];m.box(.46,.4,1.1+w*.5,x0+.34,.05,2.75,h.tele>1?DK:WD,{r:.03});m.box(.07,w*.56+.1,w+.1,x0+.24,h.tele>2?.72:.5,2.75,DK,{r:.02});if(h.tele>1)m.box(.12,.08,w*.7,x0+.46,.46,2.75,0x55536b,{r:.03});if(h.tele>2)for(const q of[-1,1]){m.box(.04,1.25,.05,x0+.1,.72,2.75+q*1.2,c,{glow:1.5,r:.01});m.box(.24,.9,.24,x0+.32,.06,2.75+q*1.32,DK,{r:.03})}}else{m.box(.6,.45,.6,x0+.6,.05,2.4,0xd9a066,{ry:.3,r:.02});m.box(.45,.35,.45,x0+.6,.5,2.42,0xd9b98a,{ry:.7,r:.02})}
  /* asistente de voz */
  if(h.asis){const y=h.sala?.4:.06;m.cyl(.085,.15,-2.55,y,2.5,0x4a4860,{s:16,b:.03});m.ring(.07,.012,-2.55,y+.155,2.5,c,{glow:1.8,s:16});if(h.asis>1){m.box(.04,.24,.36,2.4,.55,-2.78,DK,{ry:-1.2,r:.02});m.box(.02,.2,.32,2.42,.57,-2.76,0x9fd4ff,{ry:-1.2,r:.01,glow:.8})}}
  /* pecera */
  if(h.pecera){const w=PECW[h.pecera];m.box(w+.1,.5,.5,PEX,.05,PEZ_,h.pecera>1?W0:WD,{r:.03});m.box(w,.06,.42,PEX,.55,PEZ_,DK,{r:.01});m.box(w-.04,.05,.38,PEX,.6,PEZ_,0xf2dca4,{r:.01});m.box(w-.02,.52,.03,PEX,.6,PEZ_-.19,0x4fb0e6,{r:.005,glow:.55});for(const q of[-1,1])for(const e of[-1,1])m.box(.025,.55,.025,PEX+q*(w/2-.015),.58,PEZ_+e*.19,DK,{r:.004});m.box(w,.05,.12,PEX,1.13,PEZ_-.13,DK,{r:.01});m.box(w-.1,.02,.08,PEX,1.115,PEZ_-.12,0xcff2ff,{glow:1.6,r:.004});for(let i=0;i<2+h.pecera*2;i++)m.ball(.025,.1+(i%3)*.04,.025,PEX-w/2+.12+i*(w-.24)/(1+h.pecera*2),.7+(i%3)*.04,PEZ_-.08,[0x5fae62,0x7cc173,0xf0708a][i%3],{s:8});if(h.pecera>1){m.box(.14,.16,.12,PEX+w*.2,.64,PEZ_,0xc9b8a0,{r:.03});m.cone(.09,.1,PEX+w*.2,.8,PEZ_,0xe0584f,{s:6})}}
  /* mascota */
  if(h.masc){m.cyl(.36,.1,3.75,.06,3.6,0x8a78d6,{s:20});m.cyl(.27,.06,3.75,.12,3.6,0xfff0dc,{s:20});if(h.masc>1){for(const q of[0,1])m.cyl(.1,.06,2.95+q*.26,.06,3.85,q?0x4a86d8:0xe0584f,{s:14});m.ball(.08,.08,.08,2.5,.14,3.3,0xf0c04e,{s:10})}if(h.masc>2){m.cyl(.06,1.1,4.05,.06,2.7,0xd9b98a,{s:10});m.box(.5,.07,.5,4.05,.06,2.7,0x8a78d6,{r:.03});m.box(.5,.07,.5,4.05,1.12,2.7,0x8a78d6,{r:.03})}}
  /* decoración */
  if(h.deco){plant(m,4,-.55,1.05);plant(m,-3.85,4,.8)}if(h.deco>1){m.ball(.2,.24,.06,1.9,.36,-.2,0xc4503c,{rx:-.2});m.ball(.15,.16,.06,1.9,.62,-.25,0xc4503c,{rx:-.2});m.box(.05,.62,.04,1.9,.7,-.33,WD2,{rx:-.2,r:.01});poster(m,x0+.07,1.25,3.95,H,0x3f8f7a,0xffd257,2)}
  if(h.deco>2){const T=new Model();T.box(.7,1.5,.6,0,0,0,0x5a3fb0,{r:.04});T.box(.6,.42,.04,0,.88,.3,0x7fd6ff,{r:.01,glow:.9});T.box(.7,.2,.3,0,.62,.36,DK,{r:.03,rx:.2});T.cyl(.015,.12,-.15,.82,.4,W0,{s:6,b:.003});T.ball(.035,.035,.035,-.15,.95,.4,0xff5f5f,{s:8,glow:.6});T.box(.66,.18,.06,0,1.36,.29,c,{r:.02,glow:1.2});bake(m,T,3.95,.05,1.1,-.5)}},
 /* Sede del equipo que te fichó: el piso depende de la liga, lo demás de las mejoras */
 base(m){const C=club(),D=C.sede,x0=-4.4,x1=4.2,z0=-3.9,z1=4,c=C.c,t=C.t,j=D.jue;outside(m,59,x0,x1,z0,z1);
  room(m,x0,x1,z0,z1,{trim:W0,f1:[0xc9b79c,0xb9c0cc,0x9fa8bd,0x858fae][t],f2:[0xbfac90,0xaeb6c4,0x949eb5,0x7a85a5][t],wall:[0xf1dfc4,0xe6e9ee,0xd9def0,0xcfd4ec][t],wall2:c});
  if(j>1)m.box(2.9,.03,7.4,-2.95,.055,-.1,0x4a4d68,{r:.01});
  for(let i=0;i<5;i++){chair(m,BS[i].x,.06,BS[i].z,H,j,c);desk(m,BS[i].x+.02,.06,BS[i].z,H,{pc:j,mon:j,per:j,cam:0,top:j>1?0x4d4a5e:WD},c,1.36)}
  board(m,-.15,1,z0+.05,0,1.8);escudo3(m,C.n,c,undefined,-2,1.62,z0+.06,0,1.15);escudo3(m,C.n,c,undefined,x0+.13,1.45,-.4,H,1.05,D.luz>2?.7:.25);
  // sala y tele
  const sc=hx(c,.8);if(D.sala){rug(m,2.35,-1.75,3,2.1,hx(c,.75),W0);sofa(m,2.15,-.55,Math.PI,sc,[0,1.9,2.2,2.4][D.sala]);m.box(1,.34,.5,2.15,.06,-1.95,WD,{r:.04});m.cyl(.05,.12,1.85,.41,-1.85,W0,{s:10})}
  if(D.sala>1)sofa(m,3.75,-1.98,-H,sc,1.6);else if(D.sala)for(const z of[-2.35,-1.6])m.ball(.36,.17,.36,3.65,.2,z,0xffc93c);else{m.ball(.38,.16,.38,1.7,.2,-.7,0xe58a5a);m.box(.6,.42,.5,2.7,.05,-.8,0xd9a066,{ry:.3,r:.02})}
  if(D.sala>2){plant(m,3.85,-.6,.9);m.ball(.3,.17,.3,1.05,.2,-1.7,0xffc93c)}
  if(D.tele){const w=[0,1.15,1.65,2.15][D.tele],y=D.tele>1?.95:.72;m.box(w*.9,.5,.4,2.15,.05,z0+.28,D.tele>1?DK:WD,{r:.03});m.box(w+.1,w*.56+.1,.07,2.15,y,z0+.12,DK,{r:.02});m.box(w,w*.56,.02,2.15,y+.05,z0+.165,0x3a8a5c,{r:.01,glow:.55});
   /* en la pantalla, el mapa de la partida */
   for(const q of[-1,1]){m.box(w*.7,.03,.012,2.15,y+.05+w*(q<0?.09:.47),z0+.178,0xf3dfae,{glow:.6,r:.004});m.box(.03,w*.4,.012,2.15+q*w*.34,y+.05+w*.08,z0+.178,0xf3dfae,{glow:.6,r:.004})}for(let i=0;i<8;i++)m.ball(.035,.035,.012,2.15+((i*37)%50/50-.5)*w*.6,y+.05+w*(.12+(i*23)%32/100),z0+.186,i%2?0xff6f5f:0x6fb4ff,{s:8,glow:.9});
   if(D.tele>2)for(const q of[-1,1])m.box(.22,1,.22,2.15+q*1.28,.05,z0+.25,DK,{r:.03})}else poster(m,2.3,1.15,z0+.06,0,DK,c,0);
  // cocina
  const k=D.coc;if(k){m.cyl(.72,.06,2.6,.6,2.1,k>1?W0:WD,{s:26,b:.02});m.cyl(.08,.56,2.6,.05,2.1,WD2,{s:10});m.cyl(.3,.03,2.5,.66,2.05,0xe9d3ae,{s:18,b:.01});m.cyl(.26,.02,2.5,.685,2.05,0xf2a03d,{s:18,b:.005});for(let i=0;i<5;i++)m.cyl(.045,.012,2.5+Math.cos(i*1.26)*.15,.7,2.05+Math.sin(i*1.26)*.15,0xc4503c,{s:8,b:.003});for(let i=0;i<3;i++)m.cyl(.045,.13,2.9+(i%2)*.12,.66,1.9+i*.17,[0xe0584f,0x5fd0c5,0xffd257][i],{s:8,b:.01})}else{m.box(.7,.42,.6,2.6,.05,2.1,0xd9a066,{ry:.3,r:.02});m.box(.55,.05,.55,2.6,.48,2.1,0xe9d3ae,{ry:.5,r:.01})}
  if(k>1){m.box(.85,1.7,.7,x0+.55,.05,3.45,0xd4432d,{r:.06});m.box(.04,1.1,.45,x0+.98,.45,3.4,0xffe9c0,{r:.02,glow:.8});for(let i=0;i<9;i++)m.cyl(.05,.14,x0+1.02,.52+Math.floor(i/3)*.33,3.25+(i%3)*.15,[0xffd257,0x5fd0c5,0xf0708a][i%3],{s:8,b:.01})}else if(k){m.box(.6,.8,.6,x0+.45,.05,3.45,W0,{r:.05});m.box(.5,.32,.4,x0+.42,.86,3.45,DK,{r:.03})}
  if(k>2){m.box(2.3,.72,.5,.1,.05,3.6,W0,{r:.03});m.box(2.4,.06,.58,.1,.77,3.6,0x5d6478,{r:.02});m.box(.42,.3,.34,-.65,.83,3.6,0xc8d2da,{r:.04});m.ball(.2,.07,.2,.2,.88,3.6,0x7fd0c0,{s:12});for(let i=0;i<4;i++)m.ball(.07,.07,.07,.12+(i%2)*.15,.95,3.54+(i>1)*.13,[0xe0584f,0xf2a03d,0x7cc173,0xf2b632][i],{s:8})}
  // luces
  if(D.luz){m.box(.06,.08,6.4,x0+.06,2.15,-.2,c,{r:.02,glow:1});[[-3.25,1.95],[-3.5,1.52],[-3,1.52]].forEach(([x,y],i)=>m.cyl(.24,.04,x,y,z0+.05,[c,0x8f7bf0,0x5fd0c5][i],{s:6,rx:H,b:.02,glow:.7}))}
  if(D.luz>1){m.box(8.3,.06,.05,-.1,2.24,z0+.05,c,{glow:1.3,r:.01});m.box(.05,.03,7.4,-1.48,.07,-.1,c,{glow:1.2,r:.005})}
  if(D.luz>2){m.ring(.72,.03,-2,1.62+.0,z0+.08,c,{rx:H,glow:1.6,s:30});m.box(.05,.03,7.4,-4.3,.07,-.1,c,{glow:1.2,r:.005})}
  plant(m,3.85,.75,1);plant(m,-3.95,-3.45,1);lamp(m,3.9,-3.5);reloj(m,3.62,2.05,z0+.05)},
 /* Parque: una pista alrededor del lago */
 parque(m){const R=rnd(17);m.box(120,.4,120,0,-.4,0,0x8fc47a,{r:0});for(let i=0;i<30;i++)m.cyl(.7+R()*1.6,.02,R()*26-13,-.005,R()*26-13,0x9dd087,{b:.005,s:18});
  m.lathe([[4.05,0],[4.05,.05],[2.55,.05],[2.55,0]],0,0,0,0xe2b98a,{s:56});m.lathe([[4.15,0],[4.15,.07],[4.03,.07],[4.03,0]],0,0,0,W0,{s:56});m.lathe([[2.57,0],[2.57,.07],[2.45,.07],[2.45,0]],0,0,0,W0,{s:56});
  for(let i=0;i<22;i++){const a=i/22*6.283;m.box(.03,.012,.36,Math.cos(a)*3.3,.052,Math.sin(a)*3.3,W0,{ry:-a,r:.004})}
  m.cyl(1.75,.05,0,0,0,0x6fc3e8,{s:36,glow:.12});for(let i=0;i<16;i++){const a=i*.393+R()*.1;m.ball(.17+R()*.08,.1,.15,Math.cos(a)*1.8,.04,Math.sin(a)*1.8,i%2?0xc9c4bb:0xb5aea4,{s:8})}for(const[x,z]of[[-.7,.6],[.5,-.9],[.9,.5]]){m.cyl(.17,.02,x,.05,z,0x5fae62,{s:12,b:.005});m.ball(.05,.05,.05,x,.09,z,0xff9fc0,{s:8})}
  const arbol=(x,z,s,c)=>{m.cyl(.13*s,.9*s,x,-.02,z,0x96633f,{t:.1*s,s:8});m.ball(.66*s,.62*s,.66*s,x,1.3*s,z,c);m.ball(.44*s,.42*s,.44*s,x+.32*s,1.02*s,z+.28*s,c);m.ball(.42*s,.4*s,.42*s,x-.3*s,1.62*s,z+.1*s,c)};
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
 casa(m){const K=S.K,h=K.house,x0=-6.6,x1=6.3,z0=-5.3,z1=5.7,c=K.c;outside(m,83,x0,x1,z0,z1);
  room(m,x0,x1,z0,z1,{trim:W0,f1:0xd9a873,f2:0xcf9c66,wall:0xf6e4cc,wall2:hx(c,.95),h:2.6});
  // sala de juego
  m.box(3.7,.03,8.1,-4.7,.055,-1.15,h.pc?0x4a4d68:0xb58a63,{r:.01});if(h.pc>1)for(const s of[-1,1])m.box(.05,.03,8.1,-4.7+s*1.84,.07,-1.15,c,{glow:1.1,r:.005});
  for(let i=0;i<5;i++){chair(m,KS[i].x,.06,KS[i].z,H,h.pc,c);desk(m,KS[i].x+.02,.06,KS[i].z,H,{pc:h.pc,mon:h.pc,per:h.pc,cam:0,top:h.pc>1?0x3b3440:WD},c,1.42)}
  m.box(.06,.1,3,x0+.06,2.3,1.6,c,{r:.02,glow:.5});escudo3(m,K.n,c,K.e,x0+.1,1.62,1.6,H,1.2);m.box(.36,.08,2.6,x0+.24,1.35,-2.6,WD,{r:.02});m.box(.36,.08,2.6,x0+.24,1.95,-2.6,WD,{r:.02});
  // sala táctica
  board(m,-1,1.05,z0+.05,0,h.tac?2.3:1.3);if(h.tac>0){m.box(1.9,.08,.95,-1,.62,-3.2,WD,{r:.03});for(const a of[-.75,.75])m.box(.1,.6,.7,-1+a,.03,-3.2,WD2)}if(h.tac>1){m.box(1.1,.72,.06,.95,1.2,z0+.06,DK,{r:.02});m.box(1,.62,.03,.95,1.25,z0+.1,0x7fb8ff,{r:.01,glow:.8})}if(h.tac>2){m.box(.9,.04,.6,-1,.71,-3.2,0x5fae62,{r:.01,glow:.4});for(let i=0;i<6;i++)m.cyl(.04,.08,-1.3+(i%3)*.3,.74,-3.35+Math.floor(i/3)*.3,i<3?0x4a86d8:0xe0584f,{s:8,glow:.3})}
  reloj(m,2.55,2.2,z0+.05);
  // cocina
  const kc=h.coc?0xf6f1e6:0xd9c3a0;m.box(3.6,.85,.7,4,.05,z0+.45,kc,{r:.03});m.box(3.7,.08,.78,4,.88,z0+.46,h.coc>1?0x5d6478:WD,{r:.02});m.box(.85,1.9,.75,1.75,.05,z0+.46,h.coc?0xe0584f:0xe9e4da,{r:.07,k:3});m.box(.04,.5,.05,2.05,.9,z0+.86,0xd8dde2,{r:.01});m.box(.7,.5,.04,3.4,.25,z0+.81,DK,{r:.02});m.box(.5,.28,.02,3.4,.34,z0+.84,0xffb35c,{r:.01,glow:.6});m.cyl(.16,.2,3.4,.96,z0+.45,0xe0584f,{s:14});if(h.coc)for(let i=0;i<3;i++)m.box(.85,.6,.4,2.9+i*.95,1.6,z0+.22,hx(c,.95),{r:.03});if(h.coc>1)for(let i=0;i<4;i++)m.ball(.07,.07,.07,4.6+(i%2)*.14,1,z0+.4+(i>1)*.14,[0xe0584f,0xf2a03d,0x7cc173,0xf2b632][i],{s:8});if(h.coc>2){m.box(.5,.55,.4,5.4,.96,z0+.4,0xc8d2da,{r:.05});m.box(.3,.12,.02,5.4,1.2,z0+.61,0x5fd0c5,{r:.01,glow:.8})}
  m.cyl(.95,.08,3.8,.62,-2.55,WD,{s:28,b:.02});m.cyl(.1,.6,3.8,.03,-2.55,WD2,{s:10});m.ball(.26,.09,.26,3.8,.76,-2.55,0xf2c063,{s:12});for(let i=0;i<5;i++){const a=i*1.257+.3;m.cyl(.2,.38,3.8+Math.cos(a)*1.35,.05,-2.55+Math.sin(a)*1.35,hx(c,.9),{s:14});}
  // sala
  rug(m,1.1,.35,3.2,2.3,hx(c,.8),0xfff0dc);sofa(m,1.1,-.75,0,hx(c,.75),2.3);m.box(1.5,.34,.42,1.1,.05,1.75,WD2,{r:.03});m.box(1.35,.78,.06,1.1,.42,1.75,DK,{r:.02});m.box(.9,.06,.02,1.1,.8,1.79,c,{glow:.8,r:.01});
  // dormitorios
  for(let i=0;i<4;i++)bed(m,-5.6+i*1.62,4.45,h.dor,h.dor?[c,0x4a86d8,0xf2a03d,0x5fae62][i]:0xb9b0a4);m.box(6.7,.62,.1,-3.2,.03,3.12,W0,{r:.03});if(h.dor>1)for(let i=0;i<3;i++)m.ball(.09,.09,.09,-4.8+i*1.62,.75,3.12,0xffe2a0,{s:8,glow:1});
  // estudio
  if(h.est){m.box(1.9,.05,1.6,1.5,.05,4.6,DK,{r:.02});m.box(1.9,1.35,.1,1.5,.05,3.75,hx(c,.9),{r:.03});m.ball(.25,.25,.03,1.5,.9,3.82,W0);m.cyl(.03,.95,2.55,.05,5.2,DK,{s:8});m.box(.2,.16,.26,2.55,1,5.15,DK,{r:.03,ry:-.8});if(h.est>1)for(const a of[.5,2.6]){m.cyl(.02,1.5,a,.05,5.3,DK,{s:6});m.ring(.2,.03,a,1.6,5.3,0xfff3d6,{rx:H,glow:1.2})}if(h.est>2)m.box(1.5,.07,.05,1.5,1.45,3.8,0xff6f8d,{glow:1.3,r:.02})}
  // gimnasio
  if(h.gym){m.box(2.2,.05,2,4.9,.055,4.5,0x54586e,{r:.02});m.box(.42,.12,1.2,4.6,.4,4.5,0xe0584f,{r:.05});for(const z of[4.05,4.95])m.box(.34,.36,.08,4.6,.05,z,DK);m.box(.3,.5,1.3,5.85,.05,4.5,DK,{r:.03});for(let i=0;i<3;i++)m.ball(.12,.12,.12,5.85,.64,4.1+i*.4,[0x4a86d8,0xf2b632,0x5fae62][i],{s:10});if(h.gym>1){m.cyl(.16,.75,4.1,.95,5.3,0xe0584f,{s:14});m.cyl(.02,.8,4.1,1.7,5.3,DK,{s:6})}if(h.gym>2){m.box(.7,.12,1.5,3.6,.08,4.4,DK,{r:.04});m.box(.6,.7,.06,3.6,.2,3.7,DK);m.box(.4,.2,.03,3.6,.85,3.74,0x5fd0c5,{glow:.9})}}
  // tienda del club
  if(h.mer){m.box(.5,1.5,1.9,5.95,.05,.9,WD,{r:.03});for(let i=0;i<4+h.mer*2;i++)m.box(.3,.34,.26,6.17,.2+Math.floor(i/4)*.45,.25+(i%4)*.42,[c,W0,DK][i%3],{r:.05});m.box(.06,.3,1.6,6.1,1.55,.9,c,{glow:.4,r:.02})}else{m.box(.7,.5,.6,5.7,.05,.8,0xd9a066,{ry:.3});m.box(.5,.4,.5,5.6,.55,.85,0xd9b98a,{ry:.7})}
  plant(m,-2.4,-4.8,1.1);plant(m,5.8,-.9,1.1);plant(m,-2.35,2.6,.9);lamp(m,2.9,-.95);poster(m,x0+.07,1.2,4.4,H,DK,c,0);
  },
 arena(m){const D=0x2a2540;m.box(60,.4,60,0,-.6,0,0x1d1930,{r:0});m.box(11,.5,11,0,-.25,0,D,{r:.08});m.box(10.6,.05,10.6,0,.24,0,0x3b3560,{r:.02});
  for(const s of[0,1]){const T=new Model(),c=s?ARC[1]:ARC[0];T.box(6.6,.06,.08,.9,.27,5.35,c,{glow:1.3,r:.01});T.box(9.6,3.3,.2,0,.2,-5.2,0x211d36,{r:.05});T.box(5.4,2.1,.06,.7,.95,-5.07,hx(c,.55),{r:.04,glow:.5});T.box(5.1,.12,.03,.7,1.15,-5.03,c,{glow:1.3,r:.01});escudo3(T,ARC[s?4:3]||'',c,s?0:ARC[5],.7,2.1,-5,0,1.75,.6);for(let i=0;i<6;i++)T.box(.12,2.9,.08,-4.4+(i>2?i*.28+7.7:i*.28),.3,-5.05,i%2?c:0x5a5480,{glow:i%2?1:.2,r:.02});bake(m,T,0,0,0,s?0:H)}
  for(let k=0;k<2;k++)for(let i=0;i<5;i++){const p=AS[k][i],ry=k?0:H;chair(m,p.x,.29,p.z,ry,3,ARC[k]);desk(m,p.x+(k?0:.02),.29,p.z,ry,{pc:0,mon:1,per:2,cam:0,top:0x4b4570},ARC[k],1.06)}
  for(let i=0;i<4;i++){const a=[[-5.2,-5.2],[5.4,-5.2],[-5.2,5.4]][i%3];m.box(.3,4.6,.3,a[0],-.2,a[1],0x4a4568,{r:.02})}
  if(ARC[2]){m.cyl(.45,.55,1.7,.27,1.7,0x5b3b32,{s:20});m.cyl(.5,.08,1.7,.8,1.7,0xf4bf3a,{s:20,glow:.4})}}
};
/* Asientos */
const CAM=[-1.3,.1],AN=[[2.15,-.62,Math.PI],[1.55,-.62,Math.PI],[2.75,-.62,Math.PI],[3.62,-2.35,-H],[3.62,-1.6,-H]],CO=[0,1,2,3,4].map(i=>[2.6+Math.cos(i*1.257+.3)*1.08,2.1+Math.sin(i*1.257+.3)*1.08,Math.atan2(-Math.cos(i*1.257+.3),-Math.sin(i*1.257+.3))]);
const SEAT={x:GX,z:GZ},CAMA={x:3.45,z:-1.95},BS=[0,1,2,3,4].map(i=>({x:-2.75,z:-2.95+i*1.42})),KS=[0,1,2,3,4].map(i=>({x:-5.15,z:-4.4+i*1.5})),AS=[[0,1,2,3,4].map(i=>({x:-2.9,z:-1.25+i*1.1})),[0,1,2,3,4].map(i=>({x:-1.25+i*1.1,z:-2.9}))];
let ARC=[0x4a86d8,0xe0584f,0],crowd=null;
function buildCrowd(){if(crowd)return;const R=rnd(5);crowd=[0,1,2,3].map(g=>mk(m=>{for(let r=0;r<3;r++)for(let i=0;i<15;i++){if((i+r*2)%4!=g)continue;for(const s of[0,1]){const u=-4.8+i*.82+R()*.2,v=7+r*1.1,x=s?u:v,z=s?v:u,y=-.5+r*.05,c=[0x6f5fa0,0x4d7ea8,0xa85a6a,0x5a8a7a,0x8a7a5a][Math.floor(R()*5)];m.ball(.24,.32,.2,x,y+.25,z,c,{s:8});m.ball(.2,.2,.2,x,y+.68,z,SKIN[Math.floor(R()*5)],{s:9});m.ball(.215,.18,.215,x-(s?0:-.03),y+.74,z+(s?.03:0),HAIRC[Math.floor(R()*7)],{s:9});if(R()<.55)m.cyl(.025,.34,x+.2,y+.75,z,s?ARC[1]:ARC[0],{s:6,glow:1.4,b:.005,rz:-.2})}}}))}
function rebuild(k){const f=BUILD[k];relojK=k;if(SCN[k])SCN[k].free();SCN[k]=mk(f)}
function setScene(k,force){const sig=k+JSON.stringify(k=='cuarto'?[S&&S.gear,S&&hogar(),S&&S.C&&S.C.n,S&&S.C&&S.C.c]:k=='base'?[S.C.n,S.C.c,S.C.t,club().sede]:k=='casa'?[S.K.house,S.K.c,S.K.e]:ARC);if(sig==sceneKey&&!force)return;if(k=='arena'&&crowd&&sig!=sceneKey){crowd.forEach(c=>c.free());crowd=null}const ch=k!=sceneKey.split(/[\[{]/)[0];sceneKey=sig;at=k;rebuild(k);if(k=='arena')buildCrowd();if(ch){zoom=1;pan=[0,0];actors={};mood3d=null}}
/* Los escudos se dibujan aparte y llegan un instante después */
ESC.avisar(()=>{if(SCN[at])rebuild(at)});
/* vista: 0 el lugar normal de la etapa, 1 el otro (la sede del equipo, o tu casa si ya tienes club) */
let vista=0;const homeScene=()=>S.K?vista?'cuarto':'casa':S.C&&vista?'base':'cuarto';

/* ================= Actores ================= */
let at='cuarto',time=0,zoom=1,pan=[0,0],puffs=[],conf=[],actors={},mood3d=null,act=null,draft=null,arena=null;
function actor(id,l,c,t){let a=actors[id];const same=a&&a.k==t.k;if(!a)a=actors[id]={x:t.x,z:t.z,ry:t.ry||0,ph:Object.keys(actors).length*1.7};a.k=t.k;
  const dx=t.x-a.x,dz=t.z-a.z,d=Math.hypot(dx,dz);
  if(d>.06&&!calm){const v=Math.min(d,(at=="casa"?6.5:d>3?4.2:2.8)*DT);a.x+=dx/d*v;a.z+=dz/d*v;let q=Math.atan2(dx,dz)-a.ry;q=Math.atan2(Math.sin(q),Math.cos(q));a.ry+=q*Math.min(1,DT*12);person(l,c,a.x,fl(),a.z,a.ry,'walk',time+a.ph);return false}
  a.x=t.x;a.z=t.z;if(t.hide)return true;let q=(t.ry||0)-a.ry;q=Math.atan2(Math.sin(q),Math.cos(q));a.ry+=q*Math.min(1,DT*10);person(l,c,a.x,fl()+(t.y||0),a.z,t.p=='sleep'?t.ry||0:a.ry,t.p,time+a.ph);return true}
const fl=()=>at=='arena'?.29:.06;let DT=.016;
const seat=(p,pose,ry=H)=>({k:'s'+pose,x:p.x,z:p.z,ry,p:pose});
/* Lugar y pose según la acción en curso */
function placeMe(){const k=act;if(at=='cuarto'){const h=hogar();if(toma=='cam')return seat(SEAT,'stream',0);if(k=='mac')return{k:'sofa',x:-1.25,z:2.75,ry:-H,p:'watch',y:-.02};if(k=='rest'||k=='noche'||k=='krest')return{k,x:CAMA.x,z:CAMA.z,ry:0,p:'sleep',y:.47};if(k)return seat(SEAT,'stream',0);if(S.energy<15)return seat(SEAT,'sad',0);
   /* Sin nada que hacer se mueve por la casa según lo que haya */
   const q=Math.floor(time/13)%4;if(q==1&&h.sala)return{k:'sofa',x:-1.25,z:2.75,ry:-H,p:'sit',y:-.02};if(q==2&&h.pecera)return{k:'pez',x:PEX-.2,z:PEZ_+.75,ry:Math.PI,p:'stand'};if(q==3&&h.masc)return{k:'pet',x:2.6,z:2.75,ry:.9,p:'sip'};return seat(SEAT,'stream',0)}
  return lugarE(S.me.role)}
/* Dónde se pone cada quien en la sede; tú siempre tienes el mejor asiento */
function lugarE(r){const k=act,i=r==S.me.role?0:r<S.me.role?r+1:r;
  if(k=='noche')return{k,x:3.4,z:r*.8,ry:H,p:'stand',hide:1};
  if(k=='eanal')return{k,x:AN[i][0],z:AN[i][1],ry:AN[i][2],p:'watch',y:-.02};
  if(k=='econv')return{k,x:CO[i][0],z:CO[i][1],ry:CO[i][2],p:['sip','talk','stand','talk','sip'][i]};
  if(toma=='equipo'&&(gesto=='celebra'||gesto=='sufre'))return seat(BS[r],gesto=='celebra'?'cheer':'sad');
  return seat(BS[r],'type')}
function placeTeam(p,i){const k=act,out=n=>({k,x:5.7,z:2.7,ry:H,p:'stand',hide:1});
  if(k=='ktac')return{k,x:-2.2+i*.62,z:-3.95+(i%2)*.0+(S.K.house.tac?1.75:.6),ry:Math.PI,p:i==2?'talk':'stand'};
  if(k=='kcont')return{k,x:.75+i*.4,z:4.5+(i%2)*.5,ry:.7,p:i%2?'cheer':'talk'};
  if(k=='krest'){const a=i*1.257+.3;return{k,x:3.8+Math.cos(a)*1.3,z:-2.55+Math.sin(a)*1.3,ry:Math.atan2(-Math.cos(a),-Math.sin(a)),p:i%2?'sit':'watch',y:-.08}}
  if((k=='kspon'||k=='kscout')&&p.me)return out();
  if(toma=='club'&&(gesto=='celebra'||gesto=='sufre'))return seat(KS[p.role],gesto=='celebra'?'cheer':'sad');
  if(k=='noche'){if(i<4)return{k,x:-5.6+i*1.62,z:4.55,ry:0,p:'sleep',y:.47};return{k,x:1.1,z:-.7,ry:0,p:'sit',y:-.06}}
  return seat(KS[p.role],'type')}
/* Ejercicio: r es el ritmo de 0 a 1 y a el ángulo en la pista */
const ejer={t:0,r:.3,a:-.6,eq:0};
const PESA=mk(m=>{m.cyl(.022,1.3,.65,0,0,0xc8d2da,{rz:H,s:8,b:.004});for(const s of[-1,1]){m.cyl(.19,.09,s*.52+.045,0,0,0xe0584f,{rz:H,s:18});m.cyl(.14,.07,s*.6+.035,0,0,0x4a86d8,{rz:H,s:16})}});
const PATO=mk(m=>{m.ball(.13,.09,.18,0,.05,0,W0,{s:12});m.ball(.07,.075,.07,0,.18,.13,W0,{s:10});m.cone(.03,.07,0,.17,.19,0xf2a03d,{s:6,rx:H});for(const s of[-1,1])m.ball(.009,.012,.009,s*.045,.2,.185,DK,{s:6})});
const GENTEP=[{skin:3,hair:2,hc:0,gl:0,beard:0,hs:0},{skin:0,hair:6,hc:4,gl:0,beard:1,hs:0},{skin:4,hair:3,hc:0,gl:2,beard:0,hs:0}];
function ejercita(){const e=ejer,c=S.K?S.K.c:S.C?S.C.c:SHIRT[S.me.look.sh],mv=calm?0:DT;e.t+=mv*(.55+e.r*.75);
  if(at=='parque'){e.a+=mv*(.2+e.r*.42);const corre=(l,k,a,r,t)=>person(l,k,Math.cos(a)*r,.05,Math.sin(a)*r,-a,'run',t);
    corre(S.me.look,c,e.a,3.3,e.t);if(e.eq&&S.C)S.C.mates.filter(p=>p.role!=S.me.role).forEach((p,i)=>corre(p.look,c,e.a-.27*(i+1)+Math.sin(e.t*.6+i*2)*.03,3.3+(i%2?.36:-.36),e.t+i*.37));
    mark3(Math.cos(e.a)*3.3,1.85,Math.sin(e.a)*3.3);
    const b=-time*(calm?0:.13)+2.2;person(GENTEP[0],0x8a78d6,Math.cos(b)*4.45,0,Math.sin(b)*4.45,Math.PI-b,'walk',time*.7);draw(PERRO,Math.cos(b-.15)*4.4,0,Math.sin(b-.15)*4.4,{ry:Math.PI-b,s:1.1});
    person(GENTEP[1],0x5fae62,-3.75,.12,-4.35,Math.PI/4,'talk',time);
    for(let i=0;i<3;i++){const p=time*(calm?0:.25)+i*2.1,r=.75+i*.25;draw(PATO,Math.cos(p)*r,.05+(calm?0:Math.sin(time*2+i)*.01),Math.sin(p)*r,{ry:-p})}
    pan=[Math.cos(e.a)*2.7,Math.sin(e.a)*2.7]}
  else{const x=.1,z=.75,ry=.7;person(S.me.look,c,x,.1,z,ry,'lift',e.t);const d=(MANO[0]-x)*Math.sin(ry)+(MANO[2]-z)*Math.cos(ry);draw(PESA,x+Math.sin(ry)*d,MANO[1],z+Math.cos(ry)*d,{ry});mark3(x,2.35,z);
    CAM.forEach((q,i)=>person(GENTEP[i],[0x8a78d6,0x5fae62][i],-2.35,.21,q,-H,'run',time*.8+i));person(GENTEP[2],0xf2a03d,2.35,.06,1.7,.6,'cheer',time*.45)}}
function drawActors(){
  if(draft&&!S){person(draft.look,SHIRT[draft.look.sh],1.1,.09,1.1,.75+Math.sin(time*.5)*.25,'stand',time,1.35);draw(CAT,2.2,.1,1.9,{ry:.4});return}
  manecillas();if(at=='parque'||at=='gimnasio')return ejercita();
  if(at=='cuarto'){const h=hogar(),cam=toma=='cam',me=actor('me',{...S.me.look,hs:cam?1:S.me.look.hs},S.K?S.K.c:S.C?S.C.c:SHIRT[S.me.look.sh],placeMe()),u=gesto=='celebra'||gesto=='sufre',en=me&&actors.me.k=='sstream'&&!u;
    draw(RATON,en?MANO[0]:GX-.27,.715,en?Math.max(GZ+.36,MANO[2]+.03):GZ+.42,{ry:.1});if(!cam||tk<.3)drawM(monis(),mat(GX,0,GZ));
    S.troph.slice(-3).forEach((t,i)=>draw(TROPHY[t.g],GX+1.42+i*.2,2.05,GZ-1.75,{s:.6}));vida(h,cam)}
  if(at=='base'){const C=S.C;for(const p of C.mates)if(p.role!=S.me.role)actor('m'+p.role,p.look,C.c,lugarE(p.role));const t=placeMe();if(actor('me',S.me.look,C.c,t))mark3(t.x,1.75,t.z);if(!toma)actor('co',COACH,0x4a4f68,act=='eanal'?{k:act,x:.75,z:-3.3,ry:.9,p:'talk'}:{k:'c'+(Math.floor(time/7)%3),x:-3.75,z:[-2.4,.4,2.6][Math.floor(time/7)%3],ry:H,p:'talk'});S.troph.slice(-5).forEach((t,i)=>draw(TROPHY[t.g],-.9+i*.3,.06,-3.55,{s:.8,ry:.4}))}
  if(at=='casa'){const K=S.K;let i=0;for(const p of K.ros)if(p){const t=placeTeam(p,i++);if(actor('p'+p.role+p.nick,p.look,K.c,t)&&p.me&&!t.hide&&t.p!='sleep')mark3(t.x,1.75,t.z)}
    if(!K.ros.includes(S.me))actor('me',S.me.look,0x3b3f58,act=='kspon'||act=='kscout'?{k:act,x:5.7,z:2.7,p:'stand',hide:1}:{k:'j'+(Math.floor(time/8)%3),x:[-3.2,1.1,-.4][Math.floor(time/8)%3],z:[-1.5,1.1,-2.2][Math.floor(time/8)%3],ry:[-H,.6,Math.PI][Math.floor(time/8)%3],p:'sip'});
    if(K.staff.coach)actor('co',COACH,0x4a4f68,act=='ktac'?{k:act,x:-1,z:-4.5,ry:0,p:'talk'}:{k:'c'+(Math.floor(time/7)%3),x:-6.05,z:[-3.6,-.6,1.4][Math.floor(time/7)%3],ry:H,p:'talk'});
    draw(CAT,2.3,.1,.9,{ry:2.2});S.troph.slice(-9).forEach((t,i)=>draw(TROPHY[t.g],-6.36,1.43+(i>4?.6:0),-3.6+(i%5)*.48,{ry:H,s:.75}))}
  if(at=='arena'&&arena){for(const k of[0,1])for(let i=0;i<5;i++){const p=AS[k][i],o=arena[k][i];if(!o)continue;let q='type',y=0;if(mood3d!=null)q=(mood3d==k)?'cheer':'sad';const back=q=='cheer'?.0:0;person(o.look,ARC[k],p.x-(k?0:back),.29+y,p.z,k?0:H,q,time+i*1.3+k);if(o.me)mark3(p.x,2+(mood3d===k?.2:0),p.z)}
    crowd.forEach((c,g)=>draw(c,0,calm?0:Math.abs(Math.sin(time*(mood3d!=null?7:2.6)+g*1.6))*(mood3d!=null?.22:.05),0));if(ARC[2])draw(TROPHY[ARC[2]-1],1.7,.88,1.7,{ry:.75+time*.4,s:1.25})}}
/* Monitores: la cámara web ocupa su lugar, por eso se guardan al acercarse */
let moni=null,moniK='';function monis(){const g=S.gear,k=g.mon+'-'+g.pc+ledC();if(k!=moniK){if(moni)moni.free();moniK=k;moni=mk(m=>{const w=.62+g.mon*.1;m.box(.24,.03,.18,0,.7,.92,DK);m.box(.05,.14,.05,0,.7,.95,DK);m.box(w,.36+g.mon*.03,.05,0,.8,.94,g.mon?DK:0xcfc6b8,{r:.02});m.box(w-.05,.31+g.mon*.03,.02,0,.825,.912,0x9cc7ff,{r:.01,glow:.9});if(g.mon)m.box(w*.5,.025,.02,0,.96,.97,ledC(),{glow:1.3});if(g.mon>1){m.box(.44,.32,.05,.68,.8,.82,DK,{r:.02,ry:-.5});m.box(.4,.27,.02,.67,.825,.79,0xc7a4ff,{r:.01,ry:-.5,glow:.8})}})}return moni}
/* Lo que se mueve en casa: tele, peces, mascotas y robot */
const casaT={canal:0,comida:-9,salto:-9};const PASEO=[[2.7,2.9],[.6,3.5],[3.7,3.5],[.2,1],[-.3,3.9],[2.6,.3]];
function mascota(id,mod,i){const n=PASEO.length,q=PASEO[(Math.floor(time/8+i*.5)+i*2)%n],a=actors[id]||(actors[id]={x:q[0],z:q[1],ry:.6}),dx=q[0]-a.x,dz=q[1]-a.z,d=Math.hypot(dx,dz),j=time-casaT.salto;let y=.06;
  if(d>.08&&!calm){const v=Math.min(d,1.3*DT);a.x+=dx/d*v;a.z+=dz/d*v;let r=Math.atan2(dx,dz)-a.ry;r=Math.atan2(Math.sin(r),Math.cos(r));a.ry+=r*Math.min(1,DT*7);y+=Math.abs(Math.sin(time*11))*.05}
  if(j<.9&&!calm)y+=Math.abs(Math.sin(j*7))*.28;draw(mod,a.x,y,a.z,{ry:a.ry,sy:1+(calm?0:Math.sin(time*2.4)*.015),s:1.15})}
function vida(h,cam){if(h.tele){const w=TELEW[h.tele];draw(PANT[(casaT.canal+(calm?0:Math.floor(time/5)))%4],-3.915,(h.tele>2?.72:.5)+.05,2.75,{ry:H,s:w})}
  if(h.pecera){const w=PECW[h.pecera]/2-.1,v=time-casaT.comida<4?2.6:.7;for(let i=0;i<h.pecera*2+1;i++){const p=time*(calm?0:v*(.6+i*.13))+i*2.1,x=Math.sin(p)*w;draw(PEZ[i%3],PEX+x,.74+(i%4)*.09+Math.sin(p*1.7)*.02,PEZ_-.05+(i%3)*.06,{ry:Math.cos(p)>0?H:-H,s:1.15})}}
  if(h.asis>2){const p=calm?1:time*.35;draw(ROBOT,-.6+Math.cos(p)*1.2,.055,1.1+Math.sin(p)*.45,{ry:-p})}
  const ga=h.pet=='gato'||h.masc>2,pe=h.pet=='perro'||h.masc>2;if(!h.masc)return;
  if(cam){if(ga)draw(CAT,GX+.64,.7,GZ+.8,{ry:.5+(calm?0:Math.sin(time*.8)*.15),s:.85});if(pe)draw(PERRO,GX-.92,.52+(calm?0:Math.abs(Math.sin(time*3))*.02),GZ-.35,{ry:.5,s:1.3})}else{if(ga)mascota('gato',CAT,0);if(pe)mascota('perro',PERRO,1)}}
const RATON=mk(m=>{m.ball(.045,.032,.066,0,.01,0,0xf4f2fa,{s:14});m.box(.006,.012,.05,0,.036,.02,DK,{r:.002});m.ball(.008,.012,.014,0,.043,.03,0xff6f8d,{s:6,glow:1.2})});
const COACH={skin:1,hair:0,hc:1,gl:1,beard:1,hs:0};
const ARROW=mk(m=>m.lathe([[0,-.14],[.1,.06],[.05,.05],[0,.05]],0,0,0,0xffd257,{s:4,glow:.8}));
const mark3=(x,y,z)=>draw(ARROW,x,y+(calm?0:Math.sin(time*3)*.05),z,{ry:time});

/* ================= Cámara y dibujo ================= */
/* mira: punto del cuarto al que se va la cámara mientras pasa algo ahí */
let mira=null;
let cw,ch,hw,hh,cen,wide=false,SX=0,SY=0;
function camera(){cw=cv.clientWidth;ch=cv.clientHeight;const d=Math.min(devicePixelRatio||1,2),w=Math.round(cw*d),h=Math.round(ch*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
  const bar=document.body.classList.contains('bar1');wide=innerWidth>=880&&!bar;const D=DEF[at],dk=$('dock').getBoundingClientRect(),x1=wide?dk.left-8:cw,y0=(wide?20:document.body.classList.contains('juego')?14:Math.min(58,ch*.1))+Math.max(0,$('hud').offsetTop-10),y1=wide?ch-10:Math.max(dk.top,ch*.3),z=draft&&!S?.5:1;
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
let horaObj=null;
function step3(dt){DT=dt;time+=dt;if(S){const h=horaObj??hora();horaV=h<horaV?h:Math.min(h,horaV+dt*(horaObj?1:2.4))}puffs=puffs.filter(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;return p.t<p.l});conf=conf.filter(p=>{p.y-=p.v*dt;p.r+=dt*4;return p.y>.1});
  const T=LT[at=='arena'?at:toma=='cam'?'directo':!S?'tarde':act=='noche'||horaV>=20.5?'noche':horaV>=17.7?'ocaso':horaV<13?'manana':'tarde'],k=Math.min(1,dt*3);for(const q in LN)for(let i=0;i<LN[q].length;i++)LN[q][i]+=(T[q][i]-LN[q][i])*k}
const nightK=()=>1-Math.min(1,Math.max(0,(LN.sun[0]-.2)/.7));
function lamps(){const n=nightK(),g=(r,a,b)=>[r*n,a*n,b*n];
  if(at=='cuarto'&&toma=='cam'){const c=S.C?lin(S.C.c):[1,.25,.5],p=calm?1:1+Math.sin(time*1.3)*.12;return[[GX+.25,1.75,GZ+2.1,4.2,1.5+S.gear.cam*.15,1.35+S.gear.cam*.14,1.25+S.gear.cam*.12],[GX-1.5,1.7,GZ-1.2,3.2,...c.map(v=>v*1.7*p+.15)],[GX+1.7,1.9,GZ-1.1,3,.5,.55,1.5*p],[GX+.9,1,GZ+.9,2,.2,.7,.9]]}
  if(at=='cuarto'){const h=S?hogar():{luces:0,tele:0},c=lin(ledC()),k=.35+n*.9,l=h.luces*.22;return[[GX-.6,1.7,GZ-.8,4,...c.map(v=>(v*1.6+.2)*k)],[2.4,1.4,-2.6,4.5,...g(1.6,1.05,.5)],[-2.4,1.8,2.7,4.6,...c.map((v,i)=>(h.tele?[.3,.45,.7][i]:.2)*(.3+n)+[.9,.6,.32][i]*n+v*l*n)],[2.6,2,2.2,5,...c.map((v,i)=>[.8,.55,.3][i]*n+v*l*(.2+n))]]}
  if(at=='parque')return[];if(at=='gimnasio')return[[0,2.2,1,5,.35,.3,.22],[1,1.8,-2,4,.3,.35,.4]];
  if(at=='base')return[[3.4,1.6,-2.6,5.5,...g(1.7,1.1,.55)],[-1.9,1.6,-1.8,4.5,...g(.5,.75,1.2)],[-1.9,1.6,1.6,4.5,...g(.5,.75,1.2)],[-2.8,1.2,3.4,3.5,...g(1.1,.7,.4)]];
  if(at=='casa')return[[2.9,1.8,-.6,6.5,...g(1.7,1.1,.55)],[-4.2,1.7,-1.5,6,...g(.55,.8,1.25)],[3.8,2.2,-3,5.5,...g(1.4,.95,.5)],[-2.5,1.6,4.4,6,...g(1.1,.7,.45)]];
  const c=k=>lin(ARC[k]).map(v=>v*1.9+.25);return[[-2,2.6,1.2,7,...c(0)],[1.2,2.6,-2,7,...c(1)],[1.7,3,1.7,6,1,.9,.7]]}
const LP=ortho(LB,[0,0,0],14,14,40);
function render(){camera();Q=[];drawM(SCN[at],ID);drawActors();for(const p of puffs)draw(PUFF,p.x,p.y,p.z,{s:Math.sin(Math.min(1,p.t/p.l*1.1+.1)*Math.PI)*.95+.02});for(const p of conf)draw(CONF[p.c],p.x,p.y,p.z,{ry:p.r,rx:p.r*.7});
  gl.useProgram(PS.p);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(PS.u.VP,false,LP);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);flush(PS.u);gl.disable(gl.POLYGON_OFFSET_FILL);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(P.p);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...LN.bg,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const vp=ortho(VB,cen,hw,hh,60,PK);for(let i=0;i<16;i+=4){vp[i]+=SX*vp[i+3];vp[i+1]+=SY*vp[i+3]}gl.uniformMatrix4fv(P.u.VP,false,vp);gl.uniformMatrix4fv(P.u.LP,false,LP);light(LN,1,lamps(),VB.f);flush(P.u)}
/* Miniaturas y retratos con el mismo motor */
const TH={},LTH={sun:[.95,.8,.62],sky:[.55,.57,.62],gnd:[.48,.42,.42]};
function shot(fn,cy,s,B=CB){const w=cv.width,h=cv.height,z=132;cv.width=cv.height=z;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,z,z);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(P.p);gl.uniformMatrix4fv(P.u.VP,false,ortho(B,[0,cy,0],s,s,9));gl.uniformMatrix4fv(P.u.LP,false,LP);light(LTH,0,[],B.f);Q=[];fn();flush(P.u);const c=document.createElement('canvas');c.width=c.height=z;c.getContext('2d').drawImage(cv,0,0);cv.width=w;cv.height=h;return c}
const TB=basis([.45,.35,1]);
const clone=t=>{const c=document.createElement('canvas');c.width=c.height=132;c.getContext('2d').drawImage(t,0,0);c.setAttribute('aria-hidden','true');return c};
const icon=k=>{TH[k]=TH[k]||(()=>{const m=mk(IC[k]);return shot(()=>drawM(m,ID),k=='mando'?.24:k=='mouse'?.16:.28,{mouse:.33,libro:.38,cam:.38,taco:.38}[k]||.44,TB)})();return clone(TH[k])};
const face=(l,c)=>{const k=JSON.stringify(l)+c;TH[k]=TH[k]||shot(()=>{const p=parts(l,c);drawM(p.torso,mat(0,-.37,0));drawM(p.head,ID)},.24,.43,PB);return clone(TH[k])};
