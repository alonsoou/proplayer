"use strict";
/* Venta de diamantes con Google Play. Solo viaja en las apps; si la tienda no responde o no hay productos, el juego no muestra la venta.
   Orden: Google cobra, los diamantes se guardan en la partida y al final se consume la compra. Si la app se cierra a medias, revisar() la termina. */
globalThis.Compras=(()=>{
  if(Capacitor.getPlatform()!='android'||CONFIG_APP.sinCompras)return null;
  const P=Capacitor.registerPlugin('NativePurchases'),tipo={productType:'inapp'};let L=[],error='',comprando=false,reloj=0,espera=30e3;
  /* Una consulta a la vez: el complemento comparte una sola conexión con Google Play */
  let cola=Promise.resolve();const turno=f=>{const r=cola.then(f);cola=r.catch(()=>{});return r};
  async function cargar(){clearTimeout(reloj);
    try{const{products}=await turno(()=>P.getProducts({productIdentifiers:DIAM.map(d=>d.id),...tipo}));
      L=DIAM.map(d=>({...d,precio:products.find(p=>p.identifier==d.id)?.priceString})).filter(d=>d.precio);error=L.length?'':'sin productos'}catch(x){error=String(x?.message||x?.code||x).slice(0,140)}
    if(L.length){espera=30e3;__g.busy||__g.refresh()}else{reloj=setTimeout(cargar,espera);espera=Math.min(espera*2,30*60e3)}}
  /* purchaseState '1' = pagada; '0' = pendiente, por ejemplo un pago en efectivo */
  async function entregar(t){if(!S||t.purchaseState!='1'||!t.purchaseToken)return 0;const n=entregaDia(t.purchaseToken,t.productIdentifier,t.quantity||1);if(n<0)return 0;
    __g.guardar();try{await P.consumePurchase({purchaseToken:t.purchaseToken})}catch{}return n}
  /* Compras pagadas que no se entregaron o no se cerraron */
  const revisar=()=>turno(async()=>{if(!S)return 0;let n=0;try{for(const t of(await P.getPurchases(tipo)).purchases)n+=await entregar(t)}catch{}return n});
  async function comprar(id){if(comprando)return{e:'no'};comprando=true;
    try{return{e:'ok',n:await turno(async()=>entregar(await P.purchaseProduct({productIdentifier:id,...tipo,isConsumable:true,autoAcknowledgePurchases:false})))}}
    catch(x){const c=x?.code;if(c=='PURCHASE_PENDING')return{e:'espera'};if(c=='USER_CANCELED')return{e:'no'};
      const n=await revisar();return n?{e:'ok',n}:{e:'error'}}
    finally{comprando=false}}
  const alVolver=async()=>{if(document.hidden||comprando)return;const n=await revisar();if(n)__g.llegaron(n)};
  document.addEventListener('visibilitychange',alVolver);
  (async()=>{await Respaldo.listo;while(!S)await new Promise(r=>setTimeout(r,1000));cargar();alVolver()})();
  return{lista:()=>L,comprar,recarga:cargar,falla:()=>error}
})();
