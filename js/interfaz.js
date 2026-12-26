"use strict";
{
/* ================= Utilidades de interfaz ================= */
const el=(t,c,...n)=>{const e=document.createElement(t);if(c)e.className=c;for(const x of n)if(x!=null&&x!==false)e.append(x);return e};
const btn=(x,f,c='')=>{const b=el('button','btn '+c,x);b.onclick=f;return b};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),hex=c=>'#'+c.toString(16).padStart(6,'0');
const bar=(v,c)=>{const b=el('b');b.style.width=cl(v,0,100)+'%';if(c)b.style.background=c;return el('i','bar',b)};
const DAYS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
let ac;const beep=(f,d=.12,v=.05,t='sine')=>{if(!S||!S.snd||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type=t;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(ac.destination);o.start();o.stop(n+d)};
addEventListener('pointerdown',()=>{try{ac=ac||new AudioContext();ac.resume()}catch{}},{passive:true});
const chime=(up=1)=>(up?[523,659,784]:[440,370,294]).forEach((f,i)=>setTimeout(()=>beep(f,.25,.06,'triangle'),i*80));
function pop(t,good,i=0){const a=S&&actors.me||{x:0,z:0};let[x,y]=S&&S.K?proj(0,1.8,0):proj(a.x,2,a.z);const e=el('div','pop'+(good?'':' bad'),t);e.style.left=cl(x,110,Math.max(120,cw-110))+'px';e.style.top=(y+i*25)+'px';$('labels').append(e);setTimeout(()=>e.remove(),1700)}

/* Tarjetas: devuelven una promesa con el índice elegido */
let paused=false;
function card(nodes,ops=['Continuar']){return new Promise(r=>{paused=true;const done=i=>{$('veil').classList.remove('on');paused=false;r(i)};$('card').replaceChildren(...nodes,...ops.map((o,i)=>btn(o,()=>{beep(520,.07);done(i)},i?'alt':'')));$('card').done=done;$('veil').classList.add('on');$('card').scrollTop=0;$('card').querySelector('button:not(:disabled)')?.focus({preventScroll:true})})}
const say=(t,x,ops)=>card([el('h2','',t),el('p','',x)],ops);

/* ================= Guardado: navegador y nube ================= */
const KEY='modo-leyenda-v1';let cloud=null,cloudBusy=false,cloudT=0;
const pack=()=>{S.t=Date.now();return JSON.stringify(S)};
function save(force){if(!S)return;const j=pack();try{localStorage.setItem(KEY,j)}catch{}globalThis.Respaldo?.guardar(j);if(cloud&&!cloudBusy&&(force||Date.now()-cloudT>25e3)){cloudBusy=true;cloudT=Date.now();cloud.set({t:S.t,j}).catch(()=>{}).finally(()=>cloudBusy=false)}}
function relink(o){if(!o||o.v!=1||!o.me)return null;if(o.K)o.K.ros=o.K.ros.map(p=>p&&p.me?o.me:p);o.q=o.q||[];return o}
const read=j=>{try{return relink(typeof j=='string'?JSON.parse(j):j)}catch{return null}};
async function link(){try{const[db,u]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);if(!db||!u)return;const id=await u.id();if(!id)return;const d=db.doc('data/users/'+id+'/partida'),s=await d.get();if(s.metadata&&s.metadata.fromCache&&!s.exists)return;cloud=d;
  const o=s.exists?read(s.data().j):null;if(!o)return;if(S&&S.t>=o.t-2000)return;
  while(busy||paused||at=='arena')await wait(400);if(!S){load(o);return}
  const k=await say('Partida más reciente en la nube','Hay un avance de '+o.nick+' en la semana '+(o.week+1)+', guardado desde otro lugar.',['Cargar ese avance','Seguir con este']);if(k==0)load(o)}catch{}}
function load(o){S=o;draft=null;tab='hoy';busy=false;sceneKey='';refresh();resume()}

