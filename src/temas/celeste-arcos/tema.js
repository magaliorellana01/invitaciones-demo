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

const IMAGENES = ['pareja', 'parejaRecorte', 'manos', 'lugar', 'glorieta', 'papelCeleste', 'papelBlanco']
const ARCHIVO = (n) => n.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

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
    bienvenida: lazy(() => import('./secciones/Bienvenida.jsx')),
    lugar: lazy(() => import('./secciones/Lugar.jsx')),
    dresscode: lazy(() => import('./secciones/Dresscode.jsx')),
    regalos: lazy(() => import('./secciones/Regalos.jsx')),
    confirmacion: lazy(() => import('./secciones/Confirmacion.jsx')),
    // sin diseñar todavía (Premium y Pro): solo el título
    cuentaRegresiva: lazy(() => import('./secciones/CuentaRegresiva.jsx')),
    programa: lazy(() => import('./secciones/Programa.jsx')),
    historia: lazy(() => import('./secciones/Historia.jsx')),
    hospedaje: lazy(() => import('./secciones/Hospedaje.jsx')),
    mesa: lazy(() => import('./secciones/Mesa.jsx')),
    album: lazy(() => import('./secciones/Album.jsx')),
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
    saludo: '¡Queridos amigos!',
    // texto de invitación (editable): evento.fraseBienvenida lo reemplaza
    invitacion: 'Queremos compartir con ustedes el día más importante de nuestras vidas: el día en que nos casamos.',
    ubicacion: 'Ubicación',
    ceremonia: 'Ceremonia',
    recepcion: 'Fiesta',
    verUbicacion: 'Ver ubicación',
    vestimenta: 'Dress code',
    dressCodeTexto: 'Nos encantaría que nos acompañes con un look en la paleta de nuestro día',
    deseos: 'Deseos',
    copiar: 'Copiar',
    // pedidos de la fiesta (editables): evento.pedidos los reemplaza
    pedidos: ['Participá de los juegos y los concursos: ¡no te quedes mirando!', 'No te vayas temprano: queremos festejar con vos hasta el final.'],
    cierre: 'Nos encantaría compartir este día con vos',
    teEsperamos: '¡Te esperamos!',
    confirmacionTexto: 'Confirmá tu asistencia antes del {fecha}',
    confirmar: 'Confirmar',
    noPodemos: 'No podemos ir',
    pie: 'Invitación hecha por OESTACK',
    // Premium y Pro (solo el título por ahora)
    cuentaRegresiva: 'Cuenta regresiva',
    programa: 'Programa del día',
    historia: 'Nuestra historia',
    hospedaje: 'Hospedaje',
    mesa: 'Tu mesa',
    album: 'Álbum de fotos',
  },
}

export default tema
