import { lazy } from 'react'
import Extras from './Extras.jsx'
import './tema.css'
import './secciones/base.css'

// Imágenes del tema (en assets/, ver assets/README.md). Si un archivo no existe queda en null y no se muestra.
const archivos = import.meta.glob('./assets/*.{jpg,jpeg,webp,png}', { eager: true, query: '?url', import: 'default' })
const buscar = (nombre) => {
  const re = new RegExp(`/${nombre}\\.(jpe?g|webp|png)$`)
  const hallado = Object.entries(archivos).find(([ruta]) => re.test(ruta))
  return hallado ? hallado[1] : null
}

// Música de fondo opcional (Premium y Pro): assets/musica.mp3 (o .m4a/.ogg/.wav). Si no existe, no hay botón.
const audios = import.meta.glob('./assets/musica.{mp3,m4a,ogg,wav}', { eager: true, query: '?url', import: 'default' })
const musica = Object.values(audios)[0] ?? null

const IMAGENES = ['pareja', 'manos', 'lugar', 'glorieta', 'papelCeleste', 'papelBlanco']
const ARCHIVO = (n) => n.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

// Todas las secciones apuntan a "Pendiente" (no muestran nada) hasta que se diseñen
const pendiente = () => lazy(() => import('./secciones/Pendiente.jsx'))

const tema = {
  id: 'celeste-arcos',
  nombre: 'Celeste arcos',
  categoria: 'casamiento',
  coloresMuestra: ['--t-celeste', '--t-celeste-claro', '--t-azul-titulo', '--t-blanco'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:wght@400;500;600&family=Montserrat:wght@300;400;600&display=swap',
  ],
  Portada: lazy(() => import('./Portada.jsx')),
  Extras,
  secciones: {
    bienvenida: pendiente(),
    lugar: pendiente(),
    dresscode: pendiente(),
    regalos: pendiente(),
    confirmacion: pendiente(),
    cuentaRegresiva: pendiente(),
    programa: pendiente(),
    historia: pendiente(),
    hospedaje: pendiente(),
    mesa: pendiente(),
    album: pendiente(),
  },
  assets: {
    ...Object.fromEntries(IMAGENES.map((n) => [n, buscar(ARCHIVO(n))])),
    miniatura: buscar('pareja'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-oliva', nombre: 'Oliva' },
    { variable: '--t-crema', nombre: 'Crema' },
    { variable: '--t-celeste-vestido', nombre: 'Celeste' },
    { variable: '--t-rosa', nombre: 'Rosa' },
    { variable: '--t-malva', nombre: 'Malva' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
  },
}

export default tema
