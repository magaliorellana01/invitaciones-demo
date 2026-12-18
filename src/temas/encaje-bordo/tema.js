import { lazy } from 'react'
import Extras from './Extras.jsx'
import './tema.css'
import './secciones/base.css'
import './secciones/premium.css'
import './secciones/pro.css'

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
const IMAGENES = [...RECORTES, ...RECORTES.map((n) => `${n}Sombra`), 'fotoCorriendo', 'seda', 'papelCrema', 'damascoBordo', 'historia']
const ARCHIVO = (n) => n.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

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
    cuentaRegresiva: lazy(() => import('./secciones/CuentaRegresiva.jsx')),
    programa: lazy(() => import('./secciones/Programa.jsx')),
    historia: lazy(() => import('./secciones/Historia.jsx')),
    hospedaje: lazy(() => import('./secciones/Hospedaje.jsx')),
    mesa: lazy(() => import('./secciones/Mesa.jsx')),
    album: lazy(() => import('./secciones/Album.jsx')),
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
    // Premium
    faltan: 'Faltan',
    cuentaLlego: '¡Llegó el día!',
    programa: 'Nuestro día',
    historia: 'Nuestra historia',
    // texto de la historia (editable): evento.historia lo reemplaza
    historiaTexto: 'Nos conocimos entre risas y cafés, y desde entonces no dejamos de elegirnos. Hoy, rodeados de quienes más queremos, damos juntos el próximo paso.',
    playlist: 'Playlist',
    playlistTexto: 'Sumá la canción que no puede faltar en la pista.',
    sumarCancion: 'Sumar canción',
    agendar: 'Agregar al calendario',
    // Pro
    para: 'Para',
    conAmor: 'Con amor', // portada Pro sin ?i=CODIGO válido
    pases: 'Pases',
    pasesReservados: 'Tenemos reservados para vos',
    pasesLugar: 'lugar',
    pasesLugares: 'lugares',
    pasesPorDefecto: 2, // sin ?i=CODIGO
    reserva: 'Reservamos {lugares} para vos.',
    reservaGrupal: 'Reservamos {lugares} para ustedes.',
    formularioTexto: 'Completen el formulario de a uno, así conocemos las preferencias de cada persona.',
    rsvpSi: '¡Sí, voy a estar!',
    rsvpNo: 'No voy a poder ir',
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los novios.',
    regaloDinero: 'Si querés ayudarnos con la luna de miel, elegí un monto o escribí el tuyo.',
    hospedaje: 'Hospedaje',
    hospedajeTexto: 'Si venís de lejos, estas son las opciones que nos recomiendan cerca de la fiesta.',
    verMapa: 'Ver mapa',
    mesa: 'Tu mesa',
    mesaTexto: 'Escribí tu nombre y te contamos dónde te sentás.',
    album: 'Álbum',
    albumTexto: 'Escaneá el código y compartí tus fotos de la fiesta con nosotros.',
    verFotos: 'Ver fotos',
    subirFotos: 'Subir fotos',
  },
}

export default tema
