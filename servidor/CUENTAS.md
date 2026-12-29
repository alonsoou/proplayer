# Encender «Entrar con Google»

El código ya está. Mientras `GOOGLE` esté vacío en `js/cuenta.js`, el juego no muestra nada de cuentas.

1. En Google Cloud, un cliente **Aplicación web** con origen autorizado `https://sooustudio.com.mx`. Su identificador va en `GOOGLE`.
2. Un cliente **Android** por cada forma de instalar el juego:

| Para | Paquete | SHA-1 |
| --- | --- | --- |
| APK de prueba | `com.sooustudio.beapro` | `1B:D0:E8:13:1F:DC:14:47:2D:F7:89:DA:42:ED:2C:1B:6B:BC:60:F4` |
| .apk de la página | `com.sooustudio.beapro.descarga` | `43:81:AB:CC:1F:88:40:53:8B:07:16:AE:F0:4B:BE:95:A4:48:4E:60` |
| Google Play | `com.sooustudio.beapro` | El de «Clave de firma de apps» en Play Console |

3. En Supabase, proyecto `be-a-pro`: Authentication, Sign In / Providers, Google. Encender y pegar en *Client IDs* el identificador de la aplicación web.
4. Poner `GOOGLE`, subir `?v=` y la versión, y compilar.

La base está en `partidas.sql`. La página para borrar cuentas es `borrar-cuenta.html`.
