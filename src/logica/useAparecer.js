import { useLayoutEffect } from 'react'

const RETRASO_MS = 120
const SEGURIDAD_MS = 4000

// Aparición suave de los bloques marcados con data-aparece dentro de `ref` (fade + subida, ver base.css).
// Sin JS, sin IntersectionObserver o con prefers-reduced-motion todo queda visible y sin animación.
// Además, pasados SEGURIDAD_MS se muestra todo lo que siga oculto: nunca queda contenido invisible.
export function useAparecer(ref, activo) {
  useLayoutEffect(() => {
    const raiz = ref.current
    if (!activo || !raiz || typeof IntersectionObserver === 'undefined') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const bloques = [...raiz.querySelectorAll('[data-aparece]')]
    const mostrar = (el, i) => {
      el.style.setProperty('--aparece-retraso', `${i * RETRASO_MS}ms`)
      el.dataset.aparece = 'visto'
    }
    bloques.forEach((el) => {
      el.dataset.aparece = 'oculto'
    })

    let pendientes = 0
    const obs = new IntersectionObserver(
      (entradas) => {
        // escalonado: los que entran juntos aparecen uno tras otro
        entradas
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            mostrar(e.target, i)
            obs.unobserve(e.target)
          })
      },
      { threshold: 0.15 },
    )
    bloques.forEach((el) => obs.observe(el))
    pendientes = setTimeout(() => {
      bloques.forEach((el) => {
        if (el.dataset.aparece === 'oculto') mostrar(el, 0)
      })
    }, SEGURIDAD_MS)

    return () => {
      clearTimeout(pendientes)
      obs.disconnect()
      bloques.forEach((el) => {
        delete el.dataset.aparece
        el.style.removeProperty('--aparece-retraso')
      })
    }
  }, [ref, activo])
}
