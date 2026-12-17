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

const IMAGENES = ['pareja', 'lugar', 'anillos', 'lienzo-izq', 'lienzo-der', 'rasgado-1', 'rasgado-2', 'rasgado-3', 'gipsofila', 'gipsofila-esquina']
const HISTORIA = [1, 2, 3, 4, 5, 6].map((n) => `historia-${n}`) // fotos propias de Historia (opcionales)

const tema = {
  id: 'atardecer',
  nombre: 'Atardecer',
  categoria: 'casamiento',
  coloresMuestra: ['--t-papel', '--t-linea', '--t-acento', '--t-tinta'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300&family=Courier+Prime&family=La+Belle+Aurore&family=Marcellus&family=Monsieur+La+Doulaise&display=swap',
  ],
  Portada: lazy(() => import('./Portada.jsx')),
  // papel.webp y fondo.webp los pide tema.css
  precargarPortada: () => {
    precargarImagenes([tema.assets['lienzo-izq'], tema.assets['lienzo-der'], tema.assets.pareja])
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
    miniatura: buscar('pareja'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-paleta-1', nombre: 'Lino' },
    { variable: '--t-paleta-2', nombre: 'Arena' },
    { variable: '--t-paleta-3', nombre: 'Taupe' },
    { variable: '--t-paleta-4', nombre: 'Moka frío' },
    { variable: '--t-paleta-5', nombre: 'Chocolate frío' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    lienzo: 'Hay historias que se escriben despacio, y la nuestra está por empezar su capítulo más lindo',
    tocar: 'Tocá para abrir',
    // Portada, solo Pro con ?i= válido
    para: 'Para {nombre}',
    // una entrada por renglón de la frase manuscrita sobre la foto
    foto: ['Juntos', 'hacia el', 'mañana', 'más lindo'],
    bienvenida: 'Queridos',
    bienvenidaSub: 'familia y amigos',
    bienvenidaCierre: 'Nos encantaría que nos acompañes.',
    bienvenidaCierreGrupal: 'Nos encantaría que nos acompañen.',
    historiaTitulo: 'Nuestra historia',
    historia: 'Algunos momentos que nos trajeron hasta acá.',
    cuenta: 'Nos vemos',
    cuentaSub: 'en...',
    cuentaLlego: '¡Llegó el día!',
    cuentaCierre: 'Para nuestro día más feliz',
    programa: 'Programa',
    programaSub: 'del gran día',
    // renglón chico de cada actividad, por su texto en el evento
    programaDetalles: {
      Ceremonia: 'el momento del sí',
      'Cóctel de bienvenida': 'brindis y algo rico para empezar',
      'Cena y brindis': 'palabras lindas y copas en alto',
      'Baile y mesa dulce': 'música, baile y algo dulce',
      'Cierre de la noche': 'un abrazo antes de volver',
    },
    // Plan Pro
    hospedaje: 'Hospedaje',
    mesa: 'Tu mesa',
    mesaTexto: 'Escribí tu nombre y te decimos dónde te sentás.',
    album: 'Álbum de fotos',
    albumTexto: 'Escaneá el código en la fiesta y compartí tus fotos con los novios.',
    albumNota: 'para compartir',
    regaloDinero: 'Estamos juntando para la luna de miel. Elegí un monto o escribí el tuyo.',
    rsvpTitulo: 'Confirmación',
    rsvpSub: 'de asistencia',
    rsvpTexto: 'Completá el formulario para ayudarnos a preparar la fiesta.',
    rsvpSi: '¡Sí, con mucho gusto!',
    rsvpNo: 'No voy a poder ir',
    rsvpPedido: 'Pedidos especiales (por ejemplo, alimentación)',
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los novios.',
    notaDressCode: 'Elegancia en los detalles',
    regalos: 'Deseos',
    notaRegalos: 'Lo más lindo es tenerlos con nosotros',
    anillos: 'Las mejores historias empiezan con amor',
    gracias: 'Gracias por estar con nosotros',
  },
}

export default tema
