/* Solo para la compilación automática: juega sola en el simulador. Nunca se incluye en la app que se publica.
   Primera apertura: crea la partida y pide un anuncio de prueba. Segunda: comprueba que se restaura la partida
   aunque falte el almacenamiento web, y deja salir el permiso de rastreo real.
   Nadie puede tocar la pantalla, así que se salta el aviso de consentimiento de Google. */
{const reg=Capacitor.registerPlugin,segunda=localStorage.getItem('ci')=='2',log=(...a)=>console.log('PRUEBA',JSON.stringify(a)),w=ms=>new Promise(r=>setTimeout(r,ms));
if(segunda)localStorage.removeItem('modo-leyenda-v1');
Capacitor.registerPlugin=(n,...x)=>{const p=reg(n,...x);return n!='AdMob'?p:new Proxy(p,{get:(t,k)=>k=='requestConsentInfo'?async()=>{try{log('permiso',await p.requestConsentInfo())}catch(e){log('permiso sin respuesta',e.message)}return{canRequestAds:true,status:'NOT_REQUIRED'}}:k=='trackingAuthorizationStatus'&&!segunda?async()=>({status:'denied'}):t[k]})};
addEventListener('error',e=>log('error',e.message));addEventListener('unhandledrejection',e=>log('rechazo',String(e.reason&&e.reason.message||e.reason)));
addEventListener('load',async()=>{await w(4000);const $1=s=>document.querySelector(s);
 if(segunda){log('restaurada',S&&S.nick,S&&S.energy);$1('#jugar').click();return}
 log('arranque',Capacitor.getPlatform(),innerWidth,innerHeight,getComputedStyle(document.getElementById('hud')).top);
 Promise.race([Capacitor.registerPlugin('Tienda').productos({ids:DIAM.map(d=>d.id)}).then(r=>log('tienda',r.productos.length),e=>log('tienda sin productos',e.code)),w(20e3).then(()=>log('tienda lenta'))]);
 log('apple',!!$1('#recupera.apple'));await Promise.race([Capacitor.registerPlugin('EntrarApple').entrar({nonce:''}).catch(e=>log('hoja',e.code)),w(3000)]);
 $1('#jugar').click();await w(1500);const i=$1('#nick');i.value='Krill';i.oninput();[...document.querySelectorAll('.btn')].find(b=>b.textContent=='Empezar mi carrera').click();await w(1500);$1('#card .btn').click();await w(6000);
 S.energy=20;__g.refresh();localStorage.setItem('ci','2');log('jugando',S.nick);
 for(let k=0;k<60&&!Anuncios.listo();k++)await w(1000);log('anuncio listo',Anuncios.listo());
 if(Anuncios.listo()){$1('#vit').click();await w(1500);$1('#card .btn').click();log('anuncio pedido')}
 S.nick='Restaurado';__g.refresh();Respaldo.guardar(JSON.stringify(S))})}
