"use strict";
/* Venta de diamantes con Google Play o la App Store. Solo viaja en las apps; si la tienda no responde o no hay productos, el juego no vende.
   Orden: la tienda cobra, los diamantes se guardan en la partida y al final se cierra la compra. Si la app se cierra a medias, revisar() la termina. */
globalThis.Compras=(()=>{
  const plat=Capacitor.getPlatform();if(!/^(android|ios)$/.test(plat)||CONFIG_APP.sinCompras)return null;
  /* Cada tienda da lo mismo: precios, comprar, compras pagadas sin cerrar y cerrar. Una compra es {token,id,n}, o null si falta pagarla */
  const google=()=>{const P=Capacitor.registerPlugin('NativePurchases'),tipo={productType:'inapp'};
    /* purchaseState '1' = pagada; '0' = pendiente, por ejemplo un pago en efectivo */
    const dato=t=>t.purchaseState=='1'&&t.purchaseToken?{token:t.purchaseToken,id:t.productIdentifier,n:t.quantity||1}:null;
    return{precios:async ids=>(await P.getProducts({productIdentifiers:ids,...tipo})).products.map(p=>({id:p.identifier,precio:p.priceString})),
      comprar:async id=>dato(await P.purchaseProduct({productIdentifier:id,...tipo,isConsumable:true,autoAcknowledgePurchases:false})),
      pagadas:async()=>(await P.getPurchases(tipo)).purchases.map(dato),cerrar:t=>P.consumePurchase({purchaseToken:t.token}),espera:'PURCHASE_PENDING',cancela:'USER_CANCELED',avisa(){}}};
  const apple=()=>{const P=Capacitor.registerPlugin('Tienda');
    return{precios:async ids=>(await P.productos({ids})).productos,comprar:id=>P.comprar({id}),pagadas:async()=>(await P.pagadas()).compras,cerrar:t=>P.cerrar({token:t.token}),
      espera:'ESPERA',cancela:'CANCELADO',avisa:f=>P.addListener('pagada',f)}};
  const T=plat=='ios'?apple():google();let L=[],error='',comprando=false,reloj=0,espera=30e3;
  /* Una consulta a la vez: el complemento de Google comparte una sola conexión */
  let cola=Promise.resolve();const turno=f=>{const r=cola.then(f);cola=r.catch(()=>{});return r};
  async function cargar(){clearTimeout(reloj);
    try{const ps=await turno(()=>T.precios(DIAM.map(d=>d.id)));
      L=DIAM.map(d=>({...d,precio:ps.find(p=>p.id==d.id)?.precio})).filter(d=>d.precio);error=L.length?'':'sin productos'}catch(x){error=String(x?.message||x?.code||x).slice(0,140)}
    if(L.length){espera=30e3;__g.busy||__g.refresh()}else{reloj=setTimeout(cargar,espera);espera=Math.min(espera*2,30*60e3)}}
  async function entregar(t){if(!S||!t)return 0;const n=entregaDia(t.token,t.id,t.n);if(n<0)return 0;
    __g.guardar();try{await T.cerrar(t)}catch{}return n}
  /* Compras pagadas que no se entregaron o no se cerraron */
  const revisar=()=>turno(async()=>{if(!S)return 0;let n=0;try{for(const t of await T.pagadas())n+=await entregar(t)}catch{}return n});
  async function comprar(id){if(comprando)return{e:'no'};comprando=true;
    try{return{e:'ok',n:await turno(async()=>entregar(await T.comprar(id)))}}
    catch(x){const c=x?.code;if(c==T.espera)return{e:'espera'};if(c==T.cancela)return{e:'no'};
      const n=await revisar();return n?{e:'ok',n}:{e:'error'}}
    finally{comprando=false}}
  const alVolver=async()=>{if(document.hidden||comprando)return;const n=await revisar();if(n)__g.llegaron(n)};
  document.addEventListener('visibilitychange',alVolver);T.avisa(alVolver);
  (async()=>{await Respaldo.listo;while(!S)await new Promise(r=>setTimeout(r,1000));cargar();alVolver()})();
  return{lista:()=>L,comprar,recarga:cargar,falla:()=>error,tienda:plat=='ios'?'App Store':'Google Play'}
})();
