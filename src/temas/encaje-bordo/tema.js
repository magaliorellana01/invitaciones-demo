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

// Recortes con transparencia (cada uno puede tener su "-sombra"), fotos y texturas
const RECORTES = ['sobreFoto', 'marcoOvalo', 'relicario', 'lacre', 'tiraFotos', 'sobreRsvp', 'cisnes', 'corazonEncaje', 'disco', 'calas', 'tarjetaOrnamental', 'carpeta']
const IMAGENES = [...RECORTES, ...RECORTES.map((n) => `${n}Sombra`), 'fotoCorriendo', 'seda', 'papelCrema', 'damascoBordo']
const ARCHIVO = (n) => n.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

// Secciones de Premium y Pro todavía sin diseñar: muestran solo el título (secciones/Pendientes.jsx)
const pendiente = (nombre) => lazy(() => import('./secciones/Pendientes.jsx').then((m) => ({ default: m[nombre] })))

const tema = {
  id: 'encaje-bordo',
  nombre: 'Encaje bordó',
  categoria: 'casamiento',
  coloresMuestra: ['--t-bordo', '--t-vino', '--t-crema', '--t-plata'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:wght@400;500;600&display=swap',
  ],
  Portada: lazy(() => import('./Portada.jsx')),
  Extras,
  secciones: {
    bienvenida: lazy(() => import('./secciones/Bienvenida.jsx')),
    lugar: lazy(() => import('./secciones/Lugar.jsx')),
    dresscode: lazy(() => import('./secciones/Dresscode.jsx')),
    regalos: lazy(() => import('./secciones/Regalos.jsx')),
    confirmacion: lazy(() => import('./secciones/Confirmacion.jsx')),
    cuentaRegresiva: pendiente('CuentaRegresiva'),
    programa: pendiente('Programa'),
    historia: pendiente('Historia'),
    hospedaje: pendiente('Hospedaje'),
    mesa: pendiente('Mesa'),
    album: pendiente('Album'),
  },
  assets: {
    ...Object.fromEntries(IMAGENES.map((n) => [n, buscar(ARCHIVO(n))])),
    miniatura: buscar('sobre-foto'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-bordo', nombre: 'Bordó' },
    { variable: '--t-vino', nombre: 'Vino' },
    { variable: '--t-moka', nombre: 'Moka' },
    { variable: '--t-crema-vestido', nombre: 'Crema' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    // tapa (collage)
    teInvitamos: 'Te invitamos a la boda de',
    alas: 'A las {hora} hs, {lugar}',
    bienvenidos: 'Bienvenidos',
    // texto de invitación (editable): evento.fraseBienvenida lo reemplaza
    bienvenidaTexto: 'Con mucha alegría queremos compartir con vos uno de los días más importantes de nuestras vidas.',
    // lugar
    ubicacion: 'Ubicación',
    ceremonia: 'Ceremonia',
    recepcion: 'Recepción',
    verUbicacion: 'Ver ubicación',
    // dress code
    vestimenta: 'Dress code',
    dressCodeTexto: 'Nos encantaría que nos acompañes con un look en la paleta de nuestro día.',
    // regalos
    regalos: 'Regalos',
    copiar: 'Copiar',
    // confirmación
    confirmacion: 'Confirmación',
    confirmacionTexto: 'Confirmá tu asistencia antes del {fecha}',
    confirmar: 'Confirmar',
    noPodemos: 'No podemos ir',
    pie: 'Invitación hecha por OESTACK',
  },
}

export default tema
