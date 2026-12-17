// Medidas y tiempos de la portada de "Vino y lino". Se completan en las tareas de cada plan.

// El sobre de la portada, en píxeles de sobre-fondo.webp (sobre-frente y sobre-solapa tienen el mismo origen).
// La solapa mide lo mismo de ancho y se dobla por su borde de arriba (solapaY); el sello se centra en
// (sello.x, sello.y). La tarjeta arranca adentro, en "tarjeta", y sube hasta que su borde de arriba queda en salidaY.
export const SOBRE = {
  ancho: 800,
  alto: 567,
  solapaY: 16,
  solapaAlto: 454,
  sello: { x: 398, y: 405, ancho: 166 },
  tarjeta: { x: 40, y: 60, ancho: 720, alto: 460, salidaY: -420 },
}

// Tiempos en milisegundos, contados desde el toque: versión simple (Estándar) y animada (Premium y Pro)
// En la simple, una etapa después de la otra: se va el sello, se abre la solapa, sube la tarjeta,
// la tarjeta ocupa la pantalla y la portada se funde.
export const APERTURA_SIMPLE = { sello: 200, solapa: 600, subida: 700, agrandar: 600, fundido: 500 }
// En la animada ("sobre + cuarto oscuro"): al salir, la tarjeta se adelanta mientras el sobre se va ("presentar"),
// se revela la foto, se escriben los nombres, una pausa para mirar, y la tarjeta crece hasta la pantalla.
export const APERTURA_ANIMADA = { sello: 200, solapa: 500, subida: 600, presentar: 400, revelado: 1400, nombres: 700, pausa: 200, crecer: 500, fundido: 400 }
// Con prefers-reduced-motion la tarjeta aparece completa, se sostiene este tiempo y se funde
export const PAUSA_REDUCIDA = 1200
// Lugar de la tarjeta adelantada, en fracciones de la portada
export const PRESENTADA = { x: 0.07, y: 0.13, ancho: 0.86, alto: 0.68 }
