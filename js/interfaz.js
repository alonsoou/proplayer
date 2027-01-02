"use strict";
{
/* ================= Utilidades de interfaz ================= */
const el=(t,c,...n)=>{const e=document.createElement(t);if(c)e.className=c;for(const x of n)if(x!=null&&x!==false)e.append(x);return e};
const btn=(x,f,c='')=>{const b=el('button','btn '+c,x);b.onclick=f;return b};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),hex=c=>'#'+c.toString(16).padStart(6,'0');
const bar=(v,c)=>{const b=el('b');b.style.width=cl(v,0,100)+'%';if(c)b.style.background=c;return el('i','bar',b)};
const DAYS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
let ac;const beep=(f,d=.12,v=.05,t='sine')=>{if(!S||!S.snd||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type=t;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(ac.destination);o.start();o.stop(n+d)};
addEventListener('pointerdown',()=>{try{ac=ac||new AudioContext();if(!viendo)ac.resume();Musica.con(ac)}catch{}},{passive:true});
/* La música baja en las partidas y se calla con los anuncios o al salir de la app */
let viendo=false;const musica=()=>Musica.pon(S&&S.snd&&S.mus!==0&&!viendo?(playing?.55:1)*(S.mus==2?.8:.35):0,S?nightK():0),calla=()=>{try{if(ac)document.hidden||viendo?ac.suspend():ac.resume()}catch{}};
const chime=(up=1)=>(up?[523,659,784]:[440,370,294]).forEach((f,i)=>setTimeout(()=>beep(f,.25,.06,'triangle'),i*80));
function pop(t,good,i=0){const a=S&&actors.me||{x:0,z:0};let[x,y]=at=='parque'?proj(Math.cos(ejer.a)*3.3,2,Math.sin(ejer.a)*3.3):at=='gimnasio'?proj(.1,2.2,.75):proj(a.x,2,a.z);const e=el('div','pop'+(good?'':' bad'),t);e.style.left=cl(x,110,Math.max(120,cw-110))+'px';e.style.top=(y+i*25)+'px';$('labels').append(e);setTimeout(()=>e.remove(),1700)}

/* Tarjetas: devuelven una promesa con el índice elegido */
let paused=false;
function card(nodes,ops=['Continuar']){return new Promise(r=>{paused=true;const done=i=>{$('veil').classList.remove('on');paused=false;r(i)};$('card').replaceChildren(...nodes,...ops.map((o,i)=>btn(o,()=>{beep(520,.07);done(i)},i?'alt':'')));$('card').done=done;$('veil').classList.add('on');$('card').scrollTop=0;$('card').querySelector('button:not(:disabled)')?.focus({preventScroll:true})})}
const say=(t,x,ops)=>card([el('h2','',t),el('p','',x)],ops);

/* ================= Guardado: navegador y nube ================= */
const KEY='modo-leyenda-v1',VER='1.14.0'; /* igual que versionName en android/app/build.gradle */
let cloud=null,cloudBusy=false,cloudT=0;
const pack=()=>{S.t=Date.now();return JSON.stringify(S)};
/* En el navegador: si otra pestaña ya guardó, esta quedó atrasada. Deja de guardar y se recarga al volver a ella */
let otra=0,sinG=0;const web=()=>!Cuenta.nativo();
const alDiaP=()=>{if(otra&&!document.hidden){otra=2;location.reload()}};
addEventListener('storage',e=>{if(e.key!=KEY&&e.key!==null||otra)return;otra=1;if(document.hasFocus())alDiaP()});addEventListener('focus',alDiaP);addEventListener('pagehide',()=>save(1));
/* Le pide al navegador que no borre la partida cuando le falte espacio */
const protege=()=>{if(web())navigator.storage?.persist?.().catch(()=>{})};
function save(force){if(!S||otra)return;const j=pack();try{localStorage.setItem(KEY,j)}catch{if(web()&&!sinG){sinG=1;pop('Este navegador no deja guardar. Entra con Google para no perder tu partida',0)}}globalThis.Respaldo?.guardar(j);if(cloud&&!cloudBusy&&(force||Date.now()-cloudT>25e3)){cloudBusy=true;cloudT=Date.now();cloud.set({t:S.t,j}).catch(()=>{}).finally(()=>cloudBusy=false)}}
function relink(o){if(!o||o.v!=1||!o.me)return null;if(o.K)o.K.ros=o.K.ros.map(p=>p&&p.me?o.me:p);o.q=o.q||[];alDia(o);if(o.vivo){o.cash+=Math.round(o.vivo.c)||0;o.vivo=null}if(!o.hogar)o.hogar={luces:0,sala:0,tele:0,asis:0,pecera:0,masc:1,deco:0,pet:'gato',hue:0};return o}
const read=j=>{try{return relink(typeof j=='string'?JSON.parse(j):j)}catch{return null}};
async function link(){if(Cuenta.activa)return sincro(1);try{const[db,u]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);if(!db||!u)return;const id=await u.id();if(!id)return;const d=db.doc('data/users/'+id+'/partida'),s=await d.get();if(s.metadata&&s.metadata.fromCache&&!s.exists)return;cloud=d;
  const o=s.exists?read(s.data().j):null;if(!o)return;if(S&&S.t>=o.t-2000)return;
  while(busy||paused||at=='arena')await wait(400);if(!S){load(o);return}
  const k=await say('Partida más reciente en la nube','Hay un avance de '+o.nick+' en la semana '+(o.week+1)+', guardado desde otro lugar.',['Cargar ese avance','Seguir con este']);if(k==0)load(o)}catch{}}
/* ================= Partida en la cuenta de Google ================= */
const nube={set:({t,j})=>Cuenta.igual(JSON.parse(j))?Promise.resolve():Cuenta.sube(j,t).then(ok=>{if(!ok)sincro()}).catch(e=>{if(e.codigo=='sesion')cayo()}),delete:()=>Cuenta.borraPartida()};
const cayo=()=>{cloud=null;pop('Tu sesión se cerró. Entra otra vez para seguir guardando en tu cuenta',0);if(!busy&&!paused)refresh()};
/* Compara lo del teléfono con lo de la cuenta. Nunca borra un avance sin preguntar */
let sincA=false;async function sincro(alAbrir){if(sincA||!Cuenta.dentro)return;sincA=true;cloud=null;
  try{if(document.readyState!='complete')await new Promise(r=>addEventListener('load',r,{once:true}));await globalThis.Respaldo?.listo;
    const quieta=S&&Cuenta.igual(S),ini=Date.now(),r=await Cuenta.baja(),o=r?read(r.datos):null;
    if(!o){if(r)return;if(S)await Cuenta.sube(pack(),S.t);cloud=nube;return}
    if(S&&r.t==Cuenta.base){if(!Cuenta.igual(S))await Cuenta.sube(pack(),S.t);cloud=nube;return}
    if(S&&Cuenta.mismas(o,S)){Cuenta.alDia(S,r.t);cloud=nube;return}
    const espera=async()=>{while(busy||paused||at=='arena'||playing)await wait(400)},toma=()=>{load(o);Cuenta.alDia(S,r.t)};
    if(!S||Cuenta.igual(S)||quieta&&alAbrir&&Date.now()-ini<15e3){await espera();toma();cloud=nube;return}
    await espera();const d=x=>x.nick+', semana '+(x.week+1)+', '+money(x.cash)+' y '+rankName(x.lp);
    const k=await card([el('h2','','¿Con cuál partida sigues?'),el('p','','En tu cuenta hay una partida distinta a la de este dispositivo. Solo se conserva la que elijas; tus diamantes comprados no se pierden.'),el('div','cotejo',el('div','',el('b','','En tu cuenta'),el('small','',d(o))),el('div','',el('b','','En este dispositivo'),el('small','',d(S))))],['Seguir con la de mi cuenta','Seguir con la de aquí']);
    if(k==0){juntaCompras(o,S);toma()}else juntaCompras(S,o);await Cuenta.sube(pack(),S.t,true);save();cloud=nube;refresh()
  }catch(e){if(e.codigo=='sesion')cayo();else if(Cuenta.dentro){cloud=nube;if(!alAbrir)throw e}}finally{sincA=false}}
const G_='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.150-3.090-.380-4.550H24v9.020h12.940c-.580 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.480-1.450-.760-2.990-.760-4.590s.270-3.140.760-4.590l-7.980-6.190C.920 16.460 0 20.120 0 24c0 3.880.920 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>';
const A_='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M17.050 12.540c-.030-2.650 2.160-3.920 2.260-3.980-1.230-1.800-3.150-2.050-3.830-2.080-1.630-.170-3.180.960-4.010.960-.820 0-2.100-.940-3.460-.910-1.780.030-3.420 1.030-4.340 2.630-1.850 3.210-.470 7.970 1.330 10.570.880 1.280 1.930 2.710 3.310 2.660 1.330-.050 1.830-.860 3.440-.860 1.600 0 2.060.860 3.460.830 1.430-.030 2.340-1.300 3.210-2.580 1.010-1.480 1.430-2.910 1.450-2.980-.030-.010-2.790-1.070-2.820-4.260zM14.400 4.740c.730-.890 1.230-2.120 1.090-3.350-1.050.040-2.330.700-3.090 1.590-.680.780-1.270 2.040-1.110 3.240 1.170.090 2.370-.590 3.110-1.480z"/></svg>';
const botonC=t=>{const b=el('button','btn google'+(Cuenta.apple?' apple':''));b.innerHTML=Cuenta.apple?A_:G_;b.append(el('span','',t));return b};
const listoC=async()=>{pop('Sesión iniciada',1);try{await sincro();chime();if(!S)await say('No hay partidas en tu cuenta','Crea a tu jugador. Desde ahora tu avance se guarda ahí.',['Crear jugador'])}catch{pop('Entraste, pero no pudimos leer tu partida. Lo intentamos de nuevo al guardar',0)}refresh()};
async function entrar(){if(busy||paused||Cuenta.dentro)return;let ok=false;const estado=el('p','estado',''),deta=el('small','deta',''),caja=el('div','gcaja');estado.setAttribute('role','status');
  const cierra=()=>{if(ok)return;ok=true;$('card').done?.(0)},mal=e=>{if(ok)return;const c=String(e?.message||e?.code||'');if(b)b.disabled=false;
    if(e?.code=='CANCELADO'){estado.textContent='';return}
    estado.textContent=e?.codigo=='red'?'No hay conexión. Revisa tu internet e intenta otra vez.':Cuenta.apple?'Apple no pudo iniciar tu sesión. Intenta otra vez.':b&&!nav?'No se pudo entrar así. Toca «Entrar con el navegador»: es la misma cuenta.':'Google no pudo iniciar tu sesión. Intenta otra vez.';deta.textContent=c&&c!='red'?'Detalle: '+c.slice(0,140):''};
  let b=null,nav=false;if(Cuenta.apple){b=botonC('Continuar con Apple');b.onclick=()=>{b.disabled=true;deta.textContent='';estado.textContent='Abriendo Apple...';Cuenta.entraApple().then(cierra,mal)};caja.append(b)}
  else if(Cuenta.nativo()){
    b=botonC('Continuar con Google');b.onclick=()=>{nav=false;b.disabled=true;deta.textContent='';estado.textContent='Abriendo tus cuentas...';Cuenta.entraNativo().then(cierra,mal)};
    const w=btn('Entrar con el navegador',()=>{nav=true;deta.textContent='';estado.textContent='Termina en el navegador y toca «Volver al juego».';Cuenta.entraNavegador().catch(mal)},'alt');w.id='navega';caja.append(b,w);Cuenta.alVolver(cierra,mal)}
  else{estado.textContent='Cargando...';Cuenta.botonWeb(caja,cierra,mal).then(()=>{if(estado.textContent=='Cargando...')estado.textContent=''},mal)}
  await card([el('h2','','Guarda tu progreso'),el('p','','Entra con tu cuenta de '+Cuenta.marca+' y tu partida te sigue aunque cambies de teléfono o borres el juego. Es gratis y opcional.'),caja,estado,deta],['Ahora no']);
  if(Cuenta.nativo()&&!Cuenta.apple)Cuenta.alVolver(listoC,()=>pop('Google no pudo iniciar tu sesión',0));
  if(ok)await listoC()}
if(Cuenta.activa&&Cuenta.nativo()&&!Cuenta.apple)Cuenta.alVolver(listoC,()=>pop('Google no pudo iniciar tu sesión',0));
/* Al salir, el juego vuelve al inicio: la partida ya está en la cuenta. Si no se pudo subir lo último, no se cierra nada */
async function salirC(){if(busy||paused)return;if(S){const k=await say('¿Cerrar sesión?','Tu partida se queda guardada en tu cuenta y este dispositivo vuelve a la pantalla de inicio. Para seguir jugándola, entra otra vez.',['Seguir conectado','Cerrar sesión']);if(k!=1)return;
    lock(true);let bien=true;try{if(!Cuenta.igual(S))bien=await Cuenta.sube(pack(),S.t)}catch(e){bien=e.codigo=='sesion'?null:0}lock(false);
    if(bien===null)return cayo();if(bien===0)return void await say('Todavía no','No hay conexión y lo último que jugaste no está en tu cuenta. Revisa tu internet e intenta otra vez.',['Entendido']);if(!bien)return void sincro().catch(()=>{});
    cloud=null;S=null;try{localStorage.removeItem(KEY)}catch{}globalThis.Respaldo?.guardar('');actors={};tab='hoy';start0()}
  cloud=null;enMenu=1;await Cuenta.salir();refresh();pop('Cerraste sesión',1)}
async function borrarC(){if(busy||paused)return;const k=await say('¿Borrar tu cuenta?','Se borran de nuestro servidor tu correo y la partida guardada. No se puede deshacer. La partida de este dispositivo se queda aquí.'+(Cuenta.apple?' Apple te pedirá confirmar que eres tú.':''),['Conservar mi cuenta','Borrar mi cuenta']);if(k!=1)return;if(Cuenta.apple)try{await Cuenta.sueltaApple()}catch(e){if(e?.code=='CANCELADO')return}cloud=null;try{await Cuenta.borraCuenta();pop('Tu cuenta se borró',1)}catch{if(Cuenta.dentro)cloud=nube;await say('No se pudo borrar','Revisa tu internet e intenta otra vez.',['Entendido'])}refresh()}
const cuentaBox=()=>{if(!Cuenta.activa)return[];const D=Cuenta.dentro,a=D?btn('Cerrar sesión',salirC,'alt'):btn('Entrar con '+Cuenta.marca,entrar,'sun');a.id=D?'salir':'entrar';const n=[el('h3','','Tu cuenta'),el('p','',D?'Tu partida se guarda en '+(Cuenta.correo||'tu cuenta')+'.':'Tu partida solo está en este dispositivo. Entra para no perderla.'),a];if(D){const b=el('button','','Borrar mi cuenta'),l=el('div','legal',b);b.id='borrarc';b.onclick=borrarC;n.push(l)}return n};
function load(o){S=o;horaV=hora();horaObj=null;draft=null;vista=S.fase=='club'?1:0;DV=null;tab='hoy';busy=false;sceneKey='';refresh();resume()}

