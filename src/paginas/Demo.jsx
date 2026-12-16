import { Suspense, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { temas } from '../temas/index.js'
import { planes } from '../planes/planes.js'
import demoBoda from '../eventos/demo-boda.js'
import ContenedorCelular from '../comun/ContenedorCelular.jsx'
import CapaPortada from '../comun/CapaPortada.jsx'
import SeccionFaltante from '../comun/SeccionFaltante.jsx'
import Portada2D from '../comun/Portada2D.jsx'
import Cargando from '../comun/Cargando.jsx'
import NoEncontrado from './NoEncontrado.jsx'

export default function Demo() {
  const { categoria, tema: idTema, plan: idPlan } = useParams()
  const tema = Object.hasOwn(temas, idTema) ? temas[idTema] : undefined
  const plan = Object.hasOwn(planes, idPlan) ? planes[idPlan] : undefined
  const [abierta, setAbierta] = useState(false)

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

  if (!tema || !plan || tema.categoria !== categoria) return <NoEncontrado />

  const Portada = tema.Portada ?? Portada2D

  const Portada = tema.portada

  return (
    <ContenedorCelular tema={tema}>
      {!abierta && (
        <CapaPortada>
          <Suspense fallback={<Cargando />}>
            <Portada evento={demoBoda} onAbrir={() => setAbierta(true)} />
          </Suspense>
        </CapaPortada>
      )}
      <Suspense fallback={<Cargando />}>
    <div className="marco" data-tema={tema.id}>
      {Portada && !abierta && <Portada evento={demoBoda} tema={tema} onAbierta={() => setAbierta(true)} />}
      <main className="invitacion" ref={principal} inert={!abierta}>
        {plan.secciones.map((id) => {
          const Seccion = Object.hasOwn(tema.secciones, id) ? tema.secciones[id] : undefined
          return Seccion ? (
            <Seccion key={id} evento={demoBoda} tema={tema} />
          ) : (
            <SeccionFaltante key={id} id={id} tema={tema} />
          )
        })}
      </Suspense>
    </ContenedorCelular>
  )
}
