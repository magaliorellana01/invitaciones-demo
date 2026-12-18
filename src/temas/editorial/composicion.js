// Tiempos de la portada de "Editorial", en milisegundos desde el toque.

// Estándar: fundido simple (y también el de Premium y Pro con prefers-reduced-motion)
export const APERTURA_SIMPLE = { fundido: 600 }

// Premium y Pro, "anillos": los anillos se acercan y se dibuja la corona, un destello, la foto se enfoca,
// aparecen "Nos casamos", los nombres (letra por letra) y la fecha con sus ramitas.
// Al final la portada se funde sobre la invitación, que ya está igual debajo.
export const APERTURA_ANIMADA = {
  anillos: 1100,
  coronaDesde: 300,
  corona: 1300,
  destelloDesde: 1000,
  destello: 400,
  cubiertaDesde: 1150,
  cubierta: 450,
  enfoqueDesde: 1150,
  enfoque: 1600,
  subtituloDesde: 1700,
  subtitulo: 600,
  nombresDesde: 1500,
  nombres: 1300,
  fechaDesde: 2300,
  fecha: 600,
  ramitasDesde: 2300,
  ramitas: 700,
  fundidoDesde: 2900,
  fundido: 300,
}

// Pro con ?i= válido: después de enfocarse la foto se escribe "Para {nombre}" y recién ahí se retira, con medio segundo para leerla (~4,1 s)
export const APERTURA_INVITADO = { escribirDesde: 2300, escribir: 900, fundidoDesde: 3800 }
