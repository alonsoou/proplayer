"use strict";
/* ================= Datos ================= */
const ROLES=['Superior','Jungla','Central','Tirador','Apoyo'];
const STATS=['mec','mac','com','tem'],STATN={mec:'Mecánica',mac:'Visión de juego',com:'Comunicación',tem:'Temple'};
const RW=[[.38,.28,.14,.2],[.25,.42,.2,.13],[.45,.27,.1,.18],[.5,.2,.1,.2],[.2,.34,.32,.14]];
const RANKS=[['Hierro',0,0x8d8583],['Bronce',400,0xb9773f],['Plata',800,0xb8c4cc],['Oro',1200,0xf2b632],['Platino',1600,0x4fb9a8],['Diamante',2000,0x5b9df0],['Maestro',2400,0xb06be0],['Gran Maestro',2750,0xe2504f],['Retador',3100,0xffd95a]];
/* La fuerza media de cada liga define lo difícil que es sobrevivir en ella */
const TIERS=[
 {n:'Circuito Amateur',s:'Amateur',str:36,sal:900,prize:9e3,fans:25,min:1200},
 {n:'Liga de Ascenso',s:'Ascenso',str:51,sal:3500,prize:45e3,fans:160,min:2000},
 {n:'Liga Nacional',s:'Nacional',str:67,sal:12e3,prize:18e4,fans:900,min:2400},
 {n:'Liga Internacional',s:'Internacional',str:80,sal:38e3,prize:7e5,fans:4200,min:2750}];
const CUP={n:'Mundial',str:[86,90,94],prize:[2e5,6e5,3e6],fans:[8e3,2e4,8e4],r:['Cuartos de final','Semifinal','Gran final']};
const TN=['Ajolotes Atómicos','Los Respawn','Tecolotes GG','Nopal Gaming','Mapache Squad','Pan Dulce Esports','Club Mezquite','Jaguar Byte','Cometa Azul','Tuna Roja','Gatos Nocturnos','Quinto Sol','Caracol Turbo','Zona Cero','Lag Imperial','Pixel Norte','Cactus Crew','Rayo Vaquero','Bravos del WiFi','Luciérnagas'];
const TI=['Hanok Tigers','Nordlys','Neko Shogun','Berlin Kabel','São Fênix','Atlas Blanco','Thames Owls','Cascadia Fog','Andes Prime','Lotus Ascend','Volga Bears'];
const TC=[0xf0708a,0x3fa7b5,0xf2a03d,0x5fae62,0x8a78d6,0xe0584f,0x4a86d8,0xd9b23a,0xc05c9c,0x4d9b86,0x9a6a4a,0x6b7fa8];
const NICKS=['Zurdo','Krill','Taquito','Pixelia','Nocte','Bambú','Chispa','Moka','Vectr','Lince','Yuzu','Trébol','Fideo','Cosmo','Nébula','Tofu','Garza','Ruido','Búho','Mango','Kiwi','Ñoño','Brisa','Panda','Alebrije','Turbo','Grillo','Sopa','Límite','Eco','Tinta','Coyote','Pulga','Nube','Rombo','Cacao','Farol','Pingu','Zenit','Limón','Atole','Glitch','Tamal','Ratón','Vapor','Oso','Menta','Dado'];
const NAMES=['Diego','Sofía','Emilio','Renata','Iker','Valeria','Mateo','Ximena','Bruno','Camila','Leo','Regina','Santi','Abril','Gael','Lucía','Nico','Paula','Hugo','Inés','Tomás','Julia','Dante','Marisol'];
/* Marcas gaming inventadas: [nombre, qué hace, cuánto paga respecto a las demás]. Su logo está en escudos.js */
const SPN=[['Klikora','Mouse y teclados',1.25],['Serpix','Equipo gamer de alto nivel',1.3],['HiperClic','Audífonos',1],['Bucanero','Memorias y gabinetes',1],['Fierrox','Teclados mecánicos',1.05],['Trono Lab','Sillas gamer',1.1],['Ojo Lince','Laptops y monitores',1.15],['Michi Stream','Equipo para directos',.95],['Zumbido Volt','Bebidas',.9],['Pixel Turbo','Tarjetas de video',1.2]];
const SPT=[['Gana 4 partidos en 7 semanas','win',4],['Haz 5 directos con el equipo','cont',5],['Llega a las semifinales','semi',1]];

/* Los tres primeros niveles cuentan completos y los siguientes la mitad: son más lujo que ventaja */
const nv=l=>l<4?l:3+(l-3)*.5;
const GEAR={
 pc:{n:'Computadora',d:'Sube lo que aprendes al practicar',c:[2500,9000,32000,9e4,22e4],ef:'+10% práctica',ex:'+5% práctica'},
 mon:{n:'Monitor',d:'Reaccionas antes en las partidas',c:[1800,6500,21000,6e4,15e4],ef:'+1 en partida',ex:'+0.5 en partida'},
 per:{n:'Mouse y teclado',d:'Jugadas más limpias',c:[900,3800,14000,42e3],ef:'+1 en partida',ex:'+0.5 en partida'},
 silla:{n:'Silla',d:'Entrenar cansa menos',c:[1500,5200,16000],ef:'Todo cansa 6% menos'},
 cam:{n:'Cámara y luces',d:'Webcam y dos paneles de luz',c:[1100,4500,15000,5e4,13e4],ef:'+40% directos',ex:'+20% directos'},
 mic:{n:'Micrófono',d:'Que te escuchen bien',c:[600,2800,11000,36e3],ef:'+10% directos',ex:'+5% directos'},
 cama:{n:'Cama',d:'Duermes de verdad',c:[2000,7000,18000,5e4,12e4],ef:'+2 de energía por noche'}};
/* Tu casa: es del jugador, no del equipo, y lo acompaña toda la carrera */
const HOGAR={
 luces:{n:'Focos de colores',d:'Más paneles y luces gamer. Tócalos para cambiar el color',c:[700,4000,18000,4e4,9e4]},
 sala:{n:'Sala',d:'Sillón, tapete y mesa para descansar',c:[1200,7500,30000]},
 tele:{n:'Tele',d:'De una de segunda mano a un cine en casa',c:[900,6000,28000]},
 asis:{n:'Asistente de voz',d:'Pregúntale tocándolo. Al final llega un robot aspirador',c:[600,3500,12000]},
 pecera:{n:'Pecera',d:'Toca el vidrio para darles de comer',c:[800,5000,20000,45e3,1e5]},
 masc:{n:'Mascota',d:'Perro o gato. Al nivel 3 adoptas también al otro',c:[1000,3000,9000]},
 deco:{n:'Decoración',d:'Plantas, cuadros, guitarra y una maquinita',c:[500,3500,22000]}};
const CASAN=['Cuarto prestado','Depa sencillo','Depa gamer','Casa creativa','Casa de estrella','Casa de leyenda'];
const hogar=()=>S.hogar||(S.hogar={luces:0,sala:0,tele:0,asis:0,pecera:0,masc:0,deco:0,pet:'',hue:0});
const confort=()=>Object.keys(HOGAR).reduce((s,k)=>s+hogar()[k],0),casaNv=()=>Math.min(5,Math.floor(confort()/4));
/* Las mejoras de nivel 2 y 3 se abren al subir la casa, y así hasta el 5 */
const pideNv=l=>l;
/* En nivel 0 la sala está en obra: la casa empieza solo con los cuartos y lo demás se desbloquea */
const HOUSE={
 sala:{n:'Sala de estar',d:'Para convivir. Sube un poco la química cada semana',c:[15000,99000,470000]},
 pc:{n:'Sala de juego',d:'Todo el equipo aprende más rápido',c:[40000,250000,1100000,3200000]},
 tac:{n:'Sala táctica',d:'Mejores sesiones y planes contra rivales',c:[30000,180000,780000]},
 coc:{n:'Cocina',d:'Más energía cada fin de semana',c:[25000,140000,620000,2100000]},
 dor:{n:'Dormitorios',d:'Más energía cada noche',c:[35000,200000,830000,2600000]},
 gym:{n:'Gimnasio',d:'Entrena el temple cada semana',c:[28000,160000,680000,2200000]},
 est:{n:'Estudio',d:'El contenido rinde más',c:[30000,180000,780000]},
 mer:{n:'Tienda del club',d:'Tus seguidores compran playeras',c:[40000,230000,990000]},
 patio:{n:'Patio',d:'Del lodo a la alberca. Sube la química cada semana',c:[20000,130000,620000]},
 pec:{n:'Pecera',d:'Del acuario chico a una pared entera de peces. Sube un poco la química cada semana',c:[12000,110000,570000]}};
/* La sede del equipo que te fichó: la paga sobre todo el fondo del equipo y se queda con él si te vas */
const SEDE={
 jue:{n:'Estaciones de juego',d:'Computadoras, sillas y escritorios para los cinco',ef:'+15% al practicar en equipo',c:[800,2600,7000,16000]},
 sala:{n:'Sala',d:'Sillones para juntarse',ef:'+1 de química al cenar juntos',c:[600,2000,5500]},
 tele:{n:'Tele',d:'Para ver repeticiones todos juntos',ef:'+15% al analizar',c:[700,2300,6000]},
 coc:{n:'Cocina',d:'Comida de verdad en lugar de papitas',ef:'Las actividades de equipo cansan 10% menos',c:[500,1800,5000,12000]},
 luz:{n:'Luces y mural',d:'Que se note de quién es la casa',ef:'+20% de seguidores en directos del equipo',c:[500,1700,4800]},
 patio:{n:'Patio',d:'Hoy es lodo y basura. Primero se limpia, luego llega el billar y al final la alberca',ef:'+1 de química cada semana',c:[400,2000,6500]},
 gym:{n:'Gimnasio',d:'Para entrenar sin salir de casa',ef:'+10% al ejercitarse juntos',c:[600,2200,6000,14000]},
 pec:{n:'Pecera',d:'Del acuario chico a una pared entera de peces',ef:'+1 de química cada dos semanas',c:[400,2200,7500]}};
