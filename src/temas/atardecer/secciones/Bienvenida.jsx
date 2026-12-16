import { fechaLarga } from '../../../logica/fechas.js'
import { useInvitado } from '../../../logica/useInvitado.js'
import { lugaresTexto } from '../../../comun/formato.js'
import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'

export default function Bienvenida({ evento, tema, funciones }) {
  const invitado = useInvitado(evento)
  const personal = Boolean(funciones?.invitadoPersonal && invitado)
  const { textos, assets } = tema
  const [a, b] = evento.nombres

  return (
    <>
      {/* lo que aparece detrás del lienzo: sin aparición suave, tiene que estar visible al abrir */}
      <header className="at-heroe">
        <img className="at-heroe__foto" src={assets.pareja} alt="La pareja caminando de la mano junto a un lago al atardecer" />
        <div className="at-heroe__texto">
          <p className="at-mano">{textos.foto}</p>
          <Titulo como="h1">{`${a} y ${b}`}</Titulo>
          <p className="at-eb">{textos.subtitulo}</p>
        </div>
        {assets['rasgado-1'] && <img className="at-heroe__rasgado" src={assets['rasgado-1']} alt="" />}
      </header>
      <Seccion clase="at-bienvenida" funciones={funciones}>
        <Titulo>{textos.bienvenida}</Titulo>
        <p className="at-p">{personal ? evento.fraseBienvenidaGrupal : evento.fraseBienvenida}</p>
        <p className="at-destacado">{fechaLarga(evento.fecha)}</p>
        {personal && (
          <p className="at-p">
            Reservamos {lugaresTexto(invitado.lugares)} para <b>{invitado.nombre}</b>.
          </p>
        )}
        {assets.anillos && <img className="at-foto" src={assets.anillos} alt="Anillos de boda" loading="lazy" decoding="async" />}
        <p className="at-mano">{personal ? textos.bienvenidaCierreGrupal : textos.bienvenidaCierre}</p>
      </Seccion>
    </>
  )
}
