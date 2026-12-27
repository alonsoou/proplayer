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
| `js/escenas.js` | Tu casa con el cuarto gamer, sede, gaming house, arena y cámaras |
| `js/interfaz.js` | Paneles, tarjetas, partida y guardado |
| `pruebas/bot.js` | Bot que juega carreras completas para medir la dificultad |

## Ajustar la dificultad

En `js/logica.js`: `DIF` cambia las partidas, `BLK` la hora a la que empieza cada bloque del día, `SEDE` las mejoras de la sede del equipo y `PACE` lo que se aprende por bloque. Para medir el efecto (0 Tranquila, 1 Normal, 2 Leyenda):

```bash
node pruebas/bot.js 1
```

## Android y iPhone

Las apps con anuncios se explican en [ANDROID.md](ANDROID.md) y [IPHONE.md](IPHONE.md).
