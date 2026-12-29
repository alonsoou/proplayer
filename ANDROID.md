# Versión para Android

La app es el mismo juego web dentro de Capacitor 8, más anuncios con premio de AdMob. La web no muestra anuncios.

## Anuncios

Siempre los pide el jugador y el premio solo llega si termina de verlos.

| Dónde | Premio | Límite |
| --- | --- | --- |
| Botón Energía | +35 de energía | 1 por día del juego |
| Al terminar una clasificatoria | +50 % de los puntos ganados, o no perder puntos | 1 por día del juego |
| Tienda o Marcas | Dinero, según la etapa de la carrera | 1 por semana del juego |

Las cantidades están en `js/logica.js` (`AD_E`, `adPts`, `adCash`). El puente con AdMob es `app/anuncios.js`.

## Venta de diamantes

`app/compras.js` cobra con Google Play por medio de `@capgo/native-purchases`. Primero se guardan los diamantes y después se consume la compra; las que quedan a medias se recuperan al abrir la app. No hay servidor que valide recibos: todo pasa en el teléfono. La web, el `.apk` de la página y iPhone no venden. Los pasos de Play Console están en `tienda/GUIA-PLAY.md`.

## Poner tus anuncios

`app/config.json` ya trae los identificadores reales de Android. El AAB (release) los usa; el APK de prueba (debug) siempre lleva los anuncios de prueba de Google, que no pagan. Hace falta un mensaje de consentimiento publicado en AdMob (Privacidad y mensajes): sin él no se piden anuncios. Para usar otra cuenta:

1. Crea la app (Android) y un bloque de anuncios **con premio** (Rewarded).
2. En la sección `android`, sustituye `admobAppId` (lleva `~`) y `admobPremio` (lleva `/`).
3. En «Privacidad y mensajes», publica el mensaje de consentimiento europeo.
4. Ejecuta `npm run sync`.

No toques tus propios anuncios reales: AdMob puede suspender la cuenta. Registra tu teléfono como dispositivo de prueba.

## El .apk de la página

`npm run sync && cd android && ./gradlew assembleDescarga`, y copia `app/build/outputs/apk/descarga/app-descarga.apk` a `descargas/be-a-pro.apk`. Va firmado con la clave de publicación, lleva anuncios de prueba y se instala aparte de la versión de Play Store. Sube `versionCode` en cada cambio.

## Compilar

Necesitas Node 22, Java 21 y el SDK de Android 36 (Android Studio lo trae todo).

```bash
npm install
```

```bash
npm run sync
```

```bash
cd android && ./gradlew assembleDebug
```

El APK de prueba queda en `android/app/build/outputs/apk/debug/`.

## Publicar en Google Play

La guía pantalla por pantalla, con los textos listos para copiar, está en [`tienda/GUIA-PLAY.md`](tienda/GUIA-PLAY.md).

1. Decide el identificador de la app. Ahora es `com.sooustudio.beapro` y **no se puede cambiar después de publicar**. Está en `capacitor.config.json` y `android/app/build.gradle`.
2. Crea la clave de firma y guarda una copia fuera del repositorio:

```bash
keytool -genkeypair -v -keystore android/modo-leyenda.jks -alias subida -keyalg RSA -keysize 4096 -validity 10000
```

3. Crea `android/keystore.properties` (git lo ignora) con `storeFile=modo-leyenda.jks`, `storePassword`, `keyAlias=subida` y `keyPassword`.
4. Sube `versionCode` en `android/app/build.gradle` con cada envío y compila:

```bash
cd android && ./gradlew bundleRelease
```

5. En Play Console sube `android/app/build/outputs/bundle/release/app-release.aab`, las imágenes de `tienda/` y la política `https://sooustudio.com.mx/privacidad.html`.
6. En la ficha declara: contiene anuncios, usa identificador de publicidad, público de 13 años o más, y en Seguridad de los datos lo que recopila AdMob.

Tipografías: Lilita One y Nunito, licencia SIL Open Font.
