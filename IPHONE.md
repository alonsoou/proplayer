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

En AdMob la app de iPhone es distinta de la de Android. Crea la app (iOS) y su bloque **con premio**, y pon ambos identificadores en la sección `ios` de `app/config.json`. Los actuales son de prueba y no pagan. Luego ejecuta `npm run sync`.

En «Privacidad y mensajes» publica el mensaje europeo y, si quieres, el de seguimiento de iOS. Sin este último, el juego pide directamente el permiso de Apple.

## Publicar en la App Store

1. Inscríbete en el Apple Developer Program (de pago, anual).
2. Decide el identificador, ahora `io.github.alonsoou.modoleyenda`. **No se puede cambiar después de publicar.**
3. Crea la app en App Store Connect.
4. En Xcode sube el número de Build en cada envío, luego Product, Archive, Distribute App.
5. Usa las capturas de `tienda/iphone/` y la política `https://alonsoou.github.io/proplayer/privacidad.html`.
6. En Privacidad de la app declara lo que recopila AdMob (identificador del dispositivo, ubicación aproximada, interacción con anuncios, diagnóstico) y que se usa para rastreo.

## Partida guardada

iOS puede vaciar el almacenamiento web si falta espacio, así que la app guarda además una copia nativa y la recupera sola al abrir.
