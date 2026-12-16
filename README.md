# Invitaciones OESTACK

Invitaciones digitales con 10 temáticas × 3 planes (Estándar, Premium, Pro). Hoy: tema **Lacre y olivo**, plan **Estándar**.

## Cómo correrlo

```bash
npm install
cp .env.example .env   # y poné tu número en VITE_WHATSAPP
npm run dev            # abre http://localhost:5173
npm run build
npm run lint
```

URL de la demo: `/demo/:tema/:plan` (por ejemplo `/demo/lacre-olivo/estandar`). La raíz `/` redirige ahí.

## Cómo agregar un tema nuevo

1. Copiá `src/temas/lacre-olivo/` a `src/temas/<id-nuevo>/`.
2. En `tema.css` cambiá el selector a `[data-tema="<id-nuevo>"]` y los valores de las variables `--t-*`.
3. En `tema.js` ajustá `id`, `nombre`, `fuentes`, `assets` y `portada`.
4. Registralo en `src/temas/index.js` (import del `tema.js` y del `tema.css`).

Los colores y fuentes se escriben solo en `tema.css`; los componentes usan las variables.

## Cómo cambiar los datos del evento

Editá `src/eventos/demo-boda.js` (nombres, fecha, lugares, dress code, alias, fecha límite). Para otro evento, creá un archivo nuevo en `src/eventos/`. Las secciones que se muestran en cada plan se definen en `src/planes/planes.js`.
