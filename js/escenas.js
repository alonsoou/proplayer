"use strict";
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,H=Math.PI/2;
const LT={manana:{sun:[.86,.8,.68],sky:[.54,.6,.68],gnd:[.46,.42,.38],bg:[.7,.86,.74]},
 tarde:{sun:[.95,.76,.52],sky:[.5,.53,.58],gnd:[.46,.37,.33],bg:[.66,.8,.62]},
 noche:{sun:[.2,.25,.42],sky:[.27,.3,.47],gnd:[.25,.22,.31],bg:[.17,.22,.34]},
 arena:{sun:[.42,.42,.56],sky:[.36,.36,.52],gnd:[.27,.22,.34],bg:[.07,.06,.13]}};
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

const SCN={};let sceneKey='';
const DEF={cuarto:{c:[-.2,.75,-.1],f:[-.1,.75,-.2],w:4.5,h:4.1,m:1.4},base:{c:[-.1,.8,.1],f:[-1.3,.8,-.5],w:5.7,h:4.9,m:1.55},casa:{c:[-.3,.8,.2],f:[-1.6,.8,-.5],w:8.6,h:6.7,m:1.5},arena:{c:[.4,1.1,.4],f:[-.4,.8,-.4],w:6.4,h:5.3,m:1.25}};
const BUILD={
 cuarto(m){const g=S?S.gear:{pc:0,mon:0,per:0,silla:0,cam:0,cama:0},x0=-3.4,x1=3.3,z0=-3.3,z1=3.2;outside(m,41,x0,x1,z0,z1);
  room(m,x0,x1,z0,z1,{trim:W0,f1:0xdba673,f2:0xd09a66,wall:0xaed4d6,wall2:0x5f9fa8});
  windowZ(m,-1.1,z0+.05,1.4);bed(m,2.25,-2.05,g.cama,[0xe58a5a,0x4a86d8,0xd9534a,0x3f8f7a][g.cama]);m.box(.6,.5,.5,1.1,.05,-2.95,WD,{r:.04});m.box(.45,.02,.02,1.1,.3,-2.69,WD2);lamp(m,1.1,-2.95,.55,.45);
  poster(m,.42,1.15,z0+.06,0,0x2f3f73,0xffd257,0);poster(m,2.9,1.2,z0+.06,0,0xe0584f,0xffe3b0,1);poster(m,x0+.07,1.1,2.3,H,0x3f8f7a,0xffd257,2);
  shelf(m,x0+.22,-1.9,H,1.35);rug(m,1.1,1.15,2.5,2,0xf2b8a0,0xfff0dc);
  chair(m,SEAT.x,.06,SEAT.z,H,g.silla,S?SHIRT[S.me.look.sh]:0x6f9fd8);desk(m,SEAT.x+.02,.06,SEAT.z,H,g,[0xffb35c,0xffb35c,0x5fd0c5,0xff6f8d][g.pc]);
  // puerta, ropa, cajas de pizza
  m.box(.08,1.75,.95,x0+.05,.05,1.05,0xfff3e0,{r:.02});m.ball(.05,.05,.05,x0+.13,.9,1.38,0xf2b632,{s:8});
  m.box(.5,.07,.5,2.7,.06,.4,0xe9d3ae,{ry:.3,r:.02});m.box(.48,.07,.48,2.72,.13,.42,0xd9b98a,{ry:.1,r:.02});m.ball(.24,.09,.2,2.6,.1,2.5,0x6f9fd8,{s:10});m.ball(.16,.08,.2,2.8,.13,2.6,0xe0584f,{s:10});
  plant(m,-2.95,-2.85,.95);plant(m,-2.9,2.8,.8);m.box(.8,.6,.45,-.9+.95,.05,-2.95,0xf6ead6,{r:.04});for(let i=0;i<3;i++)m.box(.2,.1,.26,-.22+i*.26,.65,-2.95,[0x8a78d6,0x5fae62,0xe0584f][i],{r:.02,ry:i*.4})},
 base(m){const C=S.C,x0=-4.4,x1=4.2,z0=-3.9,z1=4,c=C.c,t=C.t;outside(m,59,x0,x1,z0,z1);
  room(m,x0,x1,z0,z1,{trim:W0,f1:[0xc9b79c,0xb9c0cc,0x9fa8bd,0x858fae][t],f2:[0xbfac90,0xaeb6c4,0x949eb5,0x7a85a5][t],wall:[0xf1dfc4,0xe6e9ee,0xd9def0,0xcfd4ec][t],wall2:c});
  for(let i=0;i<5;i++){chair(m,BS[i].x,.06,BS[i].z,H,Math.min(3,t+ (t>0)),c);desk(m,BS[i].x+.02,.06,BS[i].z,H,{pc:Math.min(3,t+1),mon:Math.min(2,t+ (t>0)),per:Math.min(3,t+1),cam:0,top:t?0x4d4a5e:WD},c,1.36)}
  board(m,.2,1,z0+.05,0,2.1);poster(m,-2,1.15,z0+.06,0,c,W0,1);poster(m,2.6,1.15,z0+.06,0,DK,c,0);
  sofa(m,2.9,-2.9,0,hx(c,.8),1.9);rug(m,2.4,-.9,2.4,1.8,hx(c,.75),W0);m.box(.95,.36,.6,2.4,.05,-1,WD,{r:.04});m.cyl(.05,.12,2.2,.41,-1,W0,{s:10});m.box(.3,.03,.22,2.6,.41,-.95,0x5fae62,{ry:.4,r:.01});
  m.box(.85,1.7,.7,x0+.55,.05,3.4,0xd4432d,{r:.06});m.box(.04,1.1,.45,x0+.98,.45,3.35,0xffe9c0,{r:.02,glow:.8});for(let i=0;i<9;i++)m.cyl(.05,.14,x0+1.02,.52+Math.floor(i/3)*.33,3.2+(i%3)*.15,[0xffd257,0x5fd0c5,0xf0708a][i%3],{s:8,b:.01});
  plant(m,3.7,3.4,1.1);plant(m,-3.95,-3.45,1);lamp(m,3.75,-2.2);m.box(.7,.45,.5,3.5,.05,2.2,0xd9a066,{ry:.3});m.box(.1,.7,2.6,x0+.06,1.45,0,c,{r:.02});for(let i=0;i<3;i++)m.ball(.03,.16,.16,x0+.12,1.8,-.75+i*.75,W0,{s:12})},
 casa(m){const K=S.K,h=K.house,x0=-6.6,x1=6.3,z0=-5.3,z1=5.7,c=K.c;outside(m,83,x0,x1,z0,z1);
  room(m,x0,x1,z0,z1,{trim:W0,f1:0xd9a873,f2:0xcf9c66,wall:0xf6e4cc,wall2:hx(c,.95),h:2.6});
  // sala de juego
  m.box(3.7,.03,8.1,-4.7,.055,-1.15,h.pc?0x4a4d68:0xb58a63,{r:.01});if(h.pc>1)for(const s of[-1,1])m.box(.05,.03,8.1,-4.7+s*1.84,.07,-1.15,c,{glow:1.1,r:.005});
  for(let i=0;i<5;i++){chair(m,KS[i].x,.06,KS[i].z,H,h.pc,c);desk(m,KS[i].x+.02,.06,KS[i].z,H,{pc:h.pc,mon:h.pc,per:h.pc,cam:0,top:h.pc>1?0x3b3440:WD},c,1.42)}
  m.box(.06,.75,3.2,x0+.06,1.6,1.6,c,{r:.02});m.ball(.04,.24,.24,x0+.12,1.98,1.6,W0);m.box(.36,.08,2.6,x0+.24,1.35,-2.6,WD,{r:.02});m.box(.36,.08,2.6,x0+.24,1.95,-2.6,WD,{r:.02});
  // sala táctica
  board(m,-1,1.05,z0+.05,0,h.tac?2.3:1.3);if(h.tac>0){m.box(1.9,.08,.95,-1,.62,-3.2,WD,{r:.03});for(const a of[-.75,.75])m.box(.1,.6,.7,-1+a,.03,-3.2,WD2)}if(h.tac>1){m.box(1.1,.72,.06,.95,1.2,z0+.06,DK,{r:.02});m.box(1,.62,.03,.95,1.25,z0+.1,0x7fb8ff,{r:.01,glow:.8})}if(h.tac>2){m.box(.9,.04,.6,-1,.71,-3.2,0x5fae62,{r:.01,glow:.4});for(let i=0;i<6;i++)m.cyl(.04,.08,-1.3+(i%3)*.3,.74,-3.35+Math.floor(i/3)*.3,i<3?0x4a86d8:0xe0584f,{s:8,glow:.3})}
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
  for(const s of[0,1]){const T=new Model(),c=s?ARC[1]:ARC[0];T.box(6.6,.06,.08,.9,.27,5.35,c,{glow:1.3,r:.01});T.box(9.6,3.3,.2,0,.2,-5.2,0x211d36,{r:.05});T.box(5.4,2.1,.06,.7,.95,-5.07,hx(c,.55),{r:.04,glow:.5});T.box(5.1,.12,.03,.7,1.15,-5.03,c,{glow:1.3,r:.01});T.ball(.62,.62,.04,.7,2.05,-5.03,c,{glow:.9,s:20});T.ball(.4,.4,.05,.7,2.05,-5.02,W0,{glow:.7,s:20});for(let i=0;i<6;i++)T.box(.12,2.9,.08,-4.4+(i>2?i*.28+7.7:i*.28),.3,-5.05,i%2?c:0x5a5480,{glow:i%2?1:.2,r:.02});bake(m,T,0,0,0,s?0:H)}
  for(let k=0;k<2;k++)for(let i=0;i<5;i++){const p=AS[k][i],ry=k?0:H;chair(m,p.x,.29,p.z,ry,3,ARC[k]);desk(m,p.x+(k?0:.02),.29,p.z,ry,{pc:0,mon:1,per:2,cam:0,top:0x4b4570},ARC[k],1.06)}
  for(let i=0;i<4;i++){const a=[[-5.2,-5.2],[5.4,-5.2],[-5.2,5.4]][i%3];m.box(.3,4.6,.3,a[0],-.2,a[1],0x4a4568,{r:.02})}
  if(ARC[2]){m.cyl(.45,.55,1.7,.27,1.7,0x5b3b32,{s:20});m.cyl(.5,.08,1.7,.8,1.7,0xf4bf3a,{s:20,glow:.4})}}
};
/* Asientos */
const SEAT={x:-1.35,z:.75},BS=[0,1,2,3,4].map(i=>({x:-2.75,z:-2.95+i*1.42})),KS=[0,1,2,3,4].map(i=>({x:-5.15,z:-4.4+i*1.5})),AS=[[0,1,2,3,4].map(i=>({x:-2.9,z:-1.25+i*1.1})),[0,1,2,3,4].map(i=>({x:-1.25+i*1.1,z:-2.9}))];
let ARC=[0x4a86d8,0xe0584f,0],crowd=null;
function buildCrowd(){if(crowd)return;const R=rnd(5);crowd=[0,1,2,3].map(g=>mk(m=>{for(let r=0;r<3;r++)for(let i=0;i<15;i++){if((i+r*2)%4!=g)continue;for(const s of[0,1]){const u=-4.8+i*.82+R()*.2,v=7+r*1.1,x=s?u:v,z=s?v:u,y=-.5+r*.05,c=[0x6f5fa0,0x4d7ea8,0xa85a6a,0x5a8a7a,0x8a7a5a][Math.floor(R()*5)];m.ball(.24,.32,.2,x,y+.25,z,c,{s:8});m.ball(.2,.2,.2,x,y+.68,z,SKIN[Math.floor(R()*5)],{s:9});m.ball(.215,.18,.215,x-(s?0:-.03),y+.74,z+(s?.03:0),HAIRC[Math.floor(R()*7)],{s:9});if(R()<.55)m.cyl(.025,.34,x+.2,y+.75,z,s?ARC[1]:ARC[0],{s:6,glow:1.4,b:.005,rz:-.2})}}}))}
function rebuild(k){const f=BUILD[k];if(SCN[k])SCN[k].free();SCN[k]=mk(f)}
function setScene(k,force){const sig=k+JSON.stringify(k=='cuarto'?[S&&S.gear,S&&S.me.look.sh]:k=='base'?[S.C.c,S.C.t]:k=='casa'?[S.K.house,S.K.c]:ARC);if(sig==sceneKey&&!force)return;if(k=='arena'&&crowd&&sig!=sceneKey){crowd.forEach(c=>c.free());crowd=null}const ch=k!=sceneKey.split(/[\[{]/)[0];sceneKey=sig;at=k;rebuild(k);if(k=='arena')buildCrowd();if(ch){zoom=1;pan=[0,0];actors={};mood3d=null}}
const homeScene=()=>S.K?'casa':S.C?'base':'cuarto';

/* ================= Actores ================= */
let at='cuarto',time=0,zoom=1,pan=[0,0],puffs=[],conf=[],actors={},mood3d=null,act=null,draft=null,arena=null;
function actor(id,l,c,t){let a=actors[id];const same=a&&a.k==t.k;if(!a)a=actors[id]={x:t.x,z:t.z,ry:t.ry||0,ph:Object.keys(actors).length*1.7};a.k=t.k;
  const dx=t.x-a.x,dz=t.z-a.z,d=Math.hypot(dx,dz);
  if(d>.06&&!calm){const v=Math.min(d,(at=="casa"?6.5:d>3?4.2:2.8)*DT);a.x+=dx/d*v;a.z+=dz/d*v;let q=Math.atan2(dx,dz)-a.ry;q=Math.atan2(Math.sin(q),Math.cos(q));a.ry+=q*Math.min(1,DT*12);person(l,c,a.x,fl(),a.z,a.ry,'walk',time+a.ph);return false}
  a.x=t.x;a.z=t.z;if(t.hide)return true;let q=(t.ry||0)-a.ry;q=Math.atan2(Math.sin(q),Math.cos(q));a.ry+=q*Math.min(1,DT*10);person(l,c,a.x,fl()+(t.y||0),a.z,t.p=='sleep'?t.ry||0:a.ry,t.p,time+a.ph);return true}
const fl=()=>at=='arena'?.29:.06;let DT=.016;
const seat=(p,pose,ry=H)=>({k:'s'+pose,x:p.x,z:p.z,ry,p:pose});
/* Lugar y pose según la acción en curso */
function placeMe(){const k=act;if(at=='cuarto'){if(k=='rest'||k=='noche')return{k,x:2.25,z:-1.95,ry:0,p:'sleep',y:.47};if(k=='gym')return{k,x:1.1,z:1.2,ry:.8,p:'lift'};if(k=='job')return{k,x:-3,z:1.05,ry:-H,p:'stand',hide:1};if(k)return seat(SEAT,'type');return seat(SEAT,S&&S.mood<28?'sad':'type')}
  if(k=='rest'||k=='noche')return{k,x:2.6,z:-2.85,ry:0,p:'sit'};if(k=='gym')return{k,x:1.6,z:2.4,ry:.8,p:'lift'};return seat(BS[S.me.role],'type')}
function placeTeam(p,i){const k=act,out=n=>({k,x:5.7,z:2.7,ry:H,p:'stand',hide:1});
  if(k=='ktac')return{k,x:-2.2+i*.62,z:-3.95+(i%2)*.0+(S.K.house.tac?1.75:.6),ry:Math.PI,p:i==2?'talk':'stand'};
  if(k=='kcont')return{k,x:.75+i*.4,z:4.5+(i%2)*.5,ry:.7,p:i%2?'cheer':'talk'};
  if(k=='kbbq'){const a=i*1.257+.3;return{k,x:3.8+Math.cos(a)*1.3,z:-2.55+Math.sin(a)*1.3,ry:Math.atan2(-Math.cos(a),-Math.sin(a)),p:i%2?'sit':'watch',y:-.08}}
  if((k=='kspon'||k=='kscout')&&p.me)return out();
  if(k=='krest'||k=='noche'){if(i<4)return{k,x:-5.6+i*1.62,z:4.55,ry:0,p:'sleep',y:.47};return{k,x:1.1,z:-.7,ry:0,p:'sit',y:-.06}}
  return seat(KS[p.role],'type')}
function drawActors(){
  if(draft&&!S){person(draft.look,SHIRT[draft.look.sh],1.1,.09,1.1,.75+Math.sin(time*.5)*.25,'stand',time,1.35);draw(CAT,2.2,.1,1.9,{ry:.4});return}
  if(at=='cuarto'){actor('me',S.me.look,SHIRT[S.me.look.sh],placeMe());draw(CAT,1.75,.1,1.75+0,{ry:.9+(calm?0:Math.sin(time*.4)*.1),sy:1+(calm?0:Math.sin(time*1.8)*.02)});S.troph.slice(-5).forEach((t,i)=>draw(TROPHY[t.g],-3.18,1.44,-1.55-i*.0-.28*i+.55,{ry:H,s:.55}))}
  if(at=='base'){const C=S.C;for(const p of C.mates)if(p.role!=S.me.role)actor('m'+p.role,p.look,C.c,act=='noche'?{k:'n',x:3.4,z:p.role*.8,ry:H,p:'stand',hide:1}:seat(BS[p.role],'type'));const t=placeMe();if(actor('me',S.me.look,C.c,t))mark3(t.x,1.75,t.z);actor('co',COACH,0x4a4f68,{k:'c'+(Math.floor(time/7)%3),x:-3.75,z:[-2.4,.4,2.6][Math.floor(time/7)%3],ry:H,p:'talk'});S.troph.slice(-5).forEach((t,i)=>draw(TROPHY[t.g],1.95+i*.24,.41,-1.2,{s:.5,ry:.7}))}
  if(at=='casa'){const K=S.K;let i=0;for(const p of K.ros)if(p){const t=placeTeam(p,i++);if(actor('p'+p.role+p.nick,p.look,K.c,t)&&p.me&&!t.hide&&t.p!='sleep')mark3(t.x,1.75,t.z)}
    if(!K.ros.includes(S.me))actor('me',S.me.look,0x3b3f58,act=='kspon'||act=='kscout'?{k:act,x:5.7,z:2.7,p:'stand',hide:1}:{k:'j'+(Math.floor(time/8)%3),x:[-3.2,1.1,-.4][Math.floor(time/8)%3],z:[-1.5,1.1,-2.2][Math.floor(time/8)%3],ry:[-H,.6,Math.PI][Math.floor(time/8)%3],p:'sip'});
    if(K.staff.coach)actor('co',COACH,0x4a4f68,act=='ktac'?{k:act,x:-1,z:-4.5,ry:0,p:'talk'}:{k:'c'+(Math.floor(time/7)%3),x:-6.05,z:[-3.6,-.6,1.4][Math.floor(time/7)%3],ry:H,p:'talk'});
    draw(CAT,2.3,.1,.9,{ry:2.2});S.troph.slice(-9).forEach((t,i)=>draw(TROPHY[t.g],-6.36,1.43+(i>4?.6:0),-3.6+(i%5)*.48,{ry:H,s:.75}))}
  if(at=='arena'&&arena){for(const k of[0,1])for(let i=0;i<5;i++){const p=AS[k][i],o=arena[k][i];if(!o)continue;let q='type',y=0;if(mood3d!=null)q=(mood3d==k)?'cheer':'sad';const back=q=='cheer'?.0:0;person(o.look,ARC[k],p.x-(k?0:back),.29+y,p.z,k?0:H,q,time+i*1.3+k);if(o.me)mark3(p.x,2+(mood3d===k?.2:0),p.z)}
    crowd.forEach((c,g)=>draw(c,0,calm?0:Math.abs(Math.sin(time*(mood3d!=null?7:2.6)+g*1.6))*(mood3d!=null?.22:.05),0));if(ARC[2])draw(TROPHY[ARC[2]-1],1.7,.88,1.7,{ry:.75+time*.4,s:1.25})}}
const COACH={skin:1,hair:0,hc:1,gl:1,beard:1,hs:0};
const ARROW=mk(m=>m.lathe([[0,-.14],[.1,.06],[.05,.05],[0,.05]],0,0,0,0xffd257,{s:4,glow:.8}));
const mark3=(x,y,z)=>draw(ARROW,x,y+(calm?0:Math.sin(time*3)*.05),z,{ry:time});

/* ================= Cámara y dibujo ================= */
let cw,ch,hw,hh,cen,wide=false;
function camera(){cw=cv.clientWidth;ch=cv.clientHeight;const d=Math.min(devicePixelRatio||1,2),w=Math.round(cw*d),h=Math.round(ch*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
  const bar=document.body.classList.contains('bar1');wide=innerWidth>=880&&!bar;const D=DEF[at],dk=$('dock').getBoundingClientRect(),x1=wide?dk.left-8:cw,y0=wide?20:Math.min(bar?84:112,ch*.15),y1=wide?ch-10:Math.max(dk.top,ch*.3),z=draft&&!S?.5:1;
  /* En vertical se recorta un poco el cuarto y se centra donde ocurre la acción */
  const sw=x1/(2*D.w*z),sh=(y1-y0)/(2*D.h*z),crop=cl(sh/sw,1,D.m),c=draft&&!S?[1.1,1.02,1.1]:D.c.map((v,i)=>v+(D.f[i]-v)*(D.m>1?(crop-1)/(D.m-1):0)),sc=Math.min(sw*crop,sh*1.05)*zoom;hw=cw/2/sc;hh=ch/2/sc;const ox=(cw/2-x1/2)/sc,oy=((y0+y1)/2-ch/2)/sc;
  const b=[c[0]+pan[0],c[1],c[2]+pan[1]];cen=b.map((v,i)=>v+CB.r[i]*ox+CB.u[i]*oy)}
const proj=(x,y,z)=>{const p=[x-cen[0],y-cen[1],z-cen[2]];return[(dot(p,CB.r)/hw+1)*cw/2,(1-dot(p,CB.u)/hh)*ch/2]};
const unproj=(sx,sy,y)=>{const a=(sx/cw*2-1)*hw,b=(1-sy/ch*2)*hh,p=cen.map((v,i)=>v+CB.r[i]*a+CB.u[i]*b),t=(y-p[1])/CB.f[1];return p.map((v,i)=>v+CB.f[i]*t)};
const burst=(x,y,z,n=10)=>{for(let i=0;i<n;i++){const a=i/n*6.28;puffs.push({x,y,z,vx:Math.cos(a)*1.3,vy:.9,vz:Math.sin(a)*1.3,t:0,l:.7})}};
const confetti=()=>{for(let i=0;i<90;i++)conf.push({x:R(-4,5),y:R(4,8),z:R(-4,5),r:R(6),c:RI(0,3),v:R(.9,1.8)})};
function step3(dt){DT=dt;time+=dt;puffs=puffs.filter(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;return p.t<p.l});conf=conf.filter(p=>{p.y-=p.v*dt;p.r+=dt*4;return p.y>.1});
  const T=LT[at=='arena'?'arena':S&&(S.blk>1||act=='noche')?'noche':S&&S.blk==0?'manana':'tarde'],k=Math.min(1,dt*3);for(const q in LN)for(let i=0;i<LN[q].length;i++)LN[q][i]+=(T[q][i]-LN[q][i])*k}
const nightK=()=>1-Math.min(1,Math.max(0,(LN.sun[0]-.2)/.7));
function lamps(){const n=nightK(),g=(r,a,b)=>[r*n,a*n,b*n];
  if(at=='cuarto')return[[1.1,1.3,-2.8,4.5,...g(1.6,1.05,.5)],[SEAT.x+.55,1.25,SEAT.z,3,.25+.45*n,.4+.75*n,.6+1*n],[2.2,2.2,2,6,...g(.7,.42,.25)]];
  if(at=='base')return[[3.75,1.6,-2.2,5.5,...g(1.7,1.1,.55)],[-1.9,1.6,-1.8,4.5,...g(.5,.75,1.2)],[-1.9,1.6,1.6,4.5,...g(.5,.75,1.2)],[-2.8,1.2,3.4,3.5,...g(1.1,.7,.4)]];
  if(at=='casa')return[[2.9,1.8,-.6,6.5,...g(1.7,1.1,.55)],[-4.2,1.7,-1.5,6,...g(.55,.8,1.25)],[3.8,2.2,-3,5.5,...g(1.4,.95,.5)],[-2.5,1.6,4.4,6,...g(1.1,.7,.45)]];
  const c=k=>lin(ARC[k]).map(v=>v*1.9+.25);return[[-2,2.6,1.2,7,...c(0)],[1.2,2.6,-2,7,...c(1)],[1.7,3,1.7,6,1,.9,.7]]}
const LP=ortho(LB,[0,0,0],14,14,40);
function render(){camera();Q=[];drawM(SCN[at],ID);drawActors();for(const p of puffs)draw(PUFF,p.x,p.y,p.z,{s:Math.sin(Math.min(1,p.t/p.l*1.1+.1)*Math.PI)*.95+.02});for(const p of conf)draw(CONF[p.c],p.x,p.y,p.z,{ry:p.r,rx:p.r*.7});
  gl.useProgram(PS.p);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(PS.u.VP,false,LP);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);flush(PS.u);gl.disable(gl.POLYGON_OFFSET_FILL);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(P.p);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...LN.bg,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix4fv(P.u.VP,false,ortho(CB,cen,hw,hh,60));gl.uniformMatrix4fv(P.u.LP,false,LP);light(LN,1,lamps());flush(P.u)}
/* Miniaturas y retratos con el mismo motor */
const TH={},LTH={sun:[.95,.8,.62],sky:[.55,.57,.62],gnd:[.48,.42,.42]};
function shot(fn,cy,s,B=CB){const w=cv.width,h=cv.height,z=132;cv.width=cv.height=z;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,z,z);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(P.p);gl.uniformMatrix4fv(P.u.VP,false,ortho(B,[0,cy,0],s,s,9));gl.uniformMatrix4fv(P.u.LP,false,LP);light(LTH,0,[],B.f);Q=[];fn();flush(P.u);const c=document.createElement('canvas');c.width=c.height=z;c.getContext('2d').drawImage(cv,0,0);cv.width=w;cv.height=h;return c}
const TB=basis([.45,.35,1]);
const clone=t=>{const c=document.createElement('canvas');c.width=c.height=132;c.getContext('2d').drawImage(t,0,0);c.setAttribute('aria-hidden','true');return c};
const icon=k=>{TH[k]=TH[k]||(()=>{const m=mk(IC[k]);return shot(()=>drawM(m,ID),k=='mando'?.24:k=='mouse'?.16:.28,{mouse:.33,libro:.38,cam:.38,taco:.38}[k]||.44,TB)})();return clone(TH[k])};
const face=(l,c)=>{const k=JSON.stringify(l)+c;TH[k]=TH[k]||shot(()=>{const p=parts(l,c);drawM(p.torso,mat(0,-.37,0));drawM(p.head,ID)},.24,.43,PB);return clone(TH[k])};
