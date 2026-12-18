import Marcador from './Marcador.jsx'

// Sin diseñar todavía: solo el título
export default function Historia({ tema }) {
  return <Marcador titulo={tema.textos.historia} />
}
