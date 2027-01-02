"use strict";
/* ================= Personas ================= */
const SKIN=[0xf8d3b4,0xeab78f,0xcf9468,0xa66d46,0x74482f],HAIRC=[0x2c2226,0x4a2f24,0x7b4a2b,0xb9772f,0xe3b75c,0xc4503c,0x5d8fd8,0xe07fae,0x9a7446,0xc09a62,0x201c22],SHIRT=[0x6f9fd8,0xe58a5a,0x74b083,0xc98bd0,0xf0c04e,0x7d86a8];
const HAIRN=['Corto','Rizado','Largo','Chongo','Coletas','Picos','Gorra','Hongo','Beanie'];
const hx=(c,f)=>{let r=0;for(const s of[16,8,0])r|=Math.max(0,Math.min(255,Math.round((c>>s&255)*f)))<<s;return r};
const PC_={},ARCO=(a,b,y,z)=>Array.from({length:23},(_,i)=>{const t=i/22*Math.PI;return[Math.cos(t)*a,y+Math.sin(t)*b,z]});
function parts(l,color){const key=[l.skin,l.hair,l.hc,l.gl,l.beard,l.hs,l.corona,l.w,l.ce,l.ri,color].join();if(PC_[key])return PC_[key];
  const w=l.w||1,sk=SKIN[l.skin],hc=HAIRC[l.hc],dk=0x33242c,W=0xffffff,dc=hx(color,.78);
  const head=mk(m=>{
    m.ball(.26*w,.25,.245,0,.25,0,sk,{s:18});if(w>1)m.ball(.23*w,.17,.2,0,.175,.012,sk,{s:20});m.cyl(.07,.1,0,-.03,0,hx(sk,.92),{s:10});
    for(const s of[-1,1]){m.ball(.05,.06,.035,s*.262*w,.23,0,sk,{s:8});
      m.ball(.038,.05,.02,s*.1,.245,.236,dk,{s:10});m.ball(.013,.014,.01,s*.1+.014,.264,.255,W,{s:6,glow:.4});
      m.box(l.ce?.1:.085,l.ce>1?.03:.018,.02,s*.105,l.ce?.318:.325,l.ce?.23:.222,l.hc==4||l.hc>7&&l.hc<10?hx(hc,.7):hx(hc,.9),{r:.008,rz:l.ce?s*.07:-s*.12,rx:-.2});
      m.ball(.045,.026,.012,s*.165,.18,.196,hx(0xff8f8f,1),{s:8})}
    m.ball(.022,.02,.022,0,.205,.247,hx(sk,.9),{s:8});if(l.ri)m.tubo([-2,-1,0,1,2].map(i=>[i*.026,.137+i*i*.0045,.232-i*i*.003]),.009,0,0,0,0x8c3f42);else m.box(.075,.016,.014,0,.142,.226,0x8c3f42,{r:.007});
    if(l.beard){m.ball(.2,.12,.12,0,.1,.115,hc,{s:12});m.box(.09,.022,.02,0,.135,.236,0x8c3f42,{r:.008});m.box(.13,.03,.03,0,.168,.226,hc,{r:.013})}
    const cap=(k=1)=>m.ball(.29*k,.25*k,.27*k,0,.33,-.055,hc,{s:18});
    if(l.hair==0){cap();for(let i=0;i<4;i++)m.ball(.09,.06,.07,-.14+i*.09,.445-.01*Math.abs(i-1.5),.15,hc,{s:8,rz:.3})}
    if(l.hair==1){for(let i=0;i<26;i++){const a=i*2.4,t=.1+i/26*1.35,r=.27;m.ball(.095,.09,.095,Math.cos(a)*Math.sin(t)*r,.32+Math.cos(t)*.24,Math.sin(a)*Math.sin(t)*r*.95-.06,hc,{s:8})}}
    if(l.hair==2){cap(1.03);m.box(.5,.5,.2,0,-.17,-.17,hc,{r:.1,k:4});for(const s of[-1,1])m.ball(.07,.26,.11,s*.25,.13,.0,hc,{s:10});m.ball(.16,.06,.08,-.07,.455,.13,hc,{s:10,rz:.25});m.ball(.13,.06,.08,.11,.45,.13,hc,{s:10,rz:-.3})}
    if(l.hair==3){cap();m.ball(.13,.12,.13,0,.63,-.08,hc);m.ring(.09,.02,0,.55,-.07,color);m.ball(.2,.05,.07,0,.455,.14,hc,{s:10})}
    if(l.hair==4){cap(1.02);for(const s of[-1,1]){m.ball(.09,.2,.1,s*.35,.2,-.08,hc,{s:10,rz:s*.25});m.ball(.05,.05,.05,s*.3,.37,-.07,color,{s:8})}m.ball(.2,.055,.07,0,.455,.145,hc,{s:10})}
    if(l.hair==5){cap(.98);for(let i=0;i<11;i++){const a=i*.62-2.6;m.cone(.08,.22,Math.cos(a)*.13*(i%3+.4)*.6,.5-(i%3)*.03,-.08+Math.sin(a)*.12,hc,{s:7,rz:-Math.cos(a)*.6,rx:Math.sin(a)*.5})}for(let i=0;i<4;i++)m.cone(.055,.15,-.15+i*.1,.44,.13,hc,{s:6,rx:1.1})}
    if(l.hair==6){m.ball(.275,.2,.25,0,.25,-.05,hc,{s:14});m.ball(.285,.2,.275,0,.36,-.02,color,{s:18});m.box(.36,.035,.24,0,.375,.26,dc,{r:.017,rx:.12});m.ball(.03,.02,.03,0,.56,-.02,dc,{s:6})}
    if(l.hair==7){m.ball(.31,.28,.29,0,.33,-.045,hc,{s:18});m.box(.44,.09,.09,0,.37,.17,hc,{r:.04,k:3})}
    if(l.hair==8){m.ball(.275,.2,.25,0,.24,-.05,hc,{s:14});m.ball(.285,.24,.275,0,.37,-.02,color,{s:18});m.ring(.265,.04,0,.4,-.01,dc,{rx:-.12});m.ball(.06,.06,.06,0,.63,-.03,W,{s:8})}
    /* Peinados de las cartas: 9 flequillo recto, 10 flequillo de lado, 11 copete con lados cortos, 12 raya en medio, 13 rizos altos, 14 corto */
    const mech=(n,a0,a1,g)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/(n-1),[y,h,z=0,e=.05]=g(i,a);m.ball(e,h,.034,Math.sin(a)*.262,y,Math.cos(a)*.246-.012,hc,{s:8,ry:a,rz:z})}},lados=(y=.27,h=.11)=>{for(const s of[-1,1])m.ball(.04,h,.1,s*.262*w,y,-.02,hc,{s:10})};
    if(l.hair==9){m.ball(.3,.265,.29,0,.345,-.045,hc,{s:20});mech(11,-1.05,1.05,(i,a)=>[.4,.095+(i%2)*.012,0,.046]);lados(.29,.12);for(let i=0;i<5;i++)m.ball(.06,.03,.09,-.12+i*.06,.6-Math.abs(i-2)*.012,-.04,hc,{s:8,rz:(2-i)*.25})}
    if(l.hair==10){m.ball(.3,.265,.29,0,.35,-.05,hc,{s:20});mech(9,-1.05,1.05,(i,a)=>[.415+i*.004,.1-i*.004,-.42,.052]);lados(.3,.1);for(let i=0;i<9;i++){const a=i*.7;m.ball(.1,.048,.07,Math.cos(a)*.15,.545+(i%3)*.014,-.05+Math.sin(a)*.14,hc,{s:9,rz:-Math.cos(a)*.75-.3,rx:Math.sin(a)*.6,ry:a})}}
    if(l.hair==11){m.ball(.268*w,.21,.25,0,.305,-.06,hx(hc,.74),{s:18});m.ball(.215,.12,.225,0,.475,-.035,hc,{s:16});for(let i=0;i<5;i++)m.ball(.056,.052,.13,-.15+i*.075,.515+Math.sin(i/4*3.14)*.035,.085,hc,{s:9,rx:-.42,ry:.35,rz:-.2})}
    if(l.hair==12){m.ball(.295,.26,.285,0,.35,-.055,hc,{s:20});for(const s of[-1,1]){m.ball(.135,.055,.06,s*.105,.47,.165,hc,{s:12,rz:-s*.55});m.ball(.05,.105,.05,s*.215,.375,.14,hc,{s:10,rz:s*.12});m.ball(.036,.08,.06,s*.268,.3,.06,hc,{s:9})}}
    if(l.hair==13){m.ball(.28,.24,.27,0,.36,-.07,hc,{s:16});for(let i=0;i<40;i++){const a=i*2.4,t=.05+i/40*1.5,r=.3,z=Math.sin(a)*Math.sin(t)*r*.98-.05,y=.37+Math.cos(t)*.27;if(z>.12&&y<.42)continue;m.ball(.078,.074,.078,Math.cos(a)*Math.sin(t)*r*1.04,y,z,hc,{s:8})}}
    if(l.hair==14){m.ball(.277*w,.25,.268,0,.335,-.05,hc,{s:20});mech(8,-.85,.85,(i,a)=>[.445,.062+(i%2)*.012,-.25,.05]);lados(.32,.075)}
    if(l.gl>2){const c=l.gl==4?0xc9a86a:0x211e26,g=l.gl==3?.026:.013,a=l.gl==5?.105:.13;for(const s of[-1,1]){if(l.gl==4)m.ring(.08,.009,s*.102,.24,.262,c,{rx:Math.PI/2});else{for(const y of[.243-a/2,.243+a/2])m.box(.16,g,.022,s*.107,y-g/2,.252,c,{r:.008});for(const x of[.034,.18])m.box(g,a+g,.022,s*x,.243-a/2-g/2,.252,c,{r:.008})}m.box(g,g,.16,s*.225,.25,.165,c,{r:.006,ry:-s*.5})}m.box(.05,g,.02,0,.255,.262,c,{r:.006})}else if(l.gl){const c=l.gl==1?0x2f2a35:0xb5473f;for(const s of[-1,1]){if(l.gl==1)m.ring(.075,.013,s*.1,.243,.262,c,{rx:Math.PI/2});else{for(const y of[.18,.3])m.box(.16,.022,.02,s*.1,y,.25,c,{r:.009});for(const x of[.03,.175])m.box(.02,.13,.02,s*x,.185,.25,c,{r:.009})}m.box(.02,.02,.14,s*.222,.25,.17,c,{r:.008,ry:-s*.5})}m.box(.05,.016,.02,0,.25,.262,c,{r:.007})}
    if(l.corona){const o=0xffc93c,u=l.hair==10?.04:0;m.ring(.2,.034,0,.545+u,-.05,o,{glow:.25});for(let i=0;i<7;i++){const a=i/7*6.283,x=Math.sin(a)*.2,z=Math.cos(a)*.2-.05;m.cone(.052,.15,x,.55+u,z,o,{s:6,glow:.25});m.ball(.026,.026,.026,x,.715+u,z,i%2?0xff5f87:0x5fd0c5,{s:8,glow:.6})}}
    if(l.hs){const c=0x33303c;m.tubo(ARCO(.31,.33,.27,-.03),.034,0,0,0,c);for(const s of[-1,1]){m.ball(.06,.095,.095,s*.3,.23,-.02,c,{s:10});m.ball(.03,.06,.06,s*.345,.23,-.02,color,{s:8,glow:.5})}m.box(.02,.02,.2,-.27,.13,.1,c,{r:.008,ry:.55});m.ball(.025,.025,.025,-.19,.13,.21,c,{s:6})}
  });
  const torso=mk(m=>{m.ball(.2,.24,.155,0,.17,0,color,{s:16});m.box(.36,.1,.26,0,-.05,0,dc,{r:.05,k:3});m.ring(.095,.038,0,.355,0,dc,{rx:.12});m.ball(.13,.09,.07,0,.33,-.12,dc,{s:10});
    m.ball(.07,.06,.02,0,.22,.148,W,{s:10});m.box(.2,.085,.03,0,.05,.13,dc,{r:.03});for(const s of[-1,1])m.cyl(.009,.1,s*.04,.24,.14,W,{s:6,rx:.12,b:.002})});
  const arm=mk(m=>{m.ball(.07,.15,.075,0,-.12,0,color,{s:10});m.ring(.042,.018,0,-.235,0,dc,{s:10});m.ball(.05,.05,.05,0,-.285,0,sk,{s:9})});
  const leg=mk(m=>{m.ball(.085,.17,.09,0,-.12,0,0x4c5674,{s:10});m.box(.12,.085,.2,0,-.335,.03,W,{r:.04,k:3});m.box(.125,.03,.21,0,-.345,.03,color,{r:.012})});
  return PC_[key]={head,torso,arm,leg}}
