"use strict";
/* Puente con el teléfono. Solo viaja en las apps de Android y iPhone: la versión web no lo carga. */
/* Copia nativa de la partida: iOS puede vaciar el almacenamiento web si falta espacio */
globalThis.Respaldo=(()=>{const P=Capacitor.registerPlugin('Preferences'),key='partida';
  const listo=(async()=>{try{const{value}=await P.get({key});if(value&&!S)__g.restaurar(value)}catch{}})();
  return{listo,guardar:value=>{(value?P.set({key,value}):P.remove({key})).catch(()=>{})}}})();
globalThis.Anuncios=(()=>{
  const CFG=globalThis.CONFIG_APP,ID=CFG[Capacitor.getPlatform()],AdMob=Capacitor.registerPlugin('AdMob'),App=Capacitor.registerPlugin('App');
  let cargado=0,espera=30e3,privado=false,cerrar=null,reloj=0,ocupado=false;
  const VIGENCIA=50*60e3; /* AdMob caduca los anuncios a la hora */
  const listo=()=>{const ok=!!cargado&&Date.now()-cargado<VIGENCIA;if(cargado&&!ok){cargado=0;cargar()}return ok};
  const marca=()=>document.body.classList.toggle('ads',!!cargado);
  function cargar(){clearTimeout(reloj);if(ocupado)return;ocupado=true;
    AdMob.prepareRewardVideoAd({adId:ID.admobPremio}).then(()=>{cargado=Date.now();espera=30e3})
      .catch(()=>{cargado=0;reloj=setTimeout(cargar,espera);espera=Math.min(espera*2,10*60e3)}).finally(()=>{ocupado=false;marca()})}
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
    try{c=await AdMob.requestConsentInfo();if(c.isConsentFormAvailable&&c.status=='REQUIRED')c=await AdMob.showConsentForm()}catch{}
    if(!c||!c.canRequestAds){setTimeout(()=>iniciarOtraVez(),5*60e3);return}
    privado=c.privacyOptionsRequirementStatus=='REQUIRED';
    /* Permiso de rastreo de Apple; en Android no hace nada. Si dice que no, hay anuncios sin personalizar */
    if(Capacitor.getPlatform()=='ios')try{if((await AdMob.trackingAuthorizationStatus()).status=='notDetermined')await AdMob.requestTrackingAuthorization()}catch{}
    await AdMob.initialize();cargar()}
  let intentos=0;const iniciarOtraVez=()=>{if(++intentos<12)iniciar().catch(()=>{})};
  /* Botón atrás: cierra el panel abierto; si no hay ninguno, deja la app en segundo plano */
  App.addListener('backButton',()=>{const x=document.getElementById('cerrar');if(document.getElementById('veil').classList.contains('on'))return;x?x.click():App.minimizeApp()});
  iniciar().catch(()=>{});
  return{listo,ver,politica:()=>window.open(CFG.politica,'_blank'),opciones:()=>privado?()=>AdMob.showPrivacyOptionsForm().catch(()=>{}):null}
})();
