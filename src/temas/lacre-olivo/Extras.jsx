import Musica from './Musica.jsx'

// Elementos fijos del tema fuera de las secciones: por ahora el botón de música (plan Premium).
export default function Extras({ tema, funciones, abierta, musica }) {
  if (!funciones?.musica || !tema.assets.musica) return null
  return <Musica src={tema.assets.musica} abierta={abierta} control={musica} />
}
