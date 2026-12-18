// Estructura de "Encaje bordó" por plan. Es el plano de la tarjeta: cada bloque se construye en su tarea.
// Referencia: docs/referencia/encaje-bordo-referencia.jpg (columna izquierda = collage de la tapa; derecha = secciones).
// Los flags de cada plan están en src/planes/planes.js.
//
// CONCEPTO: collage scrapbook sobre crema. Objetos recortados (webp con alpha) apoyados con sombra suave: sobre con foto,
// calas, tarjetas bordó con damasco, marco de encaje, relicario, lacre, tira de fotos, sobre RSVP, cisnes, corazón de encaje
// y disco. Las secciones van sobre seda bordó/crema o sobre crema, con tarjetas y filetes de plata.

// ---- COLLAGE DE LA TAPA ----
// La tapa es simple: solo sobre con foto y calas, la tarjeta de nombres con el lacre, y la tarjeta de fecha. Posiciones en % del
// ANCHO del collage (también y, para que no dependa del alto): x e y = esquina superior izquierda, ancho = ancho del objeto,
// rot = grados, z = capa. Los demás objetos (marco ovalado, tira de fotos, relicario, cisnes, corazón y sobre RSVP)
// no están en la tapa: son adornos sin texto en el borde de cada sección (ver ADORNOS).
export const COLLAGE = {
  sobreFoto: { x: 30, y: 5, ancho: 58, rot: 0, z: 2 }, // sobre bordó con la foto de la pareja y el monograma
  calasArriba: { x: 4, y: 38, ancho: 26, rot: -4, z: 3 }, // asset "calas", a un costado del sobre
  tarjetaNombres: { x: 12, y: 96, ancho: 50, rot: -1.5, z: 2 }, // bordó con damasco: "Te invitamos a la boda de" + nombres en Pinyon
  lacre: { x: 55, y: 163, ancho: 14, rot: 0, z: 4 }, // sello de cera apoyado en la esquina inferior derecha de la tarjeta de nombres
  tarjetaFecha: { x: 46, y: 190, ancho: 46, rot: 1.5, z: 2 }, // bordó con esquinas recortadas: fecha en Pinyon + hora y lugar
}

// Proporción (alto / ancho) de las tarjetas hechas en CSS; los recortes usan DIMENSIONES
export const ASPECTO = { tarjetaNombres: 3 / 2, tarjetaFecha: 58 / 41 }
// Qué recorte es cada objeto de la tapa (los que no están son tarjetas en CSS)
export const RECORTE_DE = { sobreFoto: 'sobreFoto', calasArriba: 'calas', lacre: 'lacre' }

// Alto del collage en % del ancho (para reservar el espacio antes de que carguen las imágenes)
export const COLLAGE_ALTO = 264

// ---- ADORNOS DE SECCIÓN (sin texto, aria-hidden; posición y rotación en secciones/base.css) ----
//   Bienvenida: marco-ovalo con foto-corriendo, debajo del texto, saliendo por la derecha.
//   Lugar: tira-fotos asomando por un costado de la seda, detrás de la tarjeta.
//   Dress code: relicario debajo de las muestras, saliendo por la derecha.
//   Regalos: cisnes debajo del óvalo de encaje.
//   Confirmación: sobre-rsvp arriba de los botones.
//   Pie: corazon-encaje (vacío) centrado como cierre, y debajo "Invitación hecha por OESTACK".
//   (disco y calas, que no se usan en Estándar, quedan disponibles para Premium y Pro)
// Un objeto grande por sección como máximo.

// Tamaño en px de cada recorte (ancho, alto) y margen de su "-sombra.webp" por lado (la sombra mide el recorte + 2 márgenes)
export const DIMENSIONES = {
  sobreFoto: [700, 899],
  calas: [620, 890],
  marcoOvalo: [640, 821],
  relicario: [620, 723],
  lacre: [240, 240],
  tiraFotos: [300, 994],
  sobreRsvp: [700, 889],
  cisnes: [760, 407],
  corazonEncaje: [680, 662],
  disco: [760, 567],
  tarjetaOrnamental: [760, 1119],
}
export const MARGEN_SOMBRA = { default: 40, lacre: 30 }
// Ventana ovalada del marco donde va la foto (en % del marco: izquierda, arriba, ancho, alto)
export const OVALO = { x: 17, y: 13, ancho: 66, alto: 71 }

