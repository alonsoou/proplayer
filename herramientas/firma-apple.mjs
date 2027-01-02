/* Certificado y perfil de tienda temporales para un solo envío: "crear" los pide a Apple y "borrar" quita solo los que creó.
   Hace falta porque la firma automática escribe la ñ del titular de otra forma y App Store Connect la rechaza (error 90035). */
import { createPrivateKey, sign } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
const ID = 'com.sooustudio.beapro', { LLAVE_ID, EMISOR, RUNNER_TEMP: T } = process.env, HECHO = T + '/firma.json';
const llave = createPrivateKey(readFileSync(T + '/llave.p8')), b = o => Buffer.from(JSON.stringify(o)).toString('base64url');
async function pide(ruta, method = 'GET', data) {
  const t = Math.floor(Date.now() / 1000), c = b({ alg: 'ES256', kid: LLAVE_ID, typ: 'JWT' }) + '.' + b({ iss: EMISOR, iat: t, exp: t + 600, aud: 'appstoreconnect-v1' });
  const pase = c + '.' + sign('sha256', Buffer.from(c), { key: llave, dsaEncoding: 'ieee-p1363' }).toString('base64url');
  const x = await fetch('https://api.appstoreconnect.apple.com/v1/' + ruta, { method, headers: { authorization: 'Bearer ' + pase, 'content-type': 'application/json' }, body: data && JSON.stringify({ data }) });
  const j = x.status === 204 ? {} : await x.json().catch(() => ({}));
  if (!x.ok) throw Error(method + ' ' + ruta.split(/[/?]/)[0] + ': ' + x.status + ' ' + (j.errors || []).map(e => e.code + ' ' + e.title).join('; '));
  return j.data;
}
const hecho = existsSync(HECHO) ? JSON.parse(readFileSync(HECHO)) : {}, guarda = o => writeFileSync(HECHO, JSON.stringify(Object.assign(hecho, o)));
if (process.argv[2] === 'crear') {
  const app = (await pide('bundleIds?filter[identifier]=' + ID)).find(i => i.attributes.identifier === ID);
  const cer = await pide('certificates', 'POST', { type: 'certificates', attributes: { certificateType: 'DISTRIBUTION', csrContent: readFileSync(T + '/firma.csr', 'utf8') } });
  guarda({ cer: cer.id }); writeFileSync(T + '/firma.cer', Buffer.from(cer.attributes.certificateContent, 'base64'));
  const per = await pide('profiles', 'POST', { type: 'profiles', attributes: { name: 'Be a Pro envio ' + Date.now(), profileType: 'IOS_APP_STORE' }, relationships: { bundleId: { data: { type: 'bundleIds', id: app.id } }, certificates: { data: [{ type: 'certificates', id: cer.id }] } } });
  guarda({ per: per.id }); writeFileSync(T + '/firma.mobileprovision', Buffer.from(per.attributes.profileContent, 'base64'));
  console.log('Certificado y perfil temporales listos');
} else {
  if (hecho.per) await pide('profiles/' + hecho.per, 'DELETE').catch(e => console.log(e.message));
  if (hecho.cer) await pide('certificates/' + hecho.cer, 'DELETE');
  console.log(hecho.cer ? 'Certificado temporal borrado' : 'Nada que borrar');
}
