import Musica from './Musica.jsx'

// Elementos fijos del tema fuera de las secciones: el botón de música (Premium y Pro).
export default function Extras({ tema, funciones, abierta, musica }) {
  if (!funciones?.musica || !tema.assets.musica) return null
  return <Musica src={tema.assets.musica} abierta={abierta} control={musica} />
}
