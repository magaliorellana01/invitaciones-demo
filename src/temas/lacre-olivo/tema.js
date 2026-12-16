import { lazy } from 'react'
import Extras from './Extras.jsx'
import './tema.css'
import './secciones/base.css'

// Assets opcionales del tema (jpg, webp o png): papel, pared, rama-1..3, sello, cinta, tul, lugar (foto de la recepción), flores-esquina/vertical/abajo, perla-1..3 y miniatura (la usa el catálogo).
// Si un archivo no existe queda en null: la portada genera el papel, la cinta y el sello, y omite ramas y tul.
const archivos = import.meta.glob('./assets/*.{jpg,jpeg,webp,png}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const buscar = (nombre) => {
  const re = new RegExp(`/${nombre}\\.(jpe?g|webp|png)$`)
  const hallado = Object.entries(archivos).find(([ruta]) => re.test(ruta))
  return hallado ? hallado[1] : null
}

// Música de fondo opcional (plan Premium): assets/musica.mp3 (o .m4a/.ogg/.wav). Si no existe, no hay botón de música.
const audios = import.meta.glob('./assets/musica.{mp3,m4a,ogg,wav}', { eager: true, query: '?url', import: 'default' })
const musica = Object.values(audios)[0] ?? null

// Pide las imágenes más pesadas de la portada en paralelo con el JS de la portada
const precargarImagenes = (urls) => {
  for (const href of urls) {
    if (!href || document.head.querySelector(`link[rel="preload"][href="${href}"]`)) continue
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'image'
    link.href = href
    document.head.appendChild(link)
  }
}

const tema = {
  id: 'lacre-olivo',
  nombre: 'Lacre y olivo',
  categoria: 'casamiento',
  // Variables CSS del tema con los colores de muestra del catálogo (cuando no hay assets/miniatura.webp)
  coloresMuestra: ['--t-fondo', '--t-salvia', '--t-oliva', '--t-dorado'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap',
  ],
  // Una portada por tema (props: evento, tema, funciones, onAbierta). Con funciones.portadaAnimada
  // se levanta el velo; sin ella, fundido simple. Por defecto HTML/CSS; ?portada=3d usa Three.js.
  Portada: lazy(() => {
    if (new URLSearchParams(window.location.search).get('portada') === '3d') return import('./Portada.jsx')
    return import('./PortadaCSS.jsx')
  }),
  // El tul solo se usa en la portada animada
  precargarPortada: (funciones) => {
    if (new URLSearchParams(window.location.search).get('portada') === '3d') return
    precargarImagenes([tema.assets.pared, funciones?.portadaAnimada ? tema.assets.tul : null, tema.assets['flores-esquina']])
  },
  // Una entrada por id de sección usado por cualquiera de los planes.
  // Componente fijo fuera de las secciones (botón de música). Props: evento, tema, funciones, abierta.
  Extras,
  secciones: {
    bienvenida: lazy(() => import('./secciones/Bienvenida.jsx')),
    cuentaRegresiva: lazy(() => import('./secciones/CuentaRegresiva.jsx')),
    programa: lazy(() => import('./secciones/Programa.jsx')),
    historia: lazy(() => import('./secciones/Historia.jsx')),
    lugar: lazy(() => import('./secciones/Lugar.jsx')),
    hospedaje: lazy(() => import('./secciones/Hospedaje.jsx')),
    mesa: lazy(() => import('./secciones/Mesa.jsx')),
    album: lazy(() => import('./secciones/Album.jsx')),
    dresscode: lazy(() => import('./secciones/Dresscode.jsx')),
    regalos: lazy(() => import('./secciones/Regalos.jsx')),
    confirmacion: lazy(() => import('./secciones/Confirmacion.jsx')),
  },
  // Archivos de ./assets detectados con import.meta.glob (null = no existe, la portada usa un placeholder)
  assets: {
    papel: buscar('papel'),
    'rama-1': buscar('rama-1'),
    'rama-2': buscar('rama-2'),
    'rama-3': buscar('rama-3'),
    sello: buscar('sello'),
    cinta: buscar('cinta'),
    tul: buscar('tul'),
    miniatura: buscar('miniatura'),
    ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => [`historia-${n}`, buscar(`historia-${n}`)])), // fotos de Historia (opcionales)
    musica,
    lugar: buscar('lugar'), // foto de la recepción (opcional; si no está se usa salon)
    salon: buscar('salon'),
    hortensias: buscar('hortensias'),
    pared: buscar('pared'),
    'flores-esquina': buscar('flores-esquina'),
    'flores-vertical': buscar('flores-vertical'),
    'flores-abajo': buscar('flores-abajo'),
    'perla-1': buscar('perla-1'),
    'perla-2': buscar('perla-2'),
    'perla-3': buscar('perla-3'),
  },
  // Sello de la portada 3D: 'imagen' (assets/sello.*) o 'procedural' (lacre dibujado con relieve)
  sello3D: 'imagen',
  textos: {
    conector: 'y',
    abrirAyuda: 'Tocá el sello para abrir',
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    // Portada simple (sin velo)
    tocar: 'Tocá para abrir',
    // Portada animada con velo
    velo: 'Tocá para levantar el velo',
    veloEtiqueta: 'Levantar el velo y abrir la invitación de {nombres}',
  },
}

export default tema
