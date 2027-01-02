/* Antes de enviar a TestFlight: dice cuál dato de Apple falla. Los registros son públicos, así que nunca imprime valores. */
import { createPrivateKey, sign } from 'node:crypto';
import { readFileSync } from 'node:fs';
const ID = 'com.sooustudio.beapro', { EQUIPO = '', LLAVE_ID = '', EMISOR = '', RUNNER_TEMP } = process.env;
let malos = 0;
const di = (bien, texto) => { console.log((bien ? 'BIEN ' : '::error::') + texto); if (!bien) malos++; return bien; };
di(/^[A-Z0-9]{10}$/.test(EQUIPO), 'APPLE_TEAM_ID: deben ser 10 letras mayúsculas y números, sin espacios');
di(/^[A-Z0-9]{8,14}$/.test(LLAVE_ID), 'ASC_KEY_ID: deben ser unas 10 letras mayúsculas y números, sin espacios');
di(/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(EMISOR), 'ASC_ISSUER_ID: debe ser el código largo con guiones, sin espacios');
if (EQUIPO && EQUIPO === LLAVE_ID) di(false, 'APPLE_TEAM_ID y ASC_KEY_ID son iguales: uno está en el lugar del otro');
let llave;
try { llave = createPrivateKey(readFileSync(RUNNER_TEMP + '/llave.p8')); } catch {}
if (!di(llave?.asymmetricKeyType === 'ec', 'ASC_KEY_P8: debe ser el texto completo del archivo, con las líneas BEGIN y END')) process.exit(1);
const b = o => Buffer.from(JSON.stringify(o)).toString('base64url'), t = Math.floor(Date.now() / 1000);
const c = b({ alg: 'ES256', kid: LLAVE_ID, typ: 'JWT' }) + '.' + b({ iss: EMISOR, iat: t, exp: t + 600, aud: 'appstoreconnect-v1' });
const pase = c + '.' + sign('sha256', Buffer.from(c), { key: llave, dsaEncoding: 'ieee-p1363' }).toString('base64url');
const pide = async r => { const x = await fetch('https://api.appstoreconnect.apple.com/v1/' + r, { headers: { authorization: 'Bearer ' + pase } }), j = await x.json().catch(() => ({})); return { ok: x.ok, e: x.status + ' ' + (j.errors || []).map(e => e.code).join(' '), d: j.data || [] }; };
let apps = await pide('apps?filter[bundleId]=' + ID);
/* CORREGIR: cambio único del identificador, solo si hay una única app y se llama Be a Pro */
if (process.env.CORREGIR === 'true' && apps.ok && !apps.d.length) {
  const t = (await pide('apps?limit=50')).d;
  if (di(t.length === 1 && /^be a pro/i.test(t[0].attributes.name), 'hay una sola app y es Be a Pro')) {
    const x = await fetch('https://api.appstoreconnect.apple.com/v1/apps/' + t[0].id, { method: 'PATCH', headers: { authorization: 'Bearer ' + pase, 'content-type': 'application/json' }, body: JSON.stringify({ data: { type: 'apps', id: t[0].id, attributes: { bundleId: ID } } }) });
    const j = await x.json().catch(() => ({}));
    di(x.ok, 'identificador cambiado (' + x.status + ' ' + (j.errors || []).map(e => e.code + ' ' + e.title).join(' ') + ')');
    for (let i = 0; i < 6 && !apps.d.length; i++) { await new Promise(r => setTimeout(r, 5000)); apps = await pide('apps?filter[bundleId]=' + ID); }
  }
}
if (di(apps.ok, 'Apple acepta la llave (' + apps.e.trim() + ')')) {
  if (!di(apps.d.some(a => a.attributes.bundleId === ID), 'hay una app en App Store Connect con ' + ID)) {
    const todas = await pide('apps?limit=50');
    console.log('Apps en este equipo: ' + todas.d.length);
    for (const a of todas.d) { const i = a.attributes.bundleId; console.log('- se llama Be a Pro: ' + /be a pro/i.test(a.attributes.name) + '; identificador con comodín: ' + i.includes('*') + '; empieza igual: ' + i.startsWith('com.sooustudio') + '; solo cambian mayúsculas: ' + (i.toLowerCase() === ID)); }
    const ids = await pide('bundleIds?limit=50'); console.log('Identificadores registrados: ' + ids.d.length);
  }
  const ids = await pide('bundleIds?filter[identifier]=' + ID), x = ids.d.find(i => i.attributes.identifier === ID);
  if (di(ids.ok, 'la llave puede ver identificadores (' + ids.e.trim() + '); si no, falta el acceso de Administrador') && di(!!x, 'el identificador ' + ID + ' está registrado')) {
    di(x.attributes.seedId === EQUIPO, 'APPLE_TEAM_ID es el del equipo dueño de la app');
    const p = await pide('bundleIds/' + x.id + '/bundleIdCapabilities');
    di(p.d.some(i => i.attributes.capabilityType === 'APPLE_ID_AUTH'), 'el identificador tiene Sign In with Apple');
  }
  const cer = await pide('certificates?limit=1'); di(cer.ok, 'la llave puede crear certificados (' + cer.e.trim() + '); si no, falta el acceso de Administrador');
}
process.exit(malos ? 1 : 0);
