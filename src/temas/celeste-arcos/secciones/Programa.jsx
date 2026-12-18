import Marcador from './Marcador.jsx'

// Sin diseñar todavía: solo el título
export default function Programa({ tema }) {
  return <Marcador titulo={tema.textos.programa} />
}
