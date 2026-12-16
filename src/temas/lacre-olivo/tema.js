import { lazy } from 'react'
import './tema.css'

// Assets opcionales del tema (jpg, webp o png): papel, rama-1..3, sello, cinta, tul, lugar (foto de la recepción) y miniatura (la usa el catálogo).
// Si un archivo no existe queda en null: la portada genera el papel, la cinta y el sello, y omite ramas y tul.
const archivos = import.meta.glob('./assets/*.{jpg,jpeg,webp,png}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const buscar = (nombre) => {
  const re = new RegExp(`/${nombre}\\.(jpe?g|webp|png)$`)
  const hallado = Object.entries(archivos).find(([ruta]) => re.test(ruta))
  return hallado ? hallado[1] : null
}

const tema = {
  id: 'lacre-olivo',
  nombre: 'Lacre y olivo',
  categoria: 'casamiento',
  // Variables CSS del tema con los colores de muestra del catálogo (cuando no hay assets/miniatura.webp)
  coloresMuestra: ['--t-fondo', '--t-salvia', '--t-oliva', '--t-dorado'],
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap',
  ],
  // Una portada por tema, igual en los 3 planes (props: evento, tema, onAbierta)
  // Con ?portada=css se usa la versión HTML/CSS para comparar (borrar esta línea y PortadaCSS.* cuando se decida)
  Portada: lazy(() =>
    new URLSearchParams(window.location.search).get('portada') === 'css'
      ? import('./PortadaCSS.jsx')
      : import('./Portada.jsx'),
  ),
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
    papel: buscar('papel'),
    'rama-1': buscar('rama-1'),
    'rama-2': buscar('rama-2'),
    'rama-3': buscar('rama-3'),
    sello: buscar('sello'),
    cinta: buscar('cinta'),
    tul: buscar('tul'),
    miniatura: buscar('miniatura'),
    lugar: buscar('lugar'), // foto de la recepción (opcional)
  },
  // Sello de la portada 3D: 'imagen' (assets/sello.*) o 'procedural' (lacre dibujado con relieve)
  sello3D: 'imagen',
  textos: {
    conector: 'y',
    abrirAyuda: 'Tocá el sello para abrir',
    abrirEtiqueta: 'Abrir la invitación de {nombres}',
  },
}

export default tema