// ---- POR PLAN ----
//
// ESTÁNDAR
//   Portada simple: sobre bordó cerrado con lacre y monograma sobre crema; "Tocá para abrir". Se funde al tocar,
//     Enter, Espacio o deslizar (600 ms).
//   Tapa (la sección "bienvenida"): sobre con foto y calas, tarjeta de nombres con el lacre y tarjeta de fecha; después el texto
//     de invitación con el marco ovalado como adorno. Sin atajos con texto: todos los objetos son adornos.
//   Lugar: fondo de seda + "tarjeta-ornamental" con Ceremonia y Recepción (hora, lugar, dirección) + VER UBICACIÓN.
//   Dress code: texto y muestras de color en arco (--t-radio-arco), sin íconos.
//   Regalos: seda + marco de encaje ovalado (marco-ovalo) con alias y CBU con "Copiar".
//   Confirmación: sobre-rsvp + dos botones de WhatsApp (Confirmar / No podemos ir).
//   Pie: el corazón de encaje (vacío) como cierre y "Invitación hecha por OESTACK".
//
// PREMIUM (suma programa, historia, cuentaRegresiva)
//   Portada "Sobre de recuerdos": los objetos salen del sobre y caen en su lugar del collage (portadaAnimada).
//   "Nuestro día" (programa): línea de tiempo vertical con íconos y horarios.
//   Historia, cuenta regresiva.
//   Funciones: calendario ("Agregar al calendario"), iconosDressCode, enlaces (playlist), musica, animaciones.
//
// PRO (suma hospedaje, mesa, album)
//   Portada "Carpeta con moño": la carpeta (recorte "carpeta") con una etiqueta de papel colgada del moño: "Para" y el nombre del
//     invitado (?i=CODIGO) escrito a mano, o "Con amor" sin código. Al tocar la etiqueta cae, la carpeta se va y sigue la apertura de Premium.
//   Pases (dentro de la bienvenida): tarjeta bordó con el cupo del invitado.
//   Hospedaje: bloque bordó con ícono, hoteles y VER MAPA. Mesa: buscador y número en la tarjeta ornamental chica. Álbum: QR sobre seda.
//   Formulario de confirmación (en lugar de los botones de WhatsApp) y regalo en dinero (en Regalos), cada uno en una tarjeta crema claro.
//   Funciones: invitadoPersonal, formulario, regaloDinero, album, panel, iconosAnimados.

export const ORDEN = {
  estandar: ['bienvenida', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
  premium: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'regalos', 'confirmacion'],
  pro: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'hospedaje', 'mesa', 'regalos', 'album', 'confirmacion'],
}

// Portada Premium "Sobre de recuerdos": cada pieza de la tapa sale del sobre, gira y cae en su lugar.
// retraso: ms desde el toque; giro: grados con los que sale (se corrige hasta 0). Duración de cada vuelo: VUELO ms.
export const PIEZAS_PORTADA = {
  sobreFoto: { retraso: 650, giro: -14 },
  tarjetaNombres: { retraso: 1050, giro: 12 },
  calasArriba: { retraso: 1400, giro: -26 },
  tarjetaFecha: { retraso: 1700, giro: -10 },
  lacre: { retraso: 2100, giro: 40 },
}
export const VUELO = 1150

// Tiempos de las portadas, en milisegundos desde el toque (valores de partida)
export const APERTURA_SIMPLE = { fundido: 600 } // Estándar (y Premium/Pro con prefers-reduced-motion)
export const APERTURA_PREMIUM = { total: 3600 } // "Sobre de recuerdos": lacre y solapa (0-1 s), piezas (0,65-3,25 s), el sobre baja (2,8-3,5 s)
export const APERTURA_PRO = { total: 4200, previa: 600 } // "Carpeta con moño": la etiqueta cae y la carpeta se va (0-0,6 s), después sigue la de Premium (previa = ms de adelanto)
