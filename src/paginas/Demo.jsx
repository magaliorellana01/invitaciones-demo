import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { temas } from '../temas/index.js'
import { planes } from '../planes/planes.js'
import demoBoda from '../eventos/demo-boda.js'
import NoEncontrado from './NoEncontrado.jsx'

// Se completa a medida que se crean los componentes en src/secciones/
const componentes = {}

export default function Demo() {
  const { tema: idTema, plan: idPlan } = useParams()
  const tema = Object.hasOwn(temas, idTema) ? temas[idTema] : undefined
  const plan = Object.hasOwn(planes, idPlan) ? planes[idPlan] : undefined

  const [abierta, setAbierta] = useState(() => !tema?.portada)
  const principal = useRef(null)
  const yaAbrio = useRef(false)

  // Al abrirse la portada, el foco pasa al primer título de la invitación
  useEffect(() => {
    if (!abierta || yaAbrio.current) return
    yaAbrio.current = true
    if (!principal.current) return
    const destino = principal.current.querySelector('h1, h2') ?? principal.current
    destino.setAttribute('tabindex', '-1')
    destino.focus({ preventScroll: true })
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

  if (!tema || !plan) return <NoEncontrado />

  const Portada = tema.portada

  return (
    <div className="marco" data-tema={tema.id}>
      {Portada && !abierta && <Portada evento={demoBoda} tema={tema} onAbierta={() => setAbierta(true)} />}
      <main className="invitacion" ref={principal} inert={!abierta}>
        {plan.secciones.map((id) => {
          const Seccion = componentes[id]
          return Seccion ? (
            <Seccion key={id} evento={demoBoda} tema={tema} />
          ) : (
            <section key={id} className="seccion-pendiente">
              Sección pendiente: {id}
            </section>
          )
        })}
      </main>
    </div>
  )
}
