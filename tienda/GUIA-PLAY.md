# Subir Be a Pro a Google Play

Los nombres de los menús pueden variar un poco: Google los cambia seguido. Lo marcado con ✏️ lo pones tú.

## 1. Crear la app

Play Console, **Crear app**:

- Nombre: `Be a Pro`
- Idioma predeterminado: Español (Latinoamérica)
- Tipo: Juego. Precio: Gratis
- Acepta las declaraciones si estás de acuerdo.

## 2. Ficha de la tienda

**Nombre (máximo 30)**

```
Be a Pro
```

**Descripción breve (máximo 80)**

```
De tu cuarto a la gran final: vive tu carrera de esports y funda tu equipo.
```

**Descripción completa**

```
Empiezas en un cuarto prestado, con una compu vieja y muchas ganas. ¿Hasta dónde llegas?

Be a Pro es un juego de gestión acogedor en 3D sobre la vida de un jugador de esports. Sube de rango, haz directos, consigue que un equipo te fiche y, cuando estés listo, funda el tuyo.

TU CARRERA
• Juega clasificatorias y toma decisiones en plena partida.
• Entrena tu puntería, estudia videos y cuida tu energía.
• Haz pruebas con equipos, firma contratos y compite cada temporada.

TU CUARTO GAMER
• Mira a tu personaje jugar, festejar y sufrir frente a la cámara.
• Haz directos, saluda al chat y gana seguidores.
• Mejora tu equipo: computadora, monitor, silla y más.

TU CASA
• Decórala poco a poco: luces de colores, sala, tele, pecera y asistente de voz.
• Adopta un perro o un gato.
• Toca los objetos y mira qué pasa.

TU EQUIPO
• Ficha jugadores, cada uno con su forma de ser.
• Consigue patrocinios y mejora la casa del club.
• Prepara la táctica y pelea por los trofeos.

Se juega en vertical. Puedes jugar sin registrarte, o entrar con Google para no perder tu partida. Incluye anuncios opcionales: solo se reproducen si tú los pides, a cambio de un premio dentro del juego. También hay compras opcionales de diamantes, que abren sobres con cartas al azar; las probabilidades se muestran antes de comprar. Los equipos y las marcas son ficticios.
```

**Imágenes** (carpeta `tienda/`)

- Icono: `icono-512.png`
- Gráfico de funciones: `portada-1024x500.png`
- Capturas de teléfono: `captura-1.png` a `captura-6.png`, en ese orden

**Configuración de la tienda**

- Categoría: Simulación
- Correo de contacto: ✏️ el que quieras hacer público
- Sitio web: `https://sooustudio.com.mx/`

## 3. Contenido de la app

| Pregunta | Respuesta |
| --- | --- |
| Política de privacidad | `https://sooustudio.com.mx/privacidad.html` |
| Acceso a la app | Todo está disponible sin acceso especial |
| Anuncios | Sí, contiene anuncios |
| Identificador de publicidad | Sí, lo usa. Motivos: publicidad, analíticas y prevención de fraudes |
| Público objetivo | 13 a 15, 16 a 17 y 18 o más. **No** marques menores de 13 |
| ¿Puede atraer a niños sin querer? | Contesta con honestidad: el estilo es caricaturesco, pero el tema es para adolescentes y adultos. Google puede mostrar una etiqueta de "no dirigida a niños" |
| Noticias, salud, finanzas, gobierno | No |

### Clasificación de contenido

✏️ Pon tu correo y elige **Juego**. Según lo que hay hoy en el juego:

- Violencia, sangre, miedo, sexo, drogas, alcohol, lenguaje ofensivo: No. Las partidas se ven como puntos en un mapa.
- Apuestas o casino simulado: No.
- Los usuarios se comunican entre sí: No. El chat de los directos es simulado.
- Comparte la ubicación del usuario con otros usuarios: No.
- Compras digitales con dinero real: **Sí** (diamantes).
- Objetos al azar que se consiguen con compras (cajas o sobres): **Sí**. Las probabilidades se ven en el juego.

### Seguridad de los datos

