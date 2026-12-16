import { fechaCorta, fechaLarga } from '../../../logica/fechas.js'
import { useInvitado } from '../../../logica/useInvitado.js'
import { lugaresTexto } from '../../../comun/formato.js'
import { Corazon } from '../Dibujos.jsx'
import Rasgado from '../Rasgado.jsx'
import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'

// línea fina con punta, a cada lado de la fecha
const Linea = () => (
  <svg width="62" height="8" viewBox="0 0 62 8" aria-hidden="true" focusable="false">
    <path d="M0 4h56" stroke="currentColor" strokeWidth="0.8" />
    <path d="M62 4 55 1.500v5z" fill="currentColor" />
  </svg>
)

export default function Bienvenida({ evento, tema, funciones }) {
  const invitado = useInvitado(evento)
  const personal = Boolean(funciones?.invitadoPersonal && invitado)
  const { textos, assets } = tema
  const [a, b] = evento.nombres

  return (
    <>
      {/* lo que aparece detrás del lienzo: sin aparición suave, tiene que estar visible al abrir */}
      <header className="at-heroe">
        <h1 className="at-solo-lector">{`${a} y ${b}`}</h1>
        <img className="at-heroe__foto" src={assets.pareja} alt="La pareja caminando de la mano junto a un lago al atardecer" />
        <span className="at-heroe__velo" aria-hidden="true" />
        <p className="at-heroe__frase">
          {textos.foto.map((linea) => (
            <span key={linea}>{linea} </span>
          ))}
          <Corazon />
        </p>
        <Rasgado tema={tema} n={1} lado="abajo" />
      </header>
      <Seccion clase="at-bienvenida" funciones={funciones}>
        <Titulo sub={textos.bienvenidaSub}>{textos.bienvenida}</Titulo>
        <p className="at-p">{personal ? evento.fraseBienvenidaGrupal : evento.fraseBienvenida}</p>
        <p className="at-p">{personal ? textos.bienvenidaCierreGrupal : textos.bienvenidaCierre}</p>
        {personal && (
          <p className="at-p">
            Reservamos {lugaresTexto(invitado.lugares)} para <b>{invitado.nombre}</b>.
          </p>
        )}
        <p className="at-fecha">
          <Linea />
          <time dateTime={evento.fecha} aria-label={fechaLarga(evento.fecha)}>
            {fechaCorta(evento.fecha)}
          </time>
          <span className="at-fecha__vuelta">
            <Linea />
          </span>
        </p>
      </Seccion>
    </>
  )
}
