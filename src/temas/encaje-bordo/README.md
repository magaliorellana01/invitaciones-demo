# Encaje bordó

Tarjeta de casamiento (categoría `casamiento`), novena de la serie. Referencia: `docs/referencia/encaje-bordo-referencia.jpg`.

**Concepto:** collage scrapbook sobre crema. Objetos recortados (sobre con foto, calas, tarjetas bordó con damasco, marco de
encaje, relicario, lacre, tira de fotos, sobre RSVP, cisnes, corazón de encaje, disco) apoyados con sombra suave. Las secciones
van sobre seda bordó/crema o crema, con encaje y filetes de plata. Títulos y nombres en Pinyon Script; textos, fecha y números
en Cormorant Garamond (cifras lining).

**Estado:** planes Estándar, Premium y Pro hechos (Pro: portada "Carpeta con moño", pases, hospedaje, tu mesa, álbum, regalo en dinero, formulario de confirmación e íconos animados) y
tema registrado en `src/temas/index.js`.
El plano está en `composicion.js`.

## Estructura

- `tema.js`: contrato del tema (id, fuentes, portada, secciones, assets, paleta de dress code, textos).
- `tema.css`: variables `--t-*` bajo `[data-tema="encaje-bordo"]`. Es el único lugar con colores en hexadecimal.
- `secciones/base.css`: estilos comunes de las secciones.
- `composicion.js`: posiciones de la tapa, adornos de sección, estructura por plan y tiempos de las portadas.
- `assets/`: recortes, fotos y texturas (ver `assets/README.md`).

## Colores

| Variable | Valor | Uso |
|---|---|---|
| `--t-crema` | `#f6f1e9` | fondo |
| `--t-crema-claro` | `#fbf8f3` | fondos suaves |
| `--t-bordo` | `#5b1621` | tarjetas y bloques oscuros |
| `--t-vino` | `#6e2f3a` | variante del bordó |
| `--t-texto-bordo` | `#3b0e16` | texto sobre crema (14,8:1) |
| `--t-texto-claro` | crema | texto sobre bordó (11,8:1) y vino (8,8:1) |
| `--t-plata` | `#c9c9c9` | solo adornos (1,5:1 sobre crema: nunca texto) |
| `--t-moka` `--t-crema-vestido` | `#8c6b58` `#efe2cf` | dress code, con bordó y vino |

Sombras: `--t-sombra-objeto` (box-shadow, tarjetas) y `--t-sombra-recorte` (drop-shadow, recortes con alpha). Radios: `--t-radio`,
`--t-radio-boton`, `--t-radio-arco`.

## Adornos

La tapa es simple (sobre con foto y calas, tarjeta de nombres con el lacre y tarjeta de fecha). Los demás objetos son adornos sin
texto (`aria-hidden`) en el borde de cada sección: marco ovalado en Bienvenida, tira de fotos en Lugar, relicario en Dress code,
cisnes en Regalos, sobre RSVP en Confirmación y el corazón de encaje como cierre del pie.

## Portadas

- **Estándar:** portada simple: sobre bordó con lacre y monograma, "Tocá para abrir"; se funde (600 ms) y deja ver el collage.
- **Premium:** "Sobre de recuerdos": los objetos salen del sobre y caen en su lugar del collage.
- **Pro:** "Carpeta con moño" (recorte `carpeta`): etiqueta de papel colgada del moño con "Para" y el nombre del invitado (`?i=CODIGO`) escrito a mano, o "Con amor". Al tocar cae, la carpeta se va y sigue la apertura de Premium (~4,2 s).

## Planes

- **Estándar:** tapa collage, lugar, dress code (muestras en arco), regalos (marco de encaje), confirmación
  (sobre RSVP + WhatsApp), pie con el corazón de encaje.
- **Premium:** suma "Nuestro día" (línea de tiempo con íconos), historia, cuenta regresiva, calendario, íconos de dress code,
  playlist, música y animaciones.
- **Pro:** suma pases (tarjeta bordó dentro de la bienvenida), hospedaje, tu mesa, álbum (QR sobre seda), regalo en dinero (en Regalos), formulario de confirmación, íconos animados e invitado personalizado.