let gesto='juega',MANO=[0,0,0];const SONRISA=mk(m=>{const p=[];for(let i=0;i<=16;i++){const a=(i-8)/8;p.push([a*.05,-.008+a*a*.022,.002-a*a*.006])}m.tubo(p,.0105,0,0,0,0x8c3f42);for(const q of[p[0],p[16]])m.ball(.0105,.0105,.0105,...q,0x8c3f42)});const BOCA=mk(m=>{m.ball(.042,.03,.014,0,0,0,0x7c2f38,{s:12});m.ball(.024,.013,.008,0,-.01,.012,0xf07f86,{s:8})});
/* pose: sit, type, walk, run, cheer, sad, sleep, lift, talk, sip */
function person(l,color,x,y,z,ry,pose,t,s=1){const p=parts(l,color),c=calm?0:1;let hy=.34,al=0,ar=0,zl=.12,zr=-.12,ll=0,lr=0,hrx=-.13,hry=0,hrz=0,trx=0,bob=0,rx=0;const S=Math.sin;
  if(pose=='walk'){const a=S(t*9)*.7*c;ll=a;lr=-a;al=-a*.8;ar=a*.8;bob=Math.abs(S(t*9))*.05*c}
  if(pose=='run'){const a=S(t*12)*1.05*c;ll=a;lr=-a;al=-.75-a*.75;ar=-.75+a*.75;zl=-.12;zr=.12;trx=.2;hrx=-.22;bob=Math.abs(S(t*12+.6))*.1*c}
  if(pose=='stand'){bob=S(t*2)*.008*c;al=ar=S(t*2)*.05*c;hry=S(t*.6)*.3*c}
  if(pose=='talk'){al=-1+S(t*5)*.35*c;ar=-.4+S(t*3.3)*.4*c;hry=S(t)*.3*c;bob=S(t*5)*.01*c}
  if(pose=='sit'||pose=='type'||pose=='watch'){hy=.5;ll=lr=-1.45;trx=.05;hrz=S(t*.9)*.04*c}
  if(pose=='type'){al=-1.2+S(t*17)*.09*c;ar=-1.15+S(t*13+2)*.1*c;zl=-.2;zr=.2;trx=.12;hrx=-.2+S(t*2.2)*.04*c;bob=S(t*3)*.006*c}
  if(pose=='sit'){al=ar=-.7;hry=S(t*.7)*.35*c}
  if(pose=='watch'){hrx=-.2;al=ar=-.55;hry=S(t*.5)*.1*c}
  if(pose=='sad'){hy=.5;ll=lr=-1.45;trx=.3;hrx=.55;al=ar=-.9}
  if(pose=='cheer'){const j=Math.abs(S(t*6))*c;bob=j*.2;al=-2.9+S(t*12)*.2*c;ar=-2.9-S(t*12)*.2*c;zl=.3;zr=-.3;hrx=-.15}
  if(pose=='lift'){const j=S(t*4)*.5+.5;al=ar=-1.2-j*1.7;hrx=-.1;bob=-.02*j}
  if(pose=='sip'){ar=-1.9;zr=.45;al=-.2;hry=S(t*.6)*.2*c}
  /* Directo: mano derecha en el mouse, izquierda en el teclado; g es el gesto con el chat */
  let ls=1,boca=.25;const G=pose=='stream'?gesto:null;
  if(G){hy=.5;ll=lr=-1.45;trx=.1;ls=1.32;const q=S(t*2.1)+S(t*3.7+1)*.6,v=S(t*2.9+2)+S(t*5.3)*.4;ar=-1.2+v*.07*c;zr=-.16+q*.13*c;al=-1.2+(S(t*19)*.5+S(t*7.3)*.5)*.09*c;zl=-.2+S(t*5.1)*.05*c;hrx=-.02+S(t*1.7)*.03*c;hry=q*.05*c;bob=S(t*2.6)*.006*c;
    if(G=='lee'){hry=.42+S(t*2)*.05*c;hrx=.04;boca=.4+Math.abs(S(t*9))*.9;zr=-.16;ar=-1.2}
    if(G=='habla'){hrx=-.08+S(t*4)*.04*c;hrz=S(t*2.3)*.09*c;al=-1.7+S(t*5)*.25*c;zl=.35;boca=.4+Math.abs(S(t*10))}
    if(G=='saluda'){hrx=-.12;hrz=.1+S(t*3)*.05*c;al=-2.75;zl=.35+S(t*11)*.3*c;boca=1.3}
    if(G=='sufre'){hrx=.2;trx=.12;hry=S(t*3)*.14*c;al=ar=-2.25+S(t*3)*.05*c;zl=-.02;zr=.02;boca=.9}
    if(G=='duda'){hrx=.02;trx=.2;hry=S(t*1.6)*.22*c;hrz=.12;al=-1.2+S(t*24)*.1*c;zr=-.16+S(t*6)*.12*c}
    if(G=='celebra'){const j=Math.abs(S(t*6))*c;bob=j*.07;al=-2.8+S(t*12)*.15*c;ar=-2.8-S(t*12)*.15*c;zl=.35;zr=-.35;hrx=-.15;boca=1.6}}
  if(pose=='sleep'){rx=-1.5708;hy=0;hrx=-.05;al=ar=-.25;bob=0}
  const M=mat(x,y+(rx?0:hy*s+bob),z,ry,rx,0,s),T=mul(M,mat(0,0,0,0,trx));
  drawM(p.torso,T);const Hm=mul(T,mat(0,.37+(pose=='sleep'?S(t*1.5)*.004:0),0,hry,hrx,hrz));drawM(p.head,Hm);if(NAVI)drawM(GORRO(),Hm);if(G)drawM(boca>.3?BOCA:SONRISA,mul(Hm,mat(0,.142,.231,0,0,0,1,boca>.3?calm?.6:boca:1,1)));
  drawM(p.arm,mul(T,mat(.19,.29,0,0,al,zl,1,ls,1)));const Ar=mul(T,mat(-.19,.29,0,0,ar,zr,1,ls,1));drawM(p.arm,Ar);MANO=[0,1,2].map(i=>Ar[12+i]-.285*Ar[4+i]);
  drawM(p.leg,mul(M,mat(.09,-.0,0,0,ll)));drawM(p.leg,mul(M,mat(-.09,-.0,0,0,lr)))}

