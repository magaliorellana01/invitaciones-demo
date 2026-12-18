import demoBoda from './demo-boda.js'
import demoQuince from './demo-quince.js'
import demoInfantil from './demo-infantil.js'
import demoCumple from './demo-cumple.js'

// Un evento de demo por categoría (la clave es la de src/temas/index.js)
export const eventos = {
  casamiento: demoBoda,
  quince: demoQuince,
  infantil: demoInfantil,
  cumpleanos: demoCumple,
}

// El evento de la categoría de la URL; si no existe, el de casamiento
export const eventoDeCategoria = (categoria) => (Object.hasOwn(eventos, categoria) ? eventos[categoria] : demoBoda)
