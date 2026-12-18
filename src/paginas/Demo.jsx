import { Suspense, useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { temas } from '../temas/index.js'
import { planes } from '../planes/planes.js'
import { eventoDeCategoria } from '../eventos/index.js'
import { useInvitado } from '../logica/useInvitado.js'
import BarraDemo, { ALTO_BARRA } from '../comun/BarraDemo.jsx'
import ContenedorCelular from '../comun/ContenedorCelular.jsx'
import CapaPortada from '../comun/CapaPortada.jsx'
import SeccionFaltante from '../comun/SeccionFaltante.jsx'
import Cargando from '../comun/Cargando.jsx'
import NoEncontrado from './NoEncontrado.jsx'

export default function Demo() {
  const { plan: idPlan, categoria, tema: idTema } = useParams()
  const tema = Object.hasOwn(temas, idTema) ? temas[idTema] : undefined
  const plan = Object.hasOwn(planes, idPlan) ? planes[idPlan] : undefined
  // Un tema sin portada arranca abierto
  const [abierta, setAbierta] = useState(() => !tema?.Portada)
  const principal = useRef(null)
  const yaAbrio = useRef(false)
  // control de la música del tema (lo completa Extras, si el plan tiene música)
  const musica = useRef(null)
  const evento = eventoDeCategoria(categoria)
  const invitado = useInvitado(evento)

  // Al abrirse la portada, el foco pasa al primer título de la invitación.
  // Las secciones son lazy: si todavía no cargaron, se reintenta unos cuadros.
  useEffect(() => {
    if (!abierta || yaAbrio.current) return undefined
    let intentos = 0
    let id = 0
    const enfocar = () => {
      const raiz = principal.current
      const titulo = raiz?.querySelector('h1, h2')
      if (titulo) {
        yaAbrio.current = true
        titulo.setAttribute('tabindex', '-1')
        titulo.focus({ preventScroll: true })
      } else if (intentos++ < 120) {
        id = requestAnimationFrame(enfocar)
      }
    }
    enfocar()
    return () => cancelAnimationFrame(id)
  }, [abierta])

  useEffect(() => {
    if (!tema) return undefined
    const links = tema.fuentes.map((href) => {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = href
      document.head.appendChild(link)
      return link
    })
    return () => links.forEach((l) => l.remove())
  }, [tema])

  // Pide las imágenes de la portada en paralelo con su código (cada tema decide cuáles según el plan)
  useEffect(() => {
    if (tema && plan) tema.precargarPortada?.(plan.funciones)
  }, [tema, plan])

  if (!tema || !plan || tema.categoria !== categoria) return <NoEncontrado />

  const Portada = tema.Portada

  return (
    <div className="demo" style={{ '--barra-alto': `${ALTO_BARRA}px` }}>
      <BarraDemo plan={plan} idPlan={idPlan} categoria={categoria} idTema={idTema} />
      <ContenedorCelular
        tema={tema}
        principalRef={principal}
        inert={!abierta}
        portada={
          Portada &&
          !abierta && (
            <CapaPortada>
              <Suspense fallback={<Cargando />}>
                <Portada
                  evento={evento}
                  tema={tema}
                  funciones={plan.funciones}
                  invitado={plan.funciones.invitadoPersonal ? invitado : null}
                  onGesto={() => musica.current?.preparar()}
                  onAbierta={() => setAbierta(true)}
                />
              </Suspense>
            </CapaPortada>
          )
        }
      >
        {tema.Extras && <tema.Extras evento={evento} tema={tema} funciones={plan.funciones} abierta={abierta} musica={musica} />}
        <Suspense fallback={<Cargando />}>
          {plan.secciones.map((id) => {
            const Seccion = Object.hasOwn(tema.secciones, id) ? tema.secciones[id] : undefined
            return Seccion ? (
              <Seccion key={id} evento={evento} tema={tema} funciones={plan.funciones} />
            ) : (
              <SeccionFaltante key={id} id={id} tema={tema} />
            )
          })}
        </Suspense>
      </ContenedorCelular>
    </div>
  )
}
