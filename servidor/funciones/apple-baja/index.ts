// Retira el permiso de «Iniciar sesión con Apple» cuando alguien borra su cuenta. Apple lo exige.
// Recibe el código de un solo uso que entrega la hoja de Apple, lo cambia por un pase y lo revoca. No guarda nada.
// Secretos que se ponen en Supabase (Edge Functions, Secrets): APPLE_EQUIPO, APPLE_LLAVE_ID y APPLE_LLAVE (el contenido del archivo .p8).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
const APP = "com.sooustudio.beapro", APPLE = "https://appleid.apple.com";
const di = (estado: number, o: unknown) => new Response(JSON.stringify(o), { status: estado, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" } });
const b64 = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const txt = (o: unknown) => b64(new TextEncoder().encode(JSON.stringify(o)));

async function firma(equipo: string, id: string, llave: string) {
  const der = Uint8Array.from(atob(llave.replace(/-----[^-]+-----|\\n|\s/g, "")), (c) => c.charCodeAt(0));
  const k = await crypto.subtle.importKey("pkcs8", der, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const t = Math.floor(Date.now() / 1000), m = txt({ alg: "ES256", kid: id }) + "." + txt({ iss: equipo, iat: t, exp: t + 300, aud: APPLE, sub: APP });
  return m + "." + b64(new Uint8Array(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, new TextEncoder().encode(m))));
}

Deno.serve(async (req: Request) => {
  if (req.method == "OPTIONS") return di(200, {});
  if (req.method != "POST") return di(405, { error: "metodo" });
  const equipo = Deno.env.get("APPLE_EQUIPO"), id = Deno.env.get("APPLE_LLAVE_ID"), llave = Deno.env.get("APPLE_LLAVE");
  if (!equipo || !id || !llave) return di(503, { error: "sin_configurar" });
  let codigo = "";
  try { codigo = String((await req.json()).codigo || ""); } catch { /* cuerpo vacío */ }
  if (!codigo || codigo.length > 2000) return di(400, { error: "codigo" });
  try {
    const base = { client_id: APP, client_secret: await firma(equipo, id, llave) };
    const pide = (ruta: string, mas: Record<string, string>) => fetch(APPLE + ruta, { method: "POST", body: new URLSearchParams({ ...base, ...mas }) });
    const r = await pide("/auth/token", { grant_type: "authorization_code", code: codigo }), j = await r.json();
    if (!r.ok || !j.refresh_token) { console.error("canje", r.status, j.error); return di(502, { error: "canje" }); }
    const v = await pide("/auth/revoke", { token: j.refresh_token, token_type_hint: "refresh_token" });
    if (!v.ok) { console.error("revocar", v.status); return di(502, { error: "revocar" }); }
    return di(200, { ok: true });
  } catch (e) { console.error("falla", (e as Error).name); return di(500, { error: "falla" }); }
});
