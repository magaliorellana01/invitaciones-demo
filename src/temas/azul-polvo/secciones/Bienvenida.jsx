import { Monograma } from '../Adornos.jsx'
import { partesFecha } from '../fecha.js'
import Pases from './Pases.jsx'
import Seccion from './Seccion.jsx'

// Tapa (lo que aparece detrás de la portada), foto con el papel rasgado, invitación con los nombres y la fecha
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const { diaSemana, dia, mes, anio } = partesFecha(evento.fecha)

  return (
    <>
      <Seccion como="header" base="" clase="az-tapa" funciones={funciones}>
        {assets.ramoEsquina && (
          <span className="az-tapa__esquina az-ramo" data-aparece>
            <img src={assets.ramoEsquina} alt="" width="680" height="787" decoding="async" />
          </span>
        )}
        <p className="az-chico az-tapa__frase">
          {evento.frase ?? textos.frase}
          <br />
          {evento.fraseCita ?? textos.fraseCita}
        </p>
        <h1 className="az-tapa__titulo" aria-label={`${a} y ${b}`}>
          <Monograma iniciales={evento.iniciales} />
        </h1>
        <p className="az-chico az-tapa__nos">{textos.nosCasamos}</p>
      </Seccion>

      {assets.pareja && (
        <Seccion como="div" base="" clase="az-foto" funciones={funciones}>
          <div className="az-foto__lienzo" data-aparece>
            <img className="az-foto__img" src={assets.pareja} alt={`${a} y ${b}`} width="864" height="1152" decoding="async" />
            {assets.rasgadoArriba && <img className="az-foto__rasgado az-foto__rasgado--arriba" src={assets.rasgadoArriba} alt="" width="1080" height="110" />}
            {assets.rasgadoAbajo && <img className="az-foto__rasgado az-foto__rasgado--abajo" src={assets.rasgadoAbajo} alt="" width="1080" height="110" />}
          </div>
        </Seccion>
      )}

      <Seccion clase="az-invitacion" funciones={funciones}>
        <p className="az-chico az-invitacion__texto">{textos.invitacion}</p>
        <p className="az-chico az-invitacion__nosotros">{textos.nosotros}</p>
        <div className="az-nombres">
          <div className="az-nombres__lienzo">
            {assets.ramoNombresDer && <img className="az-nombres__der az-ramo" data-aparece src={assets.ramoNombresDer} alt="" width="560" height="1732" loading="lazy" decoding="async" />}
            {assets.ramoNombresIzq && <img className="az-nombres__izq az-ramo" data-aparece src={assets.ramoNombresIzq} alt="" width="640" height="692" loading="lazy" decoding="async" />}
            <span className="az-nombres__a" aria-hidden="true">
              {a}
            </span>
            <span className="az-nombres__y" aria-hidden="true">
              &amp;
            </span>
            <span className="az-nombres__b" aria-hidden="true">
              {b}
            </span>
          </div>
        </div>
        <p className="az-chico az-invitacion__honor">{textos.honor}</p>
        <p className="az-fecha__mes">{mes}</p>
        <div className="az-fecha" data-aparece aria-label={`${diaSemana} ${dia} de ${mes} de ${anio}`}>
          <span className="az-fecha__lado" aria-hidden="true">
            {diaSemana}
          </span>
          <span className="az-fecha__dia" aria-hidden="true">
            {dia}
          </span>
          <span className="az-fecha__lado" aria-hidden="true">
            {anio}
          </span>
        </div>
      </Seccion>

      {funciones?.invitadoPersonal && <Pases evento={evento} tema={tema} funciones={funciones} />}
    </>
  )
}