/* ================= HUD ================= */
const TABS=()=>S.fase=='club'?[['hoy','Hoy'],['yo','Perfil'],['equipo','Equipo'],['liga','Liga'],['marcas','Marcas'],['fich','Fichajes'],['casa','Tienda'],['ajustes','Configuración']]:S.fase=='pro'?[['hoy','Hoy'],['yo','Perfil'],['equipo','Equipo'],['liga','Liga'],['marcas','Marcas'],['tienda','Tienda'],['ajustes','Configuración']]:[['hoy','Hoy'],['yo','Perfil'],['equipo','Equipos'],['tienda','Tienda'],['ajustes','Configuración']];
const SVG=(p,l='')=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+p+'</svg>';
const GEMA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10l4.500 6L12 21 2.500 10z" fill="#46c8f0" stroke="#1c1c2b" stroke-width="1.800" stroke-linejoin="round"/><path d="M2.500 10h19M9 10l3 11 3-11-3-6z" fill="#b8f0ff" stroke="#1c1c2b" stroke-width="1.300" stroke-linejoin="round"/></svg>';
const TI_={ajustes:'<path d="M12 2.800l1 2.700 2.200.9 2.600-1.200 2 2-1.200 2.600.9 2.200 2.700 1v0l-2.700 1-.9 2.200 1.200 2.600-2 2-2.600-1.200-2.200.9-1 2.700-1-2.700-2.200-.9-2.600 1.200-2-2 1.200-2.600-.9-2.200-2.700-1 2.700-1 .9-2.200-1.200-2.600 2-2 2.600 1.200 2.200-.9z" fill="#b9c0d8"/><circle cx="12" cy="13" r="3.300" fill="#fff"/>',energia:'<path d="M13.500 2 5 13.500h6L10 22l9-12h-6.200z" fill="#34b36b"/>',cartas:'<rect x="3" y="5" width="11" height="15" rx="2.500" fill="#8f7bf0" transform="rotate(-10 8.500 12.500)"/><rect x="9.500" y="4.500" width="11.500" height="16" rx="2.500" fill="#ffc93c"/><path d="m15.300 8.600 1.200 2.500 2.700.4-2 1.900.5 2.700-2.400-1.300-2.400 1.300.5-2.700-2-1.900 2.700-.4z" fill="#fff" stroke-width="1.300"/>',regalo:'<rect x="4" y="11" width="16" height="10" rx="1.500" fill="#ef7a57"/><rect x="2.500" y="7" width="19" height="4.500" rx="1.300" fill="#ffc93c"/><path d="M12 7v14M12 7C9 7 7 5.800 7 4.300 7 2 11 2 12 7c1-5 5-5 5-2.700C17 5.800 15 7 12 7z"/>',yo:'<circle cx="12" cy="8" r="4" fill="#f2a47a"/><path d="M4 21c0-5 3.500-8 8-8s8 3 8 8z" fill="#4a86d8"/>',
 equipo:'<circle cx="8" cy="8" r="3.200" fill="#f2a47a"/><circle cx="17" cy="9" r="2.600" fill="#c98a5f"/><path d="M15 20v-2c0-1.600-.4-3-1.200-4.100.9-.6 2-.9 3.200-.9 3 0 5 2.200 5 5v2z" fill="#ffc93c"/><path d="M2 20c0-4 2.500-6.500 6-6.500s6 2.500 6 6.500z" fill="#5fae62"/>',
 liga:'<path d="M7 4h10v6a5 5 0 0 1-10 0z" fill="#ffc93c"/><path d="M7 6H3.500c0 3 1.300 5 3.800 5M17 6h3.500c0 3-1.300 5-3.800 5M12 15v3M8 21h8M9.500 21c0-2 1-3 2.500-3s2.500 1 2.500 3"/>',
 tienda:'<path d="M6.200 7H21l-1.800 8H8z" fill="#ef7a57"/><path d="M2.500 3.500h3L8 15h11.200"/><circle cx="9.500" cy="19.500" r="1.600" fill="#ffc93c"/><circle cx="17.500" cy="19.500" r="1.600" fill="#ffc93c"/>',
 fich:'<circle cx="9.500" cy="8" r="3.800" fill="#f2a47a"/><path d="M2.500 20.500c0-4.500 3-7 7-7s7 2.500 7 7z" fill="#5fae62"/><path d="M19 6v6M16 9h6"/>',
 casa:'<path d="M5 10v10.500h14V10" fill="#ffe3b0"/><path d="M2.500 11.500 12 3.500l9.500 8" fill="#ef7a57"/><path d="M10 20.500v-6h4v6" fill="#4a86d8"/>',
 marcas:'<rect x="3" y="8" width="18" height="12" rx="2.500" fill="#c98a5f"/><path d="M9 8V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500V8M3 13h18M12 12v2.500"/>'};
/* Insignia de rango */
const badge=r=>{const c=hex(RANKS[r][2]);return'<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M20 2 37 8v14c0 10-7 16-17 20C10 38 3 32 3 22V8z" fill="'+c+'" stroke="#262f4d" stroke-width="3" stroke-linejoin="round"/><path d="M20 5.500 34 10.300V22c0 8-5.500 13-14 16.500z" fill="#fff" opacity=".25"/>'+(r>5?'<path d="m20 11 3.200 6.600 7.200 1-5.200 5 1.300 7.200L20 27.400l-6.500 3.400 1.300-7.200-5.200-5 7.200-1z" fill="#fff" stroke="#262f4d" stroke-width="1.500"/>':[...Array(r%3+1)].map((_,i)=>'<path d="m11 '+(27-i*6)+' 9-6 9 6" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>').join(''))+'</svg>'};
const rankBox=()=>{const r=rank(S.lp),n=RANKS[r+1],m=el('span','bdg');m.innerHTML=badge(r);return el('div','rk',m,el('div','',el('b','',rankName(S.lp)),bar(n?(S.lp-RANKS[r][1])/(n[1]-RANKS[r][1])*100:100),el('small','',n?'Faltan '+Math.max(1,Math.ceil(n[1]-S.lp))+' puntos para '+n[0]:'El rango más alto')))};
/* Escudos */
const crest=(n,c,k)=>{const e=el('span','esc');e.innerHTML=ESC.svg(n,c,k);return e};
const crestMe=()=>S.K?crest(S.K.n,S.K.c,S.K.e):crest(S.C.n,S.C.c),crestT=t=>t.me&&S.K?crestMe():crest(t.n,t.c);
const YO=['yo','equipo','liga','marcas'];let subYo='yo';
/* Tu cuarto o la casa del equipo: las mismas actividades, solo o con los cinco */
let tab='hoy',busy=false,shown=0,enMenu=1;
/* Reloj del marcador: se mueve solo mientras haces algo */
let relojT='';function reloj2(f){const h=horaV,t=horaT(Math.floor(h*12+.01)/12);if(t==relojT&&!f)return;relojT=t;$('hora').textContent=t;$('mh').setAttribute('transform','rotate('+h%12*30+' 12 12)');$('mm').setAttribute('transform','rotate('+h%1*360+' 12 12)')}
/* Puntos para la siguiente división; de Maestro en adelante, para el siguiente rango */
const faltan=()=>{const r=rank(S.lp),b=RANKS[r][1],n=RANKS[r+1];return n?'Faltan '+Math.max(1,Math.ceil((r>5?n[1]:Math.min(n[1],b+100*(Math.floor((S.lp-b)/100)+1)))-S.lp))+' pts':Math.floor(S.lp)+' puntos'};
function hud(){$('hud').hidden=!S||!!enMenu;if(!S)return;$('cash').textContent=money(S.cash);$('cash').className=S.cash<0?'bad':'';const gd=col().dia;$('dia').textContent=gd<1e4?gd.toLocaleString('es-MX'):short(gd);$('date').textContent=DAYS[Math.min(5,S.day)]+', sem. '+(S.week+1);reloj2(1);
  const v=(i,x)=>{$(i).style.width=x+'%';$(i).className=x<25?'low':''};v('ben',S.energy);$('nen').textContent=Math.round(S.energy);$('vit').className=S.energy<95?'mas':'';const r=rank(S.lp);if($('goalm').dataset.r!=r){$('goalm').dataset.r=r;$('goalm').innerHTML=badge(r)}$('goalt').textContent=rankName(S.lp);$('goalf').textContent=faltan();
  const y=JSON.stringify(S.me.look)+(S.K?S.K.n+S.K.c+S.K.e:S.C?S.C.n+S.C.c:'');if($('byo').dataset.y!=y){$('byo').dataset.y=y;$('byo').replaceChildren(face(S.me.look,S.K?S.K.c:S.C?S.C.c:SHIRT[S.me.look.sh]))}}
const nextTxt=()=>{const f=fixture();return f?f.t+' contra '+f.op.n:'sin partido esta semana'};
$('goal').onclick=()=>{if(busy)return;tab='yo';refresh();$('body').scrollTop=0};
$('byo').onclick=()=>{if(busy)return;tab=YO.includes(tab)?'hoy':TABS().some(t=>t[0]==subYo)?subYo:'yo';beep(420,.05,.03);refresh();$('body').scrollTop=0};

/* Anuncios con premio: siempre los pide el jugador y el premio solo llega si termina de verlo */
async function watch(k,give){viendo=true;calla();let ok=false;try{ok=await globalThis.Anuncios.ver()}finally{viendo=false;calla()}if(ok){adUsed(k);give();chime();save(1)}else pop('Sin premio',0);return ok}
/* Venta de diamantes: solo existe en las apps de las tiendas */
const hayVenta=()=>!!globalThis.Compras?.lista().length;
const gracias=n=>{chime();confetti();refresh();return card([el('h2','','Diamantes recibidos'),el('div','premio',gema('+'+n.toLocaleString('es-MX'))),el('p','','Ya están en tu partida. ¡Gracias por apoyar el juego!')],['Listo'])};
async function comprarD(id){if(busy||paused)return;lock(true);let r;try{r=await Compras.comprar(id)}finally{lock(false)}
  if(r.e=='ok'&&r.n)await gracias(r.n);
  if(r.e=='espera')await say('Pago pendiente',Compras.tienda+' todavía no confirma tu pago. Cuando lo haga, tus diamantes llegan solos al abrir el juego.',['Entendido']);
  if(r.e=='error')await say('No se completó la compra','Revisa tu conexión y tu forma de pago en '+Compras.tienda+'. Si se te cobró, los diamantes llegan solos al volver a abrir el juego.',['Entendido'])}
/* La energía se llena con un anuncio o con diamantes; dormir solo repone un poco */
async function energia(){if(busy||paused)return;if(S.energy>=95){pop('Energía llena',1);return}
  const A=globalThis.Anuncios,q=adEner();if(A&&q&&!A.listo())A.pide();const ad=A&&q&&A.listo(),d=col().dia,L=[];if(ad)L.push(['Ver anuncio: +'+AD_E+' de energía','ad']);if(d>=E_DIA)L.push(['Llenar por '+E_DIA+' diamantes','dia']);if(d<E_DIA&&hayVenta())L.push(['Conseguir diamantes','dia2']);L.push([L.length?'Ahora no':'Entendido','']);
  const b=el('b');b.style.width=S.energy+'%';if(S.energy<25)b.style.background='var(--bad)';
  const t=L.length>1?'Jugar cansa. Dormir solo recupera un poco.':'Jugar cansa. '+(A&&q?'El anuncio todavía está cargando: inténtalo en un momento. ':'')+'Llenarla cuesta '+E_DIA+' diamantes: ganas al jugar y con el premio diario. Dormir también recupera un poco.';
  const i=await card([el('h2','',S.energy<20?'Tu jugador está agotado':'Recupera energía'),el('div','bate',el('i','bar alta',b),el('span','num',''+Math.round(S.energy))),el('p','',t),A&&q&&!ad&&A.falla()?el('small','deta','Detalle: '+A.falla()):'',el('p','tengo',gema('Tienes '+d.toLocaleString('es-MX')))],L.map(x=>x[0])),k=L[i][1];
  if(k=='dia2')return irTienda('dia');const lleno=()=>{hud();pop('+ energía',1);burst(actors.me?actors.me.x:0,1,actors.me?actors.me.z:0,14)};
  if(k=='dia'&&recarga('dia')){chime();save(1);refresh();lleno()}if(k=='ad'&&!busy){const t0=tab;lock(true);await watch('e',()=>{recarga('ad')&&lleno()});tab=t0;lock(false)}}
$('vit').onclick=energia;
const adRow=()=>adFree('$')?[row(icon('coin'),'Anuncio patrocinado',['Mira un anuncio completo y cobra. Una vez por semana.'],btn('+'+money(adCash()),async()=>{if(busy)return;const t=tab,c=adCash();lock(true);await watch('$',()=>{S.cash+=c;note('Anuncio',c);burst(0,1,0,14)});tab=t;lock(false)},'s sun'))]:[];
const legal=()=>{const A=globalThis.Anuncios,n=el('div','legal'),b=(t,f)=>{const x=el('button','',t);x.onclick=f;n.append(x)};b('Política de privacidad',A?A.politica:()=>window.open('https://sooustudio.com.mx/privacidad.html','_blank'));if(A?.opciones())b('Opciones de anuncios',A.opciones());return n};

/* ================= Panel ================= */
/* ================= Tienda =================
   Fichas con dibujo y precio; al tocar una, la cámara va a donde queda y abajo aparece el botón de compra */
let subT='setup',elige={},conFoco=false;const enTienda=()=>tab=='tienda'||tab=='casa',enSede=()=>enTienda()&&/^(sede|club)/.test(subT);
/* Con equipo se compra para la casa del equipo y tu setup; sin equipo, para tu casa y tu setup */
const SUBT=()=>[...(S.K?[['club','Casa'],['setup','Setup'],['club2','Personal']]:S.C?[['sede','Casa'],['setup','Setup']]:[['casa','Casa'],['setup','Setup']]),['cartas','Cartas'],['dia','Diamantes']];
/* Botones de arriba: el carrito abre los diamantes; la casa (o el escudo, si ya hay equipo) junta casa y setup; las cartas van aparte */
const grupo=()=>!enTienda()?'':subT=='dia'?'tienda':subT=='cartas'?subT:'casa';
const BOT=()=>[...(Cuenta.apple?[]:[['tienda','Diamantes','dia',SVG(TI_.tienda),0]]),['casa',S.C||S.K?'Casa del equipo':'Mi casa',S.K?'club':S.C?'sede':'casa',S.C||S.K?crestMe().innerHTML:SVG(TI_.casa),hayCasa()||hayGear()],['cartas','Cartas','cartas',SVG(TI_.cartas),hayCartas()]];
/* En iPhone no hay carrito: los diamantes se venden dentro de Cartas */
const irTienda=s=>{if(s=='dia'&&Cuenta.apple)s='cartas';tab=S.fase=='club'?'casa':'tienda';subT=s;refresh();$('body').scrollTop=0};
const sinFoco=()=>{if(conFoco){conFoco=false;mira=null;zoomA=0;zoom=1;pan=[0,0]}};
function refresh(){if(S){const L=SUBT();if(!L.some(x=>x[0]==subT))subT=L[0][0];if(!S.C&&!S.K)vista=0;else if(!busy&&!playing)vista=enTienda()&&!enSede()?0:1}if(S&&at!='arena')setScene(playing?at:homeScene());hud();if(!S||busy||playing||!enTienda()||/^(cartas|dia)$/.test(subT))sinFoco();const eq=!!S&&!busy&&!playing&&enTienda()&&enSede();$('dock').classList.toggle('eq',eq);if(eq)tinte();document.body.classList.toggle('enmenu',enMenu==1);document.body.classList.toggle('bar1',!!S&&!enMenu&&!playing&&(tab=='hoy'||!TABS().some(t=>t[0]==tab)));if(enMenu)return menuP();if(!S)return creator();if(playing)return;
  const T=TABS();if(!T.some(t=>t[0]==tab))tab='hoy';
  const aviso=S.K?S.K.ros.includes(null):foundReq().every(r=>r[1]),marca=(S.C||S.K)&&hayMarca();$('byo').className=aviso||marca?'dot':'';$('byo').setAttribute('aria-pressed',YO.includes(tab));
  $('tabs').replaceChildren(...[...BOT(),...T.filter(t=>/^(ajustes|fich)$/.test(t[0])).map(([k,n])=>[k,n,'',SVG(TI_[k]),0])].map(([k,n,s,ic,d])=>{const on=s?grupo()==k:k==tab,b=el('button',(d?'dot ':'')+(k=='casa'&&(S.C||S.K)?'escu':''));b.id='b-'+k;b.innerHTML=ic;b.setAttribute('aria-label',n);b.title=n;b.setAttribute('aria-pressed',on);b.onclick=()=>{if(busy)return;beep(420,.05,.03);if(s&&!on)return irTienda(s);tab=on?'hoy':k;refresh();$('body').scrollTop=0};return b}));
  $('body').replaceChildren(...PAN[tab]());avisos();$('dock').querySelector('.top')?.remove();if(tab!='hoy'){const x=el('button');x.id='cerrar';x.innerHTML=SVG('<path d="M6 6l12 12M18 6 6 18"/>');x.setAttribute('aria-label','Cerrar');x.onclick=()=>{if(!busy){tab='hoy';refresh()}};if(YO.includes(tab))subYo=tab;
   $('dock').prepend(el('div','top',YO.includes(tab)?el('div','seg dos',...YO.filter(k=>T.some(t=>t[0]==k)).map(k=>{const b=el('button',k=='equipo'&&aviso||k=='marcas'&&marca?'dot':'',T.find(t=>t[0]==k)[1]);b.setAttribute('aria-pressed',k==tab);b.onclick=()=>{if(busy||k==tab)return;tab=k;beep(420,.05,.03);refresh();$('body').scrollTop=0};return b})):enTienda()?el('div','tit',eq&&crestMe(),el('h2','',subT=='setup'&&(S.C||S.K)?'Mi setup':BOT().find(b=>b[0]==grupo())[1])):el('h2','',T.find(t=>t[0]==tab)[1]),x))}
  entra()}
