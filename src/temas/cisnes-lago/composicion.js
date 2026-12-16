// Posiciones y tamaños de la portada, en %. Para ajustar: cambiá el número y mirá el resultado.

// La "escena" es el espacio entre los textos y "Tocá para abrir". Los anchos son % de la unidad
// de escena: el ancho de la portada o, en pantallas bajas, menos (así se achican cisnes y sobre
// antes que el texto). ALTO_ESCENA es lo que ocupan cisnes + sobre, en veces esa unidad.
export const ALTO_ESCENA = 1.08

export const CISNES = { ancho: 70, reflejoOpacidad: 40, separacion: 8 } // separacion: aire sobre la tarjeta, % de la unidad

// Nenúfares a los costados, a la altura de los cisnes. ancho en % de la portada; fuera = % del
// ancho de la portada que queda cortado; abajo = % del alto de la zona de los cisnes.
export const NENUFARES = [
  { lado: 'left', ancho: 58, fuera: 22, abajo: -6, espejado: false },
  { lado: 'right', ancho: 48, fuera: 26, abajo: 8, espejado: true },
]

// Sobre abierto. ancho en % de la unidad de escena; el resto, en % del ancho o alto del sobre.
export const SOBRE = {
  ancho: 72,
  // cuánto asoma la tarjeta por encima del borde del sobre (% del ancho del sobre)
  asoma: 26,
  solapa: 0.62, // alto de la solapa abierta (1 = entera); queda detrás de la tarjeta
  tarjeta: { izq: 10, ancho: 80 },
  sello: { izq: 39.7, arriba: 24, ancho: 33 },
}

// ---- Portada animada (Premium y Pro) ----

// Apertura, en milisegundos. Los pasos van uno detrás de otro.
export const APERTURA = {
  sello: 300, // el sello se levanta y se desvanece
  solapa: 700, // la solapa gira hacia arriba (a la mitad pasa detrás de la tarjeta)
  tarjeta: 800, // la tarjeta sube y sale del bolsillo
  fundido: 600, lectura: 900, // fundido de la portada
}

// La tarjeta que sale del sobre, en % del alto del sobre (negativo = por encima de su borde)
export const TARJETA_ANIMADA = {
  adentro: 5, // cerrado: borde superior de la tarjeta, escondida en el bolsillo
  afuera: -112, // al final: casi entera a la vista
  nombreArriba: 58, // dónde va el nombre del invitado (% del alto de la tarjeta), plan Pro
}

// Movimiento mientras espera: recorrido en px y duración de un ciclo en segundos
export const AMBIENTE = {
  cisnes: { x: 5, y: 3, ciclo: 8 },
  nenufares: { x: 3, giro: 0.8, ciclo: 7, desfasaje: 2.6 },
  agua: { opacidad: 0.16, ciclo: 14 },
}
