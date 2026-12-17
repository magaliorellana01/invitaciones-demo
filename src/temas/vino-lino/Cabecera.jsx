import { fechaCorta, fechaLarga } from '../../logica/fechas.js'
import Rasgado from './Rasgado.jsx'

// Comienzo de la invitación: la foto con borde rasgado, "Nos casamos", los nombres y la fecha
export default function Cabecera({ evento, tema }) {
  const [a, b] = evento.nombres

  return (
    <header className="vl-cabecera">
      <div className="vl-cabecera__foto">
        <img className="vl-cabecera__imagen" src={tema.assets.portada} alt="La pareja acostada sobre el pasto, mirándose y sonriendo" />
        <Rasgado tema={tema} className="vl-rasgado--abajo" />
        {tema.assets['flores-ramo'] && <img className="vl-flores vl-cabecera__flores" src={tema.assets['flores-ramo']} alt="" />}
      </div>
      <p className="vl-cabecera__sobretitulo">{tema.textos.subtitulo}</p>
      <h1 className="vl-cabecera__nombres">
        {a} &amp; {b}
      </h1>
      <time className="vl-cabecera__fecha" dateTime={evento.fecha} aria-label={fechaLarga(evento.fecha)}>
        {fechaCorta(evento.fecha).replaceAll('.', ' . ')}
      </time>
    </header>
  )
}
