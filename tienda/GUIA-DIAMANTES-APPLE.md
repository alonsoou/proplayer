# Diamantes en App Store Connect

## 1. Acuerdo de apps de pago (solo el titular de la cuenta)
1. En appstoreconnect.apple.com abre **Negocios** (Business), pestaña **Acuerdos**.
2. En **Apps de pago** (Paid Apps) toca **Ver y aceptar términos** y acepta.
3. Completa la cuenta bancaria y los formularios de impuestos.
4. Espera a que el acuerdo diga **Activo**. Sin él, Apple no deja cobrar.

## 2. Los cuatro productos
Apps, Be a Pro, **Monetización, Compras dentro de la app**, botón **+**, tipo **Consumible**.

| Nombre de referencia | ID del producto | Nombre visible | Descripción | Precio sugerido (MXN) |
|---|---|---|---|---|
| Diamantes 250 | `diamantes_250` | 250 diamantes | Para sobres y energía | $25 |
| Diamantes 700 | `diamantes_700` | 700 diamantes | Para sobres y energía | $59 |
| Diamantes 1600 | `diamantes_1600` | 1,600 diamantes | Para sobres y energía | $119 |
| Diamantes 3600 | `diamantes_3600` | 3,600 diamantes | Para sobres y energía | $249 |

El ID debe quedar idéntico: no se puede cambiar ni volver a usar, aunque borres el producto. Si Apple no ofrece ese precio exacto, elige el más cercano: el juego muestra el que pongas.

En cada uno: disponibilidad (México), precio, localización en español (México) con el nombre y la descripción, y la captura para revisión.

## 3. Prueba
En TestFlight, abre **Cartas** y baja a **Diamantes**. Las compras de TestFlight son de prueba y no cobran. Los cambios pueden tardar una hora en aparecer.

## 4. Revisión
La primera compra se envía junto con una versión de la app: los cuatro productos y la versión van en el mismo envío.
