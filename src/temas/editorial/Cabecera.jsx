import { fechaCorta, fechaLarga } from '../../logica/fechas.js'
import { FlechaAbajo, RamitasPar } from './Adornos.jsx'

// Foto con los nombres, la fecha y la flecha. Es la misma en la portada y al principio de la invitación.
// Titulo: etiqueta de los nombres ('h1' en la invitación; 'span' dentro del botón de la portada)
// letras: nombres separados letra por letra, para que la portada animada las junte. La invitación usa lo mismo
// en esos planes, así las dos quedan idénticas cuando la portada se retira.
const sueltas = (nombre) =>
  [...nombre].map((letra, i, todas) => (
    <i key={i} style={{ '--ed-i': i - (todas.length - 1) / 2 }}>
      {letra}
    </i>
  ))

export default function Cabecera({ evento, tema, titulo: Titulo = 'span', letras = false, adornos = false, className = '', children }) {
  const [a, b] = evento.nombres

  const fecha = (
    <time className="ed-cabecera__fecha" dateTime={evento.fecha} aria-label={fechaLarga(evento.fecha)}>
      {/* 20.03.27 */}
      {fechaCorta(evento.fecha).replace(/\d\d(\d\d)$/, '$1')}
    </time>
  )

  return (
    <span className={`ed-cabecera${letras ? ' ed-cabecera--suelta' : ''}${adornos ? ' ed-cabecera--adornos' : ''} ${className}`}>
      <img className="ed-cabecera__foto" src={tema.assets.portada} alt="" />
      <span className="ed-cabecera__velo" />
      <span className="ed-cabecera__datos">
        <Titulo className="ed-cabecera__nombres" aria-label={Titulo === 'span' ? undefined : `${a} y ${b}`}>
          {[a, b].map((nombre) => (
            <span key={nombre} aria-hidden={letras || undefined}>
              {letras ? sueltas(nombre) : nombre}
            </span>
          ))}
        </Titulo>
        {adornos ? (
          <>
            <span className="ed-cabecera__subtitulo">{tema.textos.subtitulo}</span>
            <RamitasPar>
              {fecha}
            </RamitasPar>
          </>
        ) : (
          fecha
        )}
        <FlechaAbajo alto={56} className="ed-cabecera__flecha" />
        {children}
      </span>
    </span>
  )
}
