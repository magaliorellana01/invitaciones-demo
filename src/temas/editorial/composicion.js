// Tiempos de la portada de "Editorial", en milisegundos desde el toque.

// Estándar: fundido simple (y también el de Premium y Pro con prefers-reduced-motion)
export const APERTURA_SIMPLE = { fundido: 600 }

// Premium y Pro, "obturador": el diafragma gira y se abre, la foto se enfoca, se cierran las letras de los
// nombres y sube la fecha. Al final la portada se funde sobre la invitación, que ya está igual debajo.
export const APERTURA_ANIMADA = {
  obturador: 1400,
  destello: 400,
  enfoqueDesde: 300,
  enfoque: 1700,
  nombresDesde: 800,
  nombres: 1600,
  fechaDesde: 1900,
  fecha: 700,
  fundidoDesde: 2700,
  fundido: 300,
}

// Pro con ?i= válido: después de enfocarse la foto se escribe "Para {nombre}" y recién ahí se retira (~3,5 s)
export const APERTURA_INVITADO = { escribirDesde: 2000, escribir: 1100, fundidoDesde: 3200 }