/* Transiciones cortas: la hoja sube al abrirse y su contenido aparece; al cambiar entre tú y el equipo se desliza */
let antes='';function entra(){const k=tab+'|'+vista+'|'+subT;if(k==antes)return;const[a,v]=antes.split('|'),op={duration:240,easing:'cubic-bezier(.2,.8,.2,1)'};antes=k;if(calm||!a||busy)return;
  if(a!=tab&&(a=='hoy'||tab=='hoy'))$('dock').animate([{translate:'0 34px',opacity:.3},{translate:'0 0',opacity:1}],op);else $('body').animate([{translate:v!=vista?(vista?'22px 0':'-22px 0'):'0 10px',opacity:.15},{translate:'0 0',opacity:1}],op)}
/* Avisos grandes cuando se abre una puerta en la carrera */
function avisos(){const c=$('avisos');if(!S||busy||playing||tab!='hoy'){c.replaceChildren();return}
  const v=S.av=S.av||{},L=[],ir=(k,f)=>()=>{if(busy)return;if(k)v[k]=1;f()},eq=()=>{tab='equipo';refresh()};
  if(S.fase=='solo'){const t=[1,0].find(t=>canTry(t));if(t!=null)L.push(['t'+t,'liga','Ya puedes postularte',S.energy<15?'Necesitas 15 de energía':'Pide tu prueba en '+TIERS[t].n,ir(0,async()=>{if(S.energy<15)return energia();const i=await say('Prueba en '+TIERS[t].n,'Es una partida real y gasta 15 de energía. Con calificación de 6.8 o más te ofrecen contrato.',['Hacer la prueba','Ver equipos','Ahora no']);if(i==0)tryout(t);if(i==1)eq()})])}
  if(!S.K){const r=foundReq();if(r.every(x=>x[1]))L.push(['fu','casa','¡Funda tu propio equipo!','Cumples los tres requisitos',ir(0,found)]);
    else{const falta=()=>'Para fundar tu equipo te falta: '+foundReq().filter(x=>!x[1]).map(x=>x[0].split(':')[0].toLowerCase()).join(' y ');if(r[2][1]&&!v.f)L.push(['f','yo','¡Llegaste a '+short(FOUND.fans)+' seguidores!',falta(),ir('f',eq)]);if(r[1][1]&&!v.c)L.push(['c','marcas','¡Juntaste '+money(FOUND.cash)+'!',falta(),ir('c',eq)]);if(r[0][1]&&!v.s)L.push(['s','liga','¡Ya eres súper pro!',falta(),ir('s',eq)])}}
  if((S.C||S.K)&&hayMarca()){const s=conMarcas().spo[0];L.push(['mk'+s.n,'marcas',s.n+' quiere patrocinarlos',money(s.w)+' por semana. Toca para ver el contrato',ir(0,()=>{tab='marcas';refresh();$('body').scrollTop=0})])}
  const cc=col();if(diarioOk())L.unshift(['dd','regalo','Premio del día '+(cc.dn%7+1),txtD(DIARIO[cc.dn%7])+'. Tócalo para cobrarlo',ir(0,cobraD)]);
  /* En el navegador es más fácil perder la partida: el aviso sale desde el segundo día y regresa cada semana */
  if(Cuenta.activa&&!Cuenta.dentro){const t=f=>['cu','yo','Guarda tu progreso','Entra con '+Cuenta.marca+' para no perder tu partida',ir(0,()=>{v.cu=S.week+1;f()})];if(web()){if((S.week||S.day)&&(v.cu||0)<S.week+1)L.unshift(t(entrar))}else if(S.week>0&&!v.cu)L.push(t(entrar))}
  if(regaloOk())L.unshift(['rg','regalo','Regalo de '+regaloDe(),'Te espera bajo el árbol. Tócalo para abrirlo',ir(0,abreN)]);
  if(S.energy<tired(ACT.solo.e))L.unshift(['en','energia','Tu jugador está agotado','Recupera energía para seguir jugando',ir(0,energia)]);
  const vi=v.vi=v.vi||{};let nuevo=0;for(const a of L)if(!vi[a[0]]){vi[a[0]]=1;nuevo=1}for(const k in vi)if(!L.some(a=>a[0]==k))delete vi[k];if(nuevo)chime();
  /* Botones redondos a la izquierda */
  const ya=Object.fromEntries([...c.children].map(b=>[b.id,b]));c.replaceChildren(...L.slice(0,4).map(a=>{const id='av-'+a[0];if(ya[id]){ya[id].onclick=a[4];return ya[id]}const b=el('button','aviso'),i=el('i');i.innerHTML=SVG(TI_[a[1]]);b.id=id;b.title=a[2]+'. '+a[3];b.setAttribute('aria-label',b.title);b.append(i);b.onclick=a[4];return b}))}
const pips=(n,m=3)=>el('div','pips',...Array.from({length:m},(_,i)=>el('i',i<n?'on':'')));
const statBars=p=>el('div','stats',...STATS.map(k=>el('div','',el('span','',STATN[k],el('b','',''+Math.round(p[k]))),bar(p[k],p[k]<35?'#ef7a57':p[k]<65?'#e0a81f':'#2f9e6c'))));
const row=(pic,t,s,...r)=>el('div','row',pic,el('div','',el('b','',t),...[].concat(s).map(x=>typeof x=='string'?el('small','',x):x)),...r);
const usd=c=>c>=1e5?money(c):'$'+c.toLocaleString('es-MX');
/* L: [{k,ic,n,ef,l,c,no,b:[texto,acción],x}] */
function vitrina(id,L){let q=L.find(x=>x.k==elige[id]);if(!q){q=L.filter(x=>x.c!=null&&!x.no&&S.cash>=x.c).sort((a,b)=>a.c-b.c)[0]||L.find(x=>x.c!=null)||L[0];elige[id]=q.k}
  const p=!busy&&(id=='sede'||id=='club'?SITIOE:SITIO)[q.k];if(p){conFoco=true;mira=[p[0],p[2]];zoomA=enSede()?2.4:id=='setup'?2:1.5}else sinFoco();
  const fs=L.map(x=>{const b=el('button','ficha',icon(x.ic||x.k),el('b','',x.n),pips(x.l,x.m||3),el('span','pre'+(x.c==null?' max':x.no||S.cash<(x.pone??x.c)?' no':''),x.c==null?'Completo':x.no||usd(x.c)));b.id='f-'+x.k;b.setAttribute('aria-pressed',x==q);b.setAttribute('aria-label',x.n+', nivel '+x.l+' de '+(x.m||3)+(x.c==null?', completo':', '+(x.no||money(x.c))));b.onclick=()=>{if(busy)return;elige[id]=x.k;beep(480,.05,.03);const t=$('body').scrollTop;refresh();$('body').scrollTop=t};return b});
  const go=btn(q.c==null?'Completo':q.no||q.b[0],()=>q.b[1](),'s');go.id='comprar';go.disabled=q.c==null||!!q.no||S.cash<(q.pone??q.c);
  return[el('div','vitrina'+(L.length==6?' tres':''),...fs),el('div','compra',el('div','',el('b','',q.ob||q.n+(q.c==null?'':', nivel '+(q.l+1))),el('small','',q.ef)),q.x||'',go)]}
const paga=(c,k,f,n)=>{if(busy||S.cash<c){beep(180,.15,.05,'square');return}S.cash-=c;if(n)note(n,-c);f();chime();save();const p=(enSede()?SITIOE:SITIO)[k];estreno=p||null;if(k=='mon'||k=='cam')moniT=time+.1;refresh();estreno=null;if(p)burst(...p,16)};
/* Colores del equipo en su tienda: se oscurecen hasta que el texto blanco se lea bien */
function tinte(){const l=c=>dot(lin(c),[.2126,.7152,.0722]);let c=S.K?S.K.c:S.C.c;for(let i=0;i<14&&1.05/(l(c)+.05)<5.6;i++)c=hx(c,.9);const st=$('dock').style;st.setProperty('--eq',hex(c));st.setProperty('--eq2',hex(hx(c,.72)))}
/* ================= Tu cuarto ================= */
const segT=(L=SUBT().filter(x=>grupo()=='casa'&&!/^(cartas|dia)$/.test(x[0])))=>L.length<2?'':el('div','seg tds',...L.map(([k,n])=>{const x=el('button','',n);x.id='t-'+k;x.setAttribute('aria-pressed',subT==k);x.onclick=()=>{if(busy||subT==k)return;subT=k;beep(420,.05,.03);refresh();$('body').scrollTop=0};return x}));
const hogarC=k=>HOGAR[k].c[hogar()[k]],hogarOk=k=>{const c=hogarC(k);return c!=null&&S.cash>=c&&casaNv()>=pideNv(hogar()[k])};
const hayMarca=()=>{const E=conMarcas();return!!E.spo.length&&E.sp.length<spSlots()};
const hayGear=()=>Object.keys(GEAR).some(k=>{const c=GEAR[k].c[S.gear[k]];return c!=null&&c<S.cash*.35});
const hayCasa=()=>S.C?Object.keys(SEDE).some(k=>sedeC(k)!=null&&sedePone(k)==0):!S.K&&Object.keys(HOGAR).some(k=>hogarOk(k)&&hogarC(k)<S.cash*.35);
async function mejora(k){const h=hogar(),c=hogarC(k);if(busy||!hogarOk(k))return;if(k=='masc'&&!h.masc){const i=await say('¿A quién adoptas?','Va a pasear por tu casa y te acompaña cuando juegas.',['Perro','Gato','Todavía no']);if(i==2)return;h.pet=i?'gato':'perro'}
  const a=casaNv();paga(c,k,()=>h[k]++,'Mi casa');const n=casaNv();if(n>a){confetti();await say('¡Subiste a nivel '+(n+1)+'!','Ahora es '+CASAN[n].toLowerCase()+'. Cambian el piso y las paredes'+(n<3?' y se abren mejoras nuevas.':'.'))}}
/* Qué se ve al subir a los niveles altos */
const LUJO={pc:['','','','Torre de vidrio con ventiladores de colores','Torre gigante con enfriamiento líquido'],mon:['','','','Curvo al centro y uno de cada lado','Cinco pantallas con luz de ambiente'],per:['','','','Teclado, tapete y mouse con luz de colores'],cam:['Webcam y dos paneles de luz','Paneles más grandes y mejor webcam','Cámara profesional y luces de estudio','Reflectores grandes de estudio','Un set de televisión con arco de luces y letrero En vivo'],mic:['Uno de brazo, como los de radio','Con filtro para que no truene la voz','Con montura de estudio','Dorado y con aro de luz'],cama:['','','','Cabecera acolchada con luz','Con postes y foquitos']};
const CORTO={mic:'Micrófono',pec:'Pecera',pc:'Compu',mon:'Monitor',per:'Teclado',silla:'Silla',cam:'Cámara',cama:'Cama',luces:'Luces',sala:'Sala',tele:'Tele',asis:'Asistente',pecera:'Pecera',masc:'Mascota',deco:'Adornos',jue:'Juego',coc:'Cocina',luz:'Luces',tac:'Táctica',dor:'Cuartos',gym:'Gimnasio',est:'Estudio',mer:'Tienda',patio:'Patio',coach:'Coach',ana:'Analista',psi:'Psicólogo'};
const efG=k=>{const l=S.gear[k],G=GEAR[k];if(G.c[l]==null)return'Ya tienes lo mejor';const t=LUJO[k]?.[l],e=l>2&&G.ex||G.ef;return t?t+'. '+e:e};
function miTienda(){const h=hogar(),n=casaNv(),t=confort();
  return[segT(),...(subT=='setup'?vitrina('setup',Object.keys(GEAR).map(k=>{const l=S.gear[k],c=GEAR[k].c[l];return{k,n:CORTO[k],ef:efG(k),l,c,m:GEAR[k].c.length,b:['Comprar '+(c?usd(c):''),()=>paga(c,k,()=>S.gear[k]++,'Mi setup')]}})):
   vitrina('casa',Object.keys(HOGAR).map(k=>{const l=h[k],c=HOGAR[k].c[l],q=pideNv(l);return{k,n:CORTO[k],ef:k=='pecera'&&l==4?'Una pecerota empotrada en la pared, sobre tu cama':k=='pecera'&&l==3?'Un acuario enorme para la sala':'Más energía al dormir y mejores directos',l,c,m:HOGAR[k].c.length,no:c!=null&&n<q?'Nivel '+(q+1):'',b:['Comprar '+(c?usd(c):''),()=>mejora(k)]}}))),
   subT=='casa'?el('div','nivel',el('b','','Nivel '+(n+1)),bar(n<5?(t-n*4)/4*100:100)):'',...adRow()]}
/* ================= Gaming house ================= */
const SITIOE={jue:[-6.4,1,3.6],pc:[-6.4,1,3.6],sala:[.2,.6,2.6],tele:[-2.8,1.2,2.6],tac:[-2.8,1.2,2.6],coc:[5.2,.9,-1],patio:[12.9,.7,3.4],pec:[-3.3,1,5.75],luz:[-7.6,1.8,3.6],dor:[1,.6,-5],gym:[6.2,.7,5.4],est:[1.7,.9,5.4],mer:[7.3,.9,2.4],coach:[-1,.8,2.6],ana:[-1,.8,2.6],psi:[5,.8,.5]};
/* Salas que empiezan en obra: nombre y dónde flota su candado */
const OBRA={sala:['Sala de estar',-.95,2.9],jue:['Sala de juego',-6.1,3.6],pc:['Sala de juego',-6.1,3.6],coc:['Cocina',5.4,.3],gym:['Gimnasio',6.35,5.45],patio:['Patio y alberca',12.9,3.6],est:['Estudio',1.8,5.9]};
const enObra=k=>{const o=OBRA[k];return o&&(S.K?S.K.house[k]===0:S.C&&club().sede[k]===0)?o[0]:''},porAbrir=()=>S&&(S.K||S.C)?Object.keys(OBRA).filter(enObra):[];
const abreObra=k=>{elige[S.K?'club':'sede']=k;irTienda(S.K?'club':'sede')};
function subeSede(k){if(busy||!sedeSube(k)){beep(180,.15,.05,'square');return}chime();save();estreno=SITIOE[k];refresh();estreno=null;burst(...SITIOE[k],16)}
function sedeShop(){const C=club();return[segT(),el('div','fondo',el('span','','Fondo del equipo'),el('b','',money(C.fon)),el('small','','+'+money(fondoSem())+' cada semana y por victoria')),
  ...vitrina('sede',Object.keys(SEDE).map(k=>{const c=sedeC(k),p=c==null?0:sedePone(k);return{k,ic:{jue:'pc',luz:'luces',pec:'pecera'}[k],m:SEDE[k].c.length,ob:enObra(k),n:CORTO[k],ef:SEDE[k].ef+(p&&p<c?'. El fondo pone '+usd(c-p):''),l:C.sede[k],c,pone:p,b:[p?'Pones '+usd(p):enObra(k)?'Desbloquear':'Mejorar',()=>subeSede(k)]}}))]}