/* Gorro navideño: va encima de cualquier peinado */
let gorro=null;const GORRO=()=>gorro||(gorro=mk(m=>{m.cyl(.285,.09,0,.41,-.04,0xfffaf2,{s:20,b:.04});m.lathe([[.265,0],[.25,.1],[.17,.24],[.09,.33],[0,.36]],0,.48,-.04,0xd8342f,{s:20});m.tubo([[.0,.8,-.05],[.09,.85,-.06],[.19,.8,-.06],[.25,.7,-.05]],.05,0,0,0,0xd8342f);m.ball(.075,.075,.075,.27,.65,-.05,0xfffaf2,{s:12})}));

/* ================= Objetos ================= */
const H_=Math.PI/2,W0=0xfff6ea,WD=0xc48a55,WD2=0xa96f42,DK=0x3b3440;
const rnd=s=>()=>{s=Math.imul(s^s>>>15,s|1);s^=s+Math.imul(s^s>>>7,s|61);return((s^s>>>14)>>>0)/4294967296};
/* Silla, el respaldo queda detrás de quien mira a +z */
const chair=(m,x,y,z,ry,lv,col)=>{const T=new Model();
  if(lv==0){T.box(.46,.07,.44,0,.38,0,WD);T.box(.46,.5,.06,0,.45,-.24,WD2);for(const a of[-.18,.18])for(const b of[-.17,.17])T.box(.06,.38,.06,a,0,b,WD2)}
  else{T.cyl(.05,.3,0,.08,0,DK,{s:8});for(let i=0;i<5;i++)T.box(.07,.06,.28,Math.sin(i*1.257)*.14,.03,Math.cos(i*1.257)*.14,DK,{ry:i*1.257,r:.02});T.box(.52,.12,.5,0,.36,0,DK,{r:.06,k:3});T.box(.4,.06,.4,0,.45,0,col,{r:.03});T.box(.5,.78,.12,0,.44,-.27,DK,{r:.06,k:3});T.box(.24,.6,.06,0,.5,-.2,col,{r:.03});if(lv>1){T.box(.34,.14,.1,0,1.02,-.2,W0,{r:.05});for(const s of[-1,1]){T.box(.07,.05,.3,s*.31,.62,0,DK,{r:.02});T.box(.05,.2,.05,s*.31,.44,-.05,DK)}}if(lv>2)T.box(.54,.04,.03,0,.42,.25,col,{glow:1})}
  bake(m,T,x,y,z,ry)};
