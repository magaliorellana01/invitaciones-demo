import lacreOlivo from './lacre-olivo/tema.js'
import cisnesLago from './cisnes-lago/tema.js'

export const categorias = {
  casamiento: 'Casamiento',
  quince: '15 años',
  infantil: 'Infantil',
  cumpleanos: 'Cumpleaños',
}

export const temas = {
  'lacre-olivo': lacreOlivo,
  'cisnes-lago': cisnesLago,
}

export const temasDeCategoria = (categoria) =>
  Object.values(temas).filter((t) => t.categoria === categoria)