/* ================= HUD ================= */
const TABS=()=>S.fase=='club'?[['hoy','Hoy'],['yo','Yo'],['equipo','Equipo'],['fich','Fichajes'],['liga','Liga'],['casa','Casa'],['marcas','Marcas']]:S.fase=='pro'?[['hoy','Hoy'],['yo','Yo'],['equipo','Equipo'],['liga','Liga'],['tienda','Tienda']]:[['hoy','Hoy'],['yo','Yo'],['equipo','Equipos'],['tienda','Tienda']];
const SVG=(p,l='')=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+p+'</svg>';
const TI_={yo:'<circle cx="12" cy="8" r="4" fill="#f2a47a"/><path d="M4 21c0-5 3.500-8 8-8s8 3 8 8z" fill="#4a86d8"/>',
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
const YO=['yo','equipo'];let subYo='yo';
let tab='hoy',busy=false,shown=0;
function hud(){$('hud').hidden=!S;if(!S)return;$('cash').textContent=money(S.cash);$('cash').className=S.cash<0?'bad':'';$('date').textContent='Sem. '+(S.week+1)+', '+DAYS[Math.min(5,S.day)].slice(0,3).toLowerCase()+(S.day>4?'':' '+BLK[S.blk]);
  const v=(i,x)=>{$(i).style.width=x+'%';$(i).className=x<25?'low':''};v('ben',S.energy);$('vit').className=S.energy<95&&(S.ads||{}).e!==adKey('e')?'mas':'';let t,p;
  if(S.K){const m=meI(S.L),L=S.L;t=L.sw<=7?(table(L).indexOf(m)+1)+'.º en '+TIERS[S.K.t].s:(fixture()||{t:'Sin partido'}).t;p=(TIERS.length-1-S.K.t?S.K.t/4*100:75)+(8-table(L).indexOf(m))*3}
  else{const r=rank(S.lp),n=RANKS[r+1];t=rankName(S.lp);p=n?(S.lp-RANKS[r][1])/(n[1]-RANKS[r][1])*100:100}
  const r=S.K?'k'+S.K.n+S.K.c+S.K.e:rank(S.lp);if($('goalm').dataset.r!=r){$('goalm').dataset.r=r;$('goalm').innerHTML=S.K?ESC.svg(S.K.n,S.K.c,S.K.e):badge(r)}
  const y=JSON.stringify(S.me.look)+(S.K?S.K.n+S.K.c+S.K.e:S.C?S.C.n+S.C.c:'');if($('byo').dataset.y!=y){$('byo').dataset.y=y;$('byo').replaceChildren(face(S.me.look,S.K?S.K.c:S.C?S.C.c:SHIRT[S.me.look.sh]),...(S.K||S.C?[crestMe()]:[]))}$('goalt').textContent=t;$('goalb').style.width=cl(p,2,100)+'%';$('waves').style.display=S.snd?'':'none'}
const nextTxt=()=>{const f=fixture();return f?f.t+' contra '+f.op.n:'sin partido esta semana'};
$('bsnd').onclick=()=>{S.snd=S.snd?0:1;hud();save()};
$('goal').onclick=()=>{if(busy)return;tab=S.K?'liga':'yo';refresh()};
$('byo').onclick=()=>{if(busy)return;tab=YO.includes(tab)?'hoy':subYo;beep(420,.05,.03);refresh();$('body').scrollTop=0};

/* Anuncios con premio: siempre los pide el jugador y el premio solo llega si termina de verlo */
async function watch(k,give){const ok=await globalThis.Anuncios.ver();if(ok){adUsed(k);give();chime();save(1)}else pop('Sin premio',0);return ok}
async function adEnergy(){if(busy)return;if(!adFree('e')||S.energy>=95){pop(S.energy>=95?'Energía llena':'Duerme para recuperarla',S.energy>=95);return}
  const i=await say('¿Un descanso rápido?','Mira un anuncio completo y recupera '+AD_E+' de energía. Puedes hacerlo una vez por día.',['Ver anuncio','Ahora no']);if(i==0&&!busy){lock(true);await watch('e',()=>{S.energy=cl(S.energy+AD_E,0,100);pop('+'+AD_E+' energía',1)});lock(false)}}
$('vit').onclick=adEnergy;
const adRow=()=>adFree('$')?[row(icon('coin'),'Anuncio patrocinado',['Mira un anuncio completo y cobra. Una vez por semana.'],btn('+'+money(adCash()),async()=>{if(busy)return;const t=tab,c=adCash();lock(true);await watch('$',()=>{S.cash+=c;note('Anuncio',c);burst(0,1,0,14)});tab=t;lock(false)},'s sun'))]:[];
const legal=()=>{const A=globalThis.Anuncios;if(!A)return'';const n=el('div','legal'),b=(t,f)=>{const x=el('button','',t);x.onclick=f;n.append(x)};b('Política de privacidad',A.politica);if(A.opciones())b('Opciones de anuncios',A.opciones());return n};

/* ================= Panel ================= */
function refresh(){if(S&&at!='arena'&&at!='directo')setScene(homeScene());hud();document.body.classList.toggle('bar1',!!S&&!playing&&(tab=='hoy'||!TABS().some(t=>t[0]==tab)));if(!S)return creator();if(playing)return;
  const T=TABS();if(!T.some(t=>t[0]==tab))tab='hoy';
  const aviso=S.K?S.K.ros.includes(null):foundReq().every(r=>r[1]);$('byo').className=aviso?'dot':'';$('byo').setAttribute('aria-pressed',YO.includes(tab));document.body.classList.toggle('muchos',T.length>5);
  $('tabs').replaceChildren(...T.filter(t=>t[0]!='hoy'&&!YO.includes(t[0])).map(([k,n])=>{const b=el('button',k=='marcas'&&S.K.spo.length&&S.K.sp.length<spSlots()?'dot':'');b.innerHTML=SVG(TI_[k]);b.setAttribute('aria-label',n);b.title=n;b.setAttribute('aria-pressed',k==tab);b.onclick=()=>{if(busy)return;tab=tab==k?'hoy':k;beep(420,.05,.03);refresh();$('body').scrollTop=0};return b}));
  $('body').replaceChildren(...PAN[tab]());$('dock').querySelector('.top')?.remove();if(tab!='hoy'){const x=el('button');x.id='cerrar';x.innerHTML=SVG('<path d="M6 6l12 12M18 6 6 18"/>');x.setAttribute('aria-label','Cerrar');x.onclick=()=>{if(!busy){tab='hoy';refresh()}};if(YO.includes(tab))subYo=tab;
   $('dock').prepend(el('div','top',YO.includes(tab)?el('div','seg dos',...YO.map(k=>{const b=el('button',k=='equipo'&&aviso?'dot':'',T.find(t=>t[0]==k)[1]);b.setAttribute('aria-pressed',k==tab);b.onclick=()=>{if(busy||k==tab)return;tab=k;beep(420,.05,.03);refresh();$('body').scrollTop=0};return b})):el('h2','',T.find(t=>t[0]==tab)[1]),x))}}
const pips=(n,m=3)=>el('div','pips',...Array.from({length:m},(_,i)=>el('i',i<n?'on':'')));
const statBars=p=>el('div','stats',...STATS.map(k=>el('div','',el('span','',STATN[k],el('b','',''+Math.round(p[k]))),bar(p[k],p[k]<35?'#ef7a57':p[k]<65?'#e0a81f':'#2f9e6c'))));
const row=(pic,t,s,...r)=>el('div','row',pic,el('div','',el('b','',t),...[].concat(s).map(x=>typeof x=='string'?el('small','',x):x)),...r);
const buy=(c,f)=>{if(S.cash<c){beep(180,.15,.05,'square');return}S.cash-=c;f();chime();burst(0,1,0,14);save();refresh()};
const shopRows=(D,L,rep)=>Object.keys(D).map(k=>{const l=L[k],c=D[k].c[l],b=c==null?el('small','','Al máximo'):btn(money(c),()=>buy(c,()=>L[k]++),'s'+(S.cash>=c?'':' alt'));if(c!=null)b.disabled=S.cash<c;return row(icon(k),D[k].n,[D[k].d,rep?rep(k,l):D[k].ef||null,pips(l)].filter(Boolean),b)});
const PAN={
 hoy(){const L=actList(),n=[];if(S.L){const f=fixture();n.push(f?el('p','next',crest(f.op.n,f.op.c),el('span','','Sábado: '+f.t+' contra '+f.op.n)):el('p','next','Sin partido este sábado'))}
  return[...n,el('div','acts',...L.map(k=>{const a=ACT[k],x=blocked(k),b=el('button','act'+(k=='solo'||k=='kscrim'?' main':''),icon(a.i),a.c);b.id='a-'+k;b.title=a.n+': '+a.d;b.setAttribute('aria-label',b.title+(x?'. '+x:''));if(busy||x)b.setAttribute('aria-disabled','true');b.onclick=()=>x&&!busy?(adFree('e')?adEnergy():(pop(x,0),beep(180,.12))):doIt(k);return b}))]},
 yo(){const m=S.me,t=S.troph;return[el('div','me',face(m.look,S.K?S.K.c:S.C?S.C.c:SHIRT[m.look.sh]),el('div','',el('span','num',m.nick),el('small','',title()+', '+ROLES[m.role]+', '+m.age+' años'),el('small','','Nivel '+Math.round(ovr(m))+' de 99'),el('small','',short(S.fans)+' seguidores'))),statBars(m),
  el('h3','','Carrera'),rankBox(),el('p','','Clasificatorias: '+S.wl[0]+' ganadas, '+S.wl[1]+' perdidas. Mejor rango: '+rankName(S.best)+'.'),el('p','',t.length?'Trofeos: '+t.map(x=>x.n).join(', ')+'.':'Todavía no hay trofeos en la repisa.'),difBox(),btn('Empezar de nuevo',reset,'alt'),legal()]},
 equipo(){return S.K?squad():S.C?contract():teams()},
 liga(){const L=S.L,T=table(L),tb=el('table','',el('tr','',el('th','','Equipo'),el('th','','G'),el('th','','P')),...T.map(i=>{const t=L.te[i],n=el('td','',crestT(t),t.n);const r=el('tr',t.me?'mine':'',n,el('td','',''+t.w),el('td','',''+t.l));return r}));
  const tr=TIERS[L.t];return[el('h3','',tr.n),el('p','',L.sw<=7?'Jornada '+L.sw+' de 7. Los primeros cuatro van a semifinales.':L.sw==8?'Semifinales este sábado.':L.sw==9?'Final este sábado: '+L.fin.map(i=>L.te[i].n).join(' contra ')+'.':L.champ>=0?'Campeón: '+L.te[L.champ].n+'.':''),tb,el('p','','Premio al campeón: '+money(tr.prize)+(S.K?S.K.t<3?'. El campeón asciende y los dos últimos descienden.':'. Los finalistas van al Mundial.':L.t==3?'. Los finalistas van al Mundial.':'.'))]},
 tienda(){return[el('p','','Cada mejora aparece en tu cuarto y se queda contigo.'),...adRow(),...shopRows(GEAR,S.gear)]},
 casa(){return[el('h3','','Gaming house'),...shopRows(HOUSE,S.K.house),el('h3','','Personal, se paga cada semana'),...Object.keys(STAFF).map(k=>{const l=S.K.staff[k],D=STAFF[k],c=D.c[l],d=el('div','');d.style.cssText='flex:none;display:grid;gap:6px';if(c!=null)d.append(btn(l?'Mejorar':'Contratar',()=>{S.K.staff[k]++;chime();save();refresh()},'s'));if(l)d.append(btn('Despedir',()=>{S.K.staff[k]=0;save();refresh()},'s alt'));return row(icon(k),D.n,[D.d,(l?'Ahora: '+money(D.c[l-1]):'')+(c!=null?(l?'. Siguiente: ':'Desde ')+money(c):'')+' por semana',pips(l)],d)})]},
 marcas(){const K=S.K,n=spSlots();return[...adRow(),el('h3','','Contratos activos: '+K.sp.length+' de '+n),...(K.sp.length?K.sp.map(s=>row(null,s.n,[money(s.w)+' por semana, quedan '+s.wk,s.ok?'Objetivo cumplido, bono cobrado':s.d+' ('+Math.min(s.p,s.q)+' de '+s.q+')',bar(s.p/s.q*100)])):[el('p','','Nadie patrocina al club todavía.')]),
  el('h3','','Propuestas'),...(K.spo.length?K.spo.map(s=>{const b=btn('Firmar',()=>{K.sp.push(s);K.spo=K.spo.filter(x=>x!=s);chime();save();refresh()},'s');b.disabled=K.sp.length>=n;return row(null,s.n,[money(s.w)+' por semana, '+s.wk+' semanas',s.d+'. Bono: '+money(s.bon)],b)}):[el('p','','Usa «Reunirse con marcas» para conseguir propuestas.')]),K.sp.length>=n?el('p','','Asciende o mejora el estudio para tener más espacios.'):'',weekly()]},
 fich(){const K=S.K;return[el('p','','Fichar cuesta una cláusula única más el sueldo semanal. Quien llega reemplaza al titular de su posición.'),...K.mk.slice().sort((a,b)=>a.role-b.role).map(p=>{const cur=K.ros[p.role],b=btn('Negociar',()=>nego(p),'s');return row(face(p.look,SHIRT[p.look.sh]),p.nick+', '+ROLES[p.role],['Nivel '+Math.round(ovr(p))+(cur?' (el tuyo: '+Math.round(ovr(cur))+')':', puesto libre')+', '+p.age+' años','Techo '+(p.seen?Math.round(p.pot):'desconocido, sal de ojeo'),money(p.fee)+' y '+money(p.sal)+' por semana'],b)})]}
};
const weekly=()=>{const i=S.K.sp.reduce((s,x)=>s+x.w,0)+merch(),o=houseRent()+payroll()+staffPay();return el('p','','Cada semana entran '+money(i)+' y salen '+money(o)+'.')};
const difBox=()=>el('div','',el('h3','','Dificultad de las partidas'),el('div','seg',...DIF.map((d,i)=>{const b=el('button','',d.n);b.id='dif-'+i;b.setAttribute('aria-pressed',i==(S.dif??1));b.onclick=()=>{S.dif=i;beep(500,.06);save();refresh()};return b})));
function foundBox(){const r=foundReq(),b=btn('Fundar mi equipo',found,'sun');b.disabled=!r.every(x=>x[1])||busy;return[el('h3','','Tu propio equipo'),...r.map(x=>el('p',x[1]?'ok':'nok',x[0],bar(x[2]*100))),b]}
function teams(){return[el('p','','Pide una prueba por semana. Es una partida real: necesitas calificación de 6.8 o más para que te firmen.'),...[0,1].map(t=>{const T=TIERS[t],k=S.lp>=T.min,b=btn('Pedir prueba',()=>tryout(t),'s');b.disabled=!canTry(t)||busy||S.energy<15;return row(null,T.n,[k?(S.tried==S.week?'Vuelve a intentarlo la próxima semana':S.energy<15?'Necesitas 15 de energía':'Te reciben'):'Desde rango '+RANKS[rank(T.min)][0],'Nivel típico '+T.str+', paga unos '+money(T.sal)+' por semana'],b)}),row(null,TIERS[2].n+' e '+TIERS[3].s,['Solo contratan a quien destaca una temporada completa en la división anterior.']),...foundBox()]}
function contract(){const C=S.C;return[el('div','me',crestMe(),el('div','',el('span','num',C.n),el('small','',TIERS[C.t].n),el('small','',money(C.sal)+' por semana'),el('small','','Calificación media: '+(C.rs.length?(C.rs.reduce((a,b)=>a+b)/C.rs.length).toFixed(1):'sin partidos')))),el('p','','Con '+RENEW+' o más te renuevan al final de la temporada. Si destacas, te buscan equipos mejores.'),el('h3','','Compañeros'),...C.mates.filter(p=>p.role!=S.me.role).map(p=>row(face(p.look,C.c),p.nick,[ROLES[p.role]+', '+p.age+' años'],el('span','num',''+Math.round(ovr(p))))),...foundBox()]}
function squad(){const K=S.K,n=[el('div','me',crestMe(),el('div','',el('span','num',K.n),el('small','',TIERS[K.t].n))),el('p','','Fuerza del equipo '+Math.round(clubPow())+', la liga promedia '+TIERS[K.t].str+'. Química '+Math.round(K.syn)+' de 100.',bar(K.syn,'#3f8fd0'))];K.ros.forEach((p,r)=>{if(!p){n.push(row(null,ROLES[r]+' vacante',['Sin titular pierdes mucha fuerza. Ficha a alguien.'],r==S.me.role?btn('Jugar yo',()=>{meIn();save();refresh()},'s'):''));return}
   const b=btn(p.me?'Retirarme':'Liberar',async()=>{const k=await say(p.me?'¿Dejar la titularidad?':'¿Liberar a '+p.nick+'?',p.me?'Diriges desde fuera. Puedes volver cuando quieras.':'Pagas '+money(p.sal*2)+' de liquidación.',['Sí, adelante','Cancelar']);if(k==0){releaseP(r);save();refresh()}},'s alt');
   n.push(row(face(p.look,K.c),p.nick+(p.me?' (tú)':''),[ROLES[r]+', '+p.age+' años'+(p.me?'':', '+money(p.sal)+' por semana'),'Mec '+Math.round(p.mec)+', vis '+Math.round(p.mac)+', com '+Math.round(p.com)+', tem '+Math.round(p.tem)+(p.me?'':'. Contrato: '+p.ct+' semanas')],el('div','lado',el('span','num',''+Math.round(ovr(p))),b)))});
  return[...n,weekly()]}
async function reset(){if(busy)return;const k=await say('¿Empezar de nuevo?','Se borra la partida de '+S.nick+' para siempre.',['Conservar mi partida','Borrar y empezar']);if(k!=1)return;S=null;try{localStorage.removeItem(KEY)}catch{}globalThis.Respaldo?.guardar('');if(cloud)cloud.delete().catch(()=>{});actors={};start0()}

/* ================= Negociaciones ================= */
async function nego(p){if(busy)return;const f=x=>money(p.fee*x)+' y '+money(p.sal*x)+' por semana',fc=face(p.look,SHIRT[p.look.sh]);fc.style.width='96px';
  const cur=S.K.ros[p.role],k=await card([fc,el('h2','',p.nick),el('p','',p.name+', '+ROLES[p.role]+', nivel '+Math.round(ovr(p))+'.'+(p.no?' Ya rechazó una oferta: si vuelve a decir que no, se va.':'')+(cur?cur.me?' Ocupará tu lugar de titular.':' Reemplazará a '+cur.nick+'.':'')),statBars(p)],['Oferta justa: '+f(1),'Oferta baja: '+f(.8),'Oferta generosa: '+f(1.2),'Cancelar']);if(k==3)return;
  const r=bid(p,[1,0,2][k]);if(r=='si'){chime();confetti();save();refresh();await say('¡'+p.nick+' firma!','Contrato por 20 semanas. La química baja un poco mientras se adapta.')}else if(r=='dinero')await say('No alcanza','La cláusula cuesta más de lo que tienes.');else{chime(0);save();refresh();await say(r=='no'?p.nick+' lo piensa y dice que no':p.nick+' se levanta de la mesa',r=='no'?'Queda una oportunidad más.':'Ya no quiere negociar con el club.')}}
async function offers(o,t,x){const list=o.slice();return new Promise(r=>{paused=true;const end=v=>{$('veil').classList.remove('on');paused=false;r(v)};const drawO=()=>{$('card').replaceChildren(el('h2','',t),el('p','',x),...list.map(of=>{const h=btn('Pedir más',()=>{if(haggle(of)){chime();drawO()}else{chime(0);list.splice(list.indexOf(of),1);x=of.n+' retiró su oferta.';drawO()}},'alt');h.disabled=!!of.neg;return el('div','of',crest(of.n,of.c),el('p','',el('b','',of.n+(of.ren?' (renovar)':'')),el('small','',TIERS[of.t].n+', nivel '+Math.round(of.str)),el('small','',money(of.sal)+' por semana')),el('div','',btn('Firmar',()=>end(of)),h))}),btn(S.C?'Quedar libre':'Rechazar',()=>end(null),'alt'))};drawO();$('veil').classList.add('on')})}
async function found(){if(busy||!foundReq().every(r=>r[1]))return;let c=0x3fa7b5;const inp=el('input');inp.id='club';inp.maxLength=18;inp.placeholder='Nombre del club';inp.setAttribute('aria-label','Nombre del club');const sw=el('div','seg sw',...[0x3fa7b5,0xe0584f,0x5fae62,0xf2a03d,0x4a86d8,0xc05c9c].map((k,i)=>{const b=el('button');b.style.background=hex(k);b.setAttribute('aria-label','Color '+(i+1));b.setAttribute('aria-pressed',k==c);b.onclick=()=>{c=k;[...sw.children].forEach(x=>x.setAttribute('aria-pressed',x==b));pinta()};return b}));
  let ek='lobo';const es=el('div','seg escs'),pinta=()=>es.replaceChildren(...ESC.MIOS.map((q,i)=>{const b=el('button','',crest('',c,q));b.setAttribute('aria-label','Escudo '+(i+1));b.setAttribute('aria-pressed',q==ek);b.onclick=()=>{ek=q;pinta()};return b}));pinta();
  const k=await card([el('h2','','Funda tu equipo'),el('p','','Pagas '+money(FOUND.cash*.6)+' por la plaza en la Liga de Ascenso y una casa vieja con potencial. Después hay que fichar a todos.'),inp,es,sw],['Fundar y ser titular','Fundar y solo dirigir','Todavía no']);if(k==2)return;
  foundClub(inp.value.trim().slice(0,18)||S.nick+' Gaming',c,k==0);S.K.e=ek;if(k==1)S.retired=1;tab='fich';actors={};save(1);refresh();confetti();chime();await say('Bienvenido a tu gaming house','Primero llena la plantilla en Fichajes y firma marcas para pagar los sueldos. Cuatro semanas seguidas con deuda y pierdes el club.')}

/* ================= Día a día ================= */
const lock=b=>{busy=b;refresh()};
async function doIt(k){if(busy||blocked(k))return;tab='hoy';lock(true);act=k;beep(480,.08,.05,'triangle');
  if(k=='solo'){doAct(k);hud();await wait(500);const M=soloMatch();await playMatch(M);}
  else if(k=='stream')await directo();
  else{await wait(calm?200:/^(rest|ktac|kcont|krest|kspon)$/.test(k)?1500:1000);const o=doAct(k);o.forEach((x,i)=>{pop(x[0],x[1],i)});chime(o.every(x=>x[1]));hud();await wait(900);if(k=='kspon'||k=='kscout'){tab=k=='kspon'?'marcas':'fich'}}
  await endBlock()}
async function endBlock(){const e=rollEvent();if(e){const i=await say(e.t,e.x,e.o.map(o=>o[0]));await say(e.t,evDo(e,i))}
  const r=advance();act=null;if(r!='bloque'){act='noche';hud();await wait(calm?0:900);$('dream').textContent=r=='finde'?'Fin de semana':DAYS[S.day];$('dream').classList.add('on');await wait(700);act=null;actors={};$('dream').classList.remove('on')}
  save();if(r=='finde')await weekend();lock(false);save()}
async function resume(){if(S.q.length||S.day>=5){busy=true;refresh();if(S.day>=5)await weekend();else await runQueue();lock(false);save()}}
async function weekend(){hud();let f;
  while(S.L&&S.L.done!==S.L.sw&&(f=fixture())){const plan=await prematch(f),M=teamMatch(plan);await playMatch(M);if(f.cup==null)S.L.done=S.L.sw;save();if(f.cup!=null&&S.L.cup==3){await winCup()}}
  const w=weekEnd();S.q=w.q;save(1);refresh();const sum=w.lines.reduce((s,l)=>s+l[1],0);
  await card([el('h2','','Semana '+S.week),el('div','big '+(sum<0?'bad':'good'),(sum>0?'+':'')+money(sum)),...w.lines.map(l=>el('div','row',el('div','',l[0]),el('span',l[1]<0?'bad':'good',(l[1]>0?'+':'')+money(l[1])))),el('p','','Tienes '+money(S.cash)+'.')],['Empezar la semana '+(S.week+1)]);
  await runQueue()}
async function winCup(){confetti();chime();await say(S.K?'Campeones del mundo':'Eres campeón del mundo',S.K?S.K.n+' levanta el Mundial. De una recámara con una computadora prestada a la cima. Tu historia está completa, pero la casa sigue abierta: ¿puedes defender el título?':'Levantas la copa con '+S.C.n+'. Falta lo más difícil: hacerlo con tu propio equipo.')}
async function runQueue(){while(S&&S.q.length){const c=S.q[0];
  if(c.k=='aviso')await say(c.t,c.x);
  if(c.k=='quiebra'){bankrupt();await say('El club quiebra','Cuatro semanas en deuda. Los jugadores se van, cierras la casa y vuelves a tu recámara. Todavía sabes jugar: empieza otra vez.')}
  if(c.k=='oferta'&&S.fase=='solo'){const o=await offers(c.o,'Un equipo te escribe','Te vieron en la clasificatoria y ofrecen contrato sin prueba.');if(o){sign(o);await say('Firmas con '+o.n,'La temporada empieza este sábado.')}}
  if(c.k=='renueva'&&S.K&&S.K.ros[c.r]&&!S.K.ros[c.r].me){const p=S.K.ros[c.r],n=Math.round(Math.max(p.sal*1.1,wage(ovr(p)))/50)*50,i=await say('Termina el contrato de '+p.nick,'Nivel '+Math.round(ovr(p))+'. Pide '+money(n)+' por semana durante 20 semanas.',['Renovar','Dejarlo ir']);if(i==0){p.sal=n;p.ct=20}else S.K.ros[c.r]=null}
  if(c.k=='temporada'&&S.L){const L=S.L,champ=L.te[L.champ];if(S.K){const r=clubSeason();if(r.mv>0||r.pos==1)confetti();await say(r.mv>0?'¡Ascenso!':r.mv<0?'Descenso':'Fin de temporada','Terminas en el lugar '+r.pos+' de la '+TIERS[r.old].n+'. '+(r.mv>0?'Suben los sueldos, los rivales y las marcas.':r.mv<0?'Toca reconstruir.':'Campeón: '+champ.n+'.')+' Empieza la '+TIERS[r.t].n+'.')}
    else if(S.C){const{o,av}=seasonOffers(),n=S.C.n;if(!o.length){leaveTeam();await say('Nadie renueva','Calificación media de '+av.toFixed(1)+'. '+n+' no te ofrece contrato y vuelves a tu recámara.')}else{const x=await offers(o,'Fin de temporada','Campeón: '+champ.n+'. Tu calificación media fue '+av.toFixed(1)+'. Elige dónde sigue tu carrera.');if(x){sign(x);await say('Firmas con '+x.n,TIERS[x.t].n+'. La temporada empieza este sábado.')}else leaveTeam()}}}
  S.q.shift();actors={};refresh();save(1)}}
async function tryout(t){if(busy||!canTry(t))return;lock(true);act='solo';S.tried=S.week;S.energy=cl(S.energy-12,0,100);save();const M=tryMatch(t);await playMatch(M);if(M.ra>=6.8){const o=await offers([mkOffer(t)],'¡Pasaste la prueba!','Calificación '+M.ra+'. El entrenador quiere firmarte.');if(o){sign(o);confetti();await say('Firmas con '+o.n,'Ya eres profesional. Juega bien los sábados y te renovarán.')}}else await say('No esta vez','Calificación '+M.ra+' y pedían 6.8. Entrena y vuelve la próxima semana.');
  await endBlock()}
async function prematch(f){const L=S.L,know=S.prep||(S.K&&S.K.staff.ana),mine=S.K?clubPow():(()=>{const C=S.C,m=C.mates.filter(p=>p.role!=S.me.role).reduce((s,p)=>s+ovr(p),0)/4;return myPow()*.34+m*.66})();
  const st=know?'Analizaste a '+f.op.n+': suelen jugar '+STRAT[f.op.st][0].toLowerCase()+'.':'No sabes cómo juegan. '+(S.K?'Una sesión táctica o un analista lo revela.':'Estudiar repeticiones durante la semana lo revela.');
  return card([el('h2','',f.t),el('div','vs',el('div','',crestMe(),el('span','num',''+Math.round(mine)),el('b','',S.K?S.K.n:S.C.n)),el('span','num','vs'),el('div','',crest(f.op.n,f.op.c),el('span','num',''+Math.round(f.op.s)),el('b','',f.op.n))),el('p','',st),el('h3','','Elige el plan')],STRAT.map(s=>{const e=el('span','',s[0],el('small','',s[1]));return e}))}

/* ================= Partida ================= */
let playing=null,speed=1;
function lineup(M){const t=(c)=>[0,1,2,3,4].map(()=>({look:{...randLook(),hs:1}})),B=t();let A;if(S.K)A=S.K.ros.map(p=>p&&{look:{...p.look,hs:1},me:p.me});else{A=t();if(S.C)S.C.mates.forEach(p=>A[p.role]={look:{...p.look,hs:1}});A[S.me.role]={look:{...S.me.look,hs:1},me:1}}return[A,B]}
function playMatch(M){return new Promise(res=>{const big=M.mode!='solo';
  if(big){let cb=M.cb;if(cb==M.ca)cb=0x8a78d6;M.cb=cb;const fin=M.mode=='cup'?4:M.mode=='liga'&&S.L.sw==9?S.L.t+1:0;ARC=[M.ca,cb,fin,M.na,M.nb,S.K?S.K.e:undefined];arena=lineup(M);mood3d=null;setScene('arena',true)}else if(at=='base'){zoom=1;pan=[0,0];toma='equipo'}
  document.body.classList.add('juego');
  $('tabs').replaceChildren();document.body.classList.remove('bar1');$('dock').querySelector('.top')?.remove();const map=el('canvas');map.width=map.height=380;map.setAttribute('role','img');map.setAttribute('aria-label','Mapa de la partida');const feed=el('div');feed.id='feed';feed.setAttribute('aria-live','polite');
  const ks=el('span','num'),gb=el('b'),gb2=el('b'),tm=el('small'),ctl=el('div','ctl'),dec=el('div','dec');gb.style.background=hex(M.ca);gb2.style.cssText='flex:1;background:'+hex(M.cb);
  const sp=btn('Velocidad ×'+speed,()=>{speed=speed==1?2:speed==2?4:1;sp.textContent='Velocidad ×'+speed},'alt'),sk=btn('Saltar',()=>{autoMatch(M);end()},'alt');ctl.append(sp,sk);
  $('body').replaceChildren(el('div','score',el('span','',...(big?[crest(M.na,M.ca,S.K?S.K.e:undefined)]:[]),M.na),el('div','',ks),el('span','',M.nb,...(big?[crest(M.nb,M.cb)]:[]))),el('div','gold',gb,gb2),el('div','play',map,feed),dec,ctl);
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
  function ev(e){place(e);if(e){ping.x=e.x;ping.y=e.y;ping.t=0;ping.c=e.s?'#ff8a70':'#fff';log(e);beep(e.s?230:560,.08,.03,'triangle')}head()}
  let acc=0,ended=false,tim=null;head();place();
  function ask(){const D=M.dec,opts=el('div','opts'),pc=i=>Math.round(decP(M,D.s[i])*100)+'% de éxito';ctl.hidden=true;const go=(i,h)=>{tim=null;dec.replaceChildren();ctl.hidden=false;ev(decide(M,i,h));chime(M.evs.at(-1).k=='bien')};
   opts.append(...[1,2].map(i=>btn(el('span','',D.s[i][0],el('small','',pc(i)+(i==2?', mucho en juego':''))),()=>go(i-1),i==1?'alt':'')));
   if(D.z)opts.append(btn(el('span','','Jugada de reflejos',el('small','','Depende de tu pulso')),()=>{const b=el('button'),z=el('i'),m=el('b');b.id='tim';b.setAttribute('aria-label','Toca cuando la marca blanca esté en la zona amarilla');const a=R(.2,.8-D.z);z.style.cssText=`left:${a*100}%;width:${D.z*100}%`;b.append(z,m);let done=0;const hit=()=>{if(done||!tim)return;done=1;const p=tim.p;tim.stop=1;const ok=p>=a&&p<=a+D.z;b.style.background=ok?'#1f7d55':'#b3341f';setTimeout(()=>go(2,ok),450)};b.onpointerdown=e=>{e.preventDefault();hit()};b.onclick=hit;dec.replaceChildren(el('b','','Toca en la zona amarilla'),b);b.focus({preventScroll:true});tim={t:0,p:0,m,v:(.75+M.dec.ph*.18+Math.max(0,M.opp-M.mec)*.006)*dif().s,hit}},'sun'));
   dec.replaceChildren(el('b','',D.s[0]),opts)}
  playing=dt=>{paint(dt);if(ended)return;if(tim&&!tim.stop){tim.t+=dt*tim.v;const q=tim.t%2;tim.p=q>1?2-q:q;tim.m.style.left=tim.p*100+'%';if(tim.t>8)tim.hit()}if(M.dec)return;acc+=dt*speed;if(acc>.85){acc=0;const e=stepMatch(M);if(M.dec)ask();else ev(e);if(M.over)setTimeout(end,900)}};
  async function end(){if(ended)return;ended=true;head();dec.replaceChildren();ctl.hidden=true;const o=finishMatch(M);save();if(big){mood3d=M.win?0:1;if(M.win)confetti()}chime(M.win);await wait(calm?0:big?1700:500);
   const kd=M.club?[]:[el('div','chips',el('span','','Calificación '+M.ra),el('span','',M.kda.join(' / ')))];
   const ad=M.mode=='solo'&&adFree('p')?adPts(M):0,pick=await card([el('h2','',M.win?'Victoria':'Derrota'),el('div','big '+(M.win?'good':'bad'),M.k[0]+' : '+M.k[1]),...kd,...o.map(x=>el('p',x[1]?'good':'bad',x[0])),M.mode=='solo'&&rankBox()].filter(Boolean),ad>0?['Continuar',M.win?'Ver anuncio: +'+ad+' puntos':'Ver anuncio y no perder puntos']:undefined);
   if(pick==1&&await watch('p',()=>{S.lp+=ad;S.best=Math.max(S.best,S.lp)}))await card([el('h2','','+'+ad+' puntos'),rankBox()]);
   playing=null;act=null;toma='';document.body.classList.remove('juego');if(big){arena=null;mood3d=null;at=homeScene();sceneKey='';actors={}}refresh();res(M)}})}

/* ================= Directo: cámara web, chat y reacciones ================= */
const GENTE=['lunita_gg','panfilo77','sofi.mid','elprofe','maxcoffee','gato_ninja','tere_main','dondelag','ari.exe','kiwi23','nopalito','juanpi_tv'],TINTE=['#c2359b','#2d6fd1','#a8590a','#1b7f58','#7a4fd0','#c23b2a'];
const PIDEN=[['¡Hola desde Puebla!','saluda','¡Hola, %!'],['Es mi primera vez aquí','saluda','¡Qué gusto, %!'],['¿Qué mouse usas?','habla','Uno muy cómodo, %'],['¿Cómo mejoro mi puntería?','habla','Practica diario, %'],['¡Qué jugada!','celebra','¡Vamos!'],['¿Cuántas horas juegas?','habla','Las que aguante, %'],['¡Saluda a mi hermana!','saluda','¡Un saludo para ella!'],['¡Ya eres mi favorito!','celebra','¡Gracias, %!'],['¿Cuándo es tu próximo partido?','habla','Muy pronto, %']],SUELTO=['jajaja','GG','buenísimo','vamos con todo','qué nivel','yo también quiero esa silla','ese fue el bueno','otra, otra'];
function directo(){return new Promise(async res=>{const tel=$('dream'),D=calm?8:15;tel.textContent='En vivo';tel.classList.add('on');await wait(calm?0:420);zoom=1;pan=[0,0];gesto='juega';setScene('directo');document.body.classList.add('juego','vivo');
  $('dock').querySelector('.top')?.remove();document.body.classList.remove('bar1');
  const ver=el('span','',''),rel=el('span',''),dice=el('div','dice'),pil=el('b','','En vivo'),L=$('live');L.replaceChildren(el('div','pils',pil,ver,rel),dice);L.hidden=false;
  const chat=el('div');chat.id='chat';chat.setAttribute('aria-live','off');const ctl=el('div','ctl');
  let t=0,nx=.5,fin=0,cola=null,fuera=false,base=9+Math.sqrt(S.fans)*2.2,vis=base*.6;const mz=shuffle(PIDEN),nm=()=>pick(GENTE);
  const linea=(n,x,yo)=>{const b=el('b','',n);b.style.color=yo?'var(--red)':TINTE[(n.length*3+n.charCodeAt(0))%6];chat.append(el('div',yo?'yo':'',b,' '+x));while(chat.children.length>12)chat.firstChild.remove();chat.scrollTop=chat.scrollHeight};
  const haz=(g,x,d=2.2)=>{gesto=g;fin=t+d;dice.textContent=x||'';dice.classList.toggle('on',!!x)};
  const amor=n=>{if(calm)return;for(let i=0;i<n;i++){const h=el('i','cor');h.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 21C5 15.500 2.500 12 2.500 8.300 2.500 5.300 4.700 3.500 7.200 3.500c2 0 3.700 1.100 4.800 3 1.100-1.900 2.800-3 4.800-3 2.500 0 4.700 1.800 4.700 4.800 0 3.700-2.500 7.200-9.500 12.700z" fill="'+pick(['#ff5f87','#ffb23e','#8f7bf0','#46c8bd'])+'"/></svg>';h.style.right=R(12,64)+'px';h.style.animationDelay=i*.13+'s';L.append(h);setTimeout(()=>h.remove(),2600)}};
  const boton=(n,g,x)=>btn(n,()=>{if(fuera)return;haz(g,x);linea(S.nick,x,1);amor(g=='celebra'?6:3);vis+=base*.05;beep(g=='celebra'?700:560,.1,.04,'triangle')},'alt');
  ctl.append(boton('Saludar','saluda','¡Hola a todos!'),boton('Celebrar','celebra','¡Vamos!'),btn('Terminar',()=>cierra()));$('body').replaceChildren(chat,ctl);
  playing=dt=>{t+=dt;vis+=(base*(1+t/D*.5)-vis)*dt*.5+R(-1,1)*dt*4;ver.textContent=short(Math.max(3,Math.round(vis)))+' viendo';rel.textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');if(fuera)return;
    if(gesto!='juega'&&t>fin){haz('juega','')}
    if(cola&&t>cola.t){const c=cola;cola=null;haz(c.g,c.x.replace('%',c.n),2.4);amor(c.g=='celebra'?5:2)}
    if(t>nx){if(!cola&&gesto=='juega'&&mz.length&&Math.random()<.62){const m=mz.pop(),n=nm();linea(n,m[0]);cola={t:t+1,g:m[1],x:m[2],n};gesto='lee';fin=t+3}else linea(nm(),pick(SUELTO));nx=t+R(.55,1.25)}
    if(t>D)cierra()};
  async function cierra(){if(fuera)return;fuera=true;ctl.hidden=true;haz('saluda','¡Gracias por venir!',9);amor(6);const o=doAct('stream');o.forEach((x,i)=>pop(x[0],x[1],i));chime();await wait(calm?600:1700);tel.textContent='';tel.classList.add('on');await wait(calm?0:380);
    playing=null;L.hidden=true;L.replaceChildren();gesto='juega';document.body.classList.remove('juego','vivo');setScene(homeScene());refresh();tel.classList.remove('on');res()}
  tel.classList.remove('on')})}

/* ================= Creador de personaje ================= */
function start0(){draft={look:{skin:1,hair:7,hc:1,gl:1,beard:0,hs:0,sh:1},role:2,nick:''};setScene('cuarto',true);refresh()}
function creator(){const l=draft.look,step=(n,k,m,names)=>{const s=el('span'),up=()=>s.textContent=n+(names?': '+names[l[k]]:' '+(l[k]+1));const mv=d=>()=>{l[k]=(l[k]+d+m)%m;up();beep(500,.05,.03)};up();const a=el('button','','‹'),b=el('button','','›');a.onclick=mv(-1);b.onclick=mv(1);a.setAttribute('aria-label',n+' anterior');b.setAttribute('aria-label',n+' siguiente');return el('div','step',a,s,b)};
  const inp=el('input');inp.id='nick';inp.maxLength=12;inp.placeholder='Tu apodo de jugador';inp.setAttribute('aria-label','Tu apodo');inp.value=draft.nick;inp.oninput=()=>draft.nick=inp.value;
  const seg=el('div','seg',...ROLES.map((r,i)=>{const b=el('button','',r);b.setAttribute('aria-pressed',i==draft.role);b.onclick=()=>{draft.role=i;[...seg.children].forEach((x,j)=>x.setAttribute('aria-pressed',i==j))};return b}));
  $('dock').querySelector('.top')?.remove();$('tabs').replaceChildren();$('body').replaceChildren(el('h2','','Modo leyenda'),el('p','','Tienes 18 años, $1,200 y una computadora prestada. Llega a ser el mejor del mundo.'),inp,seg,el('div','grid',step('Pelo','hair',9,HAIRN),step('Color','hc',8),step('Piel','skin',5),step('Lentes','gl',3,['No','Redondos','Cuadrados']),step('Barba','beard',2,['No','Sí']),step('Sudadera','sh',6)),
   btn('Empezar mi carrera',async()=>{const d=draft;newGame(d.nick.trim(),d.role,d.look);S.q=[];draft=null;actors={};tab='hoy';save(1);refresh();chime();await say('Cuatro bloques por día','Abajo están tus acciones: juega para subir de rango, entrena y duerme. Toca tu cara para ver tu perfil y los equipos; arriba a la derecha está la tienda. Cada semana pagas $300: los directos dan dinero. En Oro puedes pedir tu primera prueba.',['A jugar'])}))}

/* ================= Cámara táctil ================= */
const pt=new Map();let gap=0;const setZoom=z=>zoom=cl(z,.7,2.6);
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);gap=0};
cv.onpointermove=e=>{const o=pt.get(e.pointerId);if(!o||toma||at=='directo')return;pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size==2){const[a,b]=[...pt.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)setZoom(zoom*g/gap);gap=g}else{const a=unproj(o[0],o[1],0),b=unproj(e.clientX,e.clientY,0);pan[0]=cl(pan[0]+a[0]-b[0],-6,6);pan[1]=cl(pan[1]+a[2]-b[2],-6,6)}};
cv.onpointerup=cv.onpointercancel=e=>{pt.delete(e.pointerId);gap=0};
cv.addEventListener('wheel',e=>{e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*.001))},{passive:false});

/* ================= Arranque ================= */
function boot(d){let raw=null;try{raw=localStorage.getItem(KEY)}catch{}const a=d&&d.v==1?read(d):null,b=raw?read(raw):null,o=a&&b?(a.t>=b.t?a:b):a||b;$('coin').replaceChildren(icon('coin'));
  if(o)load(o);else start0();camera();
  let last=performance.now(),sv=0;const loop=t=>{const dt=Math.min(.1,(t-last)/1000);last=t;step3(dt);if(playing&&!paused)playing(dt);render();raf=requestAnimationFrame(loop)};let raf=requestAnimationFrame(loop);link();
  window.__g={get S(){return S},set S(v){S=v},stop:()=>cancelAnimationFrame(raf),frame:dt=>{step3(dt);if(playing&&!paused)playing(dt);render()},refresh,load,restaurar:j=>{const o=read(j);if(o&&!S)load(o)},setTab:t=>{tab=t;refresh()},act:k=>act=k,playMatch,weekend,get busy(){return busy},pal:P}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)save(1)});
window.claude?.hot?.snapshot(()=>{if(!S)return{};S.t=Date.now();return JSON.parse(JSON.stringify(S))});
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
