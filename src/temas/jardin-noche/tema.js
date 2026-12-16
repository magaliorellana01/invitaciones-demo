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

const IMAGENES = ['portada', 'salon', 'vestidos', 'formulario', 'rosas-esquina', 'rosas-borde', 'rasgado']
const PETALOS = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `petalo-${n}`)
const HISTORIA = [1, 2, 3, 4, 5, 6].map((n) => `historia-${n}`) // fotos propias de Historia (opcionales)

const tema = {
  id: 'jardin-noche',
  nombre: 'Jardín de noche',
  categoria: 'casamiento',
  coloresMuestra: ['--t-noche', '--t-noche-2', '--t-papel', '--t-dorado'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Alex+Brush&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Montserrat:wght@300;400&display=swap',
  ],
  Portada: lazy(() => import('./Portada.jsx')),
  // fondo.webp lo pide tema.css; los pétalos solo los usa la apertura animada
  precargarPortada: (funciones) => {
    precargarImagenes([tema.assets.portada, tema.assets['rosas-esquina'], ...(funciones?.portadaAnimada ? PETALOS.map((n) => tema.assets[n]) : [])])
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
    ...Object.fromEntries([...IMAGENES, ...PETALOS, ...HISTORIA].map((n) => [n, buscar(n)])),
    // Miniatura provisoria del catálogo: la portada (hasta que exista assets/miniatura.webp)
    miniatura: buscar('miniatura') ?? buscar('portada'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-paleta-1', nombre: 'Negro' },
    { variable: '--t-paleta-2', nombre: 'Verde botella' },
    { variable: '--t-paleta-3', nombre: 'Azul noche' },
    { variable: '--t-paleta-4', nombre: 'Bordó' },
    { variable: '--t-paleta-5', nombre: 'Chocolate' },
  ],
  textos: {
    conector: 'y',
    subtitulo: 'Nos casamos',
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para entrar',
    // Portada animada (Premium y Pro)
    tocarLuces: 'Tocá para encender las luces',
    // Debajo del nombre del invitado (Pro), según sus lugares
    esperamos: 'te esperamos',
    esperamosVarios: 'los esperamos',
    bienvenida: 'Queridos invitados',
    bienvenidaCierre: 'Nos va a encantar verte entre nuestros invitados.',
    bienvenidaCierreGrupal: 'Nos va a encantar verlos entre nuestros invitados.',
    historia: 'Algunos momentos que nos trajeron hasta acá.',
    frase: '¡Los esperamos!',
  },
}

export default tema
