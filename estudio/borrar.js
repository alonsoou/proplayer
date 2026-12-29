"use strict";
/* Borrar la cuenta desde la web, sin tener el juego instalado */
(()=>{const T=document.getElementById('texto'),Z=document.getElementById('zona'),di=t=>T.textContent=t;
const boton=(t,f)=>{const b=document.createElement('button');b.type='button';b.className='borra';b.textContent=t;b.onclick=()=>f(b);return b};
const falla=e=>di(e?.codigo=='red'?'No hay conexión. Revisa tu internet e intenta otra vez.':'Algo falló. Recarga la página e intenta otra vez.');
function dentro(){di('Entraste como '+Cuenta.correo+'. Al borrar tu cuenta se elimina también la partida guardada en ella. No se puede deshacer.');
  Z.replaceChildren(boton('Borrar mi cuenta para siempre',async b=>{b.disabled=true;di('Borrando...');try{await Cuenta.borraCuenta();Z.replaceChildren();di('Tu cuenta se borró.')}catch(e){falla(e);b.disabled=false}}),boton('Conservar mi cuenta',async()=>{await Cuenta.salir();Z.replaceChildren();di('No se borró nada y cerramos tu sesión en esta página.')}))}
if(!Cuenta.activa)di('El juego todavía no tiene cuentas, así que no hay nada que borrar.');else if(Cuenta.dentro)dentro();else Cuenta.botonWeb(Z,dentro,falla).catch(falla)})();
