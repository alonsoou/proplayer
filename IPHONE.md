# Versión para iPhone

Es el mismo juego dentro de Capacitor 8, con los mismos anuncios con premio que Android (ver [ANDROID.md](ANDROID.md)). Solo iPhone, en vertical, desde iOS 15.

## Comprobación automática

Al cambiar el juego, GitHub Actions («iPhone») lo compila en una Mac, juega solo en un simulador, guarda capturas y compila la versión para iPhone real sin firmar. El guion de prueba (`herramientas/prueba-ios.js`) no entra en la app que se publica.

## Probarla en un iPhone

Hace falta una Mac con Xcode 26 y Node 22. Con un Apple ID gratuito la app dura 7 días instalada; con cuenta de pago puedes repartirla por TestFlight.

```bash
npm install
```

```bash
npm run sync
```

```bash
npx cap open ios
```

En Xcode: App, Signing & Capabilities, elige tu equipo, conecta el iPhone y pulsa Run.

## Poner tus anuncios

En AdMob la app de iPhone es distinta de la de Android. Sus identificadores están en la sección `ios` de `app/config.json`. Luego ejecuta `npm run sync`.

En «Privacidad y mensajes» publica el mensaje europeo y, si quieres, el de seguimiento de iOS. Sin este último, el juego pide directamente el permiso de Apple.

## Cuenta con Apple

En iPhone se entra solo con Apple (`ios/App/App/EntrarApple.swift`); la cuenta es la misma base de datos que en Android, pero una cuenta de Apple y una de Google son partidas distintas. Hace falta:

1. En Apple Developer, el identificador `com.sooustudio.beapro` con «Sign in with Apple» activado.
2. En Supabase, Authentication, Sign In / Providers, Apple: encendido y con `com.sooustudio.beapro` en Client IDs. La app no usa el Secret Key.
3. Para retirar el permiso al borrar la cuenta (Apple lo exige): una llave .p8 con «Sign in with Apple» y, en Supabase, Edge Functions, Secrets, `APPLE_EQUIPO`, `APPLE_LLAVE_ID` y `APPLE_LLAVE`. El código está en `servidor/funciones/apple-baja`.

## Enviar a TestFlight sin Mac

GitHub firma y envía la app: Actions, TestFlight, Run workflow. Antes hay que crear la app en App Store Connect y guardar cuatro secretos en el repositorio (Settings, Secrets and variables, Actions). Las llaves nunca se suben al repositorio.

| Secreto | De dónde sale |
|---|---|
| `APPLE_TEAM_ID` | Apple Developer, Membership details |
| `ASC_KEY_ID` | App Store Connect, Users and Access, Integrations, llave de equipo con rol Admin |
| `ASC_ISSUER_ID` | La misma página |
| `ASC_KEY_P8` | El contenido del archivo .p8, que se descarga una sola vez |

El número de compilación sube solo en cada envío.

## Publicar en la App Store

1. El identificador `com.sooustudio.beapro` **no se puede cambiar después de publicar.**
2. Envía la versión final con **Anuncios: reales**. Para probar en TestFlight usa **prueba**: tocar anuncios propios reales puede costar la cuenta de AdMob.
3. Usa las capturas de `tienda/iphone/` y la política `https://sooustudio.com.mx/privacidad.html`.
4. En Privacidad de la app declara correo, identificador de usuario y contenido del juego (para que funcione la app, ligados a la persona, sin rastreo) y lo que recopila AdMob (identificador del dispositivo, ubicación aproximada, interacción con anuncios y diagnóstico), que se usa para rastreo.
5. La primera versión no vende diamantes: `app/compras.js` solo funciona en Android.

## Partida guardada

iOS puede vaciar el almacenamiento web si falta espacio, así que la app guarda además una copia nativa y la recupera sola al abrir.
