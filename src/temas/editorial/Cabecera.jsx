import { fechaCorta, fechaLarga } from '../../logica/fechas.js'
import { FlechaAbajo } from './Adornos.jsx'

// Foto con los nombres, la fecha y la flecha. Es la misma en la portada y al principio de la invitación.
// Titulo: etiqueta de los nombres ('h1' en la invitación; 'span' dentro del botón de la portada)
export default function Cabecera({ evento, tema, titulo: Titulo = 'span', className = '', children }) {
  const [a, b] = evento.nombres

  return (
    <span className={`ed-cabecera ${className}`}>
      <img className="ed-cabecera__foto" src={tema.assets.portada} alt="" />
      <span className="ed-cabecera__velo" />
      <span className="ed-cabecera__datos">
        <Titulo className="ed-cabecera__nombres" aria-label={Titulo === 'span' ? undefined : `${a} y ${b}`}>
          <span>{a}</span>
          <span>{b}</span>
        </Titulo>
        <time className="ed-cabecera__fecha" dateTime={evento.fecha} aria-label={fechaLarga(evento.fecha)}>
          {/* 20.03.27 */}
          {fechaCorta(evento.fecha).replace(/\d\d(\d\d)$/, '$1')}
        </time>
        <FlechaAbajo alto={56} className="ed-cabecera__flecha" />
        {children}
      </span>
    </span>
  )
}
