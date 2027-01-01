"use strict";
/* ================= Cuenta: inicio de sesión con Google (en iPhone, con Apple) y partida en la nube =================
   Habla con Supabase por HTTP, sin bibliotecas. La llave es pública: cada quien solo puede leer y escribir su propia fila (servidor/partidas.sql).
   GOOGLE es el identificador de cliente «Aplicación web» de Google Cloud; es público. Si se deja vacío, la cuenta no aparece en el juego */
const Cuenta=(()=>{
  const URL_='https://bxkzqkarjxnlzuszulcu.supabase.co',LLAVE='sb_publishable_KyRGTu6R8dw21Y_XM0mKgQ_MQ9HzoHR',GOOGLE='797198741197-uk95bafnj32t71kiej16f68r2nlincu5.apps.googleusercontent.com',K='be-a-pro-cuenta';
  const lee=()=>{try{return JSON.parse(localStorage.getItem(K))||null}catch{return null}},pon=s=>{ses=s;try{s?localStorage.setItem(K,JSON.stringify(s)):localStorage.removeItem(K)}catch{}};
  let ses=lee(),cola=Promise.resolve(),renueva=null;
  /* Huella de lo jugado, sin la hora ni los avisos vistos: abrir y cerrar el juego no cuenta como avance */
  const huella=o=>{const{t,av,...r}=o,s=JSON.stringify(r,(k,v)=>v&&typeof v=='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a<b?-1:1)):v);let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=a*33^c;b=b*31^c}return(a>>>0).toString(36)+(b>>>0).toString(36)};
  const nativo=()=>!!globalThis.Capacitor?.isNativePlatform?.();
  const apple=()=>nativo()&&Capacitor.getPlatform()=='ios';let hojaA=null;const hoja=nonce=>(hojaA=hojaA||Capacitor.registerPlugin('EntrarApple')).entrar({nonce});
  const error=(c,m)=>Object.assign(Error(m||c),{codigo:c});
  async function pide(ruta,{metodo='POST',cuerpo,auth=true,sigue=false}={}){const h={apikey:LLAVE,'Content-Type':'application/json'};if(auth)h.Authorization='Bearer '+await token();
    const b=cuerpo===undefined?undefined:JSON.stringify(cuerpo),corte=new AbortController(),reloj=setTimeout(()=>corte.abort(),20e3);let r;
    /* keepalive deja terminar el envío aunque se cierre el juego; el navegador lo limita a 64 KB */
    try{r=await fetch(URL_+ruta,{method:metodo,headers:h,body:b,signal:corte.signal,keepalive:sigue&&!!b&&b.length<6e4});const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch{}
      if(!r.ok)throw error(r.status,j&&(j.msg||j.message||j.error_description));return j}catch(e){throw e.codigo?e:error('red')}finally{clearTimeout(reloj)}}
  const abre=(j,b)=>pon({at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1e3,correo:j.user?.email||ses?.correo||'',b,h:b?ses?.h:''});
  /* El token dura una hora. Si otra pestaña ya lo renovó, se usa ese */
  async function token(){if(!ses)throw error('sesion');if(ses.exp-Date.now()>60e3)return ses.at;
    renueva=renueva||(async()=>{const o=lee();if(o&&o.exp-Date.now()>60e3){ses=o;return}
      try{abre(await pide('/auth/v1/token?grant_type=refresh_token',{auth:false,cuerpo:{refresh_token:ses.rt}}),ses.b)}catch(e){if(e.codigo>=400&&e.codigo<500&&e.codigo!=429){pon(null);throw error('sesion')}throw e}})().finally(()=>renueva=null);
    await renueva;if(!ses)throw error('sesion');return ses.at}
  /* Una operación a la vez: así un borrado nunca se cruza con un guardado */
  const turno=f=>{const p=cola.then(f);cola=p.catch(()=>{});return p};
  const hex_=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  async function sello(){const n=hex_(crypto.getRandomValues(new Uint8Array(24)));return[n,hex_(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(n)))]}
  const carga=u=>new Promise((ok,no)=>{if(globalThis.google?.accounts?.id)return ok();const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no(error('red'))};document.head.append(s)});
  const canjea=async(id_token,nonce,provider='google')=>{abre(await pide('/auth/v1/token?grant_type=id_token',{auth:false,cuerpo:{provider,id_token,nonce}}),0)};
  let plugin=null;
  const plug=async()=>{if(!plugin){const p=Capacitor.registerPlugin('SocialLogin');await p.initialize({google:{webClientId:GOOGLE,skipAuthOnlyAuthorizationAfterSignIn:true}});plugin=p}};
  /* También si la sesión venía de otra vez que se abrió el juego */
  const suelta=()=>{if(nativo()&&!apple())plug().then(()=>plugin.logout({provider:'google'})).catch(()=>{})};
  /* Entrar por el navegador: la página entrar.html recibe solo la huella del sello y regresa con el pase de Google.
     Sin el sello, que nunca sale del teléfono, ese pase no sirve para nada */
  const KS='be-a-pro-sello',App=nativo()?Capacitor.registerPlugin('App'):null;let vuelve=null,pend=null;
  async function regresa(u){let t=null,n=null;try{const x=new URL(u);if(!/^com\.sooustudio\.beapro/.test(x.protocol))return;t=x.searchParams.get('t');const s=JSON.parse(localStorage.getItem(KS)||'null');if(!t||!s||Date.now()-s.t>9e5||ses)return;n=s.n;localStorage.removeItem(KS)}catch{return}
    let r;try{await canjea(t,n);r=[0]}catch(e){r=[1,e]}if(vuelve)vuelve[r[0]]?.(r[1]);else pend=r}
  if(App){App.addListener('appUrlOpen',e=>regresa(e.url));App.getLaunchUrl?.().then(r=>r?.url&&regresa(r.url)).catch(()=>{})}
  return{
    get activa(){return!!GOOGLE&&!globalThis.claude},get apple(){return apple()},get marca(){return apple()?'Apple':'Google'},get dentro(){return!!ses},get correo(){return ses?.correo||''},get base(){return ses?.b||0},igual:o=>!!ses?.h&&ses.h==huella(o),mismas:(a,b)=>huella(a)==huella(b),alDia(o,b){if(ses)pon({...ses,b,h:huella(o)})},nativo,
    /* En el teléfono: la hoja de cuentas de Android */
    async entraNativo(){const[n,h]=await sello();await plug();
      const r=await plugin.login({provider:'google',options:{nonce:h,style:'standard'}}),t=r?.result?.idToken;if(!t)throw error('google');await canjea(t,n)},
    /* En iPhone: la hoja de Apple */
    async entraApple(){const[n,h]=await sello(),r=await hoja(h);if(!r?.idToken)throw error('apple');await canjea(r.idToken,n,'apple')},
    /* Antes de borrar la cuenta se retira el permiso en Apple; para eso Apple pide confirmar otra vez */
    async sueltaApple(){const[,h]=await sello(),r=await hoja(h);if(r?.codigo)await pide('/functions/v1/apple-baja',{cuerpo:{codigo:r.codigo}})},
    async entraNavegador(){const[n,h]=await sello();localStorage.setItem(KS,JSON.stringify({n,t:Date.now()}));const{id}=await App.getInfo();window.open('https://sooustudio.com.mx/entrar.html#n='+h+'&a='+id,'_blank')},
    alVolver(bien,mal){vuelve=[bien,mal];if(pend){const r=pend;pend=null;vuelve[r[0]](r[1])}},
    /* Para entrar.html: el botón con el sello que mandó la app */
    async botonApp(caja,h,listo){await carga('https://accounts.google.com/gsi/client');google.accounts.id.initialize({client_id:GOOGLE,nonce:h,callback:r=>listo(r.credential)});google.accounts.id.renderButton(caja,{type:'standard',theme:'outline',size:'large',shape:'pill',text:'continue_with',locale:'es-419',width:260})},
    /* En la web: Google dibuja su propio botón dentro de «caja» */
    async botonWeb(caja,listo,mal){const[n,h]=await sello();await carga('https://accounts.google.com/gsi/client');google.accounts.id.initialize({client_id:GOOGLE,nonce:h,callback:r=>canjea(r.credential,n).then(listo,mal)});google.accounts.id.renderButton(caja,{type:'standard',theme:'outline',size:'large',shape:'pill',text:'continue_with',locale:'es-419',width:260})},
    baja:()=>turno(async()=>{const r=await pide('/rest/v1/partidas?select=datos,t',{metodo:'GET'});return r&&r[0]||null}),
    /* Devuelve false si otro dispositivo guardó después que este: no se pisa nada */
    sube:(j,t,forzar=false)=>turno(async()=>{const r=await pide('/rest/v1/rpc/guarda_partida',{cuerpo:{p_datos:JSON.parse(j),p_t:t,p_base:ses?.b||0,p_forzar:forzar},sigue:true});if(r.ok&&ses)pon({...ses,b:r.t,h:huella(JSON.parse(j))});return r.ok}),
    borraPartida:()=>turno(async()=>{await pide('/rest/v1/partidas?t=gt.0',{metodo:'DELETE'});if(ses)pon({...ses,b:0,h:''})}),
    borraCuenta:()=>turno(async()=>{await pide('/rest/v1/rpc/borra_cuenta',{cuerpo:{}});pon(null);suelta()}),
    salir:()=>turno(async()=>{try{await pide('/auth/v1/logout?scope=local',{cuerpo:{}})}catch{}pon(null);suelta();globalThis.google?.accounts?.id?.disableAutoSelect?.()})}
})();
