# invitaciones-demo (OESTACK)

Invitaciones digitales con 10 temáticas × 3 planes (Estándar, Premium, Pro). Hoy: tema **Lacre y olivo**, plan **Estándar**.

## Cómo correrlo

```bash
npm install
cp .env.example .env   # y poné tu número en VITE_WHATSAPP
npm run dev            # abre http://localhost:5173
npm run build
npm run lint
```

Rutas (el cliente llega con un plan ya elegido):

- `/` redirige a `/estandar`.
- `/:plan` (`estandar`, `premium`, `pro`): las 4 categorías (`casamiento`, `quince`, `infantil`, `cumpleanos`) con la cantidad de diseños.
- `/:plan/:categoria`: grilla de diseños de la categoría, con selector de plan.
- `/:plan/:categoria/:tema`: la demo (por ejemplo `/estandar/casamiento/lacre-olivo`), con barra "← Más diseños". La portada es HTML/CSS; `?portada=3d` usa la de Three.js (solo en planes con portada animada).

Un plan, categoría o tema inexistente (o un tema de otra categoría) va a la página "no encontrada". El catálogo usa estilos neutros en `src/styles/catalogo.css`; ningún tema los toca.

Repo: `invitaciones-demo` (OESTACK). URL prevista: **demos.oestack.com** (un único proyecto de Vercel).

## Convención de carpetas

```
src/
  temas/<tema>/      diseño propio de cada tarjeta (nada se comparte entre temas)
    tema.js          id, nombre, categoria, fuentes, assets, Portada y mapa secciones
    tema.css         variables --t-* scopeadas a [data-tema="<tema>"] (únicos hex permitidos)
    Portada*.jsx/.css portada del tema: versión simple y versión animada (según el plan)
    secciones/       <Seccion>.jsx/.css, una por id de sección que use cualquier plan
    assets/
  logica/            lógica compartida sin estilos (whatsapp, fechas, useCuentaRegresiva)
  comun/             piezas visuales que no dependen del tema (contenedor, portada 2D de respaldo, aviso de sección faltante)
  comun/3d/          piezas 3D reutilizables entre temas (sello, cinta, paralaje)
  planes/            qué secciones tiene cada plan
  eventos/           datos del evento de demo
  paginas/           Demo, Categoria, NoEncontrado
```

Los planes comparten el diseño de cada tema; cambian la experiencia: secciones, funciones y la animación de la portada (`funciones.portadaAnimada`).

## Cómo agregar un tema nuevo

1. Copiá `src/temas/lacre-olivo/` a `src/temas/<id-nuevo>/`.
2. En `tema.css` cambiá el selector a `[data-tema="<id-nuevo>"]` y los valores de las variables `--t-*`.
3. En `tema.js` ajustá `id`, `nombre`, `categoria`, `coloresMuestra` (variables CSS para la miniatura del catálogo; opcional `assets/miniatura.webp`), `fuentes`, `assets`, y que `Portada` y `secciones` apunten a los archivos del tema.
4. Rediseñá la portada (ver el contrato más abajo) y cada `secciones/*.jsx` (y sus `.css`, con clases prefijadas y scopeadas al tema).
5. Registralo en `src/temas/index.js`.

**Hoja base:** si las secciones del tema comparten estilos (`secciones/base.css`), importala desde `tema.js`, después de `tema.css` (como `lacre-olivo`). Así se carga siempre antes que los estilos de cada sección y el resultado no depende del orden en que el build arma las hojas cuando hay varios temas.

### Contrato de la portada

Toda portada recibe las props `evento`, `tema`, `funciones` y `onAbierta` (se llama cuando terminó de ocultarse) y **tiene que tener las dos versiones**, según `funciones.portadaAnimada`:

| `portadaAnimada` | Planes | Comportamiento |
|---|---|---|
| `false` | Estándar | Versión simple: la misma composición, sin animación propia. Al tocar (o Enter/Espacio), fundido. |
| `true` | Premium y Pro | Versión animada propia del tema (en Lacre y olivo, el velo que se levanta). |

Además: con `prefers-reduced-motion` las dos hacen un fundido simple; la portada es un control accesible por teclado con `aria-label`; los textos salen de `tema.textos`. Las imágenes a precargar según el plan se piden en `tema.precargarPortada(funciones)` (la versión simple no debe cargar lo que solo usa la animada).

Si un plan pide una sección que el tema no tiene, en desarrollo se ve el aviso "Sección <id> sin diseño en el tema <tema>"; en producción no se muestra nada.

## Cómo cambiar los datos del evento

Editá `src/eventos/demo-boda.js` (nombres, fecha, lugares, dress code, alias, fecha límite). Para otro evento, creá un archivo nuevo en `src/eventos/`. Las secciones que se muestran en cada plan se definen en `src/planes/planes.js`.
