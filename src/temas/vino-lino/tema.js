import './tema.css'

// Base del tema: todavía sin portada ni secciones, y sin registrar en src/temas/index.js.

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

const IMAGENES = ['portada', 'manos', 'nosotros', 'flores-ramo', 'flores-rama', 'sobre', 'lino', 'bordo', 'rasgado-crema', 'rasgado-bordo']
const HISTORIA = [1, 2, 3, 4, 5, 6].map((n) => `historia-${n}`) // fotos propias de Historia (opcionales)

const tema = {
  id: 'vino-lino',
  nombre: 'Vino y lino',
  categoria: 'casamiento',
  coloresMuestra: ['--t-crema', '--t-lino', '--t-bordo', '--t-tinta'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Allura&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Playfair+Display:wght@700&display=swap',
  ],
  secciones: {},
  assets: {
    ...Object.fromEntries([...IMAGENES, ...HISTORIA].map((n) => [n, buscar(n)])),
    miniatura: buscar('miniatura') ?? buscar('portada'),
    musica,
  },
  // En este tema son los colores a evitar
  paletaDressCode: [
    { variable: '--t-evitar-1', nombre: 'Beige' },
    { variable: '--t-evitar-2', nombre: 'Bordó' },
    { variable: '--t-evitar-3', nombre: 'Malva' },
  ],
  textos: {
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
    tocar: 'Tocá para abrir',
    invitado: 'Estás invitado',
    invitadoGrupal: 'Están invitados',
    conector: 'y',
    subtitulo: 'Nos casamos',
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
    programa: 'Programa',
    nosotros: 'Nosotros',
    historia: 'Algunos momentos que nos trajeron hasta acá.',
    dressCode: 'Dress code',
    dressCodeEvitar: 'Colores a evitar',
    notaDressCode: 'Reservamos estos tonos para la decoración y el cortejo.',
    regalos: 'Regalo',
    regaloDinero: 'Si querés ayudarnos con la luna de miel, elegí un monto o escribí el tuyo.',
    hospedaje: 'Hospedaje',
    mesa: 'Tu mesa',
    mesaTexto: 'Escribí tu nombre y te decimos dónde te sentás.',
    album: 'Álbum de fotos',
    albumTexto: 'Escaneá el código en la fiesta y compartí tus fotos con nosotros.',
    confirmacion: 'Confirmación',
    confirmacionTexto: 'Por favor, confirmá antes del {fecha}.',
    rsvpSi: '¡Sí, voy a estar!',
    rsvpNo: 'No voy a poder ir',
    rsvpGracias: '¡Gracias! Tu respuesta les llegó a los novios.',
    frase: '¡Los esperamos!',
  },
}

export default tema
