// Tiempos de la portada de "Editorial", en milisegundos desde el toque.

// Estándar: fundido simple (y también el de Premium y Pro con prefers-reduced-motion)
export const APERTURA_SIMPLE = { fundido: 600 }

// Premium y Pro, "portón de papel negro": el brillo del monograma pasa más rápido y hay un destello, las dos hojas se
// separan, la foto se enfoca, aparecen "Nos casamos", los nombres (con un brillo plateado) y la fecha con sus ramitas.
// Al final la portada se funde sobre la invitación, que ya está igual debajo (~3,4 s).
export const APERTURA_ANIMADA = {
  brilloRapido: 700,
  destelloDesde: 350,
  destello: 500,
  hojasDesde: 650,
  hojas: 1500,
  fondoDesde: 1700,
  fondo: 450,
  enfoqueDesde: 700,
  enfoque: 1700,
  subtituloDesde: 1900,
  subtitulo: 600,
  nombresDesde: 1500,
  nombres: 1000,
  brilloNombresDesde: 2450,
  brilloNombres: 750,
  fechaDesde: 2100,
  fecha: 600,
  ramitasDesde: 2100,
  ramitas: 700,
  fundidoDesde: 3200,
  fundido: 250,
}

// Pro con ?i= válido: cuando las hojas ya salieron se escribe "Para {nombre}" en la franja blanca y recién ahí
// se retira, con un rato para leerla (~4,2 s)
export const APERTURA_INVITADO = { escribirDesde: 2300, escribir: 900, fundidoDesde: 3900 }