Lo que recopila es el sistema de anuncios de Google. Compara con la [lista oficial de AdMob](https://developers.google.com/admob/android/privacy/play-data-disclosure) antes de enviar.

- ¿Recopila o comparte datos? Sí
- ¿Se cifran en tránsito? Sí
- ¿Permite crear una cuenta? **Sí**, con OAuth («Entrar con Google»). Es opcional.
- Enlace para borrar la cuenta: `https://sooustudio.com.mx/borrar-cuenta.html`

Marca estos tipos como **recopilados y compartidos**, con los fines de publicidad, analíticas y prevención de fraudes:

- Ubicación aproximada (se deduce de la dirección IP)
- Interacciones con la app
- Registros de fallas y diagnósticos
- Identificadores del dispositivo o de otro tipo

Por la cuenta de Google, marca además como **recopilados, no compartidos, opcionales**, con los fines de funciones de la app y administración de la cuenta:

- Nombre, dirección de correo e identificadores de usuario
- Fotos (la foto de perfil de Google)
- Historial de compras (los recibos de diamantes van dentro de la partida)
- Otro contenido generado por el usuario (la partida y el apodo)

## 4. Prueba interna: tú primero

1. **Pruebas, Prueba interna, Crear versión.**
2. Acepta la firma de apps de Google Play.
3. Sube `be-a-pro-1.10.2.aab`.
4. Agrega tu correo como probador, abre el enlace en tu teléfono e instala.
5. Juega un rato. Revisa que guarde la partida al cerrar.
6. **No toques los anuncios de esta versión**: son reales, y tocar los tuyos puede costar la cuenta de AdMob. Registra antes tu teléfono en AdMob, **Configuración, Dispositivos de prueba**.
7. Para que «Entrar con Google» funcione al instalar desde Play: copia **los tres SHA-1** de las claves de firma de apps (clásica para Android 16 o anterior, clásica para Android 17 y poscuántica) y crea un cliente Android en Google Cloud por cada uno, con el paquete `com.sooustudio.beapro`.

Al subir el primer archivo queda fijo el identificador `com.sooustudio.beapro`.

## 4 bis. Vender diamantes

Antes de vender, decide qué hacer con los nombres de los pros: hoy las cartas usan apodos de jugadores reales sin su permiso, y cobrar por ellas sube el riesgo de reclamos.

1. ✏️ **Perfil de pagos**: Play Console te pide crearlo la primera vez, con tus datos fiscales y tu cuenta de banco. Solo lo llenas tú, dentro de Google.
2. Sube primero el `.aab` 1.6.0 o posterior a la prueba interna: trae el permiso de cobros.
3. **Monetizar con Play, Productos, Productos únicos, Crear producto único**. Crea estos cuatro, con el identificador idéntico (no se puede cambiar después):

| Identificador | Nombre | Descripción | Precio sugerido (MXN) |
| --- | --- | --- | --- |
| `diamantes_250` | 250 diamantes | Para sobres y energía | $25 |
| `diamantes_700` | 700 diamantes | Para sobres y energía | $59 |
| `diamantes_1600` | 1,600 diamantes | Para sobres y energía | $119 |
| `diamantes_3600` | 3,600 diamantes | Para sobres y energía | $249 |

4. En cada uno agrega una opción de compra de tipo **Comprar**, ponle precio y **actívala**. Si aparece la opción de compatibilidad con versiones anteriores, márcala.
5. Agrega tu correo en **Configuración, Prueba de licencias**. Así puedes comprar con tarjetas de prueba, sin que te cobren.
6. Instala desde el enlace de la prueba interna y abre **Cartas, Conseguir diamantes**. El botón aparece solo cuando Google entrega los precios; los productos nuevos pueden tardar unas horas.
7. Prueba una compra aprobada, una cancelada y una rechazada, y que los diamantes sigan ahí al cerrar y abrir.

Los precios se cambian en Play Console sin actualizar la app. La cantidad de diamantes está en `DIAM`, en `js/logica.js`. Algunos países restringen o prohíben los sobres al azar pagados (Bélgica, por ejemplo): empieza por México y revisa antes de agregar otros.

## 5. Prueba cerrada: 12 personas, 14 días

Es obligatoria para cuentas personales nuevas.

1. **Pruebas, Prueba cerrada**: crea la versión con el mismo archivo.
2. Elige los países y agrega los correos de tus probadores. Invita a unos 15 por si alguien se sale.
3. Cuando Google la apruebe, mándales este mensaje:

```
¡Hola! Estoy por lanzar mi juego Be a Pro y necesito tu ayuda para probarlo.
1. Abre este enlace con la cuenta de Google de tu Android y acepta ser probador: [ENLACE]
2. Instálalo desde Google Play.
3. Juega un ratito varios días y no te salgas de la prueba durante 14 días.
Cuéntame qué te gustó y qué falló. ¡Gracias!
```

Anota lo que te digan y lo que corriges: Google lo pregunta al pedir acceso a producción.

## 6. Antes de lanzar al público

- [x] Código de la app de AdMob (lleva `~`).
- [x] Código del anuncio con premio (lleva `/`). El `.aab` ya trae anuncios reales.
- [ ] Publicar en AdMob el mensaje de consentimiento.
- [ ] Verificar la app en AdMob con `app-ads.txt`.
- [ ] Subir el nuevo archivo, con `versionCode` mayor.
- [ ] Solicitar acceso a producción en el Panel.
