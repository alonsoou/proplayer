"use strict";
/* Música tranquila que se compone sola mientras juegas: acordes de piano eléctrico, un bajo suave, una kalimba y escobillas.
   No usa archivos: todo son osciladores, así pesa casi nada y nunca se repite igual */
const Musica=(()=>{
  const PULSO=60/74,COMPAS=PULSO*4,hz=n=>440*Math.pow(2,(n-69)/12);
  /* [bajo, notas del acorde] en fa mayor */
  const A=[[41,[57,60,64,67]],[45,[55,60,64,67]],[46,[57,62,65,69]],[48,[58,62,65,67]]],B=[[38,[57,60,65,69]],[43,[58,62,65,69]],[46,[57,62,65,67]],[48,[55,60,64,69]]];
  const FORMA=[A,A,B,A],PENTA=[65,67,69,72,74,77,79,81];
  let s=7;const az=()=>(s=(s*16807)%2147483647)/2147483647;
  /* Frase de cuatro compases: pocas notas, casi siempre por pasos cercanos */
  const frase=()=>{const f=[];let g=2+Math.floor(az()*4);for(let c=0;c<4;c++)for(const b of c==3?[0,1.5]:[[0,1.5,3],[.5,2],[1,2,3.5]][Math.floor(az()*3)])if(az()<.78){g=Math.max(0,Math.min(7,g+Math.floor(az()*5)-2));f.push([c,b,PENTA[g],.6+az()*.4])}return f};
  function crea(ac){
    const sal=ac.createGain(),filtro=ac.createBiquadFilter(),seco=ac.createGain(),eco=ac.createDelay(1),vuelta=ac.createGain(),manda=ac.createGain(),suave=ac.createBiquadFilter();
    sal.gain.value=0;filtro.type='lowpass';filtro.frequency.value=3200;eco.delayTime.value=PULSO*.75;vuelta.gain.value=.34;manda.gain.value=.3;suave.type='lowpass';suave.frequency.value=1700;
    seco.connect(filtro);seco.connect(manda).connect(eco).connect(suave).connect(vuelta).connect(eco);suave.connect(filtro);filtro.connect(sal).connect(ac.destination);
    const ruido=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate),d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const nota=(f,t,dur,v,tipo='sine',ata=.006)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+ata);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(seco);o.start(t);o.stop(t+dur+.05)};
    const piano=(n,t,v)=>{nota(hz(n),t,2.3,v);nota(hz(n)*2.001,t,1,v*.22);nota(hz(n)*4,t,.18,v*.07)},kalimba=(n,t,v)=>{nota(hz(n),t,1.3,v,'sine',.003);nota(hz(n)*3,t,.22,v*.16,'sine',.002)};
    const cepillo=(t,v,dur,f)=>{const o=ac.createBufferSource(),g=ac.createGain(),q=ac.createBiquadFilter();q.type='bandpass';q.frequency.value=f;q.Q.value=.7;o.buffer=ruido;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(q).connect(g).connect(seco);o.start(t);o.stop(t+dur+.02)};
    let mel=[frase(),frase()];
    const compas=(n,t,noche)=>{const c=n%4,parte=Math.floor(n/4)%4,vez=Math.floor(n/16),[bajo,ac4]=FORMA[parte][c];if(n%16==0)mel=[frase(),frase()];const b=x=>t+x*PULSO,h=()=>az()*.018;
      for(const m of ac4)nota(hz(m),t,COMPAS*1.05,.02,'triangle',.7);
      ac4.forEach((m,i)=>piano(m,b(0)+i*.028+h(),.05));ac4.slice(1).forEach((m,i)=>piano(m,b(parte==2?1.5:2.5)+i*.022+h(),.034));
      nota(hz(bajo),b(0),1.9,.13,'sine',.02);nota(hz(bajo+(c==3?7:0)),b(2.5),1.1,.085,'sine',.02);
      /* La kalimba descansa de vez en cuando */
      if(!(vez%3==2&&parte==0))for(const[k,x,m,v]of mel[parte==2?1:0])if(k==c)kalimba(m,b(x)+h(),.075*v);
      if(!noche&&n>3){for(const x of[1,3])cepillo(b(x)+h(),.05,.16,2600);for(const x of[.5,1.5,2.5,3.5])cepillo(b(x)+.03+h(),.016,.06,7000)}};
    return{sal,filtro,compas}}
  let ac=null,M=null,n=0,prox=0,quiere=0,noche=0;
  /* Programa los compases un poco antes de que toquen */
  const tic=()=>{if(!M||ac.state!='running')return;const t=ac.currentTime;if(!quiere&&M.sal.gain.value<.002){prox=0;return}if(prox<t)prox=t+.12;while(prox<t+1.2){M.compas(n++,prox,noche>.6);prox+=COMPAS}};
  return{crea,COMPAS,
    con(c){if(ac)return;ac=c;M=crea(c);s=1+Date.now()%99991;setInterval(tic,250)},
    /* v: volumen de 0 a 1; k: qué tan de noche es */
    pon(v,k=0){noche=k;if(!M||Math.abs(v-quiere)<.01)return;quiere=v;M.sal.gain.setTargetAtTime(v,ac.currentTime,v?.8:.25);M.filtro.frequency.setTargetAtTime(k>.6?2100:3200,ac.currentTime,1)},
    estado:()=>({n,quiere,v:M?M.sal.gain.value:0})}})();
