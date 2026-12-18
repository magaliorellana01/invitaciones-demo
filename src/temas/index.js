import lacreOlivo from './lacre-olivo/tema.js'
import cisnesLago from './cisnes-lago/tema.js'
import jardinNoche from './jardin-noche/tema.js'
import atardecer from './atardecer/tema.js'
import vinoLino from './vino-lino/tema.js'
import editorial from './editorial/tema.js'
import azulPolvo from './azul-polvo/tema.js'
import celesteArcos from './celeste-arcos/tema.js'
import encajeBordo from './encaje-bordo/tema.js'

export const categorias = {
  casamiento: 'Casamiento',
  quince: '15 años',
  infantil: 'Infantil',
  cumpleanos: 'Cumpleaños',
}

export const temas = {
  'lacre-olivo': lacreOlivo,
  'cisnes-lago': cisnesLago,
  'jardin-noche': jardinNoche,
  atardecer,
  'vino-lino': vinoLino,
  editorial,
  'azul-polvo': azulPolvo,
  'celeste-arcos': celesteArcos,
  'encaje-bordo': encajeBordo,
}

export const temasDeCategoria = (categoria) =>
  Object.values(temas).filter((t) => t.categoria === categoria)