/* Copia un modelo en otro con giro */
const bake=(m,T,x,y,z,ry)=>{const b=m.v.length/10,b2=m.i.length;for(let j=0;j<T.g.length;j+=2)m.g.push(T.g[j]+b,T.g[j+1]+b2);const s=Math.sin(ry),c=Math.cos(ry),v=T.v;for(let i=0;i<v.length;i+=10){const a=v[i],d=v[i+2],e=v[i+3],f=v[i+5];m.v.push(a*c+d*s+x,v[i+1]+y,d*c-a*s+z,e*c+f*s,v[i+4],f*c-e*s,v[i+6],v[i+7],v[i+8],v[i+9])}for(const i of T.i)m.i.push(i+b)};
/* Escritorio con equipo; el jugador se sienta en z negativo y mira a +z */
const desk=(m,x,y,z,ry,g,col,w=1.5)=>{const T=new Model(),top=g.top||WD;T.box(w,.08,.72,0,.62,.62,top,{r:.03});for(const s of[-1,1])T.box(.09,.62,.6,s*(w/2-.1),0,.62,hx(top,.82),{r:.02});
  const mw=.62+g.mon*.1;T.box(.24,.03,.18,0,.7,.82,DK);T.box(.05,.16,.05,0,.7,.84,DK);T.box(mw,.4+g.mon*.03,.05,0,.83,.84,g.mon?DK:0xcfc6b8,{r:.02});T.box(mw-.05,.35+g.mon*.03,.02,0,.855,.812,g.mon>1?0x7fd6ff:0x9cc7ff,{r:.01,glow:.9});
  if(g.mon>0)T.box(mw*.5,.025,.02,0,1.0,.87,col,{glow:1.2});if(g.mon>2){T.box(.4,.5,.05,.58,.8,.8,DK,{r:.02,ry:-.35});T.box(.36,.46,.02,.57,.82,.775,0xc7a4ff,{r:.01,ry:-.35,glow:.8})}
  T.box(.42,.035,.15,-.02,.7,.47,g.per?DK:0xe9e0d2,{r:.015});if(g.per>1)T.box(.4,.012,.13,-.02,.732,.47,col,{r:.005,glow:.9});if(g.per)T.box(.3,.012,.26,.36,.7,.47,hx(col,.6),{r:.005});T.ball(.04,.028,.06,.36,.725,.47,g.per?col:0xe9e0d2,{s:8,glow:g.per>1?.6:0});
  if(g.pc==0){T.box(.5,.14,.4,-w/2+.36,.02,.66,0xd9cfbd,{r:.02})}else{T.box(.26,.5,.5,-w/2+.02,.7-.68,.62,g.pc>1?DK:0x575266,{r:.03});T.box(.02,.4,.4,-w/2-.12,.08,.62,col,{r:.01,glow:g.pc*.45});if(g.pc>2)for(const y of[.14,.32])T.ring(.08,.016,-w/2-.13,y+.02,.62,0xffffff,{rz:Math.PI/2,glow:1})}
  if(g.cam>0){T.box(.09,.07,.06,0,.86+.4+g.mon*.03,.84,DK,{r:.02});T.ball(.02,.02,.02,0,1.3+g.mon*.03,.8,0xff5a5a,{s:6,glow:1})}
  if(g.cam>1){T.cyl(.015,.75,w/2-.1,.68,.85,DK,{s:6,b:.004});T.ring(.15,.022,w/2-.1,1.52,.83,0xfff3d6,{rx:Math.PI/2,glow:1.3})}
  T.cyl(.05,.11,w/2-.22,.7,.5,0xf6f0e4,{s:10,b:.01});bake(m,T,x,y,z,ry)};
