/* Revisa los diamantes en App Store Connect. Solo lee, no cambia nada. Los registros son públicos: imprime datos del producto, nunca de la cuenta. */
import { createPrivateKey, sign } from 'node:crypto';
import { readFileSync } from 'node:fs';
const { LLAVE_ID, EMISOR, LLAVE } = process.env, APP = 'com.sooustudio.beapro';
const DIAM = [...readFileSync('js/logica.js', 'utf8').matchAll(/id:'(diamantes_\d+)'/g)].map(m => m[1]);
const b = o => Buffer.from(JSON.stringify(o)).toString('base64url'), t = Math.floor(Date.now() / 1000);
const c = b({ alg: 'ES256', kid: LLAVE_ID, typ: 'JWT' }) + '.' + b({ iss: EMISOR, iat: t, exp: t + 600, aud: 'appstoreconnect-v1' });
const pase = c + '.' + sign('sha256', Buffer.from(c), { key: createPrivateKey(LLAVE), dsaEncoding: 'ieee-p1363' }).toString('base64url');
const pide = async r => { const x = await fetch('https://api.appstoreconnect.apple.com/' + r, { headers: { authorization: 'Bearer ' + pase } }), j = await x.json().catch(() => ({})); return { e: x.status + ' ' + (j.errors || []).map(e => e.code).join(' '), d: j.data, i: j.included || [] }; };
const apps = await pide('v1/apps?filter[bundleId]=' + APP), app = apps.d?.find(a => a.attributes.bundleId === APP);
if (!app) { console.log('::error::No encuentro la app: ' + apps.e); process.exit(1); }
const L = await pide(`v1/apps/${app.id}/inAppPurchasesV2?limit=50`);
if (!L.d) { console.log('::error::No pude leer las compras: ' + L.e); process.exit(1); }
console.log('REVISA productos: ' + L.d.length);
for (const p of L.d) {
  const a = p.attributes, r = `v2/inAppPurchases/${p.id}/`;
  const [loc, pre, dis, cap] = await Promise.all([pide(r + 'inAppPurchaseLocalizations'), pide(r + 'iapPriceSchedule?include=baseTerritory,manualPrices'), pide(r + 'inAppPurchaseAvailability?include=availableTerritories&limit[availableTerritories]=50'), pide(r + 'appStoreReviewScreenshot')]);
  console.log('REVISA', JSON.stringify({ id: a.productId, esperado: DIAM.includes(a.productId), tipo: a.inAppPurchaseType, estado: a.state, referencia: a.name }));
  console.log('REVISA   textos', JSON.stringify(loc.d?.map(x => [x.attributes.locale, x.attributes.name, x.attributes.description]) ?? loc.e));
  const pr = pre.d && await pide(`v1/inAppPurchasePriceSchedules/${pre.d.id}/manualPrices?include=inAppPurchasePricePoint,territory&limit=50`);
  console.log('REVISA   precios', JSON.stringify(pr?.d?.map(x => [x.relationships?.territory?.data?.id, pr.i.find(k => k.id === x.relationships?.inAppPurchasePricePoint?.data?.id)?.attributes.customerPrice]) ?? pr?.e ?? pre.e), 'base', pre.i.find(x => x.type === 'territories')?.id);
  const te = dis.i.filter(x => x.type === 'territories').map(x => x.id);
  console.log('REVISA   países', dis.d ? te.length + (te.length >= 50 ? ' o más' : '') + (te.length < 6 ? ' ' + te : '') + ', nuevos países: ' + dis.d.attributes?.availableInNewTerritories : dis.e);
  console.log('REVISA   captura', cap.d?.attributes?.assetDeliveryState?.state ?? 'no: ' + cap.e);
}
for (const id of DIAM) if (!L.d.some(p => p.attributes.productId === id)) console.log('REVISA falta', id);
