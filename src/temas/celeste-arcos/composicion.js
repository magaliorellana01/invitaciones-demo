// Estructura de "Celeste arcos" por plan. Es el plano de la tarjeta: cada bloque se construye en su tarea.
// Referencia: docs/referencia/celeste-arcos-referencia.jpg. Los flags de cada plan están en src/planes/planes.js.
//
// FORMAS: arcos (paneles con la parte de arriba redondeada, --t-arco), festones (borde de semicírculos, --t-feston)
// y caligrafía (Great Vibes) para nombres y títulos. Paneles en celeste, el resto sobre blanco.
//
// ESTÁNDAR (bienvenida, lugar, dresscode, regalos, confirmacion)
//   Portada simple: foto "pareja" con la base en arco (--t-base-foto), los nombres en caligrafía arriba, la fecha abajo
//     y "Tocá para abrir". Se funde al tocar, Enter, Espacio o deslizar (600 ms).
//   Tapa: la misma composición, ya abierta.
//   Panel celeste con arco: saludo, texto y calendario del mes con el día marcado en un círculo.
//   Manos ("manos.webp", multiply sobre el celeste).
//   Foto del lugar ("lugar.webp") con la tarjeta blanca "Ubicación" que la solapa y el botón "VER UBICACIÓN".
//   Dress code: título en caligrafía, texto y 5 círculos de color (sin íconos).
//   Panel con arco "Deseos": regalos (alias y CBU con "Copiar") y los pedidos de la fiesta.
//   Glorieta ("glorieta.webp", multiply sobre blanco).
//   Cierre en marco festoneado: texto, fecha y dos botones de WhatsApp (Confirmar / No podemos ir).
//
// PREMIUM (suma cuentaRegresiva, programa, historia)
//   Portada "Ventana arqueada" (portadaAnimada).
//   Cuenta regresiva.
//   "Programa del día" en panel festoneado: línea de tiempo central con los horarios alternando izquierda y derecha
//     (horas en Cormorant Garamond).
//   Historia.
//   Funciones: calendario ("Agregar al calendario"), iconosDressCode, enlaces (playlist), musica, animaciones.
//
// PRO (suma pases, hospedaje, mesa, album)
//   Portada "Papel festoneado" con "Para {nombre}" cuando hay ?i=CODIGO.
//   Pases, formulario de confirmación, regalo en dinero, hospedaje, mesa y álbum.
//   Funciones: invitadoPersonal, formulario, regaloDinero, album, panel, iconosAnimados.

export const ORDEN = {
  estandar: ['bienvenida', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
  premium: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'regalos', 'confirmacion'],
  pro: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'hospedaje', 'mesa', 'regalos', 'album', 'confirmacion'],
}

// Tiempos de las portadas, en milisegundos desde el toque
export const APERTURA_SIMPLE = { fundido: 600 } // Estándar (y Premium/Pro con prefers-reduced-motion)
export const APERTURA_PREMIUM = { total: 3400 } // "Ventana arqueada"
export const APERTURA_PRO = { total: 3800 } // "Papel festoneado"

// "Papel festoneado": las dos hojas se solapan arriba, en el centro, con un arco (A = 14 % del ancho, alto V = 22 % del
// alto). Al separarse, el hueco que queda tiene forma de arco: se abre primero abajo y la cima al final.
export const HOJA_IZQ = 'polygon(0% 0%, 100.0% 0.0%, 99.81% 2.87%, 99.25% 5.69%, 98.33% 8.42%, 97.07% 11.0%, 95.48% 13.39%, 93.59% 15.56%, 91.44% 17.45%, 89.06% 19.05%, 86.5% 20.33%, 83.79% 21.25%, 80.98% 21.81%, 78.12% 22.0%, 78.12% 100%, 0% 100%)'
export const HOJA_DER = 'polygon(100% 0%, 0.0% 0.0%, 0.19% 2.87%, 0.75% 5.69%, 1.67% 8.42%, 2.93% 11.0%, 4.52% 13.39%, 6.41% 15.56%, 8.56% 17.45%, 10.94% 19.05%, 13.5% 20.33%, 16.21% 21.25%, 19.02% 21.81%, 21.88% 22.0%, 21.88% 100%, 100% 100%)'