const plant=(m,x,z,s=1,y=.06)=>{m.lathe([[0,0],[.16*s,0],[.22*s,.32*s],[0,.32*s]],x,y,z,0xe08a5f);for(let i=0;i<7;i++){const a=i*.9;m.ball(.09*s,.3*s,.05*s,x+Math.cos(a)*.16*s,y+.58*s,z+Math.sin(a)*.16*s,i%2?0x5fae62:0x7cc173,{s:8,rz:-Math.cos(a)*.6,rx:Math.sin(a)*.6})}};
const bed=(m,x,z,lv,col)=>{const w=1.25+Math.min(lv,4)*.08,L=lv>3;m.box(w,.22,2.2,x,.05,z,L?DK:lv?WD2:0x8f7d74,{r:.05});m.box(w-.08,.2,2.1,x,.24,z,W0,{r:.08,k:3});m.box(w+.02,.17,1.35,x,.31,z+.4,col,{r:.08,k:3});m.box(w+.03,.18,.22,x,.32,z-.24,hx(col,1.25),{r:.07,k:3});m.box(.8,.15,.42,x,.42,z-.75,0xffffff,{r:.07,k:3});
  if(!L)m.box(w+.06,.62+lv*.12,.12,x,.05,z-1.12,lv?WD2:0x8f7d74,{r:.05});if(lv>1&&!L)m.box(w-.2,.03,.02,x,.62,z-1.05,0xffd98a,{glow:1});
  /* nivel 4: cabecera acolchada con luz, cojines y base iluminada; nivel 5: postes con foquitos */
  if(L){for(let i=0;i<5;i++)m.box(w/5-.01,1.1,.14,x+(i-2)*w/5,.05,z-1.12,hx(col,.8),{r:.05,k:3});m.box(w+.1,.04,.05,x,1.16,z-1.12,0xffe0a0,{glow:1.5,r:.012});for(const q of[-1,1]){m.box(.36,.3,.12,x+q*.3,.5,z-.52,q<0?0xffd257:hx(col,1.3),{r:.06,k:3,rx:-.35});m.box(.025,.03,2.1,x+q*(w/2+.02),.06,z,0xffe0a0,{glow:1.3,r:.008})}}
  if(lv>4){for(const a of[-1,1])for(const b of[-1.1,1.08])m.cyl(.03,1.28,x+a*(w/2+.02),.05,z+b,0xf2d08a,{s:10});for(const a of[-1,1])m.box(.05,.05,2.2,x+a*(w/2+.02),1.31,z,0xf2d08a,{r:.015});for(const b of[-1.1,1.08])m.box(w+.06,.05,.05,x,1.31,z+b,0xf2d08a,{r:.015});for(let i=0;i<9;i++)for(const a of[-1,1])m.ball(.03,.036,.03,x+a*(w/2+.02),1.27-Math.sin(i/8*3.14)*.12,z-1.05+i*.265,0xffe7b0,{s:8,glow:1.6});for(const a of[-1,1])m.box(.05,1.05,.3,x+a*(w/2+.03),.24,z-.95,W0,{r:.02})}};
/* Pecera grande: se mira desde +z. w ancho, H alto del agua, d fondo */
const acuario=(w,H,d)=>{const T=new Model(),R=rnd(7);T.box(w+.08,.09,d+.06,0,-.03,0,DK,{r:.02});T.box(w-.04,.06,d-.04,0,.06,0,0xf2dca4,{r:.01});T.box(w-.02,H,.04,0,.06,-d/2+.03,0x5cc4f5,{r:.005,glow:.95});T.box(w-.04,H*.38,.02,0,.07,-d/2+.06,0x2f95dc,{r:.005,glow:.8});
  for(const q of[-1,1])for(const e of[-1,1])T.box(.035,H+.06,.035,q*(w/2-.01),.04,e*(d/2-.01),DK,{r:.006});for(const e of[-1,1])T.box(w+.08,.07,e<0?.14:.05,0,H+.06,e*(d/2-(e<0?.05:.01)),DK,{r:.015});T.box(w-.1,.02,.09,0,H+.045,-d/2+.1,0xcff2ff,{glow:1.7,r:.005});
  for(let i=0;i<w*5;i++){const x=-w/2+.12+R()*(w-.24),h=.08+R()*H*.2;T.ball(.03,h,.03,x,.06+h,-d/2+.12+R()*.07,[0x5fae62,0x7cc173,0x3f9a78][i%3],{s:8})}
  for(let i=0;i<w*3;i++){const x=-w/2+.15+R()*(w-.3),k=[0xf0708a,0xffb35c,0xc98af0,0xff8a6a][i%4];for(let j=0;j<3;j++)T.ball(.035,.06+R()*.06,.035,x+(j-1)*.055,.13+j%2*.04,-.02+R()*.08,k,{s:8})}
  for(let i=0;i<w*2;i++)T.ball(.08+R()*.06,.06+R()*.05,.08,-w/2+.2+R()*(w-.4),.1,.02,i%2?0x8a8598:0xa59fb3,{s:9});
  T.box(.16,.24,.14,w*.28,.08,-.02,0xc9b8a0,{r:.03});T.box(.1,.34,.1,w*.28+.14,.08,-.03,0xd8c8b0,{r:.02});T.cone(.11,.12,w*.28,.32,-.02,0xe0584f,{s:6});T.cone(.08,.12,w*.28+.14,.42,-.03,0xe0584f,{s:6});for(let i=0;i<6;i++)T.ball(.016,.016,.016,-w*.3+Math.sin(i*2)*.03,.2+i*H*.12,0,0xe6fbff,{s:6,glow:.8});return T};
