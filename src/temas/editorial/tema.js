import { lazy } from 'react'
import Extras from './Extras.jsx'
import './tema.css'
import './Cabecera.css'
import './secciones/base.css'
import './secciones/premium.css'
import './secciones/pro.css'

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

const IMAGENES = ['portada', 'escalera', 'anillo', 'retrato', 'manos', 'lugar']
const HISTORIA = [1, 2, 3, 4, 5, 6].map((n) => `historia-${n}`) // fotos propias de Historia (opcionales)

const tema = {
  id: 'editorial',
  nombre: 'Editorial',
  categoria: 'casamiento',
  coloresMuestra: ['--t-blanco', '--t-gris-deco', '--t-texto-suave', '--t-negro'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400&family=Courier+Prime&family=Italiana&family=Montserrat:wght@300;400;600&family=Pinyon+Script&display=swap',
  ],
  Portada: lazy(() => import('./Portada.jsx')),
  precargarPortada: () => {
    const href = tema.assets.portada
    if (!href || document.head.querySelector(`link[rel="preload"][href="${href}"]`)) return
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'image'
    link.href = href
    document.head.appendChild(link)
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
    ...Object.fromEntries([...IMAGENES, ...HISTORIA].map((n) => [n, buscar(n)])),
    miniatura: buscar('miniatura') ?? buscar('portada'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-paleta-1', nombre: 'Crema' },
    { variable: '--t-paleta-2', nombre: 'Chocolate' },
    { variable: '--t-paleta-3', nombre: 'Negro' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    subtitulo: 'Nos casamos',
    // Portada, solo Pro con ?i= válido
    para: 'Para {nombre}',
    bienvenida: '¡Queridos familiares y amigos!',
    // Solo Pro con ?i= válido
    hola: '¡Hola, {nombre}!',
    reserva: 'Reservamos {lugares} para vos.',
    reservaGrupal: 'Reservamos {lugares} para ustedes.',
    bienvenidaGrupal: '¡Queridos!',
    bienvenidaTexto: 'Te invitamos a compartir la alegría de un día muy especial para nosotros y a ser parte del comienzo de nuestra historia como familia.',
    bienvenidaTextoGrupal: 'Los invitamos a compartir la alegría de un día muy especial para nosotros y a ser parte del comienzo de nuestra historia como familia.',
    lugar: '¿Dónde es?',
    ceremonia: 'Ceremonia',
    fiesta: 'Fiesta',
    comoLlegar: 'Ver mapa',
    mapaCeremonia: 'Mapa de la ceremonia',
    agendar: 'Agregar al calendario',
    cuenta: 'Para el casamiento',
    cuentaSub: 'falta muy poco',
    faltan: 'Faltan',
    cuentaLlego: '¡Llegó el día!',
    programa: 'Programa del día',
    // renglón chico de cada actividad, por su texto en el evento
    programaDetalles: {
      Ceremonia: 'El momento en que nace nuestra familia.',
      'Cóctel de bienvenida': 'Un brindis y charlas para ir entrando en clima.',
      'Cena y brindis': 'Comida rica, palabras lindas y copas en alto.',
      'Baile y mesa dulce': 'Va a haber mucho baile y diversión.',
      'Cierre de la noche': 'Un último abrazo antes de volver a casa.',
    },
    historia: 'Nuestra historia',
    historiaTexto: 'Algunos momentos que nos trajeron hasta acá.',
    dressCode: 'Dress code',
    paleta: 'Tonos principales:',
    dressCodeTexto: 'Nos va a encantar que acompañes la paleta del día',
    regalos: 'Detalles',
    regaloTexto: 'No queremos complicarte con la elección del regalo, así que vamos a agradecer tu aporte a nuestro fondo familiar.',
    regaloCierre: 'Lo más importante para nosotros es que estés; cualquier regalo en un sobre nos va a hacer felices.',
    verDatos: 'Ver datos',
    ocultarDatos: 'Ocultar datos',
    transferencia: 'O por transferencia:',
    regaloDinero: 'Si querés sumar a nuestro fondo familiar, elegí un monto o escribí el tuyo.',
    hospedaje: 'Hospedaje',
    mesa: 'Tu mesa',
    mesaTexto: 'Escribí tu nombre y te decimos dónde te sentás.',
    album: 'Álbum de fotos',
    albumTexto: 'Escaneá el código en la fiesta y compartí tus fotos con nosotros.',
    playlist: 'Playlist',
    playlistTexto: 'Sumá la canción que no puede faltar en la pista.',
    sumarCancion: 'Sumar canción',
    confirmacion: 'Confirmá tu asistencia',
    confirmacionTexto: 'Confirmá tu asistencia antes del {fecha}.',
    confirmaAntes: 'Confirmá tu asistencia antes del',
    porSeparado: 'Que cada persona confirme por separado, así sabemos las preferencias de cada una.',
    irConfirmacion: 'Ir a la confirmación',
    teEsperamos: 'Te esperamos',
    // Plan Pro (formulario)
    formularioTexto: 'Completen el formulario de a uno, así conocemos las preferencias de cada persona.',
    completarFormulario: 'Completar formulario',
    confirmar: 'Confirmar',
    noPodemos: 'No podemos ir',
    rsvpSi: '¡Sí, voy a estar!',
    rsvpNo: 'No voy a poder ir',
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los novios.',
    frase: '¡Los esperamos!',
    pie: 'Invitación hecha por OESTACK',
  },
}

export default tema
