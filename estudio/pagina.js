"use strict";
/* Páginas de texto del estudio: lentes que miran, temporada navideña y sección actual en el índice */
(()=>{const raiz=document.documentElement,todo=s=>[...document.querySelectorAll(s)],quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,hoy=new Date();
todo('.marca i,.lentes').forEach((e,i)=>e.style.setProperty('--n',i));
/* Mismas fechas que en el juego: del 1 de diciembre al 6 de enero */
if(hoy.getMonth()==11||hoy.getMonth()==0&&hoy.getDate()<7){raiz.classList.add('navi');
  const f=document.createElement('div');f.className='foquitos';for(let i=0;i<Math.max(9,Math.round(innerWidth/62));i++){const e=document.createElement('i');e.style.cssText=`--n:${i%4};--c:${['#ffd257','#ff5f6f','#5fd0ff','#7dff9a'][i%4]}`;f.append(e)}document.querySelector('.juego').append(f);
  const c=document.createElement('div'),R=(a,b)=>a+Math.random()*(b-a);c.className='copos';for(let i=0;i<34;i++){const e=document.createElement('i');e.style.cssText=`left:${R(0,100)}%;--t:${R(4,10)}px;--s:${R(9,18)}s;--r:-${R(0,18)}s;--x:${R(-40,40)}px`;c.append(e)}document.querySelector('.tapa').prepend(c);
  for(const e of[f,c])e.setAttribute('aria-hidden','true')}
const ojos=document.querySelector('.ojos'),mira=(x,y)=>{const r=ojos.getBoundingClientRect(),a=x-r.left-r.width/2,b=y-r.top-r.height/2,d=Math.hypot(a,b)||1,k=Math.min(17,d/12);ojos.style.transform=`translate(${a/d*k}px,${b/d*k}px)`};
if(quieto)ojos.style.transform='translate(6px,9px)';else{mira(innerWidth*.5,innerHeight*.8);for(const t of['pointermove','pointerdown'])addEventListener(t,e=>mira(e.clientX,e.clientY),{passive:true})}
const L=todo('.indice a'),D=L.map(a=>document.querySelector(a.hash));let ya=0;const marca=()=>{ya=0;let k=-1;D.forEach((d,i)=>{if(d.getBoundingClientRect().top<innerHeight*.4)k=i});if(k>=0&&innerHeight+scrollY>=raiz.scrollHeight-4)k=D.length-1;L.forEach((a,i)=>i==k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
addEventListener('scroll',()=>{ya||(ya=requestAnimationFrame(marca))},{passive:true});marca()})();