function clubShop(){const K=S.K;return[segT(),...(subT=='club'?vitrina('club',Object.keys(HOUSE).map(k=>{const l=K.house[k],c=HOUSE[k].c[l];return{k,ic:{pec:'pecera'}[k],m:HOUSE[k].c.length,ob:enObra(k),n:k=='pc'?'Juego':CORTO[k],ef:HOUSE[k].d,l,c,b:[(enObra(k)?'Abrir ':'Mejorar ')+(c?usd(c):''),()=>paga(c,k,()=>K.house[k]++,'Gaming house')]}})):
  vitrina('club',Object.keys(STAFF).map(k=>{const l=K.staff[k],D=STAFF[k],c=D.c[l],f=l&&btn('Despedir',()=>{K.staff[k]=0;save();refresh()},'s alt');return{k,n:CORTO[k],ef:D.d+(l?'. Pagas '+usd(D.c[l-1])+' por semana':''),l,c,pone:0,x:f||'',b:[l?'Mejorar':'Contratar',()=>paga(0,k,()=>K.staff[k]++)]}})))]}
const miles=n=>Math.floor(n).toLocaleString('es-MX');
function cartasP(){const c=col(),ad=globalThis.Anuncios?.listo()&&adSobre(),n=Object.keys(c.c).length,g=c.soe?'soe':c.sob?'sob':'',b=btn(g?(g=='soe'?'Abrir sobre de Élite':'Abrir sobre gratis')+(c[g]>1?' ('+c[g]+')':''):'Abrir por '+SOBRE+' diamantes',()=>abre(g||'dia'));b.id='abrir';const v=btn('Conseguir diamantes',()=>irTienda('dia'),'alt');v.id='venta';b.disabled=!g&&c.dia<SOBRE;if(Cuenta.apple)v.hidden=true;const a=ad?btn('Ver anuncio y abrir uno (quedan '+ad+' hoy)',porAnuncio,'sun'):'';if(a)a.id='ad-sobre';
  return[el('div','caja',el('span','sobre mini'+(g=='soe'?' el':'')),el('div','',el('b','','Sobre de pros'),el('small','','Trae una carta. '+(PIEDAD-c.pit>1?'Leyenda o mejor asegurada en '+(PIEDAD-c.pit)+' sobres':'El siguiente trae Leyenda o mejor'))),gema(c.dia.toLocaleString('es-MX'))),b,a,v,!g&&c.dia<SOBRE?el('p','nota','Gana diamantes con el premio diario, ganando partidas y subiendo de rango.'):'',...(Cuenta.apple&&globalThis.Compras?[el('h3','','Diamantes'),...paquetes()]:[]),
   el('h3','','Premio diario'),tira(),el('h3','','Tus pros: '+n+' de '+PROS.length),el('div','album',...PROS.map(p=>{const e=carta(p.id);e.id='p-'+p.id;e.onclick=()=>detalle(p.id);return e})),
   el('p','nota','Junta cartas iguales para desbloquear a cada pro: '+RAR.map(r=>r.n+' '+r.j).join(', ')+'. Con otras tantas sube de nivel, hasta '+NVMAX+', y después dan diamantes. '+ODDS()+'. En cada '+PIEDAD+' sobres sale al menos una Leyenda o mejor; los sobres de Élite siempre traen Élite o mejor.')]}
/* Diamantes: siempre se ven. Si no se pueden comprar aquí, se dice por qué */
function paquetes(){const C=globalThis.Compras,L=C?C.lista():[],n=[];
  if(C)n.push(...DIAM.map(d=>{const p=L.find(x=>x.id==d.id),b=btn(p?p.precio:'Sin precio',()=>{beep(520,.07);comprarD(d.id)},'s');b.id='c-'+d.id;b.disabled=!p||busy;b.setAttribute('aria-label',d.n+' diamantes'+(p?' por '+p.precio:', todavía sin precio'));return el('div','row paq',gema(d.n.toLocaleString('es-MX')),el('div'),b)}));
  if(C&&!L.length){const b=btn('Buscar precios otra vez',async()=>{b.disabled=true;b.textContent='Buscando...';await C.recarga();if(enTienda()&&!busy)refresh()},'alt');b.id='precios';n.push(el('p','',C.tienda+' todavía no entrega los precios. '+(Cuenta.apple?'Revisa tu internet':'Instala el juego desde Google Play y revisa tu internet')+'. Si los productos son nuevos, pueden tardar unas horas en aparecer.'),C.falla()?el('small','deta','Detalle: '+C.falla()):'',b)}
  return n}
function diaP(){const C=globalThis.Compras,n=[segT(),el('p','tengo',gema('Tienes '+col().dia.toLocaleString('es-MX'))),...paquetes()];
  if(!C&&!Cuenta.apple)n.push(el('div','caja',gema(''),el('div','',el('b','','Se compran en Google Play'),el('small','','La venta de diamantes solo funciona en la app de Android instalada desde Google Play. Aquí los ganas jugando.'))));
  return[...n,el('h3','','Gana diamantes gratis'),tira(),el('p','nota','También ganas diamantes en las partidas y al subir de rango. Con '+SOBRE+' abres un sobre con una carta al azar y con '+E_DIA+' llenas tu energía. '+ODDS()+'.')]}
/* ================= Menú principal y configuración =================
   enMenu: 1 = menú, 'ajustes' = configuración abierta desde el menú, 0 = jugando */
const REDES=[['Sitio web','https://sooustudio.com.mx/','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.500 6 3.500 9s-.5 6-3.500 9c-3-3-3.500-6-3.500-9S9 6 12 3z"/>']];
const redes=()=>el('div','redes',...REDES.map(([n,u,p])=>{const b=el('button');b.innerHTML=SVG(p);b.setAttribute('aria-label',n);b.title=n;b.onclick=()=>window.open(u,'_blank');return b}));
const cabeza=(t,f)=>{const x=el('button');x.id='cerrar';x.innerHTML=SVG('<path d="M6 6l12 12M18 6 6 18"/>');x.setAttribute('aria-label','Cerrar');x.onclick=f;return el('div','top',el('h2','',t),x)};
function jugar(){protege();enMenu=0;tab='hoy';beep(520,.07);refresh();$('body').scrollTop=0;if(S)resume()}
const alMenu=()=>{if(busy||paused||playing)return;save(1);enMenu=1;tab='hoy';refresh()};
const sonBox=()=>el('div','',el('h3','','Sonido'),el('div','seg',...['Apagado','Encendido'].map((n,i)=>{const b=el('button','',n);b.id='son-'+i;b.setAttribute('aria-pressed',i==(S.snd?1:0));b.onclick=()=>{S.snd=i;beep(500,.06);save();refresh()};return b})));
function ajustes(){const m=btn('Ir al menú principal',alMenu,'alt'),r=S&&btn('Empezar de nuevo',reset,'alt');m.id='almenu';return[...(S?[sonBox(),musBox(),difBox()]:[]),...cuentaBox(),S||!Cuenta.activa?el('h3','','Partida'):'',S?'':Cuenta.activa?'':el('p','','Todavía no empiezas tu carrera.'),enMenu?'':m,r||'',legal(),el('p','nota pie','Versión '+VER)]}
function menuP(){$('dock').querySelector('.top')?.remove();$('avisos').replaceChildren();$('tabs').replaceChildren();
  if(enMenu=='ajustes'){$('dock').prepend(cabeza('Configuración',()=>{if(busy||paused)return;enMenu=1;refresh()}));$('body').replaceChildren(...ajustes());return}
  const j=btn('Jugar',()=>{if(!paused&&!busy)jugar()},'grande'),c=btn('Configuración',()=>{if(paused||busy)return;enMenu='ajustes';refresh();$('body').scrollTop=0},'claro'),D=Cuenta.dentro,n=[j];j.id='jugar';c.id='config';
  j.append(el('small','',S?S.nick+', semana '+(S.week+1):'Empieza tu carrera'));
  if(Cuenta.activa&&!D){const b=botonC(Cuenta.apple?'Iniciar sesión con Apple':'Iniciar sesión');b.id='recupera';b.onclick=entrar;n.push(b);if(S&&web())n.push(el('p','quien ojo','Tu partida solo está en este navegador. Inicia sesión para no perderla.'))}
  const app=Cuenta.nativo()&&Capacitor.getPlatform()=='android',x=app&&btn('Salir',async()=>{if(paused||busy)return;save(1);await wait(300);Capacitor.registerPlugin('App').exitApp()},'claro');if(x)x.id='salirapp';
  n.push(el('div','fila',c,x||''));if(D)n.push(el('p','quien','Sesión iniciada: '+(Cuenta.correo||'tu cuenta')));n.push(redes());$('body').replaceChildren(...n)}
const PAN={
 hoy(){const n=[];if(S.L){const f=fixture();n.push(el('div','cab',f?el('p','next',crest(f.op.n,f.op.c),el('span','',el('b','','Sábado: '+f.op.n),el('small','',f.t))):el('p','next','Sin partido este sábado')))}
  return[...n,el('div','acts',...actList().map(k=>{const a=ACT[k],x=blocked(k),c=cerrado(k),b=el('button','act'+(/^(solo|scrim)$/.test(k)?' main':''),icon(k=='mac'||k=='eanal'?'tele':a.i),a.c);b.id='a-'+k;b.title=a.n+': '+a.d;b.setAttribute('aria-label',b.title+(x?'. '+x:''));if(c)b.append(el('i','cuando',c[1]));if(busy||x)b.setAttribute('aria-disabled','true');b.onclick=()=>x&&!busy?(c?(pop(x,0),beep(180,.12)):energia()):doIt(k);return b}))]},
 yo(){const m=S.me,t=S.troph;return[el('div','me',face(m.look,S.K?S.K.c:S.C?S.C.c:SHIRT[m.look.sh]),el('div','',el('span','num',m.nick),el('small','',title()+', '+ROLES[m.role]+', '+m.age+' años'),el('small','','Nivel '+Math.round(ovr(m))+' de 99'),el('small','',miles(S.fans)+' seguidores'))),statBars(m),
  el('h3','','Carrera'),rankBox(),el('p','','Clasificatorias: '+S.wl[0]+' ganadas, '+S.wl[1]+' perdidas. Mejor rango: '+rankName(S.best)+'.'),el('p','',t.length?'Trofeos: '+t.map(x=>x.n).join(', ')+'.':'Todavía no hay trofeos en la repisa.'),]},
 ajustes(){return ajustes()},
 equipo(){return S.K?squad():S.C?contract():teams()},
 liga(){const L=S.L,T=table(L),tb=el('table','',el('tr','',el('th','','Equipo'),el('th','','G'),el('th','','P')),...T.map(i=>{const t=L.te[i],n=el('td','',crestT(t),t.n);const r=el('tr',t.me?'mine':'',n,el('td','',''+t.w),el('td','',''+t.l));return r}));
  const tr=TIERS[L.t];return[el('h3','',tr.n),el('p','',L.sw<=7?'Jornada '+L.sw+' de 7. Todos pasan a cuartos de final; mientras más arriba termines, más fácil es tu rival.':L.sw==8?'Cuartos de final este sábado, todos juntos en la sala de juego.':L.sw==9?'Semifinales este sábado en la arena.':L.sw==10?'Final este sábado: '+L.fin.map(i=>L.te[i].n).join(' contra ')+'.':L.champ>=0?'Campeón: '+L.te[L.champ].n+'.':''),tb,el('p','','Premio al campeón: '+money(tr.prize)+(S.K?S.K.t<3?'. El campeón asciende y los dos últimos descienden.':'. Los finalistas van al Mundial.':L.t==3?'. Los finalistas van al Mundial.':'.'))]},
 tienda(){return subT=='cartas'?[segT(),...cartasP()]:subT=='dia'?diaP():enSede()?sedeShop():miTienda()},
 casa(){return subT=='cartas'?[segT(),...cartasP()]:subT=='dia'?diaP():enSede()?clubShop():miTienda()},
 marcas(){const K=conMarcas(),n=spSlots(),pago=s=>money(s.w)+' por semana'+(s.f?' para ti y '+money(s.f)+' al equipo':'');return[...adRow(),el('h3','','Contratos activos: '+K.sp.length+' de '+n),...(K.sp.length?K.sp.map(s=>row(logoM(s),s.n,[pago(s),(s.wk==1?'Queda 1 semana':'Quedan '+s.wk+' semanas'),s.ok?'Objetivo cumplido, bono cobrado':s.d+' ('+Math.min(s.p,s.q)+' de '+s.q+')',bar(s.p/s.q*100)])):[el('p','','Todavía no los patrocina nadie.')]),
  el('h3','','Propuestas'),...(K.spo.length?K.spo.map(s=>{const b=btn('Firmar',()=>{K.sp.push(s);K.spo=K.spo.filter(x=>x!=s);chime();save();refresh();pop('+'+money(s.w)+' por semana',1)},'s');b.disabled=K.sp.length>=n;return row(logoM(s),s.n,[marcaQ(s),pago(s)+', '+s.wk+' semanas',s.d+'. Bono: '+money(s.bon)],b)}):[el('p','','Todavía no hay propuestas.')]),gestion('kspon','Reunirse con marcas'),K.sp.length>=n?el('p','',S.K?'Asciende o mejora el estudio para tener más espacios.':'En un equipo de una liga más alta caben más marcas.'):'',S.K?weekly():'']},
 fich(){const K=S.K;return[gestion('kscout','Salir de ojeo'),el('p','','Fichar cuesta una cláusula única más el sueldo semanal. Quien llega reemplaza al titular de su posición.'),...K.mk.slice().sort((a,b)=>a.role-b.role).map(p=>{const cur=K.ros[p.role],b=btn('Negociar',()=>nego(p),'s');return row(face(p.look,SHIRT[p.look.sh]),p.nick+', '+ROLES[p.role],['Nivel '+Math.round(ovr(p))+(cur?' (el tuyo: '+Math.round(ovr(cur))+')':', puesto libre')+', '+p.age+' años','Techo '+(p.seen?Math.round(p.pot):'desconocido, sal de ojeo'),money(p.fee)+' y '+money(p.sal)+' por semana'],b)})]}
};
/* Lo que hace el dueño del club: toma dos horas del día */
const gestion=(k,t)=>{const b=btn(t,()=>{if(!busy)blocked(k)?energia():doIt(k)},'alt');b.id='g-'+k;b.disabled=busy;return b};
/* ================= Cartas y premio diario ================= */
const ODDS=()=>'Probabilidad de cada carta: '+RAR.map(r=>r.n+' '+r.p+'%').join(', ');
const gema=t=>{const e=el('span','gem');e.innerHTML=GEMA;e.append(t);return e},hayCartas=()=>{const c=col();return diarioOk()||c.sob+c.soe>0||c.dia>=SOBRE};
const txtD=g=>[g.dia&&g.dia+' diamantes',g.sob&&'un sobre',g.soe&&'un sobre de Élite'].filter(Boolean).join(' y ');
const FONDO=[0x5fa8d8,0x8f6bea,0xf0902f,0xe0b01c];
/* La carta: foto, puesto, fuerza y nivel. Sin conseguir se ve solo la silueta */
/* Barra con las cartas que llevas de las que pide el siguiente nivel */
const junta=(id,v=llevas(id))=>{const m=pideJ(id),e=el('span','junta',el('i'),el('em','',v+' de '+m));e.firstChild.style.width=v/m*100+'%';return e};
function carta(id,grande,r){const p=PRO[id],n=col().c[id]||0,e=el(grande||r?'div':'button','pro r'+p.r+(n||r?'':' falta')+(grande?' xl':''),el('span','fz','+'+(RAR[p.r].b+Math.max(0,n-1))),faceC(p.look,FONDO[p.r]),el('b','',p.n),el('small','',ROLES[p.role]),n&&!r?pips(n,NVMAX):el('span','rz',RAR[p.r].n));if(r?!r.dia:n<NVMAX)e.append(junta(id,r?r.van:undefined));if(!r&&dondePro(id)>=0&&plantel())e.append(el('span','tit','En tu equipo'));return e}
function tira(){const c=col(),ok=diarioOk(),h=ok?c.dn%7:(c.dn+6)%7+1;return el('div','diario',el('div','dias',...DIARIO.map((g,i)=>{const s=el('i');s.innerHTML=g.dia&&!g.soe?GEMA:SVG(TI_.cartas);return el('div','dd'+(i<h?' ya':i==h&&ok?' hoy':'')+(i==6?' gran':''),el('small','','Día '+(i+1)),s,el('b','',g.soe?'Élite':g.sob?'Sobre':''+g.dia))})),(()=>{const b=btn(ok?'Cobrar premio del día '+(h+1):'Vuelve mañana por el siguiente',cobraD,'sun');b.id='cobrar';b.disabled=!ok;return b})())}
async function cobraD(){if(busy||paused)return;const r=cobraDiario();if(!r)return;save(1);chime();confetti();refresh();const n=DIARIO[(r.i+1)%7],s=await card([el('h2','','Premio del día '+(r.i+1)),el('div','premio',r.g.dia?gema('+'+r.g.dia):'',r.g.sob||r.g.soe?el('span','sobre mini'+(r.g.soe?' el':'')):''),el('p','','Ganaste '+txtD(r.g)+'. Mañana te esperan '+txtD(n)+'.')],r.g.sob||r.g.soe?['Abrir el sobre','Guardarlo']:['¡Gracias!']);if((r.g.sob||r.g.soe)&&s==0)abre(r.g.soe?'soe':'sob')}
/* El resultado se guarda antes de la animación: cerrar el juego a la mitad no pierde la carta */
/* Regalo navideño de una marca: uno al día, desde el aviso o tocando el árbol */
async function abreN(){if(busy||paused)return;const r=abreRegalo();if(!r)return;save(1);chime();confetti();if(SITIO.arbol)burst(...SITIO.arbol,16);refresh();
  const s=await card([el('h2','','Regalo de '+r.n),el('div','premio',logoM(r)),el('p','',{cash:()=>'Te mandaron '+usd(r.v)+'.',ene:()=>'Una canasta de botanas: +'+r.v+' de energía.',dia:()=>'Una bolsita con '+r.v+' diamantes.',sob:()=>'Un sobre con la carta de un pro.'}[r.k]()+' Mañana habrá otro regalo bajo el árbol.')],r.k=='sob'?['Abrir el sobre','Guardarlo']:['¡Gracias!']);if(r.k=='sob'&&s==0)abre('sob')}
