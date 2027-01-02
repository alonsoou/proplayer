// Copia el juego a www/ y le añade lo que solo necesita la app: tipografías locales, Capacitor y anuncios.
import{cpSync,rmSync,mkdirSync,readFileSync,writeFileSync,existsSync}from'node:fs';
const cfg=JSON.parse(readFileSync('app/config.json','utf8')),PRUEBA='ca-app-pub-3940256099942544';
// Con ANUNCIOS=prueba la app de iPhone pide anuncios de prueba: así se reparte en TestFlight sin arriesgar la cuenta de AdMob.
if(process.env.ANUNCIOS=='prueba'){cfg.ios.admobPremio=PRUEBA+'/1712485313';cfg.prueba=true}
rmSync('www',{recursive:true,force:true});mkdirSync('www/fuentes',{recursive:true});
cpSync('js','www/js',{recursive:true});cpSync('estilo.css','www/estilo.css');for(const f of['anuncios','compras'])cpSync(`app/${f}.js`,`www/js/${f}.js`);
cpSync('node_modules/@capacitor/core/dist/capacitor.js','www/js/capacitor.js');
cpSync('node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2','www/fuentes/lilita.woff2');
cpSync('node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2','www/fuentes/nunito.woff2');
writeFileSync('www/fuentes/fuentes.css','@font-face{font-family:"Lilita One";src:url(lilita.woff2) format("woff2")}\n@font-face{font-family:Nunito;font-weight:200 1000;src:url(nunito.woff2) format("woff2")}\n');
writeFileSync('www/js/config.js','globalThis.CONFIG_APP='+JSON.stringify(cfg)+';\n');
// El APK de prueba (debug) siempre lleva anuncios de prueba: tocar los reales propios puede costar la cuenta de AdMob.
// El .apk de la página no viene de Google Play, así que no puede vender: ahí se apagan las compras.
// prueba.js viaja aparte en cada variante de Android: en release va vacío y en iPhone no existe.
if(existsSync('android/app/src'))for(const[v,js]of[['release','/* anuncios reales */'],...['debug','descarga'].map(v=>[v,`CONFIG_APP.android.admobPremio='${PRUEBA}/5224354917';`+(v=='descarga'?'CONFIG_APP.sinCompras=true;':'')])]){
  const d=`android/app/src/${v}/assets/public/js`;mkdirSync(d,{recursive:true});writeFileSync(d+'/prueba.js',js+'\n')}
let h=readFileSync('be-a-pro/index.html','utf8').replace(/(src|href)="\.\.\/(js|estilo)/g,'$1="$2');
const cambia=(a,b)=>{if(!a.test(h))throw Error('No encuentro '+a+' en index.html');h=h.replace(a,b)};
cambia(/<link rel="icon".*\n/,'');cambia(/<meta name="claude:search".*\n/,'');cambia(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>/,'<link rel="stylesheet" href="fuentes/fuentes.css">');
cambia(/\?v=\d+/,'');h=h.replace(/\?v=\d+/g,'');
cambia(/<script src="js\/logica\.js">/,'<script src="js/capacitor.js"></script>\n<script src="js/config.js"></script>\n<script src="js/prueba.js"></script>\n<script src="js/logica.js">');
cambia(/<\/body>/,'<script src="js/anuncios.js"></script>\n<script src="js/compras.js"></script>\n</body>');
writeFileSync('www/index.html',h);
const pon=(f,re,id)=>{if(!existsSync(f))return;const s=readFileSync(f,'utf8');if(!re.test(s))throw Error('No encuentro el identificador de AdMob en '+f);writeFileSync(f,s.replace(re,'$1'+id))};
pon('android/app/src/main/res/values/strings.xml',/(<string name="admob_app_id">)[^<]*/,cfg.android.admobAppId);
pon('ios/App/App/Info.plist',/(<key>GADApplicationIdentifier<\/key>\s*<string>)[^<]*/,cfg.ios.admobAppId);
for(const p of['android','ios'])console.log(p+': anuncios '+(cfg[p].admobPremio.startsWith(PRUEBA)?'DE PRUEBA (no generan ingresos)':'reales'));
