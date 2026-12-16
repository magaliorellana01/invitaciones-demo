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
- `/:plan/:categoria/:tema`: la demo (por ejemplo `/estandar/casamiento/lacre-olivo`), con barra "← Más diseños". `?portada=css` usa la portada HTML/CSS en lugar de la 3D.

Un plan, categoría o tema inexistente (o un tema de otra categoría) va a la página "no encontrada". El catálogo usa estilos neutros en `src/styles/catalogo.css`; ningún tema los toca.

Repo: `invitaciones-demo` (OESTACK). URL prevista: **demos.oestack.com** (un único proyecto de Vercel).

## Convención de carpetas

```
src/
  temas/<tema>/      diseño propio de cada tarjeta (nada se comparte entre temas)
    tema.js          id, nombre, categoria, fuentes, assets, Portada y mapa secciones
    tema.css         variables --t-* scopeadas a [data-tema="<tema>"] (únicos hex permitidos)
    Portada.jsx/.css una portada por tema, igual en los 3 planes
    secciones/       <Seccion>.jsx/.css, una por id de sección que use cualquier plan
    assets/
  logica/            lógica compartida sin estilos (whatsapp, fechas, useCuentaRegresiva)
  comun/             piezas visuales que no dependen del tema (contenedor, portada 2D de respaldo, aviso de sección faltante)
  comun/3d/          piezas 3D reutilizables entre temas (sello, cinta, paralaje)
  planes/            qué secciones tiene cada plan
  eventos/           datos del evento de demo
  paginas/           Demo, Categoria, NoEncontrado
```

Los planes cambian el contenido de adentro (secciones/funciones), no la portada.

## Cómo agregar un tema nuevo

1. Copiá `src/temas/lacre-olivo/` a `src/temas/<id-nuevo>/`.
2. En `tema.css` cambiá el selector a `[data-tema="<id-nuevo>"]` y los valores de las variables `--t-*`.
3. En `tema.js` ajustá `id`, `nombre`, `categoria`, `coloresMuestra` (variables CSS para la miniatura del catálogo; opcional `assets/miniatura.webp`), `fuentes`, `assets`, y que `Portada` y `secciones` apunten a los archivos del tema.
4. Rediseñá `Portada.jsx` y cada `secciones/*.jsx` (y sus `.css`, con clases prefijadas y scopeadas al tema).
5. Registralo en `src/temas/index.js`.

Si un plan pide una sección que el tema no tiene, en desarrollo se ve el aviso "Sección <id> sin diseño en el tema <tema>"; en producción no se muestra nada.

## Cómo cambiar los datos del evento

Editá `src/eventos/demo-boda.js` (nombres, fecha, lugares, dress code, alias, fecha límite). Para otro evento, creá un archivo nuevo en `src/eventos/`. Las secciones que se muestran en cada plan se definen en `src/planes/planes.js`.