const sedeK=t=>[1,2.5,6,14][t],sedeBase=t=>({jue:t,sala:[0,1,1,2][t],tele:[0,0,1,2][t],coc:[0,1,1,2][t],luz:[0,0,1,2][t],patio:[0,0,1,2][t],gym:[0,0,1,1][t],pec:[0,0,0,1][t]});
/* Partidas guardadas antes de que existiera la sede: se completa lo que falte */
const club=()=>{const C=S.C;if(!C.sede){C.sede=sedeBase(C.t);C.fon=Math.round(900*sedeK(C.t))}C.syn??=40;C.sede.patio??=0;C.sede.gym??=0;C.sede.pec??=0;if(!C.sp){C.sp=[];C.spo=[];C.spo=[genSponsor(C,'Klikora'),genSponsor(C,'Serpix')]}return C};
/* El equipo que firma con las marcas: tu club o el que te fichó */
const conMarcas=()=>S.K||club();
const sedeC=k=>{const C=club(),c=SEDE[k].c[C.sede[k]];return c==null?null:Math.round(c*sedeK(C.t)/50)*50};
const sedePone=k=>Math.max(0,sedeC(k)-Math.floor(club().fon));
function sedeSube(k){const C=club(),c=sedeC(k);if(c==null)return 0;const p=sedePone(k);if(S.cash<p)return 0;C.fon-=c-p;if(p){S.cash-=p;note('Gaming house',-p)}C.sede[k]++;C.syn=cl(C.syn+2,0,100);return 1}
const fondoSem=()=>Math.round(450*sedeK(S.C.t));
const STAFF={
 coach:{n:'Entrenador',d:'Más fuerza en cada partido',c:[2500,8000,22000]},
 ana:{n:'Analista',d:'Revela el estilo de cada rival',c:[1800,6000,15000]},
 psi:{n:'Psicólogo',d:'Sube la química cada semana',c:[1600,5000,13000]}};
const STRAT=[['Agresivo','Gana al Paciente'],['Control','Gana al Agresivo'],['Paciente','Gana al Control']];
const beats=(a,b)=>(a==0&&b==2)||(a==1&&b==0)||(a==2&&b==1);

