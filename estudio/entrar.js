"use strict";
/* Inicio de sesión para la app de Android. Llega con la huella del sello (n) y el identificador de la app (a), y regresa a esa app con el pase de Google */
(()=>{const T=document.getElementById('texto'),Z=document.getElementById('zona'),di=t=>T.textContent=t,q=new URLSearchParams(location.hash.slice(1)),n=q.get('n')||'',a=q.get('a')||'';
history.replaceState(null,'',location.pathname);
if(!/^[0-9a-f]{64}$/.test(n)||!/^com\.sooustudio\.beapro(\.descarga)?$/.test(a))return di('Abre esta página desde el juego: toca tu cara, baja hasta «Tu cuenta» y elige «Entrar con Google».');
di('Elige la cuenta con la que quieres guardar tu partida.');
Cuenta.botonApp(Z,n,t=>{const l=document.createElement('a');l.className='borra vuelve';l.id='volver';l.textContent='Volver al juego';l.href='intent://cuenta?t='+encodeURIComponent(t)+'#Intent;scheme='+a+';package='+a+';end';Z.replaceChildren(l);di('¡Listo! Ya puedes volver al juego.');location.href=l.href}).catch(()=>di('No se pudo cargar Google. Revisa tu internet y recarga la página desde el juego.'))})();
