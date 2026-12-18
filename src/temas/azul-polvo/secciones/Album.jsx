import Marcador from './Marcador.jsx'

// Sin diseñar todavía: solo el título
export default function Album({ tema }) {
  return <Marcador titulo={tema.textos.album} />
}
