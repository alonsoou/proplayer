const fs=require('fs');eval(fs.readFileSync(__dirname+'/../js/logica.js','utf8').replace('"use strict";','')+`;(${main.toString()})()`);
function main(){
const N=24,rows=[],REC=+(process.argv[3]??.5); /* REC: con qué frecuencia ve un anuncio al quedarse sin energía */
for(let g=0;g<N;g++){newGame("Bot",2,randLook());S.dif=+(process.argv[2]??1);const ms={};const mark=k=>{if(!(k in ms))ms[k]=S.week};const goodp=g%2; // impares juegan mejor
 let bank=0,rat=[],seas=0;
 const queue=q=>{for(const c of q){if(c.k=='oferta'){sign(c.o[0]);mark('T'+c.o[0].t)}
   else if(c.k=='despido')ms.fired=(ms.fired||0)+1;
   else if(c.k=='quiebra'){bankrupt();bank++}
   else if(c.k=='renueva'){const p=S.K.ros[c.r];if(p)p.ct=20}
   else if(c.k=='temporada'){if(S.K){const r=clubSeason();mark('k'+r.t);ms.ks=(ms.ks||0)+1}else if(S.C){const {o}=seasonOffers();if(!o.length)leaveTeam();else{const b=o.sort((a,b)=>b.t-a.t||b.sal-a.sal)[0];if(S.superpro&&foundReq().every(r=>r[1])){}sign(b);mark('T'+b.t)}}}}};
 while(S.week<300&&!S.won){
  if(S.fase!='club'&&foundReq().every(r=>r[1])){foundClub('X',1,1);mark('club')}
  // compras
  if(!S.K)for(const k of['per','pc','silla','cama','mon','cam','mic']){const c=GEAR[k].c[S.gear[k]];if(c&&S.cash>c*1.4+900&&(S.fase=='solo'||c<S.C.sal*3)){S.cash-=c;S.gear[k]++}}
  if(!S.K&&!S.C)for(const k of['sala','tele'])if(!hogar()[k]&&S.cash>HOGAR[k].c[0]+900){S.cash-=HOGAR[k].c[0];hogar()[k]=1}
  if(S.C)for(const k of['sala','tele','jue','coc','luz','patio','gym','pec'])if(sedeC(k)!=null&&sedePone(k)==0)sedeSube(k);
  if(S.C||S.K){const E=conMarcas();while(E.spo.length&&E.sp.length<spSlots())E.sp.push(E.spo.pop())}
  if(S.K){const K=S.K;
   for(let r=0;r<5;r++){const c=K.mk.filter(p=>p.role==r&&p.fee<S.cash*.5&&(!K.ros[r]||(!K.ros[r].me||K.ros[r].age>27)&&ovr(p)>ovr(K.ros[r])+5)).sort((a,b)=>ovr(b)-ovr(a))[0];if(c)bid(c,1)}
   for(const k in HOUSE){const c=HOUSE[k].c[K.house[k]];if(c&&S.cash>c*2+80000){S.cash-=c;K.house[k]++}}
   if(S.cash>150000&&K.staff.coach<K.t)K.staff.coach++}
  // bloque
  let a;const m=S.me;if(S.energy<tired(ACT.solo.e)&&Math.random()<REC)S.energy=cl(S.energy+AD_E,0,100);if(S.energy<tired(ACT.solo.e)&&S.col&&S.col.dia>=E_DIA&&goodp)recarga('dia');
  if(S.K)a=S.energy<tired(ACT.solo.e)?'econv':S.K.sp.length<spSlots()&&!S.K.spo.length?'kspon':S.K.ros.includes(null)?'kscout':pick(['scrim','scrim','eanal','estream','eaim']);
  else{const L=(S.C&&goodp?['eanal','scrim','scrim','scrim','estream','eaim']:S.C?['eanal','scrim','scrim','estream','eaim','erun']:['mec','mac','solo','solo','stream','gym']).filter(k=>!blocked(k));a=S.energy<tired(ACT.solo.e)||!L.length?'rest':S.fase=='solo'&&S.cash<350&&!blocked('stream')?'stream':pick(L)}
  if(a=='scrim'){const M=practica();autoMatch(M);finishMatch(M)}else
  if(/stream$/.test(a)){vivoTick(a=='estream',DUR);vivoFin();S.h-=DUR}else doAct(a);if(a=='solo'){const M=soloMatch();autoMatch(M);finishMatch(M)}
  for(let r=0;r<9;r++)if(S.lp>=RANKS[r][1])mark(RANKS[r][0]);
  if(S.fase=='solo')for(const t of[1,0])if(canTry(t)&&myPow()>TIERS[t].str-6){S.tried=S.week;const M=autoMatch(tryMatch(t));ms.tr=(ms.tr||0)+1;if(M.ra>=6.8){sign(mkOffer(t));mark('T'+t);break}}
  const e=rollEvent();if(e)evDo(e,0);
  if(advance(esDormir(a)?24:DUR)=='finde'){let f,c=0;while(S.L&&starter()&&(f=fixture())&&c++<4){const M=autoMatch(teamMatch(S.prep?(f.op.st+1)%3:RI(0,2)));finishMatch(M);if(S.C)rat.push(M.ra);if(M.mode!='cup'){S.L.played=1;S.L.done=S.L.sw;break}}
   queue(weekEnd().q)}
  if(S.superpro)mark('super');}
 rows.push({...ms,bank,won:S.won?S.week:0,ov:Math.round(ovr(S.me)),cash:Math.round(S.cash),g:goodp,rat:rat.reduce((a,b)=>a+b,0)/rat.length})}
for(const gp of[0,1]){const x=rows.filter(r=>r.g==gp);console.log('bot',gp?'bueno':'descuidado');for(const k of['Plata','Oro','Platino','Diamante','Maestro','Gran Maestro','Retador','T0','T1','T2','T3','super','club','k2','k3','won','fired','tr','ks','bank','ov','cash','rat']){const v=x.map(r=>r[k]).filter(v=>v!=null&&!(k=='won'&&!v)).sort((a,b)=>a-b);console.log(' ',k.padEnd(13),v.length+'/'+x.length,v.length?'med '+(+v[v.length>>1]).toFixed(1)+' min '+(+v[0]).toFixed(1)+' max '+(+v[v.length-1]).toFixed(1):'')}}
}
