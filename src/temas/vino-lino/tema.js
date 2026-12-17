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

// secciones de Pro todavía sin diseñar
const pendiente = (nombre) => lazy(() => import('./secciones/Pendientes.jsx').then((m) => ({ default: m[nombre] })))

const IMAGENES = ['portada', 'manos', 'nosotros', 'flores-ramo', 'flores-rama', 'sobre-fondo', 'sobre-frente', 'sobre-solapa', 'sello', 'lino', 'bordo', 'rasgado-crema', 'rasgado-bordo', 'rasgado-bordo-curvo']
const HISTORIA = [1, 2, 3, 4, 5, 6].map((n) => `historia-${n}`) // fotos propias de Historia (opcionales)

const tema = {
  id: 'vino-lino',
  nombre: 'Vino y lino',
  categoria: 'casamiento',
  coloresMuestra: ['--t-crema', '--t-lino', '--t-bordo', '--t-tinta'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Allura&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Playfair+Display:wght@700&display=swap',
  ],
  Portada: lazy(() => import('./Portada.jsx')),
  // lino.webp lo piden los estilos
  precargarPortada: () => {
    precargarImagenes(['sobre-fondo', 'sobre-frente', 'sobre-solapa', 'sello', 'portada'].map((n) => tema.assets[n]))
  },
  Extras,
  secciones: {
    bienvenida: lazy(() => import('./secciones/Bienvenida.jsx')),
    cuentaRegresiva: lazy(() => import('./secciones/CuentaRegresiva.jsx')),
    lugar: lazy(() => import('./secciones/Lugar.jsx')),
    programa: lazy(() => import('./secciones/Programa.jsx')),
    historia: lazy(() => import('./secciones/Historia.jsx')),
    dresscode: lazy(() => import('./secciones/Dresscode.jsx')),
    hospedaje: pendiente('Hospedaje'),
    mesa: pendiente('Mesa'),
    regalos: lazy(() => import('./secciones/Regalos.jsx')),
    album: pendiente('Album'),
    confirmacion: lazy(() => import('./secciones/Confirmacion.jsx')),
  },
  assets: {
    ...Object.fromEntries([...IMAGENES, ...HISTORIA].map((n) => [n, buscar(n)])),
    miniatura: buscar('miniatura') ?? buscar('portada'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-paleta-1', nombre: 'Beige' },
    { variable: '--t-paleta-2', nombre: 'Bordó' },
    { variable: '--t-paleta-3', nombre: 'Malva' },
  ],
  // horarios propios del tema (ver horarios.js): los usan Lugar, la cuenta regresiva y el Itinerario
  horarios: { ceremonia: '20:00', fiesta: '23:00' },
  // Itinerario: la hora sale de tema.horarios ("de"), del programa del evento ("delEvento") o de "hora"
  momentos: [
    { nombre: 'Ceremonia', icono: 'iglesia', de: 'ceremonia' },
    { nombre: 'Cena', icono: 'cena', delEvento: 'Cena y brindis' },
    { nombre: 'Fiesta', icono: 'copas', de: 'fiesta' },
    { nombre: 'Torta', icono: 'torta', hora: '00:00' },
    { nombre: 'Fin de fiesta', icono: 'luna', delEvento: 'Cierre de la noche' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    invitado: 'Estás invitado',
    invitadoGrupal: 'Están invitados',
    conector: 'y',
    subtitulo: 'Nos casamos',
    bienvenida: 'Te esperamos para celebrar nuestro gran día',
    comoLlegar: 'Cómo llegar',
    dressCodeTitulo: 'Dress Code',
    dressCodeTipo: 'Elegante',
    regaloFrase: 'Si querés sumar un detalle...',
    verDatos: 'Ver datos',
    ocultarDatos: 'Ocultar datos',
    confirmar: 'Confirmar',
    noPodemos: 'No podemos ir',
    pie: 'Invitación hecha por OESTACK',
    // Portada, solo Pro con ?i= válido
    para: 'Para {nombre}',
    bienvenidaCierre: 'Te esperamos para celebrar juntos.',
    bienvenidaCierreGrupal: 'Los esperamos para celebrar juntos.',
    ceremonia: 'Ceremonia',
    fiesta: 'Fiesta',
    mapa: 'Ver en el mapa',
    calendario: 'Agendar en el calendario',
    cuenta: 'Falta cada vez menos',
    cuentaLlego: '¡Llegó el día!',
    programa: 'Itinerario',
    faltan: 'Faltan',
    agendar: 'Agendar',
    playlist: 'Playlist',
    playlistTexto: 'La fiesta la hacemos entre todos… ¡Dejanos tu canción!',
    sumarCancion: 'Sumar canción',
    nosotros: 'Nosotros',
    historia: 'Algunos momentos que nos trajeron hasta acá.',
    dressCode: 'Dress code',
    dressCodePaleta: 'Paleta sugerida',
    regalos: 'Regalo',
    regaloDinero: 'Si querés ayudarnos con la luna de miel, elegí un monto o escribí el tuyo.',
    hospedaje: 'Hospedaje',
    mesa: 'Tu mesa',
    mesaTexto: 'Escribí tu nombre y te decimos dónde te sentás.',
    album: 'Álbum de fotos',
    albumTexto: 'Escaneá el código en la fiesta y compartí tus fotos con nosotros.',
    confirmacion: 'Confirmación',
    confirmacionTexto: 'Esperamos contar con tu presencia. Por favor, confirmá antes del {fecha}.',
    rsvpSi: '¡Sí, voy a estar!',
    rsvpNo: 'No voy a poder ir',
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los novios.',
    frase: '¡Los esperamos!',
  },
}

export default tema
