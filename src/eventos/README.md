# Eventos de demo

Un evento de demo por categoría. Los temas y el panel reciben el evento de la categoría de la URL (`/:plan/:categoria/:tema`).

- `index.js`: mapa `{ categoria: evento }` y `eventoDeCategoria(categoria)` (si no existe, devuelve el de casamiento).
- `demo-boda.js`: casamiento (`tipo: 'pareja'`, dos nombres). Es la referencia de la forma del evento.
- `demo-quince.js`, `demo-infantil.js`, `demo-cumple.js`: misma forma, `tipo: 'persona'` (un solo nombre, sin "&"). Usan los mismos códigos `?i=` y las mismas mesas que la boda. No tienen ceremonia aparte: `ceremonia` repite a `recepcion` (los temas lo muestran como un solo bloque "Ubicación"). `demo-quince.js` suma `anfitriones` (los padres).
- Campos propios de cada evento: `categoria` (clave de la categoría; separa lo guardado en el navegador) y `tipo` (`'pareja'` | `'persona'`).

## Agregar una categoría
1. Sumarla a `categorias` en `src/temas/index.js` (si no está).
2. Copiar `demo-boda.js` a `demo-<categoria>.js`, poner `categoria`, `tipo` y los datos.
3. Importarlo y agregarlo al mapa de `index.js`.
4. Los datos guardados (invitados, respuestas, mesas) usan la clave `demo:<categoria>:<nombres>:<fecha>`; la de casamiento queda `demo:<nombres>:<fecha>`.
