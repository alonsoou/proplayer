"use strict";
/* ================= Escudos: diseños originales en vectores, uno por equipo =================
   Cuadrícula de 64. M() dibuja media figura (izquierda) y la refleja; P() dibuja tal cual.
   Colores: C del equipo, D oscuro, L claro, A acento. */
const ESC=(()=>{
  const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,M=(d,f,x='')=>P(d,f,x)+`<g transform="matrix(-1 0 0 1 64 0)">${P(d,f,x)}</g>`,O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,OO=(x,y,r,f)=>O(x,y,r,f)+O(64-x,y,r,f);
  const S=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,SS=(d,c,w)=>S(d,c,w)+`<g transform="matrix(-1 0 0 1 64 0)">${S(d,c,w)}</g>`;
  const eye=(f,y=0)=>M(`M17 ${30+y} 28 ${34+y} 26 ${38+y} 20 ${36+y}z`,f),felino=c=>M('M32 21 25 20 13 9 12 28 16 41 24 50 32 55z',c),hocico=(l,d)=>M('M32 40 26 42 27 48 32 52z',l)+M('M32 41 28.500 41 32 45z',d);
  const G={
   tigre:(C,D,L,A)=>felino(C)+M('M32 21 28.500 21 32 31z',D)+M('M23 20 27 28 20 21z',D)+M('M12.500 30 20 40 14 36z',D)+M('M15.500 40 23 45 19 45z',D)+eye(L)+hocico(L,D),
   jaguar:(C,D,L,A)=>felino(C)+OO(27,25,2,D)+OO(20,23,2,D)+OO(16.500,40,1.800,D)+OO(20.500,44.500,1.800,D)+O(32,30,2,D)+eye(A)+hocico(L,D)+M('M27.500 48 29.500 48 28.500 53z',L),
   gato:(C,D,L,A)=>felino(C)+M('M16 15 23 21 16 26z',D)+M('M16 31C20 27 26 29 28 35 23 38 18 36 16 31z',A)+M('M21.800 30 23.200 30 22.500 36.500z',D)+M('M32 42 29 42 32 45.500z',L)+SS('M25 45 15 43M25 48 16 49',L,1.400),
   neko:(C,D,L,A)=>felino(C)+M('M32 24 11 27 13 38 32 41z',D)+M('M17 30 28 33 27 36 19 34z',A)+P('M29 15h6v10h-6z',A)+M('M32 12C25 12 20 9 17 4 17 13 23 18 32 18z',A)+M('M32 45 26 47 32 50z',L),
   mapache:(C,D,L,A)=>M('M32 20 25 19 14 10 11 27 16 42 25 50 32 54z',C)+M('M32 30 27 27 14 28 13 35 18 41 27 40 32 36z',D)+M('M32 20 29 20 30 30 32 32z',L)+M('M18 32 27 34 25 37.500 20 36.500z',A)+M('M32 42 25 45 32 53z',L)+M('M32 42 29 42 32 46z',D),
   oso:(C,D,L,A)=>OO(17,17,7.500,C)+OO(17,17,3.500,D)+M('M32 15C20 15 12 23 12 34 12 47 21 54 32 55z',C)+eye(L,-1)+M('M32 38C25 38 22 42 23 47 25 51 29 52 32 52z',L)+M('M32 40 27.500 40 32 45z',D),
   buho:(C,D,L,A)=>M('M32 24 12 9C9 24 10 41 20 49L32 56z',C)+M('M32 24 14 15 16 22 32 31z',L)+OO(22.500,33,8,D)+OO(22.500,33,5.500,A)+OO(23.500,33,2.300,D)+M('M32 35 28 38 32 47z',L)+M('M20 46 25 45 25 50z',D),
   buho2:(C,D,L,A)=>M('M32 20 11 11 15 27 11 38 21 51 32 57z',C)+M('M32 27 15 19 18 29 29 37 32 36z',D)+M('M18 26 28.500 32 26 36 20 33z',A)+M('M32 36 28.500 39 32 48z',A)+M('M15 38 22 41 24 48z',L),
   ajolote:(C,D,L,A)=>SS('M17 25 5 15M14.500 31 3 30M16 38 6 45',C,5)+OO(5,15,2.500,A)+OO(3.500,30,2.500,A)+OO(6,45,2.500,A)+M('M32 17C20 17 13 24 13 33 13 43 22 49 32 49z',C)+OO(23,31,3.500,D)+OO(24,30,1.200,L)+SS('M32 41C28 41 26 39.500 25 37.500',D,2.200)+OO(18.500,37,2,A),
   dragon:(C,D,L,A)=>M('M32 22 25 23 10 5 13 25 9 33 18 37 22 48 32 58z',C)+M('M25 23 17 14 20 25z',A)+M('M16 29 28 34 26 38 20 36z',L)+M('M32 24 29.500 27 32 36z',A)+M('M26 47 30 46 28.500 50z',D),
   toro:(C,D,L,A)=>M('M21 26C11 26 5 20 6 8 11 15 17 17 24 17z',L)+M('M32 16 23 17 18 25 22 40 26 53 32 56z',C)+M('M20 28 29 32 27 35.500 22 34z',A)+M('M32 43 26 44 27 51 32 53z',D)+S('M28.500 51C29 56 35 56 35.500 51',A,2),
   kraken:(C,D,L,A)=>M('M32 7C20 7 15 17 17 27L20 34 32 36z',C)+M('M19 24 29 28 27 31.500 21 30z',A)+SS('M29 33C29 43 25 45 26 54M24 32C23 41 15 41 15 50M20 30C15 36 8 33 7 41',C,4.600),
   fenix:(C,D,L,A)=>M('M32 27 27 23C16 24 9 17 6 8 5 25 12 35 23 37L18 44 28 42 32 58z',C)+M('M31 30C21 31 14 27 11 20 13 29 19 33 28 34z',A)+M('M32 10 27 15 29 22 32 24z',C)+OO(30,16.500,1.100,L)+M('M32 34 29 40 32 53z',A),
   caracol:(C,D,L,A)=>P('M6 47C20 51 40 51 57 47 60 38 57 32 52 32 48 32 48 40 43 42L20 43z',L)+S('M52 33 50 24M55 33 58 25',L,2.600)+O(28,30,16,C)+S('M28 30c0-4 6-4 6 1 0 7-12 7-12-1 0-11 17-11 17 1',D,3)+S('M4 22h9M2 29h8M5 36h6',A,2.600),
   luciernaga:(C,D,L,A)=>OO(27.500,14,2,L)+SS('M30 18 24 7',L,2)+M('M32 16C26 16 24 20 25 24L32 26z',D)+M('M28 25C16 17 6 23 8 33 15 36 23 34 29 29z',L,'opacity=".9"')+M('M32 26C25 28 24 34 25 40L32 42z',C)+M('M32 42 25 42C26 51 29 55 32 57z',A)+SS('M19 44 14 47M21 51 17 56',A,2.400),
   sol:(C,D,L,A)=>[...Array(12)].map((_,i)=>`<g transform="rotate(${i*30} 32 32)">${P(i%2?'M29.500 14 32 7 34.500 14z':'M28 15 32 2 36 15z',i%2?A:C)}</g>`).join('')+O(32,32,16,C)+O(32,32,12.500,A)+M('M23 29 30 31 28 34 24 33z',D)+SS('M32 40C29 40 27 39 26 37.500',D,2.200),
   cometa:(C,D,L,A)=>P('M4 8 38 26 28 42z',C)+P('M12 5 44 24 36 34z',A)+P('M5 22 30 34 25 44z',L,'opacity=".75"')+O(42,40,15,C)+O(42,40,10.500,L)+P('m42 31 2.400 6.600L51 40l-6.600 2.400L42 49l-2.400-6.600L33 40l6.600-2.400z',C),
   rayo:(C,D,L,A)=>M('M32 14C24 14 21 18 20 24 13 23 7 21 4 18 8 28 20 32 32 32z',C)+M('M32 24C27 24 23 23.500 20.500 22.500L20 25C24 27 28 27 32 27z',D)+P('M38 29 22 46h9l-5 15 17-20h-9l6-12z',A),
   cactus:(C,D,L,A)=>S('M20 28v5c0 5 4 6 9 6M44 22v6c0 5-4 7-9 7',C,7)+P('M25 14a7 7 0 0 1 14 0v38H25z',C)+S('M29.500 15v34M34.500 15v34',D,1.600)+P('M14 51h36l-5 7H19z',A)+P('m32 1 1.800 4.200L38 7l-4.200 1.800L32 13l-1.800-4.200L26 7l4.200-1.800z',L),
   nopal:(C,D,L,A)=>P('M32 58C22 58 20 46 23 38 25 32 39 32 41 38 44 46 42 58 32 58z',C)+P('M24 37C13 37 9 26 12 18 18 14 27 22 27 34z',C)+P('M40 37C51 35 55 25 51 17 45 14 37 22 37 34z',C)+P('M32 32C26 28 26 17 32 13c6 4 6 15 0 19z',C)+O(32,11,4,A)+O(12.500,15,3.600,A)+O(51.500,14,3.600,A)+[[28,43],[36,43],[32,50],[17,24],[21,30],[46,24],[42,30],[32,22]].map(q=>O(q[0],q[1],1.500,L)).join(''),
   tuna:(C,D,L,A)=>P('M32 58C18 58 14 44 17 32 19 24 25 20 32 20s13 4 15 12c3 12-1 26-15 26z',C)+P('M22 21 24 10l5 7 3-10 3 10 5-7 2 11c-5 4-15 4-20 0z',A)+M('M21 36 29 39 27.500 42.500 23 41z',L)+SS('M32 50C29 50 27 49 26 47.500',L,2.300),
   concha:(C,D,L,A)=>M('M32 12C17 12 7 24 7 38 7 45 12 49 20 50L32 51z',C)+SS('M32 14v34M25 15C19 23 17 34 19 47M18 19C11 27 9 36 11 44',D,2.600)+M('M22 31 29.500 34 28 37.500 24 36.500z',L)+M('M12 51h20v5H17z',A),
   arbol:(C,D,L,A)=>P('M28 58 30 38 20 31l3-3 8 5 1-9h2l1 8 8-6 3 3-10 9 3 20z',A)+P('M32 4C24 4 21 9 21 12 13 11 8 17 10 23 5 27 8 36 16 35c4 0 5-3 7-6 6 4 14 4 19 0 2 4 4 6 8 6 8 0 10-8 5-12 1-7-4-11-12-10C42 8 39 4 32 4z',C)+OO(20,22,2,L)+O(32,14,2,L),
   respawn:(C,D,L,A)=>S('M50 22A21 21 0 1 0 53 34',C,7)+P('M56 10v17H39z',C)+M('M32 24 22 30v9l10 6z',A)+O(32,34.500,4,D),
   cero:(C,D,L,A)=>P('M32 5 52 15v34L32 59 12 49V15zM32 16 22 21v22l10 5 10-5V21z',C,'fill-rule="evenodd"')+P('M47 7 53 11 17 57 11 53z',L)+O(32,32,3.500,A),
   corona:(C,D,L,A)=>M('M32 10 26 24 12 14 15 40 32 40z',C)+M('M32 43H15l1 7h16z',A)+OO(12,12,3,A)+O(32,8,3.500,A)+S('M20 32h5l3-6 4 11 3-8 2 3h7',L,2.500),
   pixel:(C,D,L,A)=>[[28,4,8,8,A],[20,12,24,8,C],[12,20,40,8,C],[4,28,20,8,C],[40,28,20,8,C],[24,28,16,8,L],[24,36,16,8,C],[24,44,16,8,C],[24,52,16,6,A]].map(q=>`<rect x="${q[0]}" y="${q[1]}" width="${q[2]}" height="${q[3]}" fill="${q[4]}"/>`).join(''),
   aurora:(C,D,L,A)=>P('M12 54V12l10-4 20 28V10l10 4v40l-10 3-20-29v26z',C)+P('M12 30C22 20 34 42 52 28v8C36 50 24 28 12 40z',A)+P('m32 1 1.500 4.500L38 7l-4.500 1.500L32 13l-1.500-4.500L26 7l4.500-1.500z',L),
   alba:(C,D,L,A)=>M('M32 6 8 56h12l12-27z',C)+S('M14 46C24 34 40 34 50 46',A,4)+S('M20 52C27 44 37 44 44 52',L,3),
   cable:(C,D,L,A)=>P('M18 6h28v9H18z',L)+P('M22 1h5v8h-5zM37 1h5v8h-5z',A)+P('M14 14h36v14c0 9-7 15-15 16v8h-6v-8c-8-1-15-7-15-16z',C)+P('M36 18 25 31h7l-4 10 12-14h-7z',A)+S('M32 51v4c0 5 12 5 14 1',L,3.500),
   atlas:(C,D,L,A)=>O(32,24,18,C)+S('M14 24h36M32 6c-9 9-9 27 0 36M32 6c9 9 9 27 0 36M17 15c9 4 21 4 30 0M17 33c9-4 21-4 30 0',D,2)+M('M32 60 24 54 21 46C12 45 8 38 8 30L12 31C14 40 22 45 32 46z',L)+O(32,50,3,A),
   niebla:(C,D,L,A)=>P('M2 50 22 14 32 30 40 20 62 50z',C)+P('M22 14 29 25.500 23 24 19 28 15.500 25.500z',L)+P('M40 20 46.500 29 41 28 36 26z',L)+S('M4 42h26M36 42h20M10 49h16M32 49h26M16 56h32',A,3.200),
   cumbre:(C,D,L,A)=>P('M32 6 60 54H4z',C)+P('M32 6 41 21.500 35 25 32 20 27 26 23 21.500z',L)+P('M32 30 46 54H18z',D)+P('m32 34 3.200 7 7.300.800-5.500 5 1.500 7.200-6.500-3.700-6.500 3.700 1.500-7.200-5.500-5 7.300-.800z',A),
   loto:(C,D,L,A)=>M('M32 48C16 50 6 42 4 30 14 29 24 34 32 48z',C)+M('M32 48C18 42 13 30 16 17 26 21 32 33 32 48z',A)+P('M32 48C22 36 23 18 32 6c9 12 10 30 0 42z',C)+P('M32 42C27 34 28 24 32 17c4 7 5 17 0 25z',L)+S('M16 55h32',A,3.500),
   lobo:(C,D,L,A)=>M('M32 18 25 21 15 5 11 27 5 34 14 38 21 49 32 59z',C)+M('M16 14 21 23 15 26z',D)+M('M17 31 28 35.500 25.500 39 20 37z',L)+M('M32 42 25 46 32 58z',L)+M('M32 53 28.500 52 32 57z',D),
   espada:(C,D,L,A)=>P('M32 2 38 12v28H26V12z',L)+P('M32 2 38 12v28h-6z',C)+P('M14 38h36l-4 7H18z',A)+P('M28.500 45h7v11h-7z',C)+O(32,58,4,A),
   estrella:(C,D,L,A)=>P('m32 3 8.500 18.500L61 24 46 38l4 21-18-10.500L14 59l4-21L3 24l20.500-2.500z',C)+P('M32 3v45.500L14 59l4-21L3 24l20.500-2.500z',L,'opacity=".35"')+O(32,33,6,A)},
  E={'Ajolotes Atómicos':'ajolote','Los Respawn':'respawn','Tecolotes GG':'buho','Nopal Gaming':'nopal','Mapache Squad':'mapache','Pan Dulce Esports':'concha','Club Mezquite':'arbol','Jaguar Byte':'jaguar','Cometa Azul':'cometa','Tuna Roja':'tuna','Gatos Nocturnos':'gato','Quinto Sol':'sol','Caracol Turbo':'caracol','Zona Cero':'cero','Lag Imperial':'corona','Pixel Norte':'pixel','Cactus Crew':'cactus','Rayo Vaquero':'rayo','Bravos del WiFi':'toro','Luciérnagas':'luciernaga','Hanok Tigers':'tigre','Nordlys':'aurora','Neko Shogun':'neko','Berlin Kabel':'cable','São Fênix':'fenix','Atlas Blanco':'atlas','Thames Owls':'buho2','Cascadia Fog':'niebla','Andes Prime':'cumbre','Lotus Ascend':'loto','Volga Bears':'oso','Dragones de Jade':'dragon','Aurora Nine':'alba','Kraken Royal':'kraken'},
  MIOS=['lobo','espada','estrella','dragon','fenix','corona'],mz=(c,k,o)=>'#'+[16,8,0].map(s=>Math.round((c>>s&255)*k+o).toString(16).padStart(2,'0')).join('');
  /* Marco: tres siluetas para que la liga no parezca de una sola fábrica */
  const F=['M32 1 60 9v24c0 15-11 25-28 30C15 58 4 48 4 33V9z','M32 0 60 16v32L32 64 4 48V16z','M32 1C49 1 63 15 63 32S49 63 32 63 1 49 1 32 15 1 32 1z'];
  /* Logos de las marcas: diseños propios. [fondo, dibujo] */
  const LOGO={
   'Klikora':['#0a3344',P('M22 20c0-6 4-10 10-10s10 4 10 10v20c0 6-4 11-10 11S22 46 22 40z','#19d3e6')+P('M30.500 10h3v15h-3z','#0a3344')+P('M29 17h6v9a3 3 0 0 1-6 0z','#fff')+SS('M15 22c-2 6-2 12 0 18',  '#19d3e6',3.200)],
   'Serpix':['#2a1650',S('M43 20C38 12 20 12 20 23s24 9 24 20-18 12-25 5','#a6f531',7.500)+P('M38 12 52 15 50 25 40 25z','#a6f531')+O(46,19,2,'#2a1650')+S('M52 18l6-2M52 18l6 2','#ff7fb0',1.800)+P('M44 25l1.500 6 2-6z','#fff')],
   'HiperClic':['#e2233b',S('M14 38V32a18 18 0 0 1 36 0v6','#fff',5)+P('M9 34h10v17h-4a6 6 0 0 1-6-6z','#fff')+P('M55 34H45v17h4a6 6 0 0 0 6-6z','#fff')+P('M34 27 25 41h6l-2 11 10-15h-6z','#fff')],
   'Bucanero':['#17181f',P('M30 8C20 18 14 28 12 42h18z','#ffd21f')+P('M34 13c8 8 13 18 15 29H34z','#ffd21f','opacity=".7"')+P('M8 46h48c-3 7-9 10-16 10H22c-7 0-12-4-14-10z','#ffd21f')],
   'Fierrox':['#22252c',S('M47 20A19 19 0 1 0 51 34','#ff7a1a',7)+S('M32 22v12l9 6','#fff',5)+O(51,24,4,'#ff7a1a')],
   'Trono Lab':['#3b1f6b',P('M22 8h20l3 26H19z','#ffcf4a')+P('M27 13h10l1 15H26z','#3b1f6b')+P('M15 36h34v8H15z','#ffcf4a')+S('M32 44v7M20 56l12-6 12 6','#ffcf4a',4)],
   'Ojo Lince':['#123a7a',M('M32 26 8 8c-2 14 0 26 6 34l18 14z','#ffb21f')+M('M14 28c5-3 11-1 14 5-5 3-11 1-14-5z','#123a7a')+OO(22,30.500,2,'#fff')+M('M32 42 27 42 32 48z','#123a7a')],
   'Michi Stream':['#2b52ff',P('M12 12l12 8h16l12-8v28c0 9-8 14-20 14S12 49 12 40z','#fff')+P('M27 27v16l14-8z','#2b52ff')],
   'Zumbido Volt':['#ffc21a',P('M32 6 54 19v26L32 58 10 45V19z','#1c1a17')+P('M36 13 20 35h10l-4 16 18-24H33z','#ffc21a')],
   'Pixel Turbo':['#063f36',S('M12 16h40v32H12z','#2ff0b0',4)+[0,72,144,216,288].map(a=>`<g transform="rotate(${a} 32 32)">${P('M32 32C28 26 30 21 36 20c2 4 0 9-4 12z','#2ff0b0')}</g>`).join('')+O(32,32,3,'#fff')+P('M18 50h5v7h-5zM28 50h5v7h-5z','#2ff0b0')]};
  const logo=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="96" height="96" aria-hidden="true"><rect width="64" height="64" rx="14" fill="${LOGO[n][0]}"/><g transform="translate(32 32) scale(.82) translate(-32 -32)">${LOGO[n][1]}</g></svg>`;
  function svg(n,c,k){if(LOGO[n])return logo(n);k=k||E[n]||MIOS[[...n].reduce((s,x)=>s+x.charCodeAt(0),0)%MIOS.length];const i=[...k].reduce((s,x)=>s+x.charCodeAt(0),0)%3,D=mz(c,.2,10),C=mz(c,.82,46),L='#ffffff',lum=(c>>16&255)*.3+(c>>8&255)*.59+(c&255)*.11,A=(c>>16&255)>190&&lum>120?'#8ee6ff':'#ffd24a';
    return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="96" height="96" aria-hidden="true"><path d="${F[i]}" fill="${C}"/><path d="${F[i]}" fill="${D}" transform="translate(32 32) scale(.91) translate(-32 -32)"/><g transform="translate(32 ${i==0?30.5:32}) scale(${i==0?.66:.68}) translate(-32 -32)">${G[k](C,D,L,A)}</g></svg>`}
  /* Versión en píxeles para paredes y pantallas 3D. Se carga aparte y avisa cuando está lista */
  const PX={},N=88;let aviso=()=>{};
  function pix(n,c,k){const key=n+c+(k||'');if(PX[key]!==undefined)return PX[key];PX[key]=null;const im=new Image();im.onload=()=>{const q=document.createElement('canvas');q.width=q.height=N;const x=q.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,N,N);PX[key]=x.getImageData(0,0,N,N).data;aviso()};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(n,c,k));return null}
  return{svg,LOGO,pix,N,MIOS,E,G,avisar:f=>aviso=f}})();