const shelf=(m,x,z,ry,y=1.25)=>{const T=new Model();T.box(1.4,.07,.32,0,0,0,WD);const c=[0xe0584f,0x4a86d8,0xf2b632,0x5fae62,0x8a78d6];for(let i=0;i<6;i++)T.box(.08,.26+(i%3)*.04,.2,-.58+i*.1,.07,0,c[i%5],{r:.01});T.ball(.09,.09,.09,.18,.16,0,0xf2a03d,{s:8});T.ball(.07,.07,.07,.18,.29,0,W0,{s:8});T.box(.14,.2,.12,.42,.07,0,0x8a78d6,{r:.03});T.ball(.08,.08,.08,.42,.33,0,0x7fd0c0,{s:8});bake(m,T,x,y,z,ry)};
const poster=(m,x,y,z,ry,c1,c2,k=0)=>{const T=new Model();T.box(.72,.96,.04,0,0,0,W0,{r:.01});T.box(.64,.88,.02,0,.04,.02,c1,{r:.005});if(k==0){T.cone(.2,.44,0,.2,.03,c2,{s:4});T.ball(.12,.12,.02,0,.7,.04,W0,{s:10})}if(k==1){T.ball(.2,.2,.02,0,.52,.04,c2,{s:14});T.box(.5,.08,.02,0,.14,.03,W0,{r:.01})}if(k==2)for(let i=0;i<3;i++)T.box(.12,.2+i*.18,.02,-.18+i*.18,.14,.03,i%2?W0:c2,{r:.01});bake(m,T,x,y,z,ry)};
const lamp=(m,x,z,y=.06,h=1.3)=>{m.cyl(.14,.04,x,y,z,DK);m.cyl(.02,h,x,y,z,DK,{s:6,b:.005});m.lathe([[.1,.3],[.24,0],[0,.02]],x,y+h-.12,z,0xffe2a0,{glow:.7,s:14})};
const TROPHY=[0,1,2,3].map(k=>mk(m=>{const c=[0xc98a4b,0xc8d2da,0xf4bf3a,0xffd45c][k],s=1+k*.18;m.box(.2*s,.09*s,.2*s,0,0,0,k==3?0x3a5fc0:0x5b3b32,{r:.02});m.cyl(.03*s,.1*s,0,.08*s,0,c,{s:8,b:.004});m.lathe([[0,0],[.06*s,.02*s],[.13*s,.12*s],[.14*s,.26*s],[.11*s,.26*s],[.02*s,.1*s]],0,.16*s,0,c,{glow:.12});for(const a of[-1,1])m.ring(.05*s,.014*s,a*.15*s,.31*s,0,c,{rx:Math.PI/2,s:10});if(k==3){m.ball(.11,.11,.11,0,.62,0,0x7fd6ff,{glow:.4,s:12})}}));
const CAT=mk(m=>{const c=0xf0a04b;m.ball(.17,.13,.26,0,.13,0,c);m.ball(.12,.11,.11,0,.24,.26,c);for(const s of[-1,1]){m.cone(.045,.09,s*.07,.31,.25,c,{s:6});m.box(.045,.008,.01,s*.045,.245,.365,DK,{r:.003})}m.ball(.04,.03,.02,0,.21,.36,W0,{s:8});m.ball(.045,.045,.22,.14,.08,-.2,hx(c,.85),{s:8,ry:.8});for(let i=0;i<3;i++)m.box(.24,.02,.04,0,.245,-.1+i*.09,hx(c,.75),{r:.01})});
const CATHEAD=0,PUFF=mk(m=>m.ball(.2,.2,.2,0,0,0,0xffffff,{glow:.35,s:10})),CONF=[0xff6f8d,0xffd257,0x5fd0c5,0x8f7bf0].map(c=>mk(m=>m.box(.09,.012,.06,0,0,0,c,{r:.002,glow:.3})));
const PERRO=mk(m=>{const c=0xd9a05b,w=0xfff3df;m.ball(.17,.15,.27,0,.22,0,c);m.ball(.14,.13,.13,0,.37,.27,c);m.ball(.08,.06,.09,0,.33,.38,w,{s:10});m.ball(.03,.022,.02,0,.36,.465,DK,{s:8});for(const s of[-1,1]){m.ball(.045,.11,.06,s*.14,.36,.25,hx(c,.65),{s:8,rz:s*.25});m.ball(.018,.022,.012,s*.058,.41,.385,DK,{s:6});for(const z of[-.15,.15])m.cyl(.045,.16,s*.09,0,z,z>0?w:c,{s:8,b:.02})}m.ball(.035,.11,.035,0,.36,-.27,c,{s:8,rx:-.5});m.ring(.12,.018,0,.28,.2,0xe0584f,{rx:.9,s:14});m.ball(.11,.09,.06,0,.2,.2,w,{s:10})});
const PEZ=[0xff8a3c,0xffd257,0xf0708a].map(c=>mk(m=>{m.ball(.03,.035,.055,0,0,0,c,{s:10,glow:.5});m.cone(.035,.05,0,0,-.05,c,{s:4,rx:-H_,glow:.5});for(const s of[-1,1])m.ball(.007,.009,.007,s*.024,.008,.032,DK,{s:6})}));
const PANT=[0x7fb8ff,0xffb56b,0x8df0b0,0xe59bff].map(c=>mk(m=>{m.box(1,.56,.01,0,0,0,c,{r:.002,glow:.75});m.box(.34,.2,.012,-.22,.1,.004,hx(c,.55),{r:.002,glow:.5});m.box(.24,.3,.012,.24,.08,.004,hx(c,1.25),{r:.002,glow:.8});m.box(.9,.05,.012,0,.02,.005,W0,{r:.002,glow:.4})}));
const ROBOT=mk(m=>{m.cyl(.2,.09,0,.02,0,DK,{s:20});m.cyl(.13,.02,0,.105,0,W0,{s:18,b:.005});m.ball(.02,.012,.02,0,.13,.1,0x5fd0c5,{s:6,glow:1.4})});
/* Iconos: modelos pequeños para miniaturas */
const IC={
 patio:m=>{m.box(.62,.09,.5,0,0,0,0xfdfbf4,{r:.04});m.box(.52,.03,.4,0,.08,0,0x46bfe6,{r:.01,glow:.3});m.ring(.1,.035,.1,.13,.06,0xff7f9f);m.cyl(.014,.5,-.16,.08,-.06,W0,{s:8});m.lathe([[.27,0],[.02,.13],[0,.13]],-.16,.5,-.06,0xef7a57,{s:20})},
 luces:m=>{[[-.2,.36,0xff6f8d],[.2,.36,0x8f7bf0],[0,.03,0x5fd0c5]].forEach(([x,y,c])=>m.cyl(.2,.06,x,y+.1,0,c,{s:6,rx:H_,glow:.6}))},
 sala:m=>{m.box(.76,.16,.34,0,.06,0,0x5a8fd8,{r:.05,k:3});m.box(.76,.34,.12,0,.12,-.16,0x4a7cc4,{r:.05,k:3});for(const s of[-1,1])m.box(.12,.28,.36,s*.36,.05,0,0x4a7cc4,{r:.05,k:3});m.box(.18,.16,.07,-.18,.22,-.06,0xffd257,{r:.03,rx:-.25})},
 tele:m=>{m.box(.86,.52,.05,0,.1,0,DK,{r:.02});m.box(.8,.46,.02,0,.13,.03,0x7fb8ff,{r:.01,glow:.7});m.box(.3,.03,.18,0,.02,0,DK);m.ball(.09,.09,.02,0,.36,.05,0xffd257,{glow:.7})},
 asis:m=>{m.cyl(.2,.4,0,.04,0,0x4a4860,{s:22,b:.05});m.ring(.17,.02,0,.44,0,0x5fd0c5,{glow:1.6,s:22});for(let i=0;i<3;i++)m.ring(.202,.006,0,.12+i*.08,0,0x77758f)},
 pecera:m=>{m.box(.76,.46,.05,0,.08,-.14,0x58b8e8,{r:.02,glow:.5});m.box(.8,.07,.36,0,.02,0,DK,{r:.02});m.box(.74,.05,.3,0,.08,0,0xf2dca4,{r:.01});m.ball(.09,.075,.03,.12,.32,0,0xff8a3c,{glow:.3});m.cone(.07,.1,.24,.32,0,0xff8a3c,{s:4,rz:H_});m.ball(.06,.05,.03,-.16,.22,.02,0xffd257,{glow:.3});m.ball(.03,.14,.03,-.3,.2,0,0x5fae62,{s:8})},
 masc:m=>{m.ball(.17,.14,.06,0,.17,0,0xd98f5a);for(const[x,y]of[[-.22,.34],[-.08,.43],[.08,.43],[.22,.34]])m.ball(.07,.09,.05,x,y,0,0xd98f5a,{s:10})},
 deco:m=>{plant(m,0,0,.85,0)},
 mando:m=>{m.box(.7,.3,.16,0,.1,0,0x4a86d8,{r:.08,k:4});for(const s of[-1,1])m.ball(.14,.22,.09,s*.29,.12,0,0x4a86d8,{rz:s*.35});m.ball(.06,.06,.05,.2,.3,.09,0xffd257,{s:8});m.ball(.05,.05,.05,.29,.22,.09,0xff6f6f,{s:8});m.box(.16,.05,.05,-.2,.24,.08,W0,{r:.02});m.box(.05,.16,.05,-.2,.185,.08,W0,{r:.02})},
 mouse:m=>{m.ball(.22,.16,.32,0,.14,0,0xf4f0ea,{rx:.6});m.box(.02,.13,.12,0,.2,.13,DK,{r:.01,rx:.6});m.ball(.03,.05,.05,0,.28,.17,0xff6f8d,{s:8,glow:.8})},
 libro:m=>{m.box(.6,.42,.05,0,.05,0,0x5fae62,{r:.02,rx:-.3});m.box(.54,.38,.05,0,.08,.03,W0,{r:.01,rx:-.3});m.box(.012,.38,.06,0,.08,.035,0xd8cdbd,{rx:-.3,r:.002});for(let i=0;i<3;i++)for(const s of[-1,1])m.box(.18,.02,.02,s*.14,.16+i*.09,.06+i*-.028,0x9fb3c8,{r:.004,rx:-.3})},
 mic:m=>{m.cyl(.17,.04,0,0,0,DK,{s:20});m.cyl(.022,.24,0,.03,0,0xc8d2da,{s:10});m.cyl(.1,.2,0,.24,0,DK,{s:18,b:.05});m.ball(.105,.1,.105,0,.44,0,0x9a94b0,{s:16});m.ring(.104,.014,0,.36,0,0x5fd0c5,{glow:1.2})},
 cam:m=>{m.box(.44,.32,.2,0,.12,0,DK,{r:.06,k:3});m.cyl(.13,.12,0,.28,.08,0x77718a,{rx:Math.PI/2});m.cyl(.09,.13,0,.28,.085,0x7fd6ff,{rx:Math.PI/2,glow:.4});m.ball(.03,.03,.03,.16,.38,.1,0xff5a5a,{s:8,glow:1.2});m.box(.16,.06,.1,0,.44,0,DK,{r:.02})},
 taco:m=>{m.ball(.32,.28,.1,0,.18,-.05,0xf2c063,{s:18});m.ball(.32,.28,.06,0,.17,.1,0xf6ce7d,{s:18});for(let i=0;i<7;i++)m.ball(.07,.06,.07,-.25+i*.083,.34+Math.sin(i/6*3.14)*.1,.03,[0x7cc173,0xb5533c,0xf4f0ea,0xe0584f][i%4],{s:8})},
 audif:m=>{m.tubo(ARCO(.26,.27,.26,0),.045,0,0,0,DK);for(const s of[-1,1]){m.ball(.08,.14,.14,s*.25,.2,0,DK);m.ball(.04,.09,.09,s*.31,.2,0,0x5fd0c5,{glow:.5})}},
 pesa:m=>{m.cyl(.035,.7,.35,.25,0,0xc8d2da,{rz:Math.PI/2,s:10});for(const s of[-1,1]){m.cyl(.17,.09,s*.26+.045,.25,0,0xe0584f,{rz:Math.PI/2,s:18});m.cyl(.12,.08,s*.35+.04,.25,0,0x9c3b37,{rz:Math.PI/2,s:18})}},
 cama:m=>{const T=new Model();bed(T,0,0,1,0x7a9fe0);const v=T.v;for(let i=0;i<v.length;i+=10){v[i]*=.3;v[i+1]*=.38;v[i+2]*=.3}bake(m,T,0,.08,0,.9)},
 maletin:m=>{m.box(.62,.4,.18,0,.04,0,WD2,{r:.05});m.box(.64,.05,.2,0,.22,0,0x7d4f2e,{r:.01});m.box(.08,.09,.03,0,.2,.1,0xf4bf3a,{r:.01});m.ring(.09,.022,0,.46,0,0x7d4f2e,{rx:Math.PI/2})},
 lupa:m=>{m.ring(.19,.035,0,.34,0,DK,{rx:Math.PI/2});m.ball(.17,.17,.02,0,.34,0,0xbfe8ff,{glow:.2});m.cyl(.04,.3,.32,-.08,0,0xe0584f,{rz:.7,s:10})},
 pc:m=>{m.box(.34,.56,.4,0,0,0,DK,{r:.04});m.box(.24,.46,.02,0,.05,.2,0x5fd0c5,{r:.01,glow:.6});for(const y of[.17,.4])m.ring(.08,.018,0,y,.22,W0,{rx:Math.PI/2,glow:.6})},
 mon:m=>{m.box(.74,.46,.05,0,.14,0,DK,{r:.02});m.box(.68,.4,.02,0,.17,.03,0x7fb8ff,{r:.01,glow:.6});m.box(.07,.14,.05,0,.02,0,DK);m.box(.3,.03,.2,0,0,0,DK);m.box(.2,.05,.02,-.15,.42,.045,W0,{r:.01,glow:.4});m.ball(.06,.06,.02,.15,.32,.045,0xffd257,{glow:.6})},
 per:m=>{m.box(.7,.07,.28,0,.12,0,DK,{r:.03,rx:.5});for(let r=0;r<3;r++)for(let i=0;i<7;i++)m.box(.07,.05,.06,-.27+i*.09,.16-r*.045,-.07+r*.08,[0xff6f8d,0xffd257,0x5fd0c5][r],{r:.015,rx:.5,glow:.3})},
 silla:m=>{const T=new Model();chair(T,0,0,0,0,2,0xe0584f);const v=T.v;for(let i=0;i<v.length;i+=10){v[i]*=.55;v[i+1]*=.55;v[i+2]*=.55}bake(m,T,0,-.05,0,.5)},
 coin:m=>{m.cyl(.3,.09,0,.24,-.05,0xf5b52c,{rx:Math.PI/2,s:24});m.cyl(.21,.11,0,.24,-.05,0xffd863,{rx:Math.PI/2,b:.02,s:24});m.box(.05,.2,.03,0,.14,.055,0xd9941a,{r:.01})},
 coc:m=>{m.cyl(.24,.24,0,.06,0,0xe0584f,{b:.04});m.cyl(.25,.04,0,.29,0,0xc8d2da,{b:.01});m.ball(.05,.04,.05,0,.36,0,DK,{s:8});for(const s of[-1,1])m.box(.1,.04,.06,s*.28,.2,0,DK,{r:.02})},
 tac:m=>{m.box(.7,.5,.04,0,.04,0,0x2f6b57,{r:.02});m.box(.74,.05,.06,0,.02,0,WD);m.ring(.07,.012,-.18,.36,.03,W0,{rx:Math.PI/2});m.box(.12,.02,.01,.17,.2,.025,0xffd257,{rz:.8,r:.004});m.box(.12,.02,.01,.17,.2,.025,0xffd257,{rz:-.8,r:.004});m.box(.26,.015,.01,0,.29,.025,W0,{rz:-.4,r:.004})},
 mer:m=>{m.box(.36,.42,.12,0,.04,0,0xf0708a,{r:.05});for(const s of[-1,1])m.box(.2,.16,.12,s*.22,.3,0,0xf0708a,{r:.05,rz:s*.6});m.ball(.08,.08,.02,0,.28,.06,W0);m.ring(.07,.02,0,.46,.0,0xc05070,{s:12})},
 copa:m=>{const T=new Model(),c=0xf4bf3a;T.box(.26,.1,.26,0,0,0,0x5b3b32);T.cyl(.04,.12,0,.09,0,c,{s:8});T.lathe([[0,0],[.08,.02],[.18,.16],[.19,.34],[.15,.34],[.02,.12]],0,.18,0,c,{glow:.1});for(const s of[-1,1])T.ring(.07,.02,s*.21,.38,0,c,{rx:Math.PI/2,s:12});bake(m,T,0,0,0,0)},
 psi:m=>{for(const[x,y,r]of[[0,.3,.22],[.2,.24,.15],[-.2,.24,.15]])m.ball(r,r*.85,.1,x,y,0,0x9fd0f0);m.ball(.05,.05,.04,-.2,.02,0,0x9fd0f0,{s:8});for(const s of[-1,1])m.ball(.025,.035,.02,s*.07,.3,.1,DK,{s:8});m.box(.1,.02,.02,0,.21,.09,DK,{r:.01})},
 coach:m=>{m.cyl(.15,.12,.02,.24,.06,0xf2a03d,{rx:Math.PI/2,s:18});m.box(.26,.1,.12,.2,.28,0,0xf2a03d,{r:.03});m.ball(.05,.05,.03,.0,.24,.07,DK,{s:8});m.ring(.06,.014,-.16,.32,0,0xe0584f,{rx:Math.PI/2,s:10})},
 ana:m=>{for(let i=0;i<4;i++)m.box(.12,.12+i*.12,.12,-.24+i*.16,0,0,[0x5fd0c5,0x4a86d8,0xffd257,0xe0584f][i],{r:.03})}};
IC.dor=IC.cama;IC.gym=IC.pesa;IC.est=IC.cam;
/* Escudo en una pared: un cuadro de color por píxel del vector, juntando los iguales de cada fila */
const escudo3=(m,n,c,k,x,y,z,ry,size,glow=.25)=>{const px=ESC.pix(n,c,k),N=ESC.N;if(!px)return;const T=new Model(),u=size/N;
  for(let j=0;j<N;j++)for(let i=0;i<N;){const o=(j*N+i)*4;if(px[o+3]<128){i++;continue}const q=t=>(px[t]>>4)*256+(px[t+1]>>4)*16+(px[t+2]>>4),h=q(o);let e=i+1;while(e<N&&px[(j*N+e)*4+3]>=128&&q((j*N+e)*4)==h)e++;
    const a=(i-N/2)*u,b=(e-N/2)*u,t=(N/2-j)*u,f=t-u;T.put([[a,f,0],[b,f,0],[b,t,0],[a,t,0]],[[0,0,1],[0,0,1],[0,0,1],[0,0,1]],[0,1,2,0,2,3],px[o]<<16|px[o+1]<<8|px[o+2],{glow});i=e}
  bake(m,T,x,y,z,ry)};
