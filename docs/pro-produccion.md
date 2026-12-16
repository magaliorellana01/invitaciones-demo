# Pasar el plan Pro a un cliente real

La demo simula todo en el navegador (`localStorage`). Para un cliente real, cada pieza se reemplaza así. Nada de esto está implementado: es la guía.

## 1. Invitados y panel (Supabase)

- **Tabla `invitados`**: `id`, `evento_id`, `codigo` (largo y al azar, 16+ caracteres; el de 8 de la demo es solo ilustrativo), `nombre`, `lugares`, `mesa`, `respuesta` (json). Índice único sobre `codigo`.
- **RLS activada** y sin ninguna política de lectura pública sobre la tabla.
- **La invitación nunca lista la tabla.** Lee UN invitado con una función RPC `invitado_por_codigo(codigo text)` (`security definer`) que busca por código **exacto** y devuelve solo nombre, lugares, mesa y su respuesta. Sin código válido devuelve nada.
- **Panel de los novios**: login con Supabase Auth (email + contraseña o link mágico). Política RLS: cada novio solo ve y edita filas de su `evento_id`.
- La URL solo lleva el código (`?i=CODIGO`); nunca nombres ni lugares.

## 2. Respuestas y álbum

- **Respuestas**: se envían con otra función RPC `responder(codigo, respuesta)` que valida el código y el formato (largos máximos, `cuantos <= lugares`) antes de escribir. Para quien no tiene código, una RPC aparte con límite de frecuencia.
- **Álbum**: bucket de **Storage privado**. La subida pasa por una función que valida tipo (`image/jpeg`, `image/png`, `image/webp`) y tamaño, y devuelve una URL firmada de un solo uso.
- **Compresión en el navegador** antes de subir (lado mayor ~2000 px, calidad ~0,8).
- **Tope de fotos** por invitado (ej. 30) y por evento (ej. 1500).
- **Borrado automático a los 3 meses** del evento (tarea programada: `pg_cron` o Edge Function agendada).
- Los novios ven las fotos con URLs firmadas desde el panel.

## 3. Regalos con Mercado Pago (Checkout Pro)

- La cuenta cobradora es la **de los novios**, no la de OESTACK: cada evento guarda el acceso de sus novios (OAuth de Mercado Pago o su access token) y el dinero va directo a su cuenta.
- **Crear la preferencia en el servidor** (Edge Function), nunca en el navegador: monto, título, `external_reference` (id del regalo) y `notification_url`.
- **Webhook** (Edge Function):
  1. Validar la cabecera `x-signature` con el secreto de la aplicación (HMAC-SHA256 sobre `id:<data.id>;request-id:<x-request-id>;ts:<ts>;`).
  2. **Consultar el pago** a la API de Mercado Pago con el `data.id` recibido; no confiar en el cuerpo del webhook.
  3. Registrar el regalo solo si el estado es `approved` y el monto coincide; hacerlo idempotente (por id de pago).
- Las credenciales viven en variables de entorno del servidor, nunca en el repositorio ni en el código del navegador.

## 4. Qué cambiar en el código

| En la demo | En producción |
|---|---|
| `src/logica/almacenDemo.js` | Llamadas a Supabase (RPC y consultas del panel) |
| `src/logica/invitados.js` (lista de `demo-boda.js`) | `invitado_por_codigo` y la tabla `invitados` |
| `DialogoDemo` en Regalos | Redirección al `init_point` de Checkout Pro |
| Vista previa de fotos en Álbum | Subida con URL firmada |
| Panel sin login | Login de los novios |
| CSP de `vercel.json` | Agregar el dominio de Supabase a `connect-src` e `img-src` |
