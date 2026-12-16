import { lazy } from 'react'
import './tema.css'

// Assets opcionales del tema: papel (jpg/webp), rama-1..3 (png) y tul (png).
// Si un archivo no existe queda en null y la portada genera el papel o omite ramas y tul.
const archivos = import.meta.glob('./assets/*.{jpg,webp,png}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const buscar = (nombre, extensiones) => {
  const re = new RegExp(`/${nombre}\\.(${extensiones})$`)
  const hallado = Object.entries(archivos).find(([ruta]) => re.test(ruta))
  return hallado ? hallado[1] : null
}

const tema = {
  id: 'lacre-olivo',
  nombre: 'Lacre y olivo',
  categoria: 'casamiento',
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap',
  ],
  // Una portada por tema, igual en los 3 planes (props: evento, tema, onAbierta)
  Portada: lazy(() => import('./Portada.jsx')),
  // Una entrada por id de sección usado por cualquiera de los planes.
  secciones: {
    bienvenida: lazy(() => import('./secciones/Bienvenida.jsx')),
    lugar: lazy(() => import('./secciones/Lugar.jsx')),
    dresscode: lazy(() => import('./secciones/Dresscode.jsx')),
    regalos: lazy(() => import('./secciones/Regalos.jsx')),
    confirmacion: lazy(() => import('./secciones/Confirmacion.jsx')),
  },
  // Archivos de ./assets detectados con import.meta.glob (null = no existe, la portada usa un placeholder)
  assets: {
    papel: buscar('papel', 'jpg|webp'),
    'rama-1': buscar('rama-1', 'png'),
    'rama-2': buscar('rama-2', 'png'),
    'rama-3': buscar('rama-3', 'png'),
    tul: buscar('tul', 'png'),
  },
  textos: {
    conector: 'y',
    abrirAyuda: 'Tocá el sello para abrir',
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
  },
}

export default tema
