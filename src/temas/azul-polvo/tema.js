import { lazy } from 'react'
import Extras from './Extras.jsx'
import './tema.css'
import './secciones/base.css'
import './secciones/premium.css'
import './secciones/pro.css'

// Imágenes del tema (en assets/). Si un archivo no existe queda en null y no se muestra.
const archivos = import.meta.glob('./assets/*.{jpg,jpeg,webp,png}', { eager: true, query: '?url', import: 'default' })
const buscar = (nombre) => {
  const re = new RegExp(`/${nombre}\\.(jpe?g|webp|png)$`)
  const hallado = Object.entries(archivos).find(([ruta]) => re.test(ruta))
  return hallado ? hallado[1] : null
}

// Música de fondo opcional (Premium y Pro): assets/musica.mp3 (o .m4a/.ogg/.wav). Si no existe, no hay botón.
const audios = import.meta.glob('./assets/musica.{mp3,m4a,ogg,wav}', { eager: true, query: '?url', import: 'default' })
const musica = Object.values(audios)[0] ?? null

const IMAGENES = ['ramoEsquina', 'ramoNombresIzq', 'ramoNombresDer', 'ramoPie', 'ramito', 'pareja', 'rasgadoArriba', 'rasgadoAbajo', 'acuarelaCeleste', 'papelVegetal', 'historia']
const ARCHIVO = (n) => n.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

const tema = {
  id: 'azul-polvo',
  nombre: 'Azul polvo',
  categoria: 'casamiento',
  coloresMuestra: ['--t-blanco', '--t-celeste', '--t-azul-polvo', '--t-salvia'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:wght@400;500;600&family=Montserrat:wght@300;400;500;600&display=swap',
  ],
  Portada: lazy(() => import('./Portada.jsx')),
  precargarPortada: () => {
    for (const href of [tema.assets.ramoEsquina, tema.assets.ramoPie]) {
      if (!href || document.head.querySelector(`link[rel="preload"][href="${href}"]`)) continue
      const link = document.createElement('link')
      link.rel = 'preload'
      link.as = 'image'
      link.href = href
      document.head.appendChild(link)
    }
  },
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
    // Pro
    hospedaje: lazy(() => import('./secciones/Hospedaje.jsx')),
    mesa: lazy(() => import('./secciones/Mesa.jsx')),
    album: lazy(() => import('./secciones/Album.jsx')),
  },
  assets: {
    ...Object.fromEntries([...IMAGENES].map((n) => [n, buscar(ARCHIVO(n))])),
    miniatura: buscar('pareja'),
    musica,
  },
  paletaDressCode: [
    { variable: '--t-celeste', nombre: 'Celeste empolvado' },
    { variable: '--t-pizarra', nombre: 'Azul pizarra' },
    { variable: '--t-salvia', nombre: 'Salvia' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    nosCasamos: '¡Nos casamos!',
    // Frase de la tapa (editable): evento.frase / evento.fraseCita la reemplazan
    frase: 'Y sobre todo vístanse de amor, porque es un vínculo perfecto de unión',
    fraseCita: 'Colosenses 3:14',
    invitacion: 'Con nuestro amor, la bendición de Dios y en compañía de nuestros padres',
    nosotros: 'Nosotros',
    honor: 'Tenemos el honor de invitarte a nuestra boda',
    ceremonia: 'Ceremonia',
    recepcion: 'Recepción',
    ceremoniaYRecepcion: 'Ceremonia y recepción',
    verUbicacion: 'Ver ubicación',
    vestimenta: 'Vestimenta',
    // código de vestimenta (editable): evento.dressCode.codigo lo reemplaza
    codigoVestimenta: 'Elegante',
    dressCodeTexto: 'Te pedimos que acompañes la paleta del día',
    regalos: 'Sugerencia de regalo',
    copiar: 'Copiar',
    confirmacion: 'Confirmación',
    confirmacionTexto: 'Por favor confirmá tu asistencia antes del {fecha}',
    confirmar: 'Confirmar',
    noPodemos: 'No podemos ir',
    // aviso opcional (editable): evento.aviso lo reemplaza
    aviso: 'Ceremonia y recepción sólo adultos',
    esperamos: 'Esperamos contar con su presencia',
    gracias: 'Muchas gracias',
    pie: 'Invitación hecha por OESTACK',
    // Premium
    faltan: 'Faltan',
    cuentaLlego: '¡Llegó el día!',
    programa: 'Itinerario de actividades',
    historia: 'Nuestra historia',
    // texto de la historia (editable): evento.historia lo reemplaza
    historiaTexto: 'Nos conocimos entre risas y cafés, y desde entonces no dejamos de elegirnos. Hoy, rodeados de quienes más queremos, damos juntos el próximo paso.',
    playlist: 'Playlist',
    playlistTexto: 'Sumá la canción que no puede faltar en la pista.',
    sumarCancion: 'Sumar canción',
    agendar: 'Agregar al calendario',
    // Pro
    para: 'Para {nombre}',
    pases: 'Pases',
    pasesReservados: 'Tenemos reservados',
    pasesParaTi: 'Para ti',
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
    transferencia: 'O, si preferís, por transferencia:',
    hospedaje: 'Hospedaje',
    verMapa: 'Ver mapa',
    mesa: 'Tu mesa',
    mesaTexto: 'Escribí tu nombre y te contamos dónde te sentás.',
    album: 'Álbum de fotos',
    albumTexto: 'Escaneá el código y compartí tus fotos de la fiesta con nosotros.',
    verFotos: 'Ver fotos',
  },
}

export default tema
