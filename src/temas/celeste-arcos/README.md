# Celeste arcos

Tarjeta de casamiento (categoría `casamiento`). Referencia: `docs/referencia/celeste-arcos-referencia.jpg`.

**Concepto:** celeste cielo, arcos y festones, caligrafía. Paneles celestes con la parte de arriba en arco o con el borde
festoneado sobre un fondo blanco; nombres y títulos en caligrafía (Great Vibes); fecha, calendario y horas en Cormorant
Garamond; textos en Montserrat.

**Estado:** Estándar hecho y registrado en `src/temas/index.js`. Premium y Pro: las secciones propias (`CuentaRegresiva`, `Programa`, `Historia`, `Hospedaje`, `Mesa`, `Album`) son marcadores con solo el título. La estructura por plan está en `composicion.js`.

## Estructura

- `tema.js`: contrato del tema (id, fuentes, portada, secciones, assets, paleta de dress code, textos).
- `tema.css`: variables `--t-*` bajo `[data-tema="celeste-arcos"]`. Es el único lugar con colores en hexadecimal.
- `secciones/base.css`: estilos comunes de las secciones.
- `composicion.js`: plano de cada plan y tiempos de las portadas.
- `assets/`: imágenes (ver `assets/README.md`).

## Colores

| Variable | Valor | Uso |
|---|---|---|
| `--t-celeste` | `#a8c3e0` | fondos de los arcos y festoneados |
| `--t-celeste-claro` | `#dbe7f3` | fondos suaves |
| `--t-celeste-texto` | `#27415f` | texto sobre los paneles (5,7:1 sobre el celeste, 10,5:1 sobre blanco) |
| `--t-azul-titulo` | `#5f84b3` | solo títulos grandes en caligrafía sobre blanco, desde 24 px (3,9:1) |
| `--t-blanco` | `#ffffff` | fondo |
| `--t-oliva` `--t-crema` `--t-celeste-vestido` `--t-rosa` `--t-malva` | `#bcc29c` `#efe8c4` `#b9d8f4` `#e8bcbc` `#d0bcc9` | dress code |

Formas: `--t-arco` (radio del arco), `--t-base-foto` (base de la foto de la portada), `--t-feston` (tamaño del festón).

## Portadas

- **Estándar:** portada simple (foto con base en arco, nombres, fecha y "Tocá para abrir") que se funde (600 ms).
- **Premium:** "Ventana arqueada" (~3,2 s).
- **Pro:** "Papel festoneado", con "Para {nombre}" cuando hay `?i=CODIGO` (~3,6 s).

## Planes

- **Estándar:** bienvenida, lugar, dresscode, regalos, confirmacion.
- **Premium:** suma cuentaRegresiva, programa, historia, calendario, íconos de dress code, playlist, música y animaciones.
- **Pro:** suma pases, formulario, regalo en dinero, hospedaje, mesa, álbum, íconos animados e invitado personalizado.
