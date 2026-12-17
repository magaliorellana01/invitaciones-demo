// Medidas de las fotos de "Atardecer".

// anillos.webp mide 900 × 1126. Tarjeta en blanco de la foto: centro y ancho en % de la imagen, y su giro.
export const TARJETA_ANILLOS = { x: 73.2, y: 59.4, ancho: 29, giro: 13 }

// Corona del monograma de la portada: radio y ángulos de cada rama (90° abajo, 270° arriba) y sus hojas
export const CORONA = { radio: 52, desde: 98, hasta: 244, hojas: 11 }

// ---- Portada ---- (tiempos en milisegundos, contados desde el toque)

// Estándar (y movimiento reducido): las dos mitades se corren y listo
export const APERTURA_SIMPLE_MS = 600

// Premium y Pro: "rasgar el lienzo"
export const RASGADO = {
  tension: 250, // las mitades se acercan 2 px y tiemblan
  rasgado: 900, // cada mitad se va a su costado, con giro y caída
  desfase: 80, // la derecha arranca después que la izquierda
  zoomDesde: 250, // la foto pasa de 1.06 a 1
  zoom: 2000,
  escrituraDesde: 1000, // la frase se escribe renglón por renglón
  escritura: 1600,
  corazon: 300, // aparece cuando termina la frase
  pausa: 400, // con todo a la vista, antes de dar por abierta la portada
}
export const RASGADO_TOTAL_MS = RASGADO.escrituraDesde + RASGADO.escritura + RASGADO.corazon + RASGADO.pausa

// Trozos de lienzo que caen desde la línea central.
// x, y: punto de partida en % de la portada; dx en px y dy en % del alto de la portada; giro en grados
export const TROZOS = [
  { imagen: 1, x: 49, y: 24, ancho: 46, dx: -74, dy: 50, giro: -220, desde: 330, dura: 1150 },
  { imagen: 2, x: 53, y: 46, ancho: 58, dx: 82, dy: 46, giro: 190, desde: 400, dura: 1100 },
  { imagen: 3, x: 47, y: 63, ancho: 70, dx: -38, dy: 40, giro: -140, desde: 470, dura: 1050 },
]
