# Be a Pro

**Jugar: https://sooustudio.com.mx/be-a-pro/**

Tycoon cozy de esports en 3D. Empiezas solo en tu recámara, subes de rango, firmas con equipos y fundas tu propio club hasta ganar el Mundial.

## Jugar

Abre `be-a-pro/index.html` en un navegador con WebGL2. Cada cambio en `main` se publica solo en GitHub Pages. No hay que instalar ni compilar nada.

La partida se guarda en el navegador de cada jugador.

## Archivos

| Archivo | Qué contiene |
|---|---|
| `js/logica.js` | Reglas, economía, ligas y simulación de partidas. No toca la pantalla |
| `js/escudos.js` | Escudos originales de los equipos, en vectores |
| `js/motor.js` | Motor 3D propio con WebGL2, sin librerías |
| `js/modelos.js` | Personajes, muebles e iconos |
| `index.html`, `estudio/` | Página web de sooustudio. Usa los archivos de `js/` para la casa de la portada |
| `js/escenas.js` | Tu departamento, la gaming house, el parque, el gym, la arena y las cámaras |
| `js/interfaz.js` | Paneles, tarjetas, partida y guardado |
| `pruebas/bot.js` | Bot que juega carreras completas para medir la dificultad |

## Ajustar la dificultad

En `js/logica.js`: `DIF` cambia las partidas, `DUR` las horas que dura cada actividad, `VIVO_H` (en `js/interfaz.js`) la velocidad del reloj en directo, `SEDE` las mejoras de la gaming house y `PACE` lo que se aprende por actividad. Para medir el efecto (0 Tranquila, 1 Normal, 2 Leyenda):

```bash
node pruebas/bot.js 1
```

## Cambiar los modelos 3D

No hay archivos .blend ni .glb: todo se dibuja con código, en metros, y basta guardar y recargar para verlo.

| Qué quieres cambiar | Dónde |
|---|---|
| Cara, pelo, ropa y poses | `js/modelos.js`: `parts()` y `person()` |
| Silla, escritorio, cama, sillón, plantas, iconos | `js/modelos.js`: `chair()`, `desk()`, `bed()`, `plant()`, `IC` |
| Tu cuarto gamer, paneles de luz y cámara | `js/escenas.js`: `gamer()`, `luces2()`, `camara3()` |
| Muebles de tu casa | `js/escenas.js`: `muebles()`; su lugar está en `LUGAR` |
| Gaming house | `js/escenas.js`: `BUILD.casa` |
| Qué tan lisas son las curvas | `js/motor.js`: `LISO` (más lados, más suave y más pesado) |

Figuras disponibles en `js/motor.js`: `box`, `ball`, `cyl`, `cone`, `lathe`, `ring` y `tubo`. `tubo` pasa por una lista de puntos y sirve para cables, sonrisas o diademas.

## Android y iPhone

Las apps con anuncios se explican en [ANDROID.md](ANDROID.md) y [IPHONE.md](IPHONE.md).