/* ================= Utilidades ================= */
const R=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),pick=a=>a[Math.floor(R(a.length))],cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lgs=x=>1/(1+Math.exp(-x));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=RI(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const money=n=>{const s=n<0?'−$':'$';n=Math.abs(Math.round(n));return s+(n<1e5?n.toLocaleString('es-MX'):n<999500?Math.round(n/1e3)+' mil':(Math.floor((n+500)/1e4)/100)+' M')};
const short=n=>{n=Math.floor(n);return n<1000?''+n:n<1e6?(n<1e4?Math.floor(n/100)/10:Math.floor(n/1e3))+' mil':(Math.floor(n/1e4)/100)+' M'};
const ovr=p=>STATS.reduce((s,k,i)=>s+p[k]*RW[p.role][i],0);
const rank=lp=>{let r=0;for(let i=0;i<RANKS.length;i++)if(lp>=RANKS[i][1])r=i;return r};
const rankName=lp=>{const r=rank(lp),b=RANKS[r],n=RANKS[r+1];if(r>5||!n)return b[0];return b[0]+' '+['IV','III','II','I'][Math.min(3,Math.floor((lp-b[1])/100))]};
const oppAt=lp=>14+lp*.0222;
const randLook=()=>({skin:RI(0,4),hair:RI(0,8),hc:RI(0,7),gl:Math.random()<.5?RI(1,2):0,beard:Math.random()<.18?1:0,hs:0,sh:RI(0,5)});
let used=0;
function genPlayer(role,o,age){const s=R(-7,7),p={role,age:age||RI(17,25),nick:NICKS[(used++*7+RI(0,3))%NICKS.length],name:pick(NAMES),look:randLook()};
  STATS.forEach(k=>p[k]=cl(o+R(-9,9),5,97));const f=o-ovr(p);STATS.forEach(k=>p[k]=cl(p[k]+f,5,98));p.pot=cl(Math.round(o+R(2,26)*(p.age<21?1:p.age<24?.6:.25)),o,98);return p}

/* ================= Estado ================= */
let S=null;
/* El día va de 10 am a medianoche: caben siete partidas de dos horas. PACE compensa lo que se aprende en cada una */
const ABRE=10,CIERRA=24,DUR=2,PACE=.3;
const hora=()=>S.day>=5?17:S.h,horaFin=()=>S.day>=5?17:Math.min(CIERRA,S.h+DUR);
const horaT=h=>{h=Math.round(h*60)/60;const m=Math.round(h%1*60),q=Math.floor(h)%24;return(q%12||12)+':'+String(m).padStart(2,'0')+(q<12?' am':' pm')};
/* Dificultad de las partidas: v = ventaja, z = zona de reflejos, p = éxito de decisiones, s = velocidad de la marca */
const DIF=[{n:'Tranquila',v:11,z:1.9,p:.16,s:.6},{n:'Normal',v:5,z:1.5,p:.09,s:.75},{n:'Leyenda',v:0,z:1,p:0,s:1}],dif=()=>DIF[S.dif??1];
function newGame(nick,role,look){used=RI(0,40);S={v:1,nick:nick||'Novato',cash:1200,week:0,day:0,h:ABRE,energy:100,lp:120,fans:12,fase:'solo',
  me:{role,nick:nick||'Novato',name:'Tú',age:18,look,mec:13,mac:10,com:9,tem:10,pot:99,me:1},gear:{pc:0,mon:0,per:0,silla:0,cam:0,mic:0,cama:0},debt:0,C:null,L:null,K:null,prep:0,tried:-1,troph:[],best:0,wl:[0,0],streak:0,superpro:0,last:[],snd:1,t:Date.now(),logw:{},won:0};return S}
const note=(k,v)=>{S.logw[k]=(S.logw[k]||0)+v};
const gain=(k,b)=>{const m=S.me,old=m[k],age=k=='mec'?(m.age>=27?.4:m.age>=25?.7:1):1;m[k]=cl(old+b*PACE*.56*Math.pow(1-old/106,1.9)*age*(S.energy<8?.45:1),1,99);return m[k]-old};
const form=()=>.88+.12*Math.min(1,S.energy/30);
const gearPow=()=>nv(S.gear.mon)+nv(S.gear.per)+nv(S.gear.pc)*.4;
const myPow=()=>ovr(S.me)*form()+gearPow();
const teamPlayers=()=>S.K?S.K.ros.filter(Boolean):S.C?[...S.C.mates.filter(p=>p.role!=S.me.role),S.me]:[S.me];
const clubPow=()=>{const K=S.K,f=form();let t=0;for(const p of K.ros)t+=p?ovr(p)*f+(p.me?gearPow()*.6:0):18;return t/5+nv(K.house.pc)+(K.syn-50)*.07+K.staff.coach*1.3};

/* ================= Acciones del día ================= */
/* La energía es la batería de tu jugador: llena alcanza para tres partidas. Dormir solo repone un poco; para llenarla hay que ver un anuncio o gastar diamantes.
   `e` es lo que gasta cada actividad, y jugar es lo que más cansa. La silla y la cocina del equipo la bajan */
const NOCHE=10,OFICIAL=20,E_DIA=40,AD_E=50,ADENE=6;
const tired=(c,k)=>Math.max(2,Math.round(c*(1-S.gear.silla*.06)*(S.C&&k&&ACT[k].s?1-nv(club().sede.coc)*.1:1)));
/* Un solo menú de seis actividades. Sin equipo las haces tú; con equipo las hacen los cinco (s) y también cuentan para ti */
const ACT={
 solo:{c:'Jugar',n:'Jugar clasificatoria',e:30,i:'mando',d:'Sube de rango'},
 mec:{c:'Apuntar',n:'Practicar puntería',e:12,i:'mouse',d:'Mecánica y temple'},
 gym:{c:'Gym',n:'Hacer ejercicio',e:14,i:'pesa',d:'Temple y duermes mejor. Por la mañana corres en el parque'},
 stream:{c:'Directo',n:'Hacer directo',e:10,i:'cam',d:'Seguidores y dinero'},
 mac:{c:'Videos',n:'Ver repeticiones',e:6,i:'tele',d:'Visión y comunicación'},
 rest:{c:'Dormir',n:'Dormir hasta mañana',e:0,i:'cama',d:'Pasa al siguiente día y recupera un poco de energía'},
 scrim:{c:'Jugar',n:'Jugar clasificatoria con tu equipo',e:30,i:'mando',d:'Sube tu rango y la química',s:1},
 eaim:{c:'Apuntar',n:'Puntería con tu equipo',e:12,i:'mouse',d:'Mecánica de todos',s:1},
 erun:{c:'Gym',n:'Ejercicio con tu equipo',e:14,i:'pesa',d:'Temple y química. Por la mañana corren en el parque',s:1},
 estream:{c:'Directo',n:'Directo con todo el equipo',e:10,i:'cam',d:'Más seguidores que tú solo',s:1},
 eanal:{c:'Videos',n:'Ver repeticiones con tu equipo',e:6,i:'tele',d:'Visión y plan del rival',s:1},
 econv:{c:'Dormir',n:'Cenar juntos y dormir hasta mañana',e:0,i:'cama',d:'Química, y pasa al siguiente día',s:1},
 /* Del dueño del club: se hacen desde Marcas y Fichajes */
 kspon:{c:'Marcas',n:'Reunirse con marcas',e:6,i:'maletin',d:'Ofertas de patrocinio',k:1},
 kscout:{c:'Ojeo',n:'Salir de ojeo',e:8,i:'lupa',d:'Nuevos fichajes',k:1}};
const actList=()=>Object.keys(ACT).filter(k=>!ACT[k].k&&!!ACT[k].s==!!(S.C||S.K));
const esDormir=k=>k=='rest'||k=='econv';
/* Lo que falta para poder hacer algo: [motivo, etiqueta corta] */
const cerrado=k=>{
  if(k=='mac'&&!(hogar().tele&&hogar().sala))return['Necesitas tele y sala en tu casa','Tele y sala'];
  return null};
const blocked=k=>{const c=cerrado(k);return c?c[0]:ACT[k].e>0&&S.energy<tired(ACT[k].e,k)?'Tu jugador está agotado':''};
/* Llenar la batería: 'dia' con diamantes, 'ad' con un anuncio */
const adEner=()=>{const a=S.adE||['',0];return a[0]==diaR()?Math.max(0,ADENE-a[1]):ADENE};
function recarga(k){if(S.energy>=100)return 0;if(k=='dia'){const c=col();if(c.dia<E_DIA)return 0;c.dia-=E_DIA;S.energy=100}else{const q=adEner();if(!q)return 0;S.adE=[diaR(),ADENE-q+1];S.energy=cl(S.energy+AD_E,0,100)}return 1}
function doAct(k){const out=[],g=1+nv(S.gear.pc)*.1,add=(s,v)=>{const d=gain(s,v);if(d>=.05)out.push(['+'+d.toFixed(1)+' '+STATN[s],1])},a=ACT[k];
  if(k!='solo'){S.last=[...S.last,k].slice(-2)}
  const cost=a.e>0?tired(a.e,k):a.e;
  S.energy=cl(S.energy-cost,0,100);
  if(k=='mec'){add('mec',2.3*g);add('tem',.9)}
  if(k=='mac'){add('mac',2.4*(1+hogar().tele*.1));add('com',.8)}
  /* ritmo: parte de los saltos que salieron. Sin saltos o si te sales, no hay puntos */
  if(k=='gym'){const r=S.ritmo??.75;if(r){add('tem',2.8*r);S.fit=1;out.push(['Hoy duermes mejor',1])}else out.push(['Sin puntos esta vez',0])}
  if(a.s)equipoAct(k,out,add);
  if(a.k)clubAct(k,out);
  return out}
/* Actividades con los cinco, en el equipo que te fichó o en tu club */
function equipoAct(k,out,add){if(S.K)return equipoK(k,out);const C=club(),D=C.sede,q=v=>{C.syn=cl(C.syn+v,0,100);out.push(['+'+v+' química',1])},m=v=>{for(const p of C.mates)if(p.role!=S.me.role)for(const s of STATS)p[s]=cl(p[s]+v*Math.max(0,1-ovr(p)/(p.pot+3)),1,99)};
  if(k=='scrim'){const j=1+D.jue*.15;add('com',1.8*j);add('mac',1.4*j);m(1.6*j);q(4)}
  if(k=='eanal'){add('mac',2.6*(1+D.tele*.15));add('com',1);m(1);S.prep=1;q(1);out.push(['Plan del rival listo',1])}
  if(k=='eaim'){add('mec',2.3*(1+nv(S.gear.pc)*.1));add('tem',.6);m(1);q(1)}
  if(k=='erun'){add('tem',1.8*(1+(S.ritmo||0)*.4)*(1+nv(D.gym)*.1));S.fit=1;q(3)}
  if(k=='econv'){add('com',.6);q(3+D.sala)}}
/* ================= Directo =================
   Dura lo que quieras: el reloj avanza, los seguidores entran a tu perfil en ese momento y se cobra al terminar */
const vivo=eq=>S.vivo||(S.vivo={eq:eq?1:0,h:0,f:0,c:0,r:0});
function vivoTick(eq,dh){const V=vivo(eq),q=Math.sqrt(S.fans),can=S.energy<5?.5:1;let f,c;dh=Math.min(dh,CIERRA-S.h);if(dh<=0)return 0;const ms=(1+nv(S.gear.cam)*.4+nv(S.gear.mic)*.1)*(1+confort()*.015),fs=(7+q*1.8)*ms*(1+rank(S.lp)*.12),cs=(230+q*13)*ms;
  if(eq&&S.K){const m=(1+S.K.house.est*.5)*.6;f=(36+q*2.6)*m;c=(360+q*13)*m}
  else if(eq){const C=club(),x=1+C.sede.luz*.2;f=(18+q*2+TIERS[C.t].fans*.12)*x;c=(150+q*8)*x}
  else{f=fs;c=cs}
  /* Con el equipo nunca ganas menos que tú solo */
  if(eq){f=Math.max(f,fs);c=Math.max(c,cs)}
  V.r+=f*DIRF*can*dh*R(.6,1.4);const n=Math.floor(V.r);V.r-=n;V.f+=n;S.fans+=n;V.c+=c*DIRC*can*dh*R(.8,1.2);V.h+=dh;S.h+=dh;S.energy=Math.max(0,S.energy-tired(ACT[eq?'estream':'stream'].e,eq?'estream':'stream')/DUR*dh);return n}
const DIRF=.42,DIRC=.42;
function vivoFin(){const V=S.vivo;if(!V)return null;S.vivo=null;const c=Math.round(V.c);S.cash+=c;note('Directos',c);gain('com',.9*Math.min(3,V.h/DUR));if(V.eq&&S.C){const C=club();C.fon+=c;C.syn=cl(C.syn+Math.min(6,V.h),0,100)}if(V.eq&&V.h>=1){avanzaM('cont');if(S.K){S.K.cont=(S.K.cont||0)+1;S.K.syn=cl(S.K.syn+1,0,100)}}return{h:V.h,f:V.f,c,eq:V.eq}}
const trainAll=(k,b)=>{for(const p of S.K.ros)if(p){const lim=p.me?104:p.pot+4,c=p.me?1:1.15;p[k]=cl(p[k]+b*PACE*.6*c*Math.pow(Math.max(0,1-p[k]/lim),1.35)*(S.energy<8?.45:1),1,99)}};
function equipoK(k,out){const K=S.K,h=1+nv(K.house.pc)*.15;
  if(k=='scrim'){trainAll('mec',1.5*h);trainAll('com',1.1*h);trainAll('mac',.5*h);K.syn=cl(K.syn+3,0,100);out.push(['+3 química',1],['El equipo mejora',1])}
  if(k=='eaim'){trainAll('mec',1.7*h);trainAll('tem',.5);K.syn=cl(K.syn+1,0,100);out.push(['La puntería de todos mejora',1])}
  if(k=='erun'){const r=S.ritmo??.75;if(r){trainAll('tem',1.6*r*(1.4+nv(K.house.gym)*.15));S.fit=1;K.syn=cl(K.syn+3,0,100);out.push(['+3 química',1])}else out.push(['Sin puntos esta vez',0])}
  if(k=='eanal'){trainAll('mac',1.5*(1+K.house.tac*.25));trainAll('tem',.6);K.syn=cl(K.syn+1.5,0,100);S.prep=1;out.push(['Plan del rival listo',1])}
  if(k=='econv'){K.syn=cl(K.syn+4,0,100);out.push(['+4 química',1])}}
function clubAct(k,out){const K=conMarcas();
  if(k=='kspon'){K.spo=[];K.spo=[genSponsor()];K.spo.push(genSponsor());out.push(['2 propuestas nuevas',1])}
  if(k=='kscout'){K.mk=genMarket(1);out.push(['Fichajes nuevos',1])}}
/* Pasan h horas. Devuelve 'bloque','noche' o 'finde' */
function advance(h=DUR){S.h=Math.min(CIERRA,S.h+h);if(S.h<CIERRA-.4)return'bloque';S.h=ABRE;S.day++;S.energy=cl(S.energy+NOCHE+(S.fit?2:0)+(S.K?S.K.house.dor*2:S.gear.cama*2)+Math.floor(confort()/15),0,100);S.fit=0;return S.day>=5?'finde':'noche'}

/* ================= Ligas ================= */
function newLeague(t,mine){const T=TIERS[t],names=shuffle(t==3?TI:TN).filter(n=>n!=mine.n),cols=shuffle(TC),n=7;
  const te=names.slice(0,n).map((n,i)=>({n,c:cols[i],s:T.str+(-6+i*2)+R(-1.5,1.5),st:RI(0,2),w:0,l:0}));te.push({n:mine.n,c:mine.c,s:mine.s||T.str,st:0,w:0,l:0,me:1});
  return{v:2,t,sw:1,te,po:null,fin:null,champ:-1,cup:-1,ps:[]}}
const meI=L=>L.te.findIndex(t=>t.me);
const pairs=w=>{const a=[0,1,2,3,4,5,6,7],r=a.slice(1);for(let i=0;i<w-1;i++)r.unshift(r.pop());const q=[0,...r];return[0,1,2,3].map(i=>[q[i],q[7-i]])};
const table=L=>L.te.map((t,i)=>i).sort((a,b)=>L.te[b].w-L.te[a].w||L.te[b].s-L.te[a].s);
function weekPairs(L){if(L.sw<=7)return pairs(L.sw);const p=L.po,f=L.sf;if(L.sw==8)return[[p[0],p[7]],[p[3],p[4]],[p[1],p[6]],[p[2],p[5]]];if(L.sw==9)return[[f[0],f[1]],[f[2],f[3]]];if(L.sw==10)return[L.fin];return[]}
function fixture(){const L=S.L;if(!L)return null;const m=meI(L);
  if(L.sw==11){if(L.t==3&&L.fin&&L.fin.includes(m)&&L.cup<3&&!L.cupOut){const r=Math.max(0,L.cup);if(!L.cupT)L.cupT=shuffle(TI).filter(n=>!L.te.some(t=>t.n==n)).concat(['Dragones de Jade','Aurora Nine','Kraken Royal']).slice(0,3).map((n,i)=>({n,c:TC[(i*5+2)%12],s:CUP.str[i]+(S.K?3:0),st:RI(0,2)}));return{op:L.cupT[r],cup:r,q:r==0,t:'Mundial: '+CUP.r[r]}}return null}
  const p=weekPairs(L).find(p=>p.includes(m));if(!p)return null;const o=p[0]==m?p[1]:p[0];return{op:L.te[o],oi:o,q:L.sw==8,t:L.sw<=7?'Jornada '+L.sw:L.sw==8?'Cuartos de final':L.sw==9?'Semifinal':'Gran final'}}
const starter=()=>S.K||S.C;
/* Cierra la jornada: win = resultado propio, null si no hubo partido */
function closeRound(win){const L=S.L;if(!L||L.sw>10)return;const m=meI(L),res=[];
  for(const[a,b]of weekPairs(L)){let w;if(win!=null&&(a==m||b==m))w=(a==m)==win?a:b;else w=Math.random()<lgs((L.te[a].s-L.te[b].s)/9)?a:b;const l=w==a?b:a;L.te[w].w++;L.te[l].l++;res.push(w)}
  if(L.sw==7)L.po=table(L);if(L.sw==8)L.sf=res;if(L.sw==9)L.fin=res;if(L.sw==10)L.champ=res[0]}

/* ================= Simulación de partida ================= */
const SIT=[
 [[ 'Tu carril está empujado y falta visión',['Poner visión y esperar','mac',.13,.8],['Buscar el duelo','mec',-.06,1.9]],
  ['El jungla enemigo desapareció del mapa',['Avisar y retroceder','com',.14,.7],['Seguir farmeando','tem',-.07,1.8]],
  ['Tu rival gastó su habilidad clave',['Castigar con cuidado','mac',.08,1],['Ir con todo','mec',-.05,2]]],
 [['El Guardián aparece en 20 segundos',['Organizar la entrada','com',.08,1.2],['Robarlo en solitario','mec',-.14,2.6]],
  ['Tu equipo discute en el chat de voz',['Calmar a todos','com',.1,1],['Ignorarlos y dividir','tem',-.06,1.9]],
  ['Hay una torre sola al otro lado',['Cambiar por visión','mac',.12,.9],['Tirarla contra el tiempo','mac',-.08,2.1]]],
 [['Quedan tres contra tres en su base',['Reagrupar y volver','mac',.09,1.3],['Terminar ahora','tem',-.1,2.9]],
  ['El Titán está libre, nadie sabe dónde están',['Hacer guardia','mac',.1,1.2],['Pedir el Titán','com',-.08,2.6]],
  ['Su tirador quedó fuera de posición',['Marcarlo al equipo','com',.07,1.4],['Entrar por el flanco','mec',-.1,2.7]]]];
const KSIT=[
 [['El rival juega muy adelantado',['Pedir calma','tem',.12,.8],['Mandar emboscada','mac',-.05,1.9]]],
 [['Se acerca el Guardián',['Tomar la zona antes','mac',.09,1.2],['Forzar la pelea','mec',-.07,2.2]]],
 [['Pausa técnica, el equipo te mira',['Repasar el plan','com',.09,1.3],['«¡Todo o nada!»','tem',-.09,2.8]]]];
/* Nivel de la jugada de reflejos, de 0 a 1: sube con cada rango en clasificatoria y con cada división en equipo. Encoge la zona y acelera la marca */
const nivelR=o=>o.mode=='solo'?rank(S.lp)/8:o.mode=='cup'?1:[.3,.5,.72,.9][o.mode=='prueba'?o.tier:S.K?S.K.t:S.C?S.C.t:0];
const refV=M=>(2.3+M.dec.ph*.3+M.nr*1.3)*dif().s,refN=M=>1+Math.round(M.nr*9);
function newMatch(o){ /* o:{mode,na,nb,ca,cb,pa,pb,opp,me,plan,ost,rosA,rosB} */
  const M={...o,t:0,g:0,k:[0,0],tw:[[3,3,3],[3,3,3]],ob:[0,0],over:0,win:null,ra:6,nr:nivelR(o),kda:[0,0,0],dn:0,dec:null,evs:[]};
  let d=o.pa-o.pb+dif().v;if(o.plan!=null){if(beats(o.plan,o.ost))d+=4.5;else if(beats(o.ost,o.plan))d-=4.5}
  M.d=d;M.day=R(-1,1)*5;return M}
const pwin=(M,x=0)=>lgs((M.d+M.day)/17+M.g*.085+x);
const LP3=[[[.16,.55],[.12,.18],[.5,.12]],[[.36,.64],[.5,.5],[.64,.36]],[[.5,.88],[.84,.84],[.88,.5]]];
function stepMatch(M){if(M.over||M.dec)return null;M.t++;const t=M.t;
  if((t==5||t==13||t==21)&&M.dn<3){const ph=M.dn,s=pick((M.club?KSIT:SIT)[ph]);M.dec={ph,s,z:cl((.15+(M.mec-M.opp+12)/200)*dif().z*(1-M.nr*.45),.14,.42)};return null}
  const a=Math.random()<pwin(M),s=a?0:1,q=s?-1:1,nm=[M.na,M.nb][s];let e;
  const kill=n=>{M.k[s]+=n;M.g+=q*.45*n;for(let i=0;i<n;i++)if(!M.club&&Math.random()<.32){if(a){if(Math.random()<.45){M.kda[0]++;M.ra+=.17}else{M.kda[2]++;M.ra+=.08}}else{M.kda[1]++;M.ra-=.16}}};
  const tower=()=>{const T=M.tw[1-s],l=pick([0,1,2].filter(i=>T[i]>0).concat(T[1]>0?[1]:[]));if(l==null)return 0;T[l]--;M.g+=q*.7;return[l,3-T[l]]};
  const open=M.tw[1-s].some(x=>x<=0);
  if(t>=16&&open&&M.k[s]+2>M.k[1-s]&&Math.random()<(t>28?.65:.4)){kill(2);M.over=1;M.win=a;e={k:'fin',s,x:a?.9:.1,y:a?.1:.9,m:nm+' destruye el núcleo'}}
  else if([8,14,20,26,32].includes(t)){M.ob[s]++;M.g+=q*(t>=20?1.5:.8);const n=RI(0,2);kill(n);e={k:'obj',s,x:t>=20?.33:.67,y:t>=20?.33:.67,m:nm+(t>=20?' derrota al Titán':' derrota al Guardián')}}
  else if(t>=12&&Math.random()<.5){const n=RI(2,4);kill(n);let m=nm+' gana la pelea ('+n+' bajas)',tr=Math.random()<.75&&tower();if(tr)m+=' y tira torre';const P=LP3[RI(0,2)][RI(0,2)];e={k:'pelea',s,x:P[0],y:P[1],m}}
  else if(Math.random()<.62){kill(1);const l=RI(0,2),P=LP3[l][RI(0,2)];e={k:'baja',s,l,x:P[0],y:P[1],m:nm+pick([' consigue una baja',' gana el duelo',' castiga un error',' embosca con éxito'])}}
  else{const tr=t>7&&Math.random()<.6&&tower();M.g+=q*.3;const l=tr?tr[0]:RI(0,2),P=LP3[l][a?2:0];e={k:tr?'torre':'farm',s,x:P[0],y:P[1],m:tr?nm+' derriba una torre':nm+pick([' domina la línea',' gana visión',' roba campamentos'])}}
  M.g=cl(M.g,-12,12);/* Quien gana siempre termina con más bajas y con la ventaja de oro */
  if(t>=44&&!M.over){if(M.k[0]==M.k[1])M.k[s]++;M.over=1;M.win=M.k[0]>M.k[1]}
  if(M.over)M.g=M.win?Math.max(M.g,2):Math.min(M.g,-2);
  if(M.over)M.ra=cl(M.ra+(M.win?.6:-.45)+(M.club?0:(M.mep-M.opp)*.035)+R(-.35,.35),1,10);M.evs.push(e);return e}
const decP=(M,o)=>cl(.56+dif().p+o[2]+((M.st?M.st[o[1]]:50)-M.opp)/110,.08,.93);
/* En la partida siempre se juega i=2; i=0/1 solo los usa la simulación. i=2 jugada de reflejos con hit: acertarla vale mucho más que cualquier decisión (REF.g de golpe y REF.d para el resto de la partida) y fallarla (REF.f) cuesta poco más que una normal.
   Con tu propio club vale menos (REFK): acertar la mitad deja las mismas victorias que tenían las decisiones */
const REF={g:8,d:15,f:2.6},REFK={g:4,d:3,f:2.6};
function decide(M,i,hit){const D=M.dec;M.dec=null;M.dn++;let ok,v;if(i==2){const F=M.club?REFK:REF;ok=hit;v=ok?F.g:F.f/.8;if(ok)M.d+=F.d}else{const o=D.s[1+i];ok=Math.random()<decP(M,o);v=o[3]}
  M.g+=ok?v:-v*.8;M.ra+=(ok?.32:-.3)*(v>1.7?1.7:1);if(ok&&v>1.7){const n=i==2?3:1;M.k[0]+=n;if(!M.club)M.kda[0]+=n}if(!ok&&v>1.7){M.k[1]++;if(!M.club)M.kda[1]++}
  const e={k:ok?'bien':'mal',s:ok?0:1,x:.5,y:.5,m:ok&&i==2?pick(['¡Jugadón! Tres bajas seguidas','¡Reflejos de campeón!',M.club?'¡Tu equipo los barrió!':'¡Tú solo contra tres!']):ok?pick(['¡Salió perfecto!','Decisión de crack','El equipo responde']):pick(['No salió','Te leyeron la jugada','Error caro']),dec:1};M.g=cl(M.g,-12,12);M.evs.push(e);return e}
function autoMatch(M){let g=0;while(!M.over&&g++<200){if(M.dec){const a=decP(M,M.dec.s[1])*1.8*M.dec.s[1][3],b=decP(M,M.dec.s[2]);decide(M,(b*1.8-.8)*M.dec.s[2][3]>(decP(M,M.dec.s[1])*1.8-.8)*M.dec.s[1][3]?1:0)}stepMatch(M)}return M}

function soloMatch(){const o=oppAt(S.lp),me=myPow(),os=[0,0,0,0].map(()=>o+R(-5,5)),op=o+R(-4,4);
  return newMatch({mode:'solo',na:'Tu equipo',nb:'El rival',ca:0x4a86d8,cb:0xe0584f,pa:me*.42+(os.reduce((a,b)=>a+b)/4)*.58,pb:op,opp:op,mep:me,mec:S.me.mec,st:S.me})}
/* Práctica de los cinco: contra un equipo parecido, sin tabla ni premios */
function practica(){const n=pick((S.K?S.K.t:S.C.t)==3?TI:TN),t=S.K?S.K.t:S.C.t,o=TIERS[t].str+R(-6,3),w=S.K||S.C;
  if(S.K){const av={};for(const k of STATS)av[k]=S.K.ros.reduce((s,p)=>s+(p?p[k]:15),0)/5;return newMatch({mode:'practica',club:1,na:w.n,nb:n,ca:w.c,cb:0xe0584f,pa:clubPow(),pb:o,opp:o,mec:av.mec,mep:0,st:av})}
  return newMatch({mode:'practica',na:w.n,nb:n,ca:w.c,cb:0xe0584f,pa:equipoPow(),pb:o,opp:o,mep:myPow(),mec:S.me.mec,st:S.me})}
const equipoPow=()=>{const C=club();return myPow()*.34+C.mates.filter(p=>p.role!=S.me.role).reduce((s,p)=>s+ovr(p),0)/4*.66+(C.syn-40)*.06+nv(C.sede.jue)*.4};
function teamMatch(plan){const f=fixture(),op=f.op,ost=Math.random()<.72?op.st:RI(0,2);
  if(S.K){const av={};for(const k of STATS)av[k]=S.K.ros.reduce((s,p)=>s+(p?p[k]:15),0)/5;return newMatch({mode:f.cup!=null?'cup':'liga',club:1,na:S.K.n,nb:op.n,ca:S.K.c,cb:op.c,pa:clubPow()+(S.prep?1+S.K.house.tac*.5:0),pb:op.s,opp:op.s,mec:av.mec,mep:0,st:av,plan,ost,fx:f})}
  const me=myPow(),C=S.C;return newMatch({mode:f.cup!=null?'cup':'liga',na:C.n,nb:op.n,ca:C.c,cb:op.c,pa:equipoPow()+(S.prep?1:0),pb:op.s,opp:op.s,mep:me,mec:S.me.mec,st:S.me,plan,ost,fx:f})}
function tryMatch(t){const T=TIERS[t],me=myPow(),o=T.str-3;return newMatch({mode:'prueba',na:'Equipo de prueba',nb:'El otro equipo',ca:0xf2a03d,cb:0x8a78d6,pa:me*.4+(o-1)*.6,pb:o,opp:o,mep:me,mec:S.me.mec,st:S.me,tier:t})}
/* Aplica el resultado y devuelve líneas para el resumen */
function finishMatch(M){const out=[],r=M.ra=Math.round(M.ra*10)/10,rango=()=>{const d=myPow()-oppAt(S.lp);S.wl[M.win?0:1]++;S.streak=M.win?Math.max(1,S.streak+1):Math.min(-1,S.streak-1);
    /* Ganar siempre suma bastante más de lo que resta perder */
    let v=M.win?cl(85+d*1.7,60,150)+Math.min(40,Math.max(0,S.streak-1)*10):-cl(24-d,10,30);v=Math.round(v+(r-6)*3);v=M.win?Math.max(60,v):cl(v,-30,-8);const a=rank(S.lp),a0=S.lp,ra0=rank(Math.max(S.best,a0));S.lp=Math.max(0,S.lp+v);M.dv=S.lp-a0;S.best=Math.max(S.best,S.lp);const b=rank(S.lp);
    out.push([(v>0?'+':'−')+Math.abs(v)+' puntos de liga',v>0]);if(M.win)ganaDia(b>ra0?28:3,out);if(b!=a)out.push([(b>a?'¡Subes a ':'Bajas a ')+RANKS[b][0]+(b>a?'!':''),b>a]);const g=1+nv(S.gear.pc)*.1;gain('mec',.6*g);gain('mac',.95*g);gain('tem',M.win?.3:.55);if(M.win&&b>=5){const f=Math.ceil(b*b*.6);S.fans+=f;out.push(['+'+f+' seguidores',1])}};
  if(M.mode=='solo')rango();
  else if(M.mode=='practica'){if(!S.K||S.K.ros.includes(S.me))rango();out.push(...doAct('scrim'));if(M.win){const w=S.K||S.C;w.syn=cl(w.syn+2,0,100);out.push(['+2 química por ganar',1])}}
  else if(M.mode!='prueba'){const L=S.L,T=TIERS[L.t],cup=M.mode=='cup';S.prep=0;S.energy=cl(S.energy-tired(OFICIAL),0,100);
    const f=Math.round((M.win?1:.2)*(cup?CUP.fans[M.fx.cup]:T.fans)*(S.K?1.6:r/7)*R(.8,1.2)*(L.sw>7?1.8:1));S.fans+=f;out.push(['+'+short(f)+' seguidores',1]);gain('tem',1);gain('com',.5);if(M.win)ganaDia(cup?50:L.sw==10?100:15,out);
    if(S.C){const C=club();C.rs.push(r);C.syn=cl(C.syn+(M.win?3:-1),0,100);if(M.win){const v=fondoSem();C.fon+=v;out.push(['+'+money(v)+' al fondo del equipo',1])}}
    if(S.K){S.K.syn=cl(S.K.syn+(M.win?3:0),0,100);}if(M.win)avanzaM('win');
    if(cup){if(M.win){S.superpro=1;L.cup=M.fx.cup+1;const p=CUP.prize[M.fx.cup]*(S.K?1:.2);S.cash+=p;note('Premios',p);out.push(['Premio: '+money(p),1]);if(L.cup==3){S.troph.push({n:'Mundial',w:S.week,k:S.K?1:0,g:3});if(S.K)S.won=1}}else L.cupOut=1}
    else{closeRound(M.win);if(L.sw==10&&M.win){const p=T.prize*(S.K?1:.2);S.cash+=p;note('Premios',p);S.troph.push({n:T.n,w:S.week,k:S.K?1:0,g:L.t});out.push(['¡Campeones! Premio: '+money(p),1]);if(L.t>=2)S.superpro=1}else if(L.sw==8&&M.win)avanzaM('semi')}}
  return out}

/* ================= Cartas de pros =================
   Se consiguen en sobres (diamantes, premio diario o anuncio) y ocupan un puesto del equipo. Para cambiar un nombre basta con editar esta tabla: [id, nombre, puesto, rareza, aspecto] */
const RAR=[{n:'Estrella',b:5,p:62,c:500,d:8,j:3},{n:'Élite',b:8,p:29,c:1200,d:20,j:5},{n:'Leyenda',b:11,p:8,c:3000,d:50,j:10},{n:'Dios rey',b:15,p:1,c:10000,d:300,j:10}];
const lk=(skin,hair,hc,gl=0,beard=0)=>({skin,hair,hc,gl,beard,hs:0,sh:0});
const PROS=[
 ['inmortal','Faker',2,3,{...lk(0,10,10,5),ce:1,corona:1}],
 ['timido','TheShy',0,2,{...lk(0,9,1,3),ce:1}],['barranco','Canyon',1,2,{...lk(0,9,10),ce:1,w:1.05}],['gorrita','Caps',2,2,{...lk(0,11,8),ce:1,w:.95}],['anchoa','Chovy',2,2,{...lk(0,10,0),ce:1,w:.95}],['rafaga','Uzi',3,2,{...lk(0,14,10),ce:1,w:1.06}],['monarca','Ruler',3,2,{...lk(0,10,10,3),ce:1}],['querubin','Keria',4,2,{...lk(0,9,1),ce:1,ri:1}],
 ['relampago','Zeus',0,1,{...lk(0,12,10,4),ce:1}],['primero','Oner',1,1,{...lk(1,9,10),ce:2}],['fiordo','Bjergsen',2,1,{...lk(0,14,1),ce:1,w:.95}],['temerario','Rekkles',3,1,{...lk(0,11,4),ce:1,w:.95}],['gomita','Gumayusi',3,1,{...lk(0,10,10),ce:1,w:1.05}],['vidaloca','Madlife',4,1,{...lk(1,14,10,5),ce:1}],
 ['meteoro','Impact',0,0,{...lk(1,14,0),ce:1}],['asombro','Wunder',0,0,{...lk(0,11,9),ce:1,w:1.04}],['liana','Tarzan',1,0,{...lk(0,9,0),ce:1,ri:1}],['donpepe','Josedeodo',1,0,{...lk(1,10,1,3),ce:2}],['pegaso','Seiya',2,0,{...lk(1,13,1),ce:2,ri:1}],['espadin','SwordArt',4,0,{...lk(1,10,0,5),ce:1}],['nucleo','CoreJJ',4,0,{...lk(0,14,10,3),ce:1}]
].map(([id,n,role,r,look])=>({id,n,role,r,look})),PRO=Object.fromEntries(PROS.map(p=>[p.id,p]));
/* Las primeras cartas (1.4.0) se guardaron con otras claves: se reconocen por su huella y pasan a las de ahora */
const CLAVES={'4678':'inmortal','4843':'timido','4326':'barranco','6491':'gorrita','118':'anchoa','5725':'rafaga','5328':'monarca','1133':'querubin','7546':'relampago','7133':'primero','4121':'fiordo','8186':'temerario','2191':'gomita','4268':'vidaloca','2789':'meteoro','7380':'asombro','7535':'liana','2291':'donpepe','1128':'pegaso','5470':'espadin','8667':'nucleo'};
const claveN=id=>PRO[id]?id:CLAVES[[...id].reduce((x,c)=>(x*31+c.charCodeAt(0))%9973,7)];
function cartasN(o){const c=o.col;if(c){const n={};for(const id in c.c){const k=claveN(id);if(k)n[k]=Math.max(n[k]||0,c.c[id])}c.c=n;for(const r in c.tit){const k=claveN(c.tit[r]);if(k)c.tit[r]=k;else delete c.tit[r]}}for(const p of[...(o.K?o.K.ros:[]),...(o.C?o.C.mates:[])])if(p&&p.carta){const k=claveN(p.carta);if(k){p.carta=k;p.nick=p.name=PRO[k].n;p.look={...PRO[k].look}}}}
const SOBRE=100,NVMAX=5,PIEDAD=10,ADSOB=3;
/* Cada sobre trae una carta. Un pro se desbloquea al juntar las cartas que pide su rareza (j: 3, 5 o 10) y otro tanto sube cada nivel; las que llevas están en pz: {id: cartas} */
const llevas=id=>(col().pz||{})[id]||0,pideJ=id=>RAR[PRO[id].r].j;
/* dia: diamantes, sob/soe: sobres normales y de Élite, c: {id: nivel}, tit: {puesto: id}, pit: sobres seguidos sin Leyenda, dd/dn: último día cobrado y cuántos van */
/* Diamantes que se venden en Google Play: el id es el del producto en Play Console y el precio lo pone Google */
const DIAM=[{id:'diamantes_250',n:250},{id:'diamantes_700',n:700},{id:'diamantes_1600',n:1600},{id:'diamantes_3600',n:3600}];
/* Entrega una compra una sola vez. -1: producto desconocido; 0: ya se había entregado */
function entregaDia(token,id,q=1){const d=DIAM.find(x=>x.id==id),c=col();if(!d)return-1;c.cob=c.cob||[];if(c.cob.includes(token))return 0;c.cob=[...c.cob.slice(-49),token];const n=d.n*q;c.dia+=n;c.com=(c.com||0)+n;return n}
/* Al empezar de nuevo se conservan los diamantes comprados que no se han gastado */
const herencia=()=>{const c=col();return{dia:Math.min(c.dia,c.com||0),cob:c.cob||[]}};
/* Al quedarse con una de dos partidas, los diamantes comprados que solo estaban en la otra no se pierden */
function juntaCompras(d,o){if(!o.col||!d.col)return;const a=d.col,b=o.col,A=a.cob||[],nuevos=(b.cob||[]).filter(x=>!A.includes(x));if(!nuevos.length)return;const n=Math.max(0,Math.min(b.dia,b.com||0)-(nuevos.length<b.cob.length?Math.min(a.dia,a.com||0):0));a.dia+=n;a.com=(a.com||0)+n;a.cob=[...A,...nuevos].slice(-50)}
function hereda(h){const c=col();c.dia+=h.dia;c.com=h.dia;c.cob=h.cob}
const col=()=>S.col||(S.col={dia:0,sob:1,soe:0,c:{},tit:{},pit:0,dd:'',dn:0,ad:['',0]});
const diaR=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
/* Elige rareza y después un pro de esa rareza; m es la rareza mínima */
function sacaPro(m=0){let t=0;const L=RAR.map((r,i)=>i<m?0:r.p),x=R(L.reduce((a,b)=>a+b));let r=0;for(;r<3;r++){t+=L[r];if(x<t)break}return pick(PROS.filter(p=>p.r==r))}
function daPro(id,q=1){const c=col(),n=c.c[id]||0,p=PRO[id],z=c.pz=c.pz||{};if(n>=NVMAX){c.dia+=RAR[p.r].d;return{id,nv:n,dia:RAR[p.r].d}}const t=(z[id]||0)+q;if(t<pideJ(id)){z[id]=t;return{id,nv:n,van:t}}delete z[id];c.c[id]=n+1;ponTit();return{id,nv:n+1,van:pideJ(id),nuevo:!n,sube:!!n}}
/* k: 'dia', 'sob', 'soe' o 'ad'. Devuelve la carta en una lista, o null si no alcanza */
function abreSobre(k){const c=col();if(k=='dia'){if(c.dia<SOBRE)return null;c.dia-=SOBRE}else if(k=='ad'){if(!adSobre())return null;c.ad=[diaR(),ADSOB-adSobre()+1]}else{if(!c[k])return null;c[k]--}
  const p=sacaPro(c.pit>=PIEDAD-1?2:k=='soe'?1:0);c.pit=p.r>1?0:c.pit+1;return[daPro(p.id)]}
const adSobre=()=>{const a=col().ad||['',0];return a[0]==diaR()?Math.max(0,ADSOB-a[1]):ADSOB};
/* Lo que ya juntaste baja el precio de completarlo */
const precioPro=id=>Math.ceil(RAR[PRO[id].r].c*(1-llevas(id)/pideJ(id))/10)*10;
function compraPro(id){const c=col(),p=precioPro(id);if(c.c[id]||c.dia<p)return null;c.dia-=p;return daPro(id,pideJ(id)-llevas(id))}
/* Premio diario: sube durante siete días y vuelve a empezar. Faltar un día no borra lo avanzado */
const DIARIO=[{dia:20},{dia:30},{dia:40},{sob:1},{dia:60},{dia:80},{dia:100,soe:1}];
const diarioOk=()=>col().dd<diaR();
function cobraDiario(){const c=col();if(!diarioOk())return null;const i=c.dn%7,g=DIARIO[i];for(const k in g)c[k]+=g[k];c.dd=diaR();c.dn++;return{i,g}}
/* ================= Navidad: solo en diciembre, según la fecha del teléfono ================= */
let NAVI=new Date().getMonth()==11;
/* Quién dejó los regalos del árbol: primero tus patrocinadores y luego marcas que quieren conocerte */
const marcasN=()=>[...new Set([...(S&&(S.C||S.K)?conMarcas().sp.map(s=>s.n):[]),...SPN.map(s=>s[0])])].filter(n=>SPN.some(s=>s[0]==n)).slice(0,4);
/* Un regalo por día real */
const REGALOS=['cash','ene','dia','cash','sob'],regaloOk=()=>NAVI&&(col().nav||'')<diaR(),regaloDe=()=>marcasN()[(col().nn||0)%4];
function abreRegalo(){if(!regaloOk())return null;const c=col(),k=REGALOS[(c.nn||0)%5],n=regaloDe(),r={k,n};if(k=='cash'){r.v=adCash();S.cash+=r.v;note('Regalos',r.v)}if(k=='ene'){r.v=30;S.energy=cl(S.energy+30,0,100)}if(k=='dia'){r.v=25;c.dia+=25}if(k=='sob')c.sob++;c.nav=diaR();c.nn=(c.nn||0)+1;return r}
/* Los que juegan contigo. La carta se mide contra el nivel de tu equipo: por eso sirve igual en el Circuito Amateur que en el Mundial */
const plantel=()=>S.K?S.K.ros:S.C?S.C.mates:null;
const mioR=r=>r==S.me.role&&(!S.K||S.K.ros[r]===S.me);
const fuerzaPro=(id,r)=>{const p=PRO[id],w=S.K||S.C,b=w.ban&&w.ban[r];return cl(Math.max(S.K?TIERS[S.K.t].str:S.C.str,b?ovr(b):0)+RAR[p.r].b+(col().c[id]||1)-1-(p.role!=r?3:0),1,99)};
function sienta(id,r){const A=plantel(),w=S.K||S.C,p=PRO[id];if(!A[r]||!A[r].carta)(w.ban=w.ban||{})[r]=A[r];const t=fuerzaPro(id,r),q={role:r,age:20,nick:p.n,name:p.n,look:{...p.look},carta:id,tg:t,pot:Math.min(99,t+4),sal:S.K?Math.round(wage(TIERS[S.K.t].str)/50)*50:0,ct:99};
  STATS.forEach((k,i)=>q[k]=t+[3,-1,-2,1][i]);const f=t-ovr(q);STATS.forEach(k=>q[k]=cl(q[k]+f,1,99));A[r]=q}
/* Vuelve a sentar a los elegidos al cambiar de equipo, de liga o al subir de nivel una carta */
function ponTit(){const A=plantel(),c=col();if(!A)return;for(const r in c.tit){const id=c.tit[r],p=A[r];if(mioR(+r)||!c.c[id]){delete c.tit[r];continue}if(!p||p.carta!=id)sienta(id,+r);else{const d=fuerzaPro(id,+r)-p.tg;if(d){STATS.forEach(k=>p[k]=cl(p[k]+d,1,99));p.tg+=d;p.pot=Math.min(99,p.tg+4)}}}}
function quitaPro(r){const A=plantel(),w=S.K||S.C;delete col().tit[r];if(!A||!A[r]||!A[r].carta)return;A[r]=(w.ban&&w.ban[r])||(S.K?null:genPlayer(r,S.C.str));if(w.ban)delete w.ban[r]}
function fichaPro(id,r){const c=col();if(!plantel()||!c.c[id]||mioR(r))return 0;for(const q in c.tit)if(c.tit[q]==id)quitaPro(+q);if(c.tit[r])quitaPro(r);c.tit[r]=id;sienta(id,r);const w=S.K||S.C;w.syn=cl((w.syn??40)-3,0,100);return 1}
const dondePro=id=>{const t=col().tit;for(const r in t)if(t[r]==id)return+r;return-1};
const ganaDia=(n,out)=>{col().dia+=n;out.push(['+'+n+' diamantes',1])};

/* ================= Premios por anuncio (solo en la app) =================
   Energía hasta ADENE veces por día real; puntos una vez por día del juego y dinero una vez por semana */
const adKey=k=>k=='$'?S.week:S.week*6+S.day;
const adFree=k=>!!globalThis.Anuncios?.listo()&&(S.ads||{})[k]!==adKey(k);
const adUsed=k=>{(S.ads=S.ads||{})[k]=adKey(k)};
const adCash=()=>S.K?Math.round(TIERS[S.K.t].prize*.08/50)*50:S.C?Math.max(500,Math.round(S.C.sal*.3/50)*50):500;
const adPts=M=>M.win?Math.round(M.dv*.5):-M.dv;

/* ================= Contratos ================= */
const usedN=[];
function mkOffer(t,o={}){const T=TIERS[t],n=o.n||pick((t==3?TI:TN).filter(n=>!S.C||n!=S.C.n)),fame=1+Math.log10(1+S.fans)*.06;
  return{t,n,c:o.c||pick(TC),sal:Math.round(T.sal*fame*cl(.75+(ovr(S.me)-T.str+6)*.035,.7,1.9)*R(.92,1.1)*(o.f||1)/50)*50,str:T.str+(o.ds??R(-7,2)),neg:0}}
function haggle(of){of.neg=1;if(Math.random()<cl(.3+Math.log10(1+S.fans)*.07+S.superpro*.12,0,.75)){of.sal=Math.round(of.sal*1.22/50)*50;return 1}return 0}
function sign(of){const a=of.ren&&S.C?club():null;S.fase='pro';S.K=null;S.C={sede:a?a.sede:sedeBase(of.t),fon:a?a.fon:Math.round(900*sedeK(of.t)),syn:a?a.syn:35,t:of.t,n:of.n,c:of.c,sal:of.sal,str:of.str,rs:[],sp:a?a.sp:null,spo:a?a.spo:null,mates:of.mates||ROLES.map((_,r)=>genPlayer(r,of.str+R(-4,4)))};S.C.mates.forEach(p=>p.look.sh=0);if(a&&a.ban)S.C.ban=a.ban;ponTit();S.L=newLeague(of.t,{n:of.n,c:of.c,s:of.str});S.prep=0}
function canTry(t){return S.lp>=TIERS[t].min&&S.tried!=S.week}
const RENEW=5.3;
function seasonOffers(){const o=[],C=S.C,av=C.rs.length?C.rs.reduce((a,b)=>a+b)/C.rs.length:0,v=ovr(S.me);
  if(!C.rs.length||av>=RENEW)o.push({...mkOffer(C.t,{n:C.n,c:C.c,ds:0,f:1+Math.max(0,av-6)*.12}),str:C.str+R(-1,2),mates:C.mates,ren:1});
  if(C.t<3&&v>=TIERS[C.t+1].str-4&&av>=6.4){o.push(mkOffer(C.t+1));if(v>=TIERS[C.t+1].str&&Math.random()<.6)o.push(mkOffer(C.t+1))}
  if(av>=5.6&&Math.random()<.6)o.push(mkOffer(C.t));if(!o.length&&C.t>0&&av>4.5)o.push(mkOffer(C.t-1));return{o,av}}
function leaveTeam(){S.fase='solo';S.C=null;S.L=null}

/* ================= Club propio ================= */
const FOUND={cash:4e5,fans:15e3};
const foundReq=()=>[['Ser súper pro: ganar la Liga Nacional o un partido del Mundial',!!S.superpro,S.superpro?1:0],['Juntar '+money(FOUND.cash),S.cash>=FOUND.cash,cl(S.cash/FOUND.cash,0,1)],['Llegar a '+short(FOUND.fans)+' seguidores',S.fans>=FOUND.fans,cl(S.fans/FOUND.fans,0,1)]];
const wage=o=>Math.round(125*Math.pow(1.066,o)/50)*50;
function genMarket(q=0){const t=S.K?S.K.t:1,b=TIERS[t].str;return shuffle([0,1,2,3,4,RI(0,4),RI(0,4),RI(0,4)]).map(r=>{const o=cl(b+R(-12,3+q*3),20,95),p=genPlayer(r,o);p.sal=Math.round(wage(ovr(p))*R(.85,1.2)/50)*50;p.fee=p.sal*9;p.seen=q;p.no=0;return p})}
/* w es lo que recibes tú cada semana; f, lo que entra además al fondo del equipo que te fichó */
function genSponsor(E=conMarcas(),quien){const mio=E===S.K,b=(mio?[0,6500,16e3,36e3]:[250,900,3000,9000])[E.t],T=pick(SPT),n=SPN.find(s=>s[0]==quien)||pick(SPN.filter(s=>!E.sp.some(x=>x.n==s[0])&&!E.spo.some(x=>x.n==s[0]))),q=mio?100:50,w=Math.max(q,Math.round(b*n[2]*R(.7,1.15)*(.7+Math.log10(1+S.fans)*.075)/q)*q);return{n:n[0],i:n[1],w,f:mio?0:Math.round(w*.5),wk:8,d:T[0],k:T[1],q:T[2],p:0,bon:Math.round(w*R(2,4)/q)*q}}
/* Pagos y vencimientos de las marcas cada semana */
function marcasSem(q){const E=conMarcas();for(const s of E.sp){S.cash+=s.w;note('Patrocinios',s.w);if(S.C)E.fon+=s.f||0;s.wk--}
  E.sp=E.sp.filter(s=>{if(s.p>=s.q&&!s.ok){s.ok=1;S.cash+=s.bon;note('Bonos de marcas',s.bon);q.push({k:'aviso',t:s.n+' está feliz',x:'Cumpliste el objetivo: '+s.d.toLowerCase()+'. Bono de '+money(s.bon)+'.'})}if(s.wk<=0){if(!s.ok){S.fans=Math.round(S.fans*.97);q.push({k:'aviso',t:s.n+' no renueva',x:'No se cumplió el objetivo y la marca se va molesta.'})}return false}return true});
  if(!E.spo.length&&E.sp.length<spSlots()&&Math.random()<.4)E.spo=[genSponsor()]}
const spSlots=()=>S.K?2+(S.K.t>1)+(S.K.house.est>1):[1,2,2,3][S.C.t];
/* Suma al objetivo de los contratos: 'win', 'cont' o 'semi' */
const avanzaM=k=>{for(const s of conMarcas().sp)if(s.k==k)s.p++};
function foundClub(n,c,play){S.cash-=FOUND.cash*.6;S.C=null;S.fase='club';S.K={n,c,t:1,ros:[null,null,null,null,null],syn:35,house:{sala:0,pc:0,tac:0,coc:0,dor:0,gym:0,est:0,mer:0,patio:0,pec:0},staff:{coach:0,ana:0,psi:0},sp:[],spo:[],mk:[]};
  if(play){S.K.ros[S.me.role]=S.me;S.me.look.sh=0}S.K.mk=genMarket(1);S.K.spo=[genSponsor(S.K,'Klikora'),genSponsor(S.K,'Serpix')];S.L=newLeague(1,{n,c});S.day=0;S.h=ABRE;S.energy=90;ponTit()}
/* nivel: 0 baja, 1 justa, 2 generosa */
function bid(p,lv){const K=S.K,f=[.8,1,1.2][lv],fee=Math.round(p.fee*f),sal=Math.round(p.sal*f/50)*50;if(S.cash<fee)return'dinero';
  const gap=ovr(p)-TIERS[K.t].str,pr=cl([.32,.78,.97][lv]-Math.max(0,gap-2)*.045+Math.log10(1+S.fans)*.02+nv(K.house.dor)*.03,.04,.98);
  if(Math.random()<pr){S.cash-=fee;note('Fichajes',-fee);p.sal=sal;p.ct=20;p.look.sh=0;const old=K.ros[p.role];if(old&&old.carta)quitaPro(p.role);K.ros[p.role]=p;K.mk=K.mk.filter(x=>x!=p);K.syn=cl(K.syn-9,0,100);if(old&&old.me)S.retired=1;return'si'}
  p.no++;if(p.no>1)K.mk=K.mk.filter(x=>x!=p);return p.no>1?'adios':'no'}
const releaseP=r=>{const p=S.K.ros[r];if(!p)return;if(p.carta)return quitaPro(r);if(!p.me){const c=p.sal*2;S.cash-=c;note('Liquidaciones',-c)}else S.retired=1;S.K.ros[r]=null;S.K.syn=cl(S.K.syn-6,0,100);};
const meIn=()=>{S.K.ros[S.me.role]=S.me;S.retired=0;S.me.look.sh=0};
const houseRent=()=>[0,4500,11e3,26e3][S.K.t],merch=()=>Math.round(Math.sqrt(S.fans)*S.K.house.mer*22),payroll=()=>S.K.ros.reduce((s,p)=>s+(p&&!p.me?p.sal:0),0),staffPay=()=>Object.keys(STAFF).reduce((s,k)=>s+(S.K.staff[k]?STAFF[k].c[S.K.staff[k]-1]:0),0);

/* ================= Fin de semana ================= */
function weekEnd(){const L=S.L,K=S.K,q=[];
  if(L&&L.sw<=10&&!(L.done==L.sw)){const f=fixture();if(f&&!L.played)closeRound(null);else if(!f)closeRound(null)}
  if(L)L.played=0;
  if(S.C){S.cash+=S.C.sal;note('Sueldo',S.C.sal);const C=club();C.fon+=fondoSem();C.syn=cl(C.syn-3+C.sede.patio+C.sede.pec*.5,0,100)}
  if(!K){const c=S.fase=='solo'?300:Math.round(300+S.C.sal*.18);S.cash-=c;note(S.fase=='solo'?'Internet y comida':'Gastos y agencia',-c)}
  if(S.C||K)marcasSem(q);
  if(K){const m=merch();if(m){S.cash+=m;note('Tienda del club',m)}
    for(const[n,v]of[['Renta de la casa',houseRent()],['Sueldos de jugadores',payroll()],['Personal',staffPay()]])if(v){S.cash-=v;note(n,-v)}
    S.energy+=K.house.coc*5;K.syn=cl(K.syn+K.house.patio+(K.house.sala+K.house.pec)*.5,0,100);if(K.staff.psi)K.syn=cl(K.syn+K.staff.psi*1.5,0,100);if(K.house.gym)trainAll('tem',nv(K.house.gym)*.9);if(K.mk.length<5)K.mk=K.mk.concat(genMarket()).slice(0,8);if(S.week%2)K.mk=genMarket();
    K.ros.forEach((p,r)=>{if(p&&!p.me&&!p.carta){p.ct--;if(p.ct<=0)q.push({k:'renueva',r})}})}
  const lines=Object.entries(S.logw);S.logw={};S.energy=cl(S.energy+25,0,100);
  S.week++;S.day=0;S.h=ABRE;
  if(S.week%20==0){S.me.age++;const a=S.me.age;if(a>=26)S.me.mec=cl(S.me.mec-(a-24)*1.1,20,99);if(K)for(const p of K.ros)if(p&&!p.me&&!p.carta){p.age++;if(p.age>=26)p.mec-=(p.age-24)*1.1}q.push({k:'aviso',t:'Cumples '+a+' años',x:a>=26?'Las manos ya no responden igual: pierdes algo de mecánica, pero lees mejor el juego.':a>=24?'Los novatos te dicen «señor». Tus mejores años son ahora.':'Pastel, velas y una partida más.'})}
  if(S.cash<0){S.debt++;if(K){if(S.debt>=4)q.push({k:'quiebra'});else q.push({k:'aviso',t:'El club está en números rojos',x:'Si llegas a cuatro semanas seguidas con deuda, pierdes el club. Van '+S.debt+'.'})}else if(S.debt>=2||S.cash<-800){S.debt=0;S.cash=300;S.day=2;S.h=ABRE;S.energy=cl(S.energy-15,0,100);q.push({k:'aviso',t:'Te cortaron el internet',x:'Pierdes lunes y martes mientras lo pagas. Haz más directos.'})}}else S.debt=0;
  if(S.L){S.L.sw++;if(S.L.sw>11||S.L.sw==11&&!fixture())q.push({k:'temporada'})}
  else if(S.fase=='solo'&&S.lp>=2400&&Math.random()<.4)q.push({k:'oferta',o:[mkOffer(S.lp>=2750&&ovr(S.me)>=58&&Math.random()<.4?2:1)]});
  return{lines,q}}
/* Cierre de temporada del club */
function clubSeason(){const L=S.L,K=S.K,m=meI(L),po=table(L).indexOf(m),old=K.t;let mv=0;const top=L.champ==m||(L.fin||[]).includes(m);if(L.champ==m&&K.t<3){K.t++;mv=1}else if(po>=6&&K.t>1){K.t--;mv=-1}
  const r={pos:L.champ==m?1:top?2:po+1,mv,old,t:K.t};for(const t of K.ros)if(t&&!t.me&&mv>0)t.sal=Math.round(t.sal*1.15/50)*50;ponTit();S.L=newLeague(K.t,{n:K.n,c:K.c,s:clubPow()});K.spo=[genSponsor()];K.spo.push(genSponsor());K.mk=genMarket(1);return r}
function bankrupt(){S.K=null;S.L=null;S.fase='solo';S.cash=2e3;S.debt=0;S.fans=Math.round(S.fans*.6);S.retired=0;S.lp=Math.max(S.lp,2100)}

/* ================= Sucesos ================= */
const EV=[
 {ph:'solo',t:'Sopa de mamá',x:'Tu mamá toca la puerta con un plato de sopa justo antes de una clasificatoria.',o:[['Cenar en familia',()=>{S.energy+=18;return'Te sientes querido. +18 energía.'}],['«¡Es en línea, no se pausa!»',()=>{S.energy-=6;gain('mec',1.2);return'La sopa se enfrió, pero practicaste más.'}]]},
 {ph:'solo pro',t:'El gato en el teclado',when:()=>hogar().masc>2||hogar().pet=='gato',x:'El gato se acostó sobre el teclado y no piensa moverse.',o:[['Dejarlo dormir',()=>{S.energy+=10;return'Ronronea. +10 energía.'}],['Subir el video',()=>{const f=Math.ceil(10+S.fans*.05);S.fans+=f;return'Se hizo popular: +'+f+' seguidores.'}]]},
 {ph:'solo',t:'Se fue la luz',x:'Apagón en toda la colonia a media partida.',o:[['Correr al cibercafé, $150',()=>{S.cash-=150;gain('mac',1.4);return'Llegaste sudando, pero terminaste la partida.'}],['Aceptar la derrota',()=>{S.lp=Math.max(0,S.lp-30);return'−30 puntos de liga por abandono.'}]]},
 {ph:'solo pro',t:'Comentarios pesados',x:'Alguien escribió un hilo entero sobre lo malo que eres.',o:[['No leerlo',()=>{gain('tem',2);return'Cierras la pestaña. +Temple.'}],['Contestar uno por uno',()=>{S.energy-=12;const f=Math.ceil(8+S.fans*.04);S.fans+=f;return'Una noche horrible y +'+f+' seguidores curiosos.'}]]},
 {ph:'solo',t:'Torneo del barrio',x:'La tienda de cómics organiza un torneo exprés. La entrada cuesta $300.',o:[['Inscribirse',()=>{S.cash-=300;if(Math.random()<cl(ovr(S.me)/70,.1,.85)){S.cash+=1500;S.fans+=20;return'¡Ganaste $1,500 y una figura de colección!'}S.energy-=5;return'Eliminado en segunda ronda.'}],['Dejarlo pasar',()=>'Otro día será.']]},
 {ph:'solo pro',t:'Te ofrecen subir cuentas',x:'Un desconocido te paga $2,500 por jugar en su cuenta. Va contra las reglas.',o:[['Rechazar',()=>{gain('tem',1.5);return'Duermes tranquilo.'}],['Aceptar',()=>{S.cash+=2500;if(Math.random()<.45){S.lp=Math.max(0,S.lp-150);S.fans=Math.floor(S.fans*.8);return'Te descubrieron: −150 puntos de liga y menos seguidores.'}return'Cobras y nadie se entera. Esta vez.'}]]},
 {ph:'pro',t:'Compañero con dudas',x:'Tu apoyo cree que lo van a sacar del equipo.',o:[['Quedarte a practicar con él',()=>{S.energy-=12;gain('com',2.5);return'Ahora se entienden mejor. +Comunicación.'}],['«Suerte con eso»',()=>{gain('mec',1);return'Practicas solo. +Mecánica.'}]]},
 {ph:'pro',t:'Entrevista en vivo',x:'La transmisión te pregunta quién es el mejor en tu posición.',o:[['«Yo, obviamente»',()=>{const f=Math.ceil(S.fans*.12);S.fans+=f;return'+'+short(f)+' seguidores.'}],['Elogiar al equipo',()=>{gain('com',2);return'El equipo lo agradece. +Comunicación.'}]]},
 {ph:'club',t:'El último taco',x:'Dos jugadores llevan una hora discutiendo por el último taco de pastor.',o:[['Pedir otra orden, $600',()=>{S.cash-=600;S.energy+=12;return'Paz en la casa. +12 energía.'}],['Que lo decida un 1 contra 1',()=>{S.K.syn-=3;trainAll('mec',1.2);return'Gran duelo, algo de rencor.'}]]},
 {ph:'club',t:'Los vecinos se quejan',x:'Los gritos de las tres de la mañana despertaron a toda la calle.',o:[['Llevarles pan dulce, $1,200',()=>{S.cash-=1200;S.fans+=150;return'Ahora la vecina ve todos los partidos.'}],['Poner hora límite',()=>{S.energy+=8;return'Todos duermen más. +8 energía.'}]]},
 {ph:'club',t:'Oferta por tu estrella',x:'Un club grande quiere llevarse a tu mejor jugador.',when:()=>S.K.ros.filter(p=>p&&!p.me&&!p.carta).length>1,o:[['Mejorar su sueldo',()=>{const p=[...S.K.ros].filter(p=>p&&!p.me&&!p.carta).sort((a,b)=>ovr(b)-ovr(a))[0];p.sal=Math.round(p.sal*1.3/50)*50;return p.nick+' se queda y ahora gana '+money(p.sal)+' por semana.'}],['Aceptar la venta',()=>{const p=[...S.K.ros].filter(p=>p&&!p.me&&!p.carta).sort((a,b)=>ovr(b)-ovr(a))[0],v=p.sal*16;S.cash+=v;note('Ventas',v);S.K.ros[p.role]=null;S.energy-=10;return'Vendes a '+p.nick+' por '+money(v)+'. Busca reemplazo antes del sábado.'}]]},
 {ph:'club',t:'Documental del club',x:'Una productora quiere grabar una semana en la casa.',o:[['Abrir las puertas',()=>{const f=Math.ceil(S.fans*.09);S.fans+=f;S.energy-=15;return'+'+short(f)+' seguidores, pero nadie descansó.'}],['Pedir privacidad',()=>{S.K.syn+=4;return'El equipo agradece la calma. +4 química.'}]]}];
function rollEvent(){if(Math.random()>.04)return null;const e=EV.filter(e=>e.ph.split(' ').includes(S.fase)&&(!e.when||e.when())&&e.t!=S.lastEv);const x=pick(e);if(x)S.lastEv=x.t;return x}
const evDo=(e,i)=>{const r=e.o[i][1]();S.energy=cl(S.energy,0,100);if(S.K)S.K.syn=cl(S.K.syn,0,100);return r};
const title=()=>S.troph.some(t=>t.g==3&&t.n=='Mundial')?'Leyenda':S.superpro?'Súper pro':S.C&&S.C.t>=2?'Estrella':S.C?'Profesional':S.lp>=2000?'Promesa':'Novato';
/* Partidas guardadas antes de las horas libres y de los cuartos de final */
function alDia(o){cartasN(o);if(o.K){const h=o.K.house;h.patio??=0;h.sala??=1;h.pec??=0}if(o.gear)o.gear.mic??=0;if(o.h==null){o.h=[10,12,14,18,21][o.blk]||ABRE;delete o.blk}const L=o.L;if(L&&L.v!=2){L.v=2;if(L.sw>=8){if(L.sw==8&&L.po)L.sf=[L.po[0],L.po[3],L.po[1],L.po[2]];L.sw++;if(L.done!=null)L.done++}if(L.po&&L.po.length<8)L.po=[...L.po,...L.te.map((_,i)=>i).filter(i=>!L.po.includes(i))]}return o}
