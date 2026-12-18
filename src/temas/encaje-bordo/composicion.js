// Estructura de "Encaje bordó" por plan. Es el plano de la tarjeta: cada bloque se construye en su tarea.
// Referencia: docs/referencia/encaje-bordo-referencia.jpg (columna izquierda = collage de la tapa; derecha = secciones).
// Los flags de cada plan están en src/planes/planes.js.
//
// CONCEPTO: collage scrapbook sobre crema. Objetos recortados (webp con alpha) apoyados con sombra suave: sobre con foto,
// calas, tarjetas bordó con damasco, marco de encaje, relicario, lacre, tira de fotos, sobre RSVP, cisnes, corazón de encaje
// y disco. Las secciones van sobre seda bordó/crema o sobre crema, con tarjetas y filetes de plata.

// ---- COLLAGE DE LA TAPA ----
// Posiciones medidas sobre la columna izquierda de la referencia (aprox. 370 px de ancho). TODO en % del ANCHO del collage
// (también y, para que no dependa del alto): x e y = esquina superior izquierda, ancho = ancho del objeto, rot = grados,
// z = capa. El collage completo mide ~353 % de su ancho de alto (a 390 px: ~1380 px). Son valores de partida: se afinan
// cuando estén los assets reales (los números son estimados de la imagen).
export const COLLAGE = {
  sobreFoto: { x: 21, y: 1, ancho: 58, rot: 0, z: 2 }, // sobre bordó con la foto de la pareja y el monograma
  calasArriba: { x: 5, y: 38, ancho: 30, rot: 0, z: 3 }, // asset "calas", sobre el borde izquierdo del sobre
  tarjetaNombres: { x: 5, y: 71, ancho: 41, rot: 0, z: 2 }, // bordó con damasco: "Te invitamos a la boda de" + nombres en Pinyon
  marcoOvalo: { x: 43, y: 59, ancho: 51, rot: 2, z: 3 }, // encaje ovalado; "foto-corriendo" (B/N) va dentro, recortada al óvalo
  fotoEnMarco: { x: 12, y: 11, ancho: 76 }, // % del ancho del marco: ventana ovalada de la foto
  tarjetaFecha: { x: 54, y: 117, ancho: 41, rot: 0, z: 2 }, // bordó con esquinas recortadas: fecha en Pinyon + hora y lugar
  relicario: { x: 1, y: 134, ancho: 51, rot: -2, z: 3 }, // con el moño bordó
  lacre: { x: 36, y: 168, ancho: 16, rot: 0, z: 4 }, // sello de cera, sobre el borde del relicario / la tira
  tiraFotos: { x: 5, y: 182, ancho: 32, rot: -3, z: 2 },
  sobreRsvp: { x: 29, y: 186, ancho: 64, rot: 0, z: 3 }, // sobre sobre la bandeja de plata, "Rsvp"
  cisnes: { x: 0, y: 264, ancho: 54, rot: 0, z: 2 }, // dos cisnes bordó enfrentados
  corazonEncaje: { x: 50, y: 255, ancho: 50, rot: 0, z: 3 }, // "Nuestra historia"
  calasAbajo: { x: 1, y: 296, ancho: 31, rot: 0, z: 4 }, // asset "calas" (ramo con follaje), sobre la funda del disco
  disco: { x: 23, y: 306, ancho: 58, rot: 0, z: 3 }, // funda bordó "Detalles de la boda" con el disco asomando
}

// Alto del collage en % del ancho (para reservar el espacio antes de que carguen las imágenes)
export const COLLAGE_ALTO = 353

// ---- ATAJOS ----
// Objetos del collage que son botones: llevan a una sección (scroll suave + foco en su título).
// Los demás objetos son decorativos (aria-hidden) o parte de un texto (tarjetas de nombres y de fecha).
export const ATAJOS = {
  corazonEncaje: 'historia', // en Estándar (no tiene historia): 'bienvenida'
  disco: 'lugar',
  sobreRsvp: 'confirmacion',
}
export const ATAJOS_ESTANDAR = { ...ATAJOS, corazonEncaje: 'bienvenida' }

// ---- POR PLAN ----
//
// ESTÁNDAR
//   Portada simple: sobre bordó cerrado con lacre y monograma sobre crema; "Tocá para abrir". Se funde al tocar,
//     Enter, Espacio o deslizar (600 ms).
//   Tapa collage (la sección "bienvenida"): todos los objetos de COLLAGE en su lugar, con los atajos de arriba.
//   Lugar: fondo de seda + "tarjeta-ornamental" con Ceremonia y Recepción (hora, lugar, dirección) + VER UBICACIÓN.
//   Dress code: texto y muestras de color en arco (--t-radio-arco), sin íconos.
//   Regalos: seda + marco de encaje ovalado (marco-ovalo) con alias y CBU con "Copiar".
//   Confirmación: sobre-rsvp + preguntas frecuentes + dos botones de WhatsApp (Confirmar / No podemos ir).
//     Las preguntas frecuentes NO son una sección propia (planes.js no se toca): van como bloque dentro de Confirmación,
//     arriba de los botones (en Pro, arriba del formulario), en los 3 planes.
//   Pie.
//
// PREMIUM (suma programa, historia, cuentaRegresiva)
//   Portada "Sobre de recuerdos": los objetos salen del sobre y caen en su lugar del collage (portadaAnimada).
//   "Nuestro día" (programa): línea de tiempo vertical con íconos y horarios.
//   Historia (atajo del corazón de encaje), cuenta regresiva.
//   Funciones: calendario ("Agregar al calendario"), iconosDressCode, enlaces (playlist), musica, animaciones.
//
// PRO (suma hospedaje, mesa, album)
//   Portada "Etiqueta con moño" con "Para {nombre}" cuando hay ?i=CODIGO. Usa el recorte "carpeta" (carpeta bordó abierta
//     con una tarjeta crema con foto B/N y un moño).
//   Hospedaje: bloque bordó con ícono, hoteles y VER MAPA. Mesa. Álbum (con la tira de fotos).
//   Formulario de confirmación (en lugar de los botones de WhatsApp), regalo en dinero.
//   Funciones: invitadoPersonal, formulario, regaloDinero, album, panel, iconosAnimados.

export const ORDEN = {
  estandar: ['bienvenida', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
  premium: ['bienvenida', 'programa', 'historia', 'cuentaRegresiva', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
  pro: ['bienvenida', 'programa', 'historia', 'cuentaRegresiva', 'lugar', 'dresscode', 'hospedaje', 'mesa', 'regalos', 'album', 'confirmacion'],
}

// Tiempos de las portadas, en milisegundos desde el toque (valores de partida)
export const APERTURA_SIMPLE = { fundido: 600 } // Estándar (y Premium/Pro con prefers-reduced-motion)
export const APERTURA_PREMIUM = { total: 3600 } // "Sobre de recuerdos"
export const APERTURA_PRO = { total: 4000 } // "Etiqueta con moño"
