import { lazy } from 'react'
import Extras from './Extras.jsx'
import './tema.css'
import './secciones/base.css'

// Imágenes del tema (ver assets/README.md). Si un archivo no existe queda en null y no se muestra.
const archivos = import.meta.glob('./assets/*.{jpg,jpeg,webp,png}', { eager: true, query: '?url', import: 'default' })
const buscar = (nombre) => {
  const re = new RegExp(`/${nombre}\\.(jpe?g|webp|png)$`)
  const hallado = Object.entries(archivos).find(([ruta]) => re.test(ruta))
  return hallado ? hallado[1] : null
}

// Música de fondo opcional (plan Premium): assets/musica.mp3 (o .m4a/.ogg/.wav). Si no existe, no hay botón.
const audios = import.meta.glob('./assets/musica.{mp3,m4a,ogg,wav}', { eager: true, query: '?url', import: 'default' })
const musica = Object.values(audios)[0] ?? null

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
  id: 'cisnes-lago',
  nombre: 'Cisnes del lago',
  categoria: 'casamiento',
  coloresMuestra: ['--t-fondo', '--t-salvia', '--t-oliva', '--t-dorado'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap',
  ],
  // Props: evento, tema, funciones, onAbierta
  Portada: lazy(() => import('./Portada.jsx')),
  // Por ahora los 3 planes usan las mismas imágenes. Las que solo use la apertura animada van según funciones.portadaAnimada.
  precargarPortada: () => {
    const { assets } = tema
    precargarImagenes([
      assets.lago,
      assets.cisnes,
      assets.nenufares,
      assets['sobre-fondo'],
      assets['sobre-bolsillo'],
      assets['sobre-solapa'],
      assets.tarjeta,
      assets.sello,
    ])
  },
  Extras,
  secciones: {
    bienvenida: lazy(() => import('./secciones/Bienvenida.jsx')),
    cuentaRegresiva: lazy(() => import('./secciones/CuentaRegresiva.jsx')),
    lugar: lazy(() => import('./secciones/Lugar.jsx')),
    programa: lazy(() => import('./secciones/Programa.jsx')),
    historia: lazy(() => import('./secciones/Historia.jsx')),
    dresscode: lazy(() => import('./secciones/Dresscode.jsx')),
    hospedaje: lazy(() => import('./secciones/Hospedaje.jsx')),
    mesa: lazy(() => import('./secciones/Mesa.jsx')),
    regalos: lazy(() => import('./secciones/Regalos.jsx')),
    album: lazy(() => import('./secciones/Album.jsx')),
    confirmacion: lazy(() => import('./secciones/Confirmacion.jsx')),
  },
  assets: {
    lago: buscar('lago'),
    cisnes: buscar('cisnes'),
    nenufares: buscar('nenufares'),
    'sobre-fondo': buscar('sobre-fondo'),
    'sobre-bolsillo': buscar('sobre-bolsillo'),
    'sobre-solapa': buscar('sobre-solapa'),
    tarjeta: buscar('tarjeta'),
    sello: buscar('sello'),
    paisaje: buscar('paisaje'),
    pie: buscar('pie'),
    // Miniatura provisoria del catálogo: el lago (hasta que exista assets/miniatura.webp)
    miniatura: buscar('miniatura') ?? buscar('lago'),
    // Fotos propias de Historia (opcionales)
    ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => [`historia-${n}`, buscar(`historia-${n}`)])),
    musica,
  },
  // Colores del dress code de este diseño (variables de tema.css)
  paletaDressCode: [
    { variable: '--t-paleta-1', nombre: 'Salvia' },
    { variable: '--t-paleta-2', nombre: 'Musgo' },
    { variable: '--t-paleta-3', nombre: 'Oliva' },
    { variable: '--t-paleta-4', nombre: 'Arena' },
    { variable: '--t-paleta-5', nombre: 'Marfil' },
  ],
  textos: {
    conector: '&',
    titulo: 'Save the Date',
    subtitulo: 'Nos casamos',
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    // Portada animada (sobre cerrado)
    tocarSobre: 'Tocá para abrir el sobre',
    // Sobre la tarjeta (plan Pro), según los lugares del invitado
    esperamos: 'Te esperamos',
    esperamosVarios: 'Los esperamos',
    historia: 'Algunos momentos que nos trajeron hasta acá.',
    bienvenida: '¡Queridos invitados!',
    bienvenidaCierre: 'Te esperamos para crear juntos recuerdos que nos acompañen siempre.',
    bienvenidaCierreGrupal: 'Los esperamos para crear juntos recuerdos que nos acompañen siempre.',
    frase: 'El amor es cuando el corazón está en casa, estés donde estés.',
  },
}

export default tema
