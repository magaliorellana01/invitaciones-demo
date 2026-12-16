import { lazy } from 'react'
import './tema.css'

const tema = {
  id: 'lacre-olivo',
  nombre: 'Lacre y olivo',
  categoria: 'casamiento',
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap',
  ],
  // Archivos dentro de ./assets (texturas, PNG). Se completan al sumar ilustraciones.
  assets: [],
  Portada: lazy(() => import('./Portada.jsx')),
  // Una entrada por id de sección usado por cualquiera de los planes.
  secciones: {
    bienvenida: lazy(() => import('./secciones/Bienvenida.jsx')),
    lugar: lazy(() => import('./secciones/Lugar.jsx')),
    dresscode: lazy(() => import('./secciones/Dresscode.jsx')),
    regalos: lazy(() => import('./secciones/Regalos.jsx')),
    confirmacion: lazy(() => import('./secciones/Confirmacion.jsx')),
  },
}

export default tema
