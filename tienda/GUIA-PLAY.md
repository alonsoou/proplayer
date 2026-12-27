# Subir Modo leyenda a Google Play

Los nombres de los menús pueden variar un poco: Google los cambia seguido. Lo marcado con ✏️ lo pones tú.

## 1. Crear la app

Play Console, **Crear app**:

- Nombre: `Modo leyenda`
- Idioma predeterminado: Español (Latinoamérica)
- Tipo: Juego. Precio: Gratis
- Acepta las declaraciones si estás de acuerdo.

## 2. Ficha de la tienda

**Nombre (máximo 30)**

```
Modo leyenda
```

**Descripción breve (máximo 80)**

```
De tu cuarto a la gran final: vive tu carrera de esports y funda tu equipo.
```

**Descripción completa**

```
Empiezas en un cuarto prestado, con una compu vieja y muchas ganas. ¿Hasta dónde llegas?

Modo leyenda es un juego de gestión acogedor en 3D sobre la vida de un jugador de esports. Sube de rango, haz directos, consigue que un equipo te fiche y, cuando estés listo, funda el tuyo.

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

Se juega en vertical y sin registro. Incluye anuncios opcionales: solo se reproducen si tú los pides, a cambio de un premio dentro del juego. Los equipos, jugadores y marcas son ficticios.
```

**Imágenes** (carpeta `tienda/`)

- Icono: `icono-512.png`
- Gráfico de funciones: `portada-1024x500.png`
- Capturas de teléfono: `captura-1.png` a `captura-6.png`, en ese orden

**Configuración de la tienda**

- Categoría: Simulación
- Correo de contacto: ✏️ el que quieras hacer público
- Sitio web: `https://alonsoou.github.io/proplayer/`

## 3. Contenido de la app

| Pregunta | Respuesta |
| --- | --- |
| Política de privacidad | `https://alonsoou.github.io/proplayer/privacidad.html` |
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
- Compras digitales con dinero real: No.

### Seguridad de los datos

Lo que recopila es el sistema de anuncios de Google. Compara con la [lista oficial de AdMob](https://developers.google.com/admob/android/privacy/play-data-disclosure) antes de enviar.

- ¿Recopila o comparte datos? Sí
- ¿Se cifran en tránsito? Sí
- ¿Permite crear una cuenta? No

Marca estos tipos como **recopilados y compartidos**, con los fines de publicidad, analíticas y prevención de fraudes:

- Ubicación aproximada (se deduce de la dirección IP)
- Interacciones con la app
- Registros de fallas y diagnósticos
- Identificadores del dispositivo o de otro tipo

La partida y el apodo se quedan en el teléfono; no nos llegan.

## 4. Prueba interna: tú primero

1. **Pruebas, Prueba interna, Crear versión.**
2. Acepta la firma de apps de Google Play.
3. Sube `modo-leyenda-sooustudio-1.0.0.aab`.
4. Agrega tu correo como probador, abre el enlace en tu teléfono e instala.
5. Juega un rato. Revisa que guarde la partida al cerrar y que el anuncio de prueba dé el premio.

Al subir el primer archivo queda fijo el identificador `com.sooustudio.modoleyenda`.

## 5. Prueba cerrada: 12 personas, 14 días

Es obligatoria para cuentas personales nuevas.

1. **Pruebas, Prueba cerrada**: crea la versión con el mismo archivo.
2. Elige los países y agrega los correos de tus probadores. Invita a unos 15 por si alguien se sale.
3. Cuando Google la apruebe, mándales este mensaje:

```
¡Hola! Estoy por lanzar mi juego Modo leyenda y necesito tu ayuda para probarlo.
1. Abre este enlace con la cuenta de Google de tu Android y acepta ser probador: [ENLACE]
2. Instálalo desde Google Play.
3. Juega un ratito varios días y no te salgas de la prueba durante 14 días.
Cuéntame qué te gustó y qué falló. ¡Gracias!
```

Anota lo que te digan y lo que corriges: Google lo pregunta al pedir acceso a producción.

## 6. Antes de lanzar al público

- [x] Código de la app de AdMob (lleva `~`).
- [ ] Poner el código del anuncio con premio (lleva `/`). **Este archivo trae anuncios de prueba, que no pagan**: sirven para la prueba, no para el lanzamiento.
- [ ] Publicar en AdMob el mensaje de consentimiento.
- [ ] Verificar la app en AdMob con `app-ads.txt`.
- [ ] Subir el nuevo archivo, con `versionCode` mayor.
- [ ] Solicitar acceso a producción en el Panel.