async function abre(k){if(busy||paused)return;const r=abreSobre(k);if(!r){beep(180,.15,.05,'square');return}save(1);muestra(r,k=='soe')}
async function porAnuncio(){if(busy||paused||!globalThis.Anuncios?.listo()||!adSobre())return;let r=null;lock(true);await watch('sob',()=>{r=abreSobre('ad')});tab=S.fase=='club'?'casa':'tienda';subT='cartas';lock(false);if(r)muestra(r)}
/* L: las cartas del sobre, de la más común a la más rara. directo: comprada, sin sobre que romper */
function muestra(L,elite,directo){const C=$('card'),hecho=()=>{$('veil').classList.remove('on','abre');paused=false;refresh()},P=r=>PRO[r.id],top=L[L.length-1],nuevo=L.filter(r=>r.nuevo).pop(),sube=L.filter(r=>r.sube).pop(),dia=L.reduce((s,r)=>s+(r.dia||0),0);paused=true;$('veil').classList.add('on','abre');
  const abierto=async()=>{chime();if(nuevo||P(top).r>1)confetti();if(nuevo&&P(nuevo).r==3)for(let i=0;i<8;i++)setTimeout(()=>beep([523,659,784,1047,784,1047,1319,1568][i],.3,.07,'triangle'),i*120);
   const c=col(),eq=plantel(),B=[];if(nuevo&&eq&&dondePro(nuevo.id)<0)B.push(['Fichar a '+P(nuevo).n,()=>{hecho();ficha(nuevo.id)}]);if(!directo&&c.dia>=SOBRE)B.push(['Abrir otro por '+SOBRE+' diamantes',()=>{hecho();abre('dia')}]);B.push([B.length?'Guardar':'Continuar',hecho]);
   const fila=el('div','',...L.map(r=>{const q=carta(r.id,1,r);q.classList.add('sale');if(r.nuevo||r.sube||r.dia)q.append(el('span','tit',r.nuevo?'¡Desbloqueado!':r.sube?'Nivel '+r.nv:'+'+r.dia+' diamantes'));return q}));
   const f=r=>'Suma +'+(RAR[P(r).r].b+r.nv-1)+' de fuerza. '+(eq?'Puede jugar contigo desde hoy.':'Guárdalo para cuando tengas equipo.'),cerca=L.filter(r=>r.van&&!r.nuevo&&!r.sube).sort((a,b)=>(pideJ(a.id)-a.van)-(pideJ(b.id)-b.van))[0],fa=cerca&&pideJ(cerca.id)-cerca.van;
   C.replaceChildren(el('h2','',nuevo?(P(nuevo).r==3?'¡Desbloqueaste al dios rey!':'¡Desbloqueaste a '+P(nuevo).n+'!'):sube?P(sube).n+' sube a nivel '+sube.nv:'Carta de '+P(top).n),fila,el('p','',nuevo?f(nuevo):sube?'Ahora suma +'+(RAR[P(sube).r].b+sube.nv-1)+' de fuerza.':cerca?'Te '+(fa==1?'falta 1 carta':'faltan '+fa+' cartas')+' de '+P(cerca).n+(cerca.nv?' para subirlo de nivel.':' para desbloquearlo.'):'Ya está al máximo: recibes '+dia+' diamantes.'),...B.map((x,i)=>btn(x[0],x[1],i?'alt':'')));C.scrollTop=0};
  if(directo)return void abierto();
  const s=el('button','sobre'+(elite?' el':''));s.id='sobre';s.setAttribute('aria-label','Abrir el sobre');s.append(el('b','','Be a Pro'),el('small','',elite?'Sobre de Élite':'Sobre de pros'));C.replaceChildren(el('h2','','Toca el sobre'),s);let ya=0;
  s.onclick=async()=>{if(ya)return;ya=1;s.classList.add('rompe');for(let i=0;i<5;i++)setTimeout(()=>beep(260+i*90,.09,.05,'triangle'),i*130);await wait(calm?50:P(top).r>1?1150:750);abierto()}}
/* Sentar una carta en el equipo: en su puesto, o donde quepa si ese puesto es el tuyo */
async function ficha(id){const p=PRO[id];if(busy)return;if(!plantel()){await say('Primero necesitas un equipo','La carta de '+p.n+' te espera. Cuando te fiche un equipo o fundes el tuyo, podrá jugar contigo.');return}
  let r=p.role;if(mioR(r)){const L=[0,1,2,3,4].filter(x=>!mioR(x)),i=await say(p.n+' juega en tu puesto','Puede cubrir otra posición, con 3 puntos menos de fuerza. ¿A dónde lo mandas?',[...L.map(x=>{const q=plantel()[x];return ROLES[x]+(q?', en lugar de '+q.nick:', está libre')}),'Cancelar']);if(i==L.length)return;r=L[i]}
  if(!fichaPro(id,r))return;tab='hoy';vista=1;const k='m'+r+p.n;save(1);refresh();chime();confetti();actors[k]={x:6.6,z:6,ry:-H,ph:r};pop(p.n+' llega al equipo',1);setTimeout(()=>dice(k,pick(SALUDO)),1500)}
async function detalle(id){if(busy)return;const p=PRO[id],c=col(),n=c.c[id]||0,R_=RAR[p.r],d=plantel()?dondePro(id):-1;
  if(!n){const x=precioPro(id),ok=c.dia>=x,v=llevas(id),i=await card([carta(id,1),el('p','','Llevas '+v+' de '+R_.j+' cartas para desbloquearlo. '+R_.n+': '+R_.p+' de cada 100 cartas, '+(p.r==3?'y es el único de su rareza.':'entre '+PROS.filter(x=>x.r==p.r).length+' pros de su rareza.')),el('p','','También puedes '+(v?'completarlo':'conseguirlo')+' con diamantes. Tienes '+c.dia.toLocaleString('es-MX')+' de '+x.toLocaleString('es-MX')+'.',bar(c.dia/x*100,'#46c8f0'))],ok?[(v?'Completar por ':'Conseguir por ')+x.toLocaleString('es-MX')+' diamantes','Ahora no']:['Cerrar']);if(ok&&i==0){const r=compraPro(id);if(r){save(1);muestra([r],0,1)}}return}
  const i=await card([carta(id,1),el('p','','Nivel '+n+' de '+NVMAX+'. Juega con '+(R_.b+n-1)+' de fuerza más que tu equipo. '+(n<NVMAX?'Llevas '+llevas(id)+' de '+R_.j+' cartas para el siguiente nivel.':'Ya está al máximo.'))],[d>=0?'Quitar del equipo':'Fichar para mi equipo','Cerrar']);if(i==0){if(d>=0){quitaPro(d);save(1);refresh();beep(300,.1)}else ficha(id)}}
