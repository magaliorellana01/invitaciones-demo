import lacreOlivo from './lacre-olivo/tema.js'

export const categorias = {
  casamiento: 'Casamiento',
  quince: 'Quince',
  infantil: 'Infantil',
  cumpleanos: 'Cumpleaños',
}

export const temas = {
  'lacre-olivo': lacreOlivo,
}

export const temasDeCategoria = (categoria) =>
  Object.values(temas).filter((t) => t.categoria === categoria)
