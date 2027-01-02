"use strict";
/* Puente con el teléfono. Solo viaja en las apps de Android y iPhone: la versión web no lo carga. */
/* Copia nativa de la partida: iOS puede vaciar el almacenamiento web si falta espacio */
globalThis.Respaldo=(()=>{const P=Capacitor.registerPlugin('Preferences'),key='partida';
  const listo=(async()=>{try{const{value}=await P.get({key});if(value&&!S)__g.restaurar(value)}catch{}})();
  return{listo,guardar:value=>{(value?P.set({key,value}):P.remove({key})).catch(()=>{})}}})();
globalThis.Anuncios=(()=>{
  const CFG=globalThis.CONFIG_APP,ID=CFG[Capacitor.getPlatform()],AdMob=Capacitor.registerPlugin('AdMob'),App=Capacitor.registerPlugin('App');
  let cargado=0,espera=15e3,privado=false,cerrar=null,reloj=0,ocupado=false,listoYa=false,sinPerfil=false,motivo='iniciando';
  const txt=x=>String(x?.message||x?.code||x).slice(0,140),limite=(p,s)=>Promise.race([p,new Promise((_,f)=>setTimeout(()=>f(Error('sin respuesta')),s*1e3))]);
  /* La Unión Europea, Reino Unido y Suiza exigen el permiso de Google antes de cualquier anuncio. En América no (salvo los territorios franceses) */
  const america=()=>{const z=Intl.DateTimeFormat().resolvedOptions().timeZone||'';return /^America\//.test(z)&&!/Martinique|Guadeloupe|Cayenne|Miquelon|Marigot|Barthelemy/.test(z)};
  const VIGENCIA=50*60e3; /* AdMob caduca los anuncios a la hora */
  const listo=()=>{const ok=!!cargado&&Date.now()-cargado<VIGENCIA;if(cargado&&!ok){cargado=0;cargar()}return ok};
  const marca=()=>document.body.classList.toggle('ads',!!cargado);
  function cargar(){clearTimeout(reloj);if(ocupado)return;ocupado=true;
    AdMob.prepareRewardVideoAd({adId:ID.admobPremio,...(sinPerfil?{npa:true}:{})}).then(()=>{cargado=Date.now();espera=15e3;motivo=''})
      .catch(x=>{cargado=0;motivo='anuncio: '+txt(x);reloj=setTimeout(cargar,espera);espera=Math.min(espera*2,10*60e3)}).finally(()=>{ocupado=false;marca()})}
  async function ver(){if(!listo())return false;cargado=0;marca();
    const cierre=new Promise(r=>cerrar=r);let ok=false;
    try{await AdMob.showRewardVideoAd();ok=true}catch{}
    /* La promesa llega al ganar el premio; esperamos a que el anuncio se cierre */
    await(ok?cierre:Promise.race([cierre,new Promise(r=>setTimeout(r,1500))]));cerrar=null;cargar();return ok}
  for(const e of['onRewardedVideoAdDismissed','onRewardedVideoAdFailedToShow'])AdMob.addListener(e,()=>cerrar&&cerrar());
  const espera1=async f=>{while(!f())await new Promise(r=>setTimeout(r,1000))};
  async function iniciar(){
    /* Los avisos de privacidad salen cuando ya hay partida, no encima del creador */
    await Respaldo.listo;await espera1(()=>S&&!document.getElementById('veil').classList.contains('on')&&!document.hidden);
    let c=null;
    try{c=await limite(AdMob.requestConsentInfo(),15);if(c.isConsentFormAvailable&&c.status=='REQUIRED')c=await AdMob.showConsentForm()}catch(x){motivo='permiso: '+txt(x);
      /* Si Google no contesta, donde no hace falta el permiso se piden anuncios sin personalizar */
      if(!c&&america()){c={canRequestAds:true};sinPerfil=true}}
    if(!c||!c.canRequestAds){if(c)motivo='permiso: '+c.status;otraVez();return}
    privado=c.privacyOptionsRequirementStatus=='REQUIRED';
    /* Permiso de rastreo de Apple; en Android no hace nada. Si dice que no, hay anuncios sin personalizar */
    if(Capacitor.getPlatform()=='ios')try{if((await AdMob.trackingAuthorizationStatus()).status=='notDetermined')await AdMob.requestTrackingAuthorization()}catch{}
    await AdMob.initialize();listoYa=true;cargar()}
  let intentos=0;const arranca=()=>iniciar().catch(x=>{motivo='inicio: '+txt(x);otraVez()}),otraVez=()=>{if(++intentos<20)setTimeout(arranca,Math.min(20e3*intentos,5*60e3))};
  /* Botón atrás: cierra el panel abierto; si no hay ninguno, deja la app en segundo plano */
  App.addListener('backButton',()=>{const x=document.getElementById('cerrar');if(document.getElementById('veil').classList.contains('on'))return;x?x.click():App.minimizeApp()});
  arranca();
  /* pide: al abrir la energía sin anuncio listo se intenta de inmediato, sin esperar el reloj */
  return{listo,ver,pide:()=>{if(listoYa&&!cargado)cargar()},falla:()=>CFG.prueba?motivo:'',politica:()=>window.open(CFG.politica,'_blank'),opciones:()=>privado?()=>AdMob.showPrivacyOptionsForm().catch(()=>{}):null}
})();
