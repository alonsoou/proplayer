"use strict";
/* La casa de la portada: usa el motor y los modelos del juego con una partida inventada que nunca se guarda */
/* Entradas al bajar por la página; sin 3D también funcionan */
(()=>{const raiz=document.documentElement,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,todo=s=>[...document.querySelectorAll(s)];
if(typeof NAVI!='undefined'&&NAVI){raiz.classList.add('navi');const f=document.createElement('div');f.className='foquitos';f.setAttribute('aria-hidden','true');for(let i=0;i<Math.max(9,Math.round(innerWidth/62));i++){const e=document.createElement('i');e.style.cssText=`--n:${i%4};--c:${['#ffd257','#ff5f6f','#5fd0ff','#7dff9a'][i%4]}`;f.append(e)}document.querySelector('.juego').append(f);document.getElementById('pista').textContent='Esta casa es de Be a Pro. Toca el árbol, la tele o a las mascotas.'}
todo('.marca i,.lentes').forEach((e,i)=>e.style.setProperty('--n',i));if(quieto||!('IntersectionObserver'in window))return;raiz.classList.add('anima');
const pon=(e,d,g=0)=>{e.classList.add('ve');e.style.setProperty('--d',d+'s');e.style.setProperty('--g',g+'deg')};
todo('.intro>*,.opina>*').forEach(e=>pon(e,[...e.parentNode.children].indexOf(e)*.09));todo('.etapas li').forEach((e,i)=>pon(e,i%2*.14,[-7,6,6,-7][i]));
const ob=new IntersectionObserver(L=>{for(const o of L)if(o.isIntersecting){o.target.classList.add('ya');ob.unobserve(o.target)}},{rootMargin:'0px 0px -8% 0px'});todo('.ve').forEach(e=>ob.observe(e));
/* Las capturas se recorren solas dentro de su marco mientras bajas */
const F=todo('.foto');let ya=0;const corre=()=>{ya=0;for(const f of F){const r=f.getBoundingClientRect();f.style.setProperty('--y',Math.max(0,Math.min(100,(innerHeight*.22-r.top)/(innerHeight*.6)*100))+'%')}};addEventListener('scroll',()=>{ya||(ya=requestAnimationFrame(corre))},{passive:true});corre()})();
(()=>{
if(typeof setScene!='function'){document.documentElement.classList.add('sin3d');return}
const raiz=document.documentElement,patio=$('patio');
/* Pasto despejado: el barrio del juego taparía el nombre del estudio */
outside=(m,seed,x0,x1,z0,z1)=>{m.box(120,.4,120,0,-.52,0,NAVI?NIEV:0x8fc47a,{r:0});const R=rnd(9);
  for(let i=0;i<9;i++)m.cyl(.8+R()*1.4,.03,x1+1+R()*9,-.125,z1-9+R()*13,NAVI?NIEV2:0x9dd087,{b:.01,s:20});
  for(const[x,z,s,c]of[[5.9,-2.6,1.05,0x62a656],[5.7,2.5,.8,0xf2a65a],[-3.2,5.7,.85,0x7dbb5e],[1.4,5.6,.6,0x62a656],[-5.6,3.4,.75,0x62a656]]){if(NAVI){pino(m,x,z,s*1.25);continue}m.cyl(.13*s,.8*s,x,-.1,z,0x96633f,{t:.1*s,s:8});m.ball(.62*s,.6*s,.62*s,x,1.15*s,z,c);m.ball(.42*s,.4*s,.42*s,x+.3*s,.9*s,z+.28*s,c);m.ball(.4*s,.38*s,.4*s,x-.28*s,1.45*s,z+.1*s,c)}
  m.cyl(.06,2.2,5.4,0,.4,0x4a4458,{s:8});m.ball(.2,.2,.2,5.4,2.3,.4,0xffe49a,{glow:.9})};
/* De noche solo queda la luna: lo que se ve lo alumbran las lámparas, los neones y el farol */
Object.assign(LT.noche,{sun:[.012,.015,.08],sky:[.02,.02,.105],gnd:[.025,.022,.09],bg:[.05,.06,.16]});
const luces=lamps;lamps=()=>{const n=nightK(),L=luces();if(n>.02)L[0]=[L[0][0]+.35*n,1.7,L[0][2]+.9*n,4,...L[0].slice(4).map((v,i)=>v*(1-n*.25)+[.55,.42,.5][i]*n)];L[1]=[2.5,1.3,-2.7,3.6,1.7*n,1*n,.4*n];L[2]=[-2.5,1.5,2.6,4.2,...L[2].slice(4).map(v=>v*(1-n*.45))];if(NAVI)L[2]=[.9-1.6*(1-n),1.7,3.9-1.1*(1-n),4.8,1.5*n+.15,1.05*n+.12,.6*n+.12];if(n>.02)L[3]=[5.3,1.9,.6,4.6,2.1*n,1.4*n,.55*n];return L};
newGame('Soou',2,{skin:1,hair:5,hc:5,gl:1,beard:0,hs:0,sh:1});
S.gear={pc:3,mon:2,per:2,silla:2,cam:1,cama:2};S.hogar={luces:3,sala:3,tele:3,asis:3,pecera:3,masc:3,deco:3,pet:'perro',hue:0};S.h=12;horaV=13;

/* Encuadre: abajo en el teléfono, abajo a la derecha en pantallas anchas */
camera=()=>{cw=cv.clientWidth;ch=cv.clientHeight;const d=Math.min(devicePixelRatio||1,2),w=Math.round(cw*d),h=Math.round(ch*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
  const an=cw>=820,t=$('luz').getBoundingClientRect().bottom-cv.getBoundingClientRect().top,y0=an?ch*.07:t+50,y1=an?ch*1.01:ch-62,X=an?cw*.675:cw/2,sc=an?Math.min(cw*.74/11.5,(y1-y0)/9.9):Math.min(cw/9.7,(y1-y0)/8.6),Y=(y0+y1)/2;
  /* Llega creciendo con un rebote, se mece con el cursor y se acerca un poco al bajar */
  const t0=Math.max(0,time-.15),z=calm?1:Math.max(.05,1-Math.exp(-4.2*t0)*Math.cos(6*t0))*(1+Math.min(.16,scrollY/ch*.3)),s=sc*z;if(!calm){vai[0]+=(vaiT[0]-vai[0])*.05;vai[1]+=(vaiT[1]-vai[1])*.05}const mx=X+vai[0]*(an?16:9)+(calm?0:Math.sin(time*.5)*(an?4:cw*.035)),my=Y+vai[1]*9+(calm?0:Math.sin(time*.9)*3);
  hw=cw/2/s;hh=ch/2/s;VB=CB;PK=SX=SY=0;tk=0;const c=[0,.9,.3];cen=c.map((v,i)=>v+CB.r[i]*(cw/2-mx)/s+CB.u[i]*(my-ch/2)/s)};
const vai=[0,0],vaiT=[0,0];addEventListener('pointermove',e=>{vaiT[0]=1-e.clientX/innerWidth*2;vaiT[1]=1-e.clientY/innerHeight*2},{passive:true});

const globo=(t,p)=>{const[x,y]=proj(...p),e=document.createElement('div');e.className='globo';e.textContent=t;$('labels').replaceChildren(e);const m=e.offsetWidth/2+8;e.style.left=cl(x,m,cw-m)+'px';e.style.top=Math.max(50,y)+'px';setTimeout(()=>e.remove(),2400)};
const CANAL=['La gran final, repetición','Documental de ajolotes','Concurso de cocina','Lo mejor de la semana'];
cv.onclick=ev=>{const r=cv.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top,L=[],a=actors.me,mete=(p,f)=>L.push([p,f]);
  if(a)mete([a.x,1.1,a.z],()=>globo(pick(['¡Hola!','¿Una partida?','Hoy subo de rango']),[a.x,1.9,a.z]));
  mete([GX-1.2,1.75,GZ-1.9],()=>{S.hogar.hue=(S.hogar.hue+1)%HUES.length;setScene('cuarto')});
  mete([-3.9,1,2.75],()=>{casaT.canal++;globo(CANAL[(casaT.canal+(calm?0:Math.floor(time/5)))%4],[-3.9,1.9,2.75])});
  if(NAVI)mete(SITIO.arbol,()=>{burst(...SITIO.arbol,16);confetti();globo('¡Feliz Navidad!',[SITIO.arbol[0],2.3,SITIO.arbol[2]])});
  mete([PEX,.9,PEZ_],()=>{casaT.comida=time;burst(PEX,1.15,PEZ_,6);globo('¡Hora de comer!',[PEX,1.5,PEZ_])});
  for(const k of['gato','perro']){const q=actors[k];if(q)mete([q.x,.3,q.z],()=>{casaT.salto=time;burst(q.x,.5,q.z,7);globo(k=='gato'?'Miau':'¡Guau!',[q.x,.9,q.z])})}
  let m=null,d0=Math.max(44,cw/hw/18);for(const o of L){const[u,v]=proj(...o[0]),d=Math.hypot(u-x,v-y);if(d<d0){d0=d;m=o}}if(m)m[1]()};

/* El vidrio de la ventana cambia el cielo de día por uno con luna */
const NV=mk(m=>{for(const q of[-1,1])m.box(.47,.84,.06,q*.265,0,0,0x141c4a,{r:.015,glow:.5});m.cyl(.13,.02,.27,.55,.03,0xfff1c2,{rx:H,s:28,b:.004,glow:1.3});for(const[x,y]of[[-.4,.62],[-.2,.3],[-.32,.16],[.12,.2],[.42,.28],[-.1,.7]])m.ball(.016,.016,.01,x,y,.034,0xffffff,{s:8,glow:1.4})}),dA=drawActors;
drawActors=()=>{dA();if(nightK()>.55)draw(NV,2.3,1.15,-3.165)};

/* Luciérnagas sobre el pasto, solo de noche */
const R9=rnd(4),luc=document.createElement('div');luc.className='luces';luc.setAttribute('aria-hidden','true');for(let i=0;i<26;i++){const e=document.createElement('i');e.style.cssText=`left:${R9()*98}%;top:${22+R9()*74}%;animation-delay:-${R9()*9}s,-${R9()*4}s;animation-duration:${8+R9()*7}s,${2.4+R9()*2.6}s`;luc.append(e)}$('labels').before(luc);

$('luz').onclick=()=>{const n=raiz.classList.toggle('noche');S.h=n?21:12;horaV=hora();$('luz').textContent=n?'Prender el sol':'Apagar el sol';$('luz').setAttribute('aria-pressed',n)};

/* Los lentes del nombre siguen al cursor o al dedo */
const ojos=document.querySelector('.ojos'),mira=(x,y)=>{const r=ojos.getBoundingClientRect(),a=x-r.left-r.width/2,b=y-r.top-r.height/2,d=Math.hypot(a,b)||1,k=Math.min(17,d/12);ojos.style.transform=`translate(${a/d*k}px,${b/d*k}px)`};
if(calm)ojos.style.transform='translate(6px,9px)';else{mira(innerWidth*.75,innerHeight);addEventListener('pointermove',e=>mira(e.clientX,e.clientY),{passive:true});addEventListener('pointerdown',e=>mira(e.clientX,e.clientY),{passive:true})}

/* Solo dibuja mientras la casa está a la vista */
setScene('cuarto');let raf=0,last=0;const paso=t=>{const dt=cl((t-last)/1000,0,.1);last=t;step3(dt);render();raf=requestAnimationFrame(paso)};
new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);raf=0;if(e.isIntersecting){last=performance.now();raf=requestAnimationFrame(paso)}}).observe(patio);
})();