/* Los compañeros platican, saludan al tocarlos y llevan su nombre encima cuando ves la casa completa */
const SALUDO=['¡Hola, equipo!','¿Cuál es mi cuarto?','¡Vamos por la copa!','¿Quién juega?'],CHARLA=['¿Otra partida?','¡Buena esa!','¿Quién se acabó el café?','El sábado ganamos','¿Alguien pidió tacos?','Cinco minutos y voy','¡Esa jugada estuvo increíble!','¿Vieron la repetición?','Necesito una siesta','¡Hoy entreno puntería!','¿Vamos a la alberca?','Bájenle a la música','GG','Yo pongo la mesa'];
function dice(k,t){const a=actors[k];if(a&&at=='casa'&&vista&&!toma)globo(t,[a.x,2.75,a.z])}
const gente=()=>{const A=plantel();return S&&A&&at=='casa'&&vista&&!toma&&!playing?A.map((p,r)=>p&&p!==S.me&&(S.K||r!=S.me.role)?[p,'m'+r+p.nick]:0).filter(x=>x&&actors[x[1]]):[]};
const NB=el('div');NB.id='nombres';let NBL={},charlaT=5;$('labels').before(NB);
function nombres(dt){const G=paused||draft||enMenu||tab!='hoy'?[]:gente(),v={};if(at=='casa'&&vista&&!toma&&!playing&&!busy&&!paused&&!enMenu&&tab=='hoy')for(const o of porAbrir()){const k='ob-'+o,q=OBRA[o];let e=NBL[k];if(!e||!e.isConnected){e=NBL[k]=el('span','obra');e.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="5" y="10.500" width="14" height="10" rx="2.500" fill="currentColor"/></svg>';e.append(q[0]);NB.append(e)}v[k]=1;const[x,y]=proj(q[1],.5,q[2]);e.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) translate(-50%,-50%)'}
  for(const[p,k]of G){const a=actors[k];let e=NBL[k];if(!e||!e.isConnected){e=NBL[k]=el('span',p.carta?'r'+PRO[p.carta].r:'',p.nick);NB.append(e)}v[k]=1;const[x,y]=proj(a.x,1.85+(p.look.corona?.2:0),a.z);e.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) translate(-50%,-100%)'}
  for(const k in NBL)if(!v[k]){NBL[k].remove();delete NBL[k]}
  if(G.length&&!busy&&tab=='hoy'&&(charlaT-=dt)<0){charlaT=R(4,8);dice(pick(G)[1],pick(CHARLA))}}
const logoM=s=>ESC.LOGO[s.n]?crest(s.n,0):null,marcaQ=s=>(SPN.find(x=>x[0]==s.n)||[])[1]||'Marca';
const weekly=()=>{const i=S.K.sp.reduce((s,x)=>s+x.w,0)+merch(),o=houseRent()+payroll()+staffPay();return el('p','','Cada semana entran '+money(i)+' y salen '+money(o)+'.')};
const musBox=()=>el('div','',el('h3','','Música'),el('div','seg',...['Apagada','Baja','Media'].map((n,i)=>{const b=el('button','',n);b.id='mus-'+i;b.setAttribute('aria-pressed',i==(S.mus??1));b.onclick=()=>{S.mus=i;if(i)S.snd=1;beep(500,.06);save();refresh()};return b})));
const difBox=()=>el('div','',el('h3','','Dificultad de las partidas'),el('div','seg',...DIF.map((d,i)=>{const b=el('button','',d.n);b.id='dif-'+i;b.setAttribute('aria-pressed',i==(S.dif??1));b.onclick=()=>{S.dif=i;beep(500,.06);save();refresh()};return b})));
/* Metas en dos columnas: dibujo, avance y lo que falta */
const meta=(ic,t,x,p,ok,b)=>{const c=el('div','meta'+(ok?' listo':''),ic,el('b','',t),el('small','',x),b||bar(p*100));if(ok&&!b){const k=el('i','lista');k.innerHTML=SVG('<path d="m5 12.500 4.500 4.500L19 7.500"/>');c.append(k)}return c};
const insig=r=>{const m=el('span','bdg');m.innerHTML=badge(r);return m};
function foundBox(){const r=foundReq(),ok=r.every(x=>x[1]),b=btn('Fundar',found,'s sun');b.id='fundar';b.disabled=!ok||busy;const n=r.filter(x=>x[1]).length,T=[['copa','Súper pro',r[0][1]?'Logrado':'Gana la Liga Nacional o un partido del Mundial'],['coin',money(FOUND.cash),r[1][1]?'Logrado':'Llevas '+money(S.cash)],['cam',short(FOUND.fans)+' fans',r[2][1]?'Logrado':'Llevas '+short(S.fans)]];
  return[el('h3','','Tu propio equipo'),el('div','metas',...T.map((t,i)=>meta(icon(t[0]),t[1],t[2],r[i][2],r[i][1])),meta(crest('Mi club',0xffca3a,'lobo'),'Mi club',ok?'Todo listo':n+' de 3 metas',n/3,ok,b))]}
function teams(){return[el('h3','','Que te fiche un equipo'),el('div','metas',...[0,1].map(t=>{const T=TIERS[t],k=S.lp>=T.min,b=k&&btn('Pedir prueba',()=>tryout(t),'s');if(b){b.id='prueba-'+t;b.disabled=!canTry(t)||busy||S.energy<15}return meta(insig(rank(T.min)),T.n,k?S.tried==S.week?'Otra vez la próxima semana':S.energy<15?'Necesitas 15 de energía':'Paga '+money(T.sal)+' por semana':'Llega a '+RANKS[rank(T.min)][0]+', faltan '+Math.ceil(T.min-S.lp).toLocaleString('es-MX')+' puntos',cl(S.lp/T.min,0,1),k,b)})),el('p','','La prueba es una partida real, una vez por semana. Con calificación de 6.8 o más te firman. A la Liga Nacional y a la Internacional se llega destacando.'),...foundBox()]}
function contract(){const C=S.C;return[el('div','me',crestMe(),el('div','',el('span','num',C.n),el('small','',TIERS[C.t].n),el('small','',money(C.sal)+' por semana'),el('small','','Calificación media: '+(C.rs.length?(C.rs.reduce((a,b)=>a+b)/C.rs.length).toFixed(1):'sin partidos')))),el('p','','Química del equipo: '+Math.round(club().syn)+' de 100. Jugar y convivir la suben; con más química juegan mejor los sábados.',bar(C.syn,'#3f8fd0')),(()=>{const b=btn('Mejorar la gaming house',()=>{if(busy)return;tab='tienda';subT='sede';refresh();$('body').scrollTop=0},'alt');b.id='ver-sede';return b})(),el('p','sep','Con '+RENEW+' o más te renuevan al final de la temporada. Si destacas, te buscan equipos mejores.'),el('h3','','Compañeros'),...C.mates.filter(p=>p.role!=S.me.role).map(p=>row(face(p.look,C.c),p.nick,[ROLES[p.role]+', '+(p.carta?'carta '+RAR[PRO[p.carta].r].n:p.age+' años')],el('span','num',''+Math.round(ovr(p))))),btn('Fichar con cartas',()=>irTienda('cartas'),'alt'),...foundBox()]}
function squad(){const K=S.K,n=[el('div','me',crestMe(),el('div','',el('span','num',K.n),el('small','',TIERS[K.t].n))),el('p','','Fuerza del equipo '+Math.round(clubPow())+', la liga promedia '+TIERS[K.t].str+'. Química '+Math.round(K.syn)+' de 100.',bar(K.syn,'#3f8fd0'))];K.ros.forEach((p,r)=>{if(!p){n.push(row(null,ROLES[r]+' vacante',['Sin titular pierdes mucha fuerza. Ficha a alguien.'],r==S.me.role?btn('Jugar yo',()=>{meIn();save();refresh()},'s'):''));return}
   const b=btn(p.me?'Retirarme':p.carta?'Quitar':'Liberar',async()=>{const k=await say(p.me?'¿Dejar la titularidad?':p.carta?'¿Quitar a '+p.nick+'?':'¿Liberar a '+p.nick+'?',p.me?'Diriges desde fuera. Puedes volver cuando quieras.':p.carta?'Su carta se queda contigo y vuelve quien estaba antes.':'Pagas '+money(p.sal*2)+' de liquidación.',['Sí, adelante','Cancelar']);if(k==0){releaseP(r);save();refresh()}},'s alt');
   n.push(row(face(p.look,K.c),p.nick+(p.me?' (tú)':''),[ROLES[r]+', '+(p.carta?'carta '+RAR[PRO[p.carta].r].n:p.age+' años')+(p.me?'':', '+money(p.sal)+' por semana'),'Mec '+Math.round(p.mec)+', vis '+Math.round(p.mac)+', com '+Math.round(p.com)+', tem '+Math.round(p.tem)+(p.me||p.carta?'':'. Contrato: '+p.ct+' semanas')],el('div','lado',el('span','num',''+Math.round(ovr(p))),b)))});
  return[...n,weekly()]}
async function reset(){if(busy)return;const k=await say('¿Empezar de nuevo?','Se borra la partida de '+S.nick+' para siempre'+(Cuenta.dentro?', aquí y en tu cuenta.':'.')+(col().com&&col().dia?' Tus diamantes comprados que no has gastado pasan a la nueva.':''),['Conservar mi partida','Borrar y empezar']);if(k!=1)return;try{const h=herencia();if(h.cob.length)localStorage.setItem('be-a-pro-compras',JSON.stringify(h))}catch{}S=null;try{localStorage.removeItem(KEY)}catch{}globalThis.Respaldo?.guardar('');if(cloud)cloud.delete().catch(()=>{});actors={};enMenu=1;start0()}

/* ================= Negociaciones ================= */
async function nego(p){if(busy)return;const f=x=>money(p.fee*x)+' y '+money(p.sal*x)+' por semana',fc=face(p.look,SHIRT[p.look.sh]);fc.style.width='96px';
  const cur=S.K.ros[p.role],k=await card([fc,el('h2','',p.nick),el('p','',p.name+', '+ROLES[p.role]+', nivel '+Math.round(ovr(p))+'.'+(p.no?' Ya rechazó una oferta: si vuelve a decir que no, se va.':'')+(cur?cur.me?' Ocupará tu lugar de titular.':' Reemplazará a '+cur.nick+'.':'')),statBars(p)],['Oferta justa: '+f(1),'Oferta baja: '+f(.8),'Oferta generosa: '+f(1.2),'Cancelar']);if(k==3)return;
  const r=bid(p,[1,0,2][k]);if(r=='si'){chime();confetti();save();refresh();await say('¡'+p.nick+' firma!','Contrato por 20 semanas. La química baja un poco mientras se adapta.')}else if(r=='dinero')await say('No alcanza','La cláusula cuesta más de lo que tienes.');else{chime(0);save();refresh();await say(r=='no'?p.nick+' lo piensa y dice que no':p.nick+' se levanta de la mesa',r=='no'?'Queda una oportunidad más.':'Ya no quiere negociar con el club.')}}
async function offers(o,t,x){const list=o.slice();return new Promise(r=>{paused=true;const end=v=>{$('veil').classList.remove('on');paused=false;r(v)};const drawO=()=>{$('card').replaceChildren(el('h2','',t),el('p','',x),...list.map(of=>{const h=btn('Pedir más',()=>{if(haggle(of)){chime();drawO()}else{chime(0);list.splice(list.indexOf(of),1);x=of.n+' retiró su oferta.';drawO()}},'alt');h.disabled=!!of.neg;return el('div','of',crest(of.n,of.c),el('p','',el('b','',of.n+(of.ren?' (renovar)':'')),el('small','',TIERS[of.t].n+', nivel '+Math.round(of.str)),el('small','',money(of.sal)+' por semana')),el('div','',btn('Firmar',()=>end(of)),h))}),btn(S.C?'Quedar libre':'Rechazar',()=>end(null),'alt'))};drawO();$('veil').classList.add('on')})}
async function found(){if(busy||!foundReq().every(r=>r[1]))return;let c=0x3fa7b5;const inp=el('input');inp.id='club';inp.maxLength=18;inp.placeholder='Nombre del club';inp.setAttribute('aria-label','Nombre del club');const sw=el('div','seg sw',...[0x3fa7b5,0xe0584f,0x5fae62,0xf2a03d,0x4a86d8,0xc05c9c].map((k,i)=>{const b=el('button');b.style.background=hex(k);b.setAttribute('aria-label','Color '+(i+1));b.setAttribute('aria-pressed',k==c);b.onclick=()=>{c=k;[...sw.children].forEach(x=>x.setAttribute('aria-pressed',x==b));pinta()};return b}));
  let ek='lobo';const es=el('div','seg escs'),pinta=()=>es.replaceChildren(...ESC.MIOS.map((q,i)=>{const b=el('button','',crest('',c,q));b.setAttribute('aria-label','Escudo '+(i+1));b.setAttribute('aria-pressed',q==ek);b.onclick=()=>{ek=q;pinta()};return b}));pinta();
  const k=await card([el('h2','','Funda tu equipo'),el('p','','Pagas '+money(FOUND.cash*.6)+' por la plaza en la Liga de Ascenso y una casa vieja con potencial. Después hay que fichar a todos.'),inp,es,sw],['Fundar y ser titular','Fundar y solo dirigir','Todavía no']);if(k==2)return;
  foundClub(inp.value.trim().slice(0,18)||S.nick+' Gaming',c,k==0);S.K.e=ek;vista=1;if(k==1)S.retired=1;tab='fich';actors={};save(1);refresh();confetti();chime();await say('Bienvenido a tu gaming house','La casa empieza solo con los cuartos: toca un letrero con candado para abrir cada sala. Llena la plantilla en Fichajes y firma marcas para pagar los sueldos. Cuatro semanas seguidas con deuda y pierdes el club.')}

/* ================= Día a día ================= */
const lock=b=>{busy=b;refresh()};
async function doIt(k){if(busy||blocked(k))return;const e=!!ACT[k].s,dir=/stream$/.test(k),h0=S.h;if(esDormir(k)&&S.h<19&&S.energy>=50&&await say('¿Dormir ya?','Todavía es temprano y te queda energía. Pasas directo a mañana.',['Dormir','Seguir despierto'])==1)return;tab='hoy';if(S.C||S.K)vista=1;if(!dir){horaObj=horaFin();horaR=/^(solo|scrim)$/.test(k)?.07:.6}lock(true);act=k;beep(480,.08,.05,'triangle');
  if(k=='solo'){doAct(k);hud();await wait(calm?0:250);const M=soloMatch();await playMatch(M);}
  else if(k=='scrim'){await wait(calm?0:300);await playMatch(practica())}
  else if(dir)await directo(e);
  else if(k=='gym'||k=='erun'){if(!await ejercicio(k)){lock(false);return}}
  else{if(k=='mac')mira=[U.sala[0]-.8,U.sala[1]];if(k=='eanal')mira=salaE()?[-1,2.8]:[3.2,-4.6];if(k=='econv')mira=[5,.5];if(k=='eaim')mira=[-6,3.6];if(mira&&at=='casa')zoomA=k=='eanal'&&!salaE()?1.25:2.6;await wait(calm?200:/^(eanal|econv|eaim)$/.test(k)?3200:k=='mac'?2300:/^(rest|kspon)$/.test(k)?1500:1000);const o=doAct(k);o.forEach((x,i)=>{pop(x[0],x[1],i)});chime(o.every(x=>x[1]));hud();await wait(900);if(mira){mira=null;zoomA=0;zoom=1;pan=[0,0]}if(k=='kspon'||k=='kscout'){tab=k=='kspon'?'marcas':'fich'}}
  await endBlock(dir?0:esDormir(k)?CIERRA:DUR)}
async function endBlock(dh=DUR){const e=rollEvent();if(e){const i=await say(e.t,e.x,e.o.map(o=>o[0]));await say(e.t,evDo(e,i))}
  horaR=5;const r=advance(dh);act=null;if(r=='bloque')horaObj=null;if(r!='bloque'){act='noche';hud();await wait(calm?0:900);$('dream').textContent=r=='finde'?'Fin de semana':DAYS[S.day]+', 10:00 am';horaObj=null;$('dream').classList.add('on');await wait(700);act=null;actors={};$('dream').classList.remove('on')}
  save();if(r=='finde')await weekend();lock(false);save()}
async function resume(){horaObj=null;if(enMenu)return;if(S.q.length||S.day>=5){busy=true;refresh();if(S.day>=5)await weekend();else await runQueue();lock(false);save()}}
async function weekend(){hud();let f;
  while(S.L&&S.L.done!==S.L.sw&&(f=fixture())){const plan=await prematch(f),M=teamMatch(plan);await playMatch(M);if(f.cup==null)S.L.done=S.L.sw;save();if(f.cup!=null&&S.L.cup==3){await winCup()}}
  const w=weekEnd();S.q=w.q;save(1);refresh();const sum=w.lines.reduce((s,l)=>s+l[1],0);
  await card([el('h2','','Semana '+S.week),el('div','big '+(sum<0?'bad':'good'),(sum>0?'+':'')+money(sum)),...w.lines.map(l=>el('div','row',el('div','',l[0]),el('span',l[1]<0?'bad':'good',(l[1]>0?'+':'')+money(l[1])))),el('p','','Tienes '+money(S.cash)+'.')],['Empezar la semana '+(S.week+1)]);
  await runQueue()}
async function winCup(){confetti();chime();await say(S.K?'Campeones del mundo':'Eres campeón del mundo',S.K?S.K.n+' levanta el Mundial. De una recámara con una computadora prestada a la cima. Tu historia está completa, pero la casa sigue abierta: ¿puedes defender el título?':'Levantas la copa con '+S.C.n+'. Falta lo más difícil: hacerlo con tu propio equipo.')}
async function runQueue(){while(S&&S.q.length){const c=S.q[0];
  if(c.k=='aviso')await say(c.t,c.x);
  if(c.k=='quiebra'){bankrupt();await say('El club quiebra','Cuatro semanas en deuda. Los jugadores se van, cierras la casa y vuelves a tu recámara. Todavía sabes jugar: empieza otra vez.')}
  if(c.k=='oferta'&&S.fase=='solo'){const o=await offers(c.o,'Un equipo te escribe','Te vieron en la clasificatoria y ofrecen contrato sin prueba.');if(o){sign(o);vista=1;refresh();await say('Firmas con '+o.n,'Te mudas a la gaming house con tu equipo y tu setup se va contigo. Las salas con candado se abren con ayuda del club. La temporada empieza este sábado.')}}
  if(c.k=='renueva'&&S.K&&S.K.ros[c.r]&&!S.K.ros[c.r].me){const p=S.K.ros[c.r],n=Math.round(Math.max(p.sal*1.1,wage(ovr(p)))/50)*50,i=await say('Termina el contrato de '+p.nick,'Nivel '+Math.round(ovr(p))+'. Pide '+money(n)+' por semana durante 20 semanas.',['Renovar','Dejarlo ir']);if(i==0){p.sal=n;p.ct=20}else S.K.ros[c.r]=null}
  if(c.k=='temporada'&&S.L){const L=S.L,champ=L.te[L.champ];if(S.K){const r=clubSeason();if(r.mv>0||r.pos==1)confetti();await say(r.mv>0?'¡Ascenso!':r.mv<0?'Descenso':'Fin de temporada','Terminas en el lugar '+r.pos+' de la '+TIERS[r.old].n+'. '+(r.mv>0?'Suben los sueldos, los rivales y las marcas.':r.mv<0?'Toca reconstruir.':'Campeón: '+champ.n+'.')+' Empieza la '+TIERS[r.t].n+'.')}
    else if(S.C){const{o,av}=seasonOffers(),n=S.C.n;if(!o.length){leaveTeam();await say('Nadie renueva','Calificación media de '+av.toFixed(1)+'. '+n+' no te ofrece contrato y vuelves a tu departamento.')}else{const x=await offers(o,'Fin de temporada','Campeón: '+champ.n+'. Tu calificación media fue '+av.toFixed(1)+'. Elige dónde sigue tu carrera.');if(x){sign(x);await say('Firmas con '+x.n,TIERS[x.t].n+'. La temporada empieza este sábado.')}else leaveTeam()}}}
  S.q.shift();actors={};refresh();save(1)}}
async function tryout(t){if(busy||!canTry(t))return;lock(true);act='solo';S.tried=S.week;S.energy=cl(S.energy-15,0,100);save();const M=tryMatch(t);await playMatch(M);if(M.ra>=6.8){const o=await offers([mkOffer(t)],'¡Pasaste la prueba!','Calificación '+M.ra+'. El entrenador quiere firmarte.');if(o){sign(o);vista=1;refresh();confetti();await say('Firmas con '+o.n,'Ya eres profesional. Dejas tu departamento y te mudas a la gaming house: cada quien tiene su cuarto y tu setup se va contigo. Las salas con candado se abren con ayuda del club.')}}else await say('No esta vez','Calificación '+M.ra+' y pedían 6.8. Entrena y vuelve la próxima semana.');
  await endBlock()}
async function prematch(f){const L=S.L,know=S.prep||(S.K&&S.K.staff.ana),mine=S.K?clubPow():equipoPow();
  const st=know?'Analizaste a '+f.op.n+': suelen jugar '+STRAT[f.op.st][0].toLowerCase()+'.':'No sabes cómo juegan. '+(S.K?'Una sesión táctica o un analista lo revela.':'Un análisis en la gaming house lo revela.');
  return card([el('h2','',f.t),el('p','',f.q&&salaJ()?'Los cinco se juntan en la sala de juego.':S.L.sw<=7?'En línea, cada quien desde su cuarto.':'En la arena, con público.'),el('div','vs',el('div','',crestMe(),el('span','num',''+Math.round(mine)),el('b','',S.K?S.K.n:S.C.n)),el('span','num','vs'),el('div','',crest(f.op.n,f.op.c),el('span','num',''+Math.round(f.op.s)),el('b','',f.op.n))),el('p','',st),el('h3','','Elige el plan')],STRAT.map(s=>{const e=el('span','',s[0],el('small','',s[1]));return e}))}

/* ================= Partida ================= */
let playing=null,speed=1;
function lineup(M){const t=(c)=>[0,1,2,3,4].map(()=>({look:{...randLook(),hs:1}})),B=t();let A;if(S.K)A=S.K.ros.map(p=>p&&{look:{...p.look,hs:1},me:p.me});else{A=t();if(S.C)S.C.mates.forEach(p=>A[p.role]={look:{...p.look,hs:1}});A[S.me.role]={look:{...S.me.look,hs:1},me:1}}return[A,B]}
function playMatch(M){return new Promise(res=>{const pr=M.mode=='practica',ofi=M.mode=='liga'||M.mode=='cup',big=M.mode=='prueba'||ofi&&(M.fx.cup?true:!M.fx.q&&(M.fx.cup!=null||S.L.sw>7));
  /* Temporada regular: cada quien en su cuarto. Cuartos de final: los cinco en la sala de juego. Después, la arena */
  const sala=pr||ofi&&!!M.fx.q,yoJ=!S.K||S.K.ros.includes(S.me);if(ofi&&M.cb==M.ca)M.cb=0x8a78d6;sinFoco();zoom=1;zoomA=0;pan=[0,0];gesto='juega';
  if(big){const fin=M.mode=='cup'?4:M.mode=='liga'&&S.L.sw==10?S.L.t+1:0;ARC=[M.ca,M.cb,fin,M.na,M.nb,S.K?S.K.e:undefined];arena=lineup(M);mood3d=null;setScene('arena',true)}
  else{setScene(homeScene());act=act||'solo';if(sala){vista=1;toma=salaJ()?'equipo':''}else if(yoJ||M.mode=='solo'){vista=0;toma='cam'}else{vista=1;toma=''}}
  document.body.classList.add('juego');
  $('tabs').replaceChildren();$('avisos').replaceChildren();document.body.classList.remove('bar1');$('dock').querySelector('.top')?.remove();const map=el('canvas');map.width=map.height=380;map.setAttribute('role','img');map.setAttribute('aria-label','Mapa de la partida');const feed=el('div');feed.id='feed';feed.setAttribute('aria-live','polite');
  const ks=el('span','num'),gb=el('b'),gb2=el('b'),tm=el('small'),ctl=el('div','ctl'),dec=el('div','dec');gb.style.background=hex(M.ca);gb2.style.cssText='flex:1;background:'+hex(M.cb);
  const sp=btn('Velocidad ×'+speed,()=>{speed=speed==1?2:speed==2?4:1;sp.textContent='Velocidad ×'+speed},'alt');ctl.append(sp);
  $('body').replaceChildren(el('div','score',el('span','',...(M.mode!='solo'?[crest(M.na,M.ca,S.K?S.K.e:undefined)]:[]),M.na),el('div','',ks),el('span','',M.nb,...(M.mode!='solo'?[crest(M.nb,M.cb)]:[]))),el('div','gold',gb,gb2),el('div','play',map,feed),dec,ctl);
  const O=big?null:capa(el('b','cla',ofi?M.fx.t:'Clasificatoria'),el('span','',pr||ofi?'Química '+Math.round((S.K||S.C).syn):rankName(S.lp)));let tb=3.5;
  /* Lo que dice y hace el personaje según la partida */
  const reac=e=>{if(!O)return;const m=['pelea','obj','fin','bien','mal'].includes(e.k);if(!m&&Math.random()<.55)return;if(e.s)O.haz('sufre',pick(['¡No puede ser!','Uy, casi','Respira...','¿De dónde salió?','Esa dolió']),m?1.8:1.2);else O.haz('celebra',pick(m?['¡Vamos!','¡Eso, equipo!','¡Qué jugada!','¡A la torre!']:['¡Buena!','¡Lo tengo!','Fácil','¡Sí!']),m?1.8:1.1)};
  /* Oportunidades: tocarlas a tiempo da una pequeña ventaja */
  const blanco=()=>{const b=el('button','blanco',pick(['¡Esquiva!','¡Ahora!','¡Dispara!','¡Cúbrete!'])),h=$('dock').getBoundingClientRect(),W=$('live').clientWidth,A=Math.min(ch,h.left>300?ch:h.top)-120;b.style.left=(Math.random()<.5?R(0,W*.06):W-122-R(0,W*.06))+'px';b.style.top=R(100,Math.max(110,A-20))+'px';b.onclick=()=>{if(ended||b.dataset.x)return;b.dataset.x=1;b.textContent='¡Bien!';b.classList.add('ok');M.g=cl(M.g+.35,-12,12);M.ra+=.04;beep(880,.09,.05,'triangle');O.haz('celebra','',.7);head();setTimeout(()=>b.remove(),350)};$('live').append(b);setTimeout(()=>b.dataset.x||b.remove(),calm?3200:2100)};
  const dots=[];for(let s=0;s<2;s++)for(let i=0;i<5;i++)dots.push({s,i,x:s?.94:.06,y:s?.06:.94,tx:.5,ty:.5,dead:0});const ping={x:.5,y:.5,t:9,c:0};
  const laneP=(l,u)=>{/* u 0..1 de base azul a roja */if(l==1)return[.1+u*.8,.9-u*.8];const a=u<.5?[l?u*1.8:0,l?0:u*1.8]:[l?.9:(u-.5)*1.8,l?(u-.5)*1.8:.9];return[.08+a[0]*.93,.92-a[1]*.93]};
  const LANE=[0,1,1,2,2];
  function place(e){for(const d of dots){const front=.5+cl(M.g,-9,9)*.03+(d.s?.05:-.05);let[x,y]=laneP(LANE[d.i],cl(front+R(-.05,.05),.08,.92));if(d.i==1){x=R(.25,.75);y=1-x+R(-.22,.22)}if(e&&/obj|pelea|fin|bien|mal/.test(e.k)&&Math.random()<.85||e&&e.k=='baja'&&Math.random()<.3){x=e.x+R(-.07,.07)+(d.s?.03:-.03);y=e.y+R(-.07,.07)}d.tx=cl(x,.04,.96);d.ty=cl(y,.04,.96);if(d.dead>0)d.dead--;}
   if(e&&/baja|pelea|obj|mal|bien/.test(e.k)){let n=e.k=='pelea'?3:1;for(const d of shuffle(dots))if(n&&d.s!=e.s&&!d.dead){d.dead=2;n--}}}
  function paint(dt){const c=map.getContext('2d'),W=380;c.fillStyle='#2f6b4c';c.fillRect(0,0,W,W);c.fillStyle='#3a7d59';for(let i=0;i<14;i++){c.beginPath();c.arc((i*97)%W,(i*61+40)%W,26+i%3*8,0,7);c.fill()}
   c.strokeStyle='#5aa9c9';c.lineWidth=26;c.beginPath();c.moveTo(60,60);c.quadraticCurveTo(W*.5,W*.44,W-60,W-60);c.stroke();c.strokeStyle='#e6cf9c';c.lineWidth=17;c.lineJoin='round';for(const l of[0,1,2]){c.beginPath();for(let u=0;u<=1.001;u+=.1){const p=laneP(l,u);u?c.lineTo(p[0]*W,p[1]*W):c.moveTo(p[0]*W,p[1]*W)}c.stroke()}
   for(const s of[0,1]){c.fillStyle=hex(s?M.cb:M.ca);for(let l=0;l<3;l++)for(let k=0;k<3;k++){if(k>=M.tw[s][l])continue;const u=[.13,.25,.37][k],p=laneP(l,s?1-u:u);c.fillRect(p[0]*W-7,p[1]*W-9,14,18);c.fillStyle='#fff8';c.fillRect(p[0]*W-7,p[1]*W-9,14,5);c.fillStyle=hex(s?M.cb:M.ca)}c.beginPath();c.arc(W*(s?.93:.07),W*(s?.07:.93),19,0,7);c.fill();c.lineWidth=4;c.strokeStyle='#fff';c.stroke()}
   ping.t+=dt;if(ping.t<1){c.strokeStyle=ping.c;c.lineWidth=5;c.globalAlpha=1-ping.t;c.beginPath();c.arc(ping.x*W,ping.y*W,12+ping.t*46,0,7);c.stroke();c.globalAlpha=1}
   for(const d of dots){const k=Math.min(1,dt*3*speed);d.x+=(d.tx-d.x)*k;d.y+=(d.ty-d.y)*k;c.globalAlpha=d.dead?.28:1;const me=!d.s&&d.i==S.me.role&&(!S.K||S.K.ros.includes(S.me));c.beginPath();c.arc(d.x*W,d.y*W,me?13:10,0,7);c.fillStyle=hex(d.s?M.cb:M.ca);c.fill();c.lineWidth=me?5:3;c.strokeStyle=me?'#ffc93c':'#fff';c.stroke();c.globalAlpha=1}}
  function head(){ks.textContent=M.k[0]+' : '+M.k[1];gb.style.width=cl(50+M.g*4,4,96)+'%'}
  function log(e){const d=el('div',e.s?'b':'g',M.t+'′ '+e.m);feed.prepend(d);while(feed.children.length>7)feed.lastChild.remove()}
  function ev(e){place(e);if(e){ping.x=e.x;ping.y=e.y;ping.t=0;ping.c=e.s?'#ff8a70':'#fff';log(e);reac(e);beep(e.s?230:560,.08,.03,'triangle')}head()}
  let acc=0,ended=false,tim=null;head();place();
  /* El momento clave es siempre la jugada de reflejos. La marca espera medio segundo para que nadie la toque sin querer */
  function ask(){document.querySelectorAll('.blanco').forEach(b=>b.remove());if(O)O.haz('juega',pick(['¡Ahora o nunca!','¡Concentrado!','¡Esta es la mía!']),99);const D=M.dec,b=el('button'),z=el('i'),m=el('b'),a=R(.2,.8-D.z);ctl.hidden=true;
   b.id='tim';b.setAttribute('aria-label','Toca cuando la marca blanca esté en la zona amarilla');z.style.cssText=`left:${a*100}%;width:${D.z*100}%`;b.append(z,m);
   const go=h=>{tim=null;dec.onpointerdown=null;dec.replaceChildren();ctl.hidden=false;ev(decide(M,2,h));chime(h)},hit=()=>{if(!tim||tim.stop||tim.t<0)return;const p=tim.p;tim.stop=1;const ok=p>=a-.012&&p<=a+D.z+.012;b.style.background=ok?'#1f7d55':'#b3341f';setTimeout(()=>go(ok),350)};
   dec.onpointerdown=e=>{e.preventDefault();hit()};b.onclick=hit;dec.replaceChildren(el('b','',D.s[0]),b,el('small','','Toca cuando llegue a lo amarillo. Nivel '+refN(M)+' de 10'));b.focus({preventScroll:true});beep(700,.08,.05,'triangle');const v=refV(M);tim={t:-.5*v,p:0,m,v,hit}}
  playing=dt=>{horaR=.055*speed;paint(dt);if(O)O.tick(dt);if(ended)return;if(O&&!M.dec&&speed<4&&(tb-=dt)<0){tb=R(3.2,5.5);blanco()}if(tim&&!tim.stop){tim.t+=dt*tim.v;const q=Math.max(0,tim.t)%2;tim.p=q>1?2-q:q;tim.m.style.left=tim.p*100+'%';if(tim.t>8*tim.v)tim.hit()}if(M.dec)return;acc+=dt*speed;if(acc>.85){acc=0;const e=stepMatch(M);if(M.dec)ask();else ev(e);if(M.over)setTimeout(end,900)}};
  async function end(){if(ended)return;ended=true;head();dec.replaceChildren();ctl.hidden=true;document.querySelectorAll('.blanco').forEach(b=>b.remove());if(O){O.haz(M.win?'celebra':'sufre',M.win?'¡Ganamos!':'La siguiente es nuestra',99);if(M.win){O.amor(8);confetti()}}const o=finishMatch(M);save();if(big){mood3d=M.win?0:1;if(M.win)confetti()}chime(M.win);await wait(calm?0:big?1700:1500);
   const kd=M.club?[]:[el('div','chips',el('span','','Calificación '+M.ra),el('span','',M.kda.join(' / ')))];
   const ad=M.dv!=null&&adFree('p')?adPts(M):0,pick=await card([el('h2','',M.win?'Victoria':'Derrota'),el('div','big '+(M.win?'good':'bad'),M.k[0]+' : '+M.k[1]),...kd,...o.map(x=>el('p',x[1]?'good':'bad',x[0])),M.dv!=null&&rankBox()].filter(Boolean),ad>0?['Continuar',M.win?'Ver anuncio: +'+ad+' puntos':'Ver anuncio y no perder puntos']:undefined);
   if(pick==1&&await watch('p',()=>{S.lp+=ad;S.best=Math.max(S.best,S.lp)}))await card([el('h2','','+'+ad+' puntos'),rankBox()]);
   playing=null;act=null;toma='';vista=S.C||S.K?1:0;gesto='juega';if(O)O.fin();document.body.classList.remove('juego');if(big){arena=null;mood3d=null;at=homeScene();sceneKey='';actors={}}refresh();res(M)}})}

/* ================= Directo: cámara web, chat y reacciones ================= */
const GENTE=['lunita_gg','panfilo77','sofi.mid','elprofe','maxcoffee','gato_ninja','tere_main','dondelag','ari.exe','kiwi23','nopalito','juanpi_tv'],TINTE=['#c2359b','#2d6fd1','#a8590a','#1b7f58','#7a4fd0','#c23b2a'];
const PIDEN=[['¡Hola desde Puebla!','saluda','¡Hola, %!'],['Es mi primera vez aquí','saluda','¡Qué gusto, %!'],['¿Qué mouse usas?','habla','Uno muy cómodo, %'],['¿Cómo mejoro mi puntería?','habla','Practica diario, %'],['¡Qué jugada!','celebra','¡Vamos!'],['¿Cuántas horas juegas?','habla','Las que aguante, %'],['¡Saluda a mi hermana!','saluda','¡Un saludo para ella!'],['¡Ya eres mi favorito!','celebra','¡Gracias, %!'],['¿Cuándo es tu próximo partido?','habla','Muy pronto, %']],SUELTO=['jajaja','GG','buenísimo','vamos con todo','qué nivel','yo también quiero esa silla','ese fue el bueno','otra, otra'];
/* Capa sobre la escena: etiquetas, globo de texto, gestos y corazones */
function capa(...et){const L=$('live'),dice=el('div','dice');let t=0,fin=0;L.replaceChildren(el('div','pils',...et),dice);L.hidden=false;
  const haz=(g,x,d=2.2)=>{gesto=g;fin=t+d;dice.textContent=x||'';dice.classList.toggle('on',!!x)};
  return{haz,tick:dt=>{t+=dt;if(gesto!='juega'&&t>fin)haz('juega','')},fin:()=>{L.hidden=true;L.replaceChildren()},
   amor:n=>{if(calm)return;for(let i=0;i<n;i++){const h=el('i','cor');h.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 21C5 15.500 2.500 12 2.500 8.300 2.500 5.300 4.700 3.500 7.200 3.500c2 0 3.700 1.100 4.800 3 1.100-1.900 2.800-3 4.800-3 2.500 0 4.700 1.800 4.700 4.800 0 3.700-2.500 7.200-9.500 12.700z" fill="'+pick(['#ff5f87','#ffb23e','#8f7bf0','#46c8bd'])+'"/></svg>';h.style.right=R(12,64)+'px';h.style.animationDelay=i*.13+'s';L.append(h);setTimeout(()=>h.remove(),2600)}}}}
/* Dura hasta que lo cortas o hasta la medianoche. El reloj corre al doble, los seguidores se suman a tu perfil al momento y se cobra al final */
const VIVO_H=.11;
function directo(eq){return new Promise(async res=>{sinFoco();zoom=1;pan=[0,0];gesto='juega';vista=eq?1:0;setScene(homeScene());toma=eq?'sala':'cam';document.body.classList.add('juego','vivo');$('avisos').replaceChildren();
  $('dock').querySelector('.top')?.remove();document.body.classList.remove('bar1');
  const ver=el('span','',''),rel=el('span','hv'),fan=el('span','fan',''),{haz,tick,amor,fin:quita}=capa(el('b','','En vivo'),ver,rel);$('live').querySelector('.pils').after(el('div','pils dos',fan));
  const chat=el('div');chat.id='chat';chat.setAttribute('aria-live','off');const ctl=el('div','ctl');
  let t=0,nx=.8,cola=null,fuera=false,base=9+Math.sqrt(S.fans)*2.2,vis=base*.6,sg=0,ult=0;const f0=S.fans,nm=()=>pick(GENTE);let mz=shuffle(PIDEN);
  const linea=(n,x,yo)=>{const b=el('b','',n);b.style.color=yo?'var(--red)':TINTE[(n.length*3+n.charCodeAt(0))%6];chat.append(el('div',yo==1?'yo':yo?'nuevo':'',b,' '+x));while(chat.children.length>12)chat.firstChild.remove();chat.scrollTop=chat.scrollHeight};
  const boton=(n,g,x)=>btn(n,()=>{if(fuera)return;haz(g,x);linea(S.nick,x,1);amor(g=='celebra'?6:3);vis+=base*.05;beep(g=='celebra'?700:560,.1,.04,'triangle')},'alt'),pinta=()=>{fan.textContent=miles(S.fans)+' seguidores';if(S.fans>f0)fan.append(el('em','','+'+miles(S.fans-f0)))};
  const corta=btn('Terminar y cobrar',()=>cierra());corta.id='cortar';ctl.append(boton('Saludar','saluda','¡Hola a todos!'),boton('Celebrar','celebra','¡Vamos!'));$('body').replaceChildren(chat,ctl,el('div','ctl',corta));pinta();horaObj=null;vivo(eq);
  /* Con el equipo: saludan de pie a la cámara y casi todo el tiempo juegan en su zona, los cinco sentados */
  const corte=x=>{if(toma==x)return;toma=x;actors={};if(calm)return;const c=el('i','corte');$('live').append(c);setTimeout(()=>c.remove(),420)};
  playing=dt=>{t+=dt;tick(dt);if(eq&&!fuera)corte(t<4.5||t%30>24?'sala':'equipo');vis+=(base*(1+Math.min(1.2,t/40)*.8)*(S.energy<5?.5:1)-vis)*dt*.5+R(-1,1)*dt*4;ver.textContent=short(Math.max(3,Math.round(vis)))+' viendo';if(fuera)return;
    const n=vivoTick(eq,dt*VIVO_H*(calm?3:1));horaV=S.h;rel.textContent=horaT(Math.floor(S.h*12+.01)/12);if(n){sg+=n;pinta()}if(t-ult>4&&sg){linea(nm(),sg>1?'y '+miles(sg-1)+' más te siguen':'te sigue',2);sg=0;ult=t}
    if(cola&&t>cola.t){const c=cola;cola=null;haz(c.g,c.x.replace('%',c.n),2.4);amor(c.g=='celebra'?5:2)}
    if(t>nx){if(!mz.length)mz=shuffle(PIDEN);if(!cola&&gesto=='juega'&&Math.random()<.62){const m=mz.pop(),n=nm();linea(n,m[0]);cola={t:t+1,g:m[1],x:m[2],n};haz('lee','',3)}else linea(nm(),pick(SUELTO));nx=t+R(.55,1.25)}
    if(S.h>=CIERRA-.02)cierra(1)};
  async function cierra(tarde){if(fuera)return;fuera=true;if(eq)corte('sala');ctl.hidden=true;corta.disabled=true;haz('saluda',tarde?'Ya es muy noche, ¡descansen!':'¡Gracias por venir!',9);amor(6);const r=vivoFin();hud();save(1);chime();await wait(calm?600:1500);
    const hs=Math.floor(r.h),ms=Math.round((r.h-hs)*60);await card([el('h2','','Fin del directo'),el('div','big good','+'+money(r.c)),el('div','chips',el('span','',(hs?hs+' h ':'')+ms+' min al aire'),el('span','','+'+miles(r.f)+' seguidores')),el('p','',(eq&&S.C?'El fondo del equipo recibe lo mismo. ':'')+'Ya tienes '+miles(S.fans)+' seguidores.')],['Cobrar']);
    playing=null;quita();toma='';gesto='juega';document.body.classList.remove('juego','vivo');refresh();res()}
  if(!eq)ctl.prepend(luz())})}

/* ================= Ejercicio: parque por la mañana, gimnasio por la tarde =================
   Cuatro obstáculos: se toca la pantalla para saltarlos y solo los limpios dan puntos. Resuelve false si te sales antes del primero: no cuesta nada */
const SALTO=.8,ALTO=.82,LIBRA=.4;
function ejercicio(k){return new Promise(res=>{const eq=k=='erun',par=S.h<13;let t0=2.6;Object.assign(ejer,{t:0,a:-.9,y:0,eq,obs:[1.75,1.6,1.45,0].map(g=>{const o={t:t0,r:0};t0+=g+R(0,.45);return o})});toma='';setScene(par?'parque':'gimnasio');zoom=1;document.body.classList.add('juego');document.body.classList.remove('bar1');$('avisos').replaceChildren();$('dock').querySelector('.top')?.remove();
  const pi=el('span','saltos',...ejer.obs.map(()=>el('i'))),{haz,tick,fin:quita}=capa(el('b','cla',par?'En el parque':'En el gym'),pi),ctl=el('div','ctl'),fin=ejer.obs[3].t+.9;let t=0,sal=-9,fuera=false;pi.setAttribute('role','status');
  const salta=()=>{if(fuera||t-sal<SALTO)return;sal=t;beep(430,.09,.05,'triangle');setTimeout(()=>beep(620,.09,.04,'triangle'),60)};
  const toca=e=>{if(!e.target.closest?.('#salirse'))salta()},mas=btn('¡Saltar!',salta),no=btn('Salir',()=>cierra(1),'alt');mas.id='saltar';no.id='salirse';addEventListener('pointerdown',toca);
  ctl.append(mas,no);$('body').replaceChildren(el('h2','',par?eq?'Corren los cinco':'Correr en el parque':eq?'Circuito con el equipo':'Circuito en el gym'),el('p','','Toca la pantalla para saltar los 4 obstáculos. Cada salto limpio da temple. Si te sales, no ganas nada.'),ctl);
  playing=dt=>{t+=dt;tick(dt);ejer.t=t;if(par)ejer.a+=dt*VPAR;const p=(t-sal)/SALTO;ejer.y=p<1?4*ALTO*p*(1-p):0;
    ejer.obs.forEach((o,i)=>{if(o.r||t<o.t)return;const bien=ejer.y>LIBRA;o.r=bien?1:-1;pi.children[i].className=bien?'si':'no';if(bien){beep(760+i*90,.12,.05,'triangle');haz('juega',pick(['¡Eso!','¡Limpio!','¡Qué salto!','¡Bien!']),1.1)}else{beep(170,.16,.06,'square');haz('juega',pick(['¡Auch!','¡Muy tarde!','Casi...']),1.1)}});
    if(t>fin)cierra()};
  async function cierra(sale){if(fuera)return;fuera=true;removeEventListener('pointerdown',toca);ctl.hidden=true;ejer.y=0;playing=null;const n=ejer.obs.filter(o=>o.r>0).length,gratis=sale&&!ejer.obs.some(o=>o.r);
    if(!gratis){haz('juega',sale?'Mejor me voy...':n==4?'¡Los cuatro!':n?n+' de 4 saltos':'Hoy no fue mi día',9);S.ritmo=sale?0:n/4;const o=doAct(k);delete S.ritmo;o.forEach((x,i)=>pop(x[0],x[1],i));if(!sale&&n){chime();if(n==4)confetti()}else beep(200,.2);await wait(calm?600:1700)}
    quita();gesto='juega';pan=[0,0];document.body.classList.remove('juego');at=homeScene();sceneKey='';actors={};if(gratis){horaObj=null;act=null}refresh();res(!gratis)}})}
const luz=()=>{const b=btn('Luces',()=>{color();beep(620,.06)},'alt');return b};

/* ================= Creador de personaje ================= */
function start0(){draft={look:{skin:1,hair:7,hc:1,gl:1,beard:0,hs:0,sh:1},role:2,nick:''};setScene('cuarto',true);refresh();$('body').scrollTop=0}
function creator(){const l=draft.look,step=(n,k,m,names)=>{const s=el('span'),up=()=>s.textContent=n+(names?': '+names[l[k]]:' '+(l[k]+1));const mv=d=>()=>{l[k]=(l[k]+d+m)%m;up();beep(500,.05,.03)};up();const a=el('button','','‹'),b=el('button','','›');a.onclick=mv(-1);b.onclick=mv(1);a.setAttribute('aria-label',n+' anterior');b.setAttribute('aria-label',n+' siguiente');return el('div','step',a,s,b)};
  const inp=el('input');inp.id='nick';inp.maxLength=12;inp.placeholder='Tu apodo de jugador';inp.setAttribute('aria-label','Tu apodo');inp.value=draft.nick;inp.oninput=()=>draft.nick=inp.value;
  const seg=el('div','seg',...ROLES.map((r,i)=>{const b=el('button','',r);b.setAttribute('aria-pressed',i==draft.role);b.onclick=()=>{draft.role=i;[...seg.children].forEach((x,j)=>x.setAttribute('aria-pressed',i==j))};return b}));
  $('dock').querySelector('.top')?.remove();$('tabs').replaceChildren();$('dock').prepend(cabeza('Crea a tu jugador',()=>{enMenu=1;refresh()}));$('body').replaceChildren(el('p','','Tienes 18 años, $1,200 y una computadora prestada. Llega a ser el mejor del mundo.'),inp,seg,el('div','grid',step('Pelo','hair',9,HAIRN),step('Color','hc',8),step('Piel','skin',5),step('Lentes','gl',3,['No','Redondos','Cuadrados']),step('Barba','beard',2,['No','Sí']),step('Sudadera','sh',6)),
   btn('Empezar mi carrera',async()=>{const d=draft;newGame(d.nick.trim(),d.role,d.look);S.q=[];try{const h=localStorage.getItem('be-a-pro-compras');if(h){hereda(JSON.parse(h));localStorage.removeItem('be-a-pro-compras')}}catch{}draft=null;actors={};tab='hoy';save(1);refresh();chime();await say('Despiertas a las 10:00 am','Tu energía llena alcanza para tres partidas y dormir recupera poco: combina jugar con entrenar y hacer directos. Puedes hacer directo a la hora que quieras: dura hasta que lo cortes y cobras al terminar. Toca tu cara para ver tu perfil y los equipos; arriba a la derecha está la tienda, con tus cartas y diamantes. Cada semana pagas $300: los directos dan dinero. En Oro puedes pedir tu primera prueba.',['A jugar'])}))}

/* ================= Tocar la casa ================= */
function color(){const h=hogar();h.hue=(h.hue+1)%HUES.length;setScene(homeScene());save()}
function globo(t,p,i=0){const[x,y]=proj(...p),e=el('div','pop dicho',t);e.style.left=cl(x,110,Math.max(120,cw-110))+'px';e.style.top=Math.max(70,y+i*25)+'px';$('labels').append(e);setTimeout(()=>e.remove(),2400)}
const CANAL=['Final del Mundial, repetición','Documental de ajolotes','Concurso de cocina','Lo mejor de la semana'];
function tocar(x,y){if(!S||enMenu||paused||!(at=='cuarto'||at=='casa'))return;const h=hogarV(),L=[],mete=(p,r,f)=>L.push([p,r,f]),a=actors.me;
  if(a)mete([a.x,1.1,a.z],46,()=>{if(toma){gesto='saluda';setTimeout(()=>gesto=='saluda'&&(gesto='juega'),1500)}globo(pick(['¡Hola!','¿Una partida?','Hoy subo de rango','Tengo hambre...']),[a.x,1.7,a.z]);beep(560,.08)});
  mete(SITIO.luces,60,()=>{color();globo(h.luces?'Nuevo color':'Tu primer panel de luz',SITIO.luces);beep(640,.08)});
  if(at=='casa'&&vista&&!toma&&!busy){for(const k of porAbrir())mete([OBRA[k][1],.4,OBRA[k][2]],56,()=>{beep(520,.06);abreObra(k)});if(pecE())mete([-3.3,1,5.75],48,()=>{casaT.comida=time;burst(-3.3,1.6,5.75,8);globo('¡Hora de comer!',[-3.3,1.6,5.75]);beep(900,.06)})}
  for(const[,k]of gente())mete([actors[k].x,1.1,actors[k].z],40,()=>{dice(k,pick(CHARLA));beep(600,.07)});
  if(!toma){if(h.tele)mete(SITIO.tele,52,()=>{casaT.canal++;globo(CANAL[casaT.canal%4],SITIO.tele);beep(300,.05,.04,'square')});
   if(NAVI&&SITIO.arbol)mete(SITIO.arbol,58,()=>{if(regaloOk())return abreN();burst(...SITIO.arbol,10);globo(pick(['¡Feliz Navidad!','Mañana hay otro regalo','Huele a pino']),[SITIO.arbol[0],2.2,SITIO.arbol[2]]);[659,659,659,659,659,659,659,784,523,587,659].forEach((f,i)=>setTimeout(()=>beep(f,.12,.04,'triangle'),[0,170,340,600,770,940,1200,1370,1540,1710,1800][i]))});
   if(h.pecera)mete(SITIO.pecera,48,()=>{casaT.comida=time;burst(SITIO.pecera[0],SITIO.pecera[1]+.3,SITIO.pecera[2],6);globo('¡Hora de comer!',SITIO.pecera);beep(900,.06)});
   if(h.asis)mete(SITIO.asis,38,()=>{const f=S.L&&fixture();globo(pick([f?'El sábado juegas contra '+f.op.n:'Este sábado no hay partido','Tienes '+Math.round(S.energy)+' de energía','Te siguen '+short(S.fans)+' personas']),SITIO.asis);chime()});
   for(const k of['gato','perro'])if(actors[k]&&h.masc&&(h.pet==k||h.masc>2)){const q=actors[k];mete([q.x,.3,q.z],44,()=>{casaT.salto=time;burst(q.x,.5,q.z,7);globo(k=='gato'?pick(['Miau','Prrr...']):pick(['¡Guau!','¡Guau, guau!']),[q.x,.8,q.z]);beep(k=='gato'?780:260,.12,.05,'triangle')})}
   if(h.deco>2)mete([U.maq[0],1.2,U.maq[1]],46,()=>{globo('Récord: '+(9000+S.week*37),[U.maq[0],1.5,U.maq[1]]);[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.07,.04,'square'),i*70))})}
  let m=null,d0=1e9;for(const o of L){const[u,v]=proj(...o[0]),d=Math.hypot(u-x,v-y);if(d<o[1]*Math.max(1,Math.min(1.8,zoom))&&d<d0){d0=d;m=o}}if(m)m[2]()}

/* ================= Cámara táctil ================= */
const pt=new Map();let gap=0;const setZoom=z=>zoom=cl(z,.65,at=='casa'?4:2.6);
let toque=null;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);toque=pt.size?null:[e.clientX,e.clientY];pt.set(e.pointerId,[e.clientX,e.clientY]);gap=0};
cv.onpointermove=e=>{const o=pt.get(e.pointerId);if(!o)return;if(toque&&Math.hypot(e.clientX-toque[0],e.clientY-toque[1])>9)toque=null;if(toma)return;pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size==2){const[a,b]=[...pt.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap){zoomA=0;setZoom(zoom*g/gap)};gap=g}else{if(conFoco){mira=null;zoomA=0}const a=unproj(o[0],o[1],0),b=unproj(e.clientX,e.clientY,0);const T=at=='casa'?13:6;pan[0]=cl(pan[0]+a[0]-b[0],-T,T);pan[1]=cl(pan[1]+a[2]-b[2],-T,T)}};
cv.onpointerup=cv.onpointercancel=e=>{if(toque&&e.type=='pointerup'&&pt.size==1)tocar(e.clientX,e.clientY);toque=null;pt.delete(e.pointerId);gap=0};
cv.addEventListener('wheel',e=>{e.preventDefault();zoomA=0;setZoom(zoom*Math.exp(-e.deltaY*.001))},{passive:false});

