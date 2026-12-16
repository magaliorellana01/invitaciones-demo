// Posición, tamaño y rotación de cada decoración (flores, tul, perlas, hortensias) de las secciones.
// Medidas en px sobre una columna de 390 px de ancho (como la referencia secciones-referencia.html).
// Cada una ubica la imagen dentro de SU sección (position: absolute):
//   izq / der   distancia al borde izquierdo / derecho (negativo = se sale hacia afuera)
//   arriba / abajo   distancia al borde superior / inferior de la sección (o de su contenedor)
//   ancho / alto     tamaño (con uno solo se mantiene la proporción)
//   giro        rotación en grados (positivo = horario)
//   opacidad    0 a 1
//   z           capa (las flores van arriba, el tul detrás de los paneles)
// Para ajustar: cambiá el número y mirá el resultado; no hace falta tocar los componentes.

export const DECORACIONES = {
  bienvenida: {
    flores: { izq: -60, arriba: -20, ancho: 200, z: 3 },
    tul: { der: -190, arriba: -30, ancho: 380, giro: -38, opacidad: 0.75, z: 1 },
    perla: { izq: 30, arriba: 520, ancho: 14 },
  },
  lugar: {
    tulArriba: { izq: -170, arriba: -34, ancho: 440, giro: 6, opacidad: 0.7, z: 3 },
    // Estas dos van dentro del bloque de la foto (arriba = desde el borde superior de ese bloque)
    floresFoto: { der: -36, arriba: 300, ancho: 170, giro: -14, z: 4 },
    tulAbajo: { der: -120, abajo: 10, ancho: 420, giro: -10, opacidad: 0.75 },
    hortensias: { izq: -36, abajo: -24, ancho: 220, z: 2 },
  },
  // ---- Plan Pro ----
  bienvenidaPersonal: { flores: { izq: -60, arriba: -20, ancho: 190, z: 3 } },
  hospedaje: { flores: { der: -22, arriba: 10, alto: 170, giro: 16 } },
  regalosPro: { flores: { izq: -40, arriba: -10, ancho: 160, giro: -8, z: 3 } },
  album: {
    perlaGrande: { izq: 50, arriba: 200, ancho: 18 },
    perlaChica: { der: 60, arriba: 250, ancho: 11 },
  },
  confirmacionPro: { flores: { der: -50, arriba: -10, ancho: 170, giro: -30, z: 3 } },
  cuentaRegresiva: {
    perlaGrande: { der: 46, arriba: 30, ancho: 14 },
    perlaChica: { izq: 40, arriba: 120, ancho: 11 },
  },
  programa: {
    flores: { der: -20, arriba: -20, alto: 190, giro: -20, z: 3 },
  },
  dresscode: {
    flores: { der: -24, arriba: 10, alto: 200, giro: 14, z: 3 },
  },
  regalos: {
    flores: { izq: -40, arriba: -10, ancho: 170, giro: -8, z: 3 },
    perlaGrande: { der: 40, arriba: 40, ancho: 20 },
    perlaChica: { der: 28, arriba: 72, ancho: 12 },
  },
  confirmacion: {
    tulArriba: { izq: -230, arriba: -10, ancho: 400, giro: 30, opacidad: 0.7, z: 1 },
    flores: { der: -46, arriba: 150, ancho: 170, giro: -70, z: 3 },
    tulAbajo: { izq: -120, abajo: -60, ancho: 600, giro: -6, opacidad: 0.9 },
    perlaGrande: { izq: 60, abajo: 40, ancho: 16 },
    perlaChica: { izq: 110, abajo: 22, ancho: 11 },
  },
}

// Convierte una entrada de DECORACIONES en estilo en línea
export const estiloDecoracion = (d) => ({
  left: d.izq,
  right: d.der,
  top: d.arriba,
  bottom: d.abajo,
  width: d.ancho,
  height: d.alto,
  transform: d.giro ? `rotate(${d.giro}deg)` : undefined,
  opacity: d.opacidad,
  zIndex: d.z,
})