/* ================= Arranque ================= */
function boot(d){let raw=null;try{raw=localStorage.getItem(KEY)}catch{}const a=d&&d.v==1?read(d):null,b=raw?read(raw):null,o=a&&b?(a.t>=b.t?a:b):a||b;$('coin').replaceChildren(icon('coin'));{const g=el('button','gem');g.innerHTML=GEMA;const n=el('b');n.id='dia';g.append(n);g.setAttribute('aria-label',Cuenta.apple?'Diamantes y cartas':'Conseguir diamantes');g.id='bdia';g.onclick=()=>{if(busy||playing)return;beep(420,.05,.03);if(enTienda()&&subT==(Cuenta.apple?'cartas':'dia')){tab='hoy';refresh()}else irTienda('dia')};$('purse').after(g);document.body.append(el('h1','titulo','Be a Pro'))}
  if(o)load(o);else start0();camera();
  let last=performance.now(),sv=0;const loop=t=>{const dt=cl((t-last)/1000,0,.1);last=t;step3(dt);if(playing&&!paused)playing(dt);render();musica();if(S)reloj2();nombres(dt);raf=requestAnimationFrame(loop)};let raf=requestAnimationFrame(loop);link();
  window.__g={guardar:()=>save(1),llegaron:async n=>{while(busy||paused)await wait(400);hud();gracias(n)},get S(){return S},set S(v){S=v},stop:()=>cancelAnimationFrame(raf),frame:dt=>{step3(dt);if(playing&&!paused)playing(dt);render()},refresh,load,doIt,restaurar:j=>{const o=read(j);if(o&&!S)load(o)},jugar,setTab:t=>{if(enMenu)jugar();if(t=='cartas'||t=='dia')return irTienda(t);tab=t;refresh()},act:k=>act=k,playMatch,weekend,get busy(){return busy},pal:P}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)save(1);calla()});
window.claude?.hot?.snapshot(()=>{if(!S)return{};S.t=Date.now();return JSON.parse(JSON.stringify(S))});
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
