import PortadaLacreOlivo from '../../portadas/PortadaLacreOlivo.jsx'

// Assets opcionales del tema: si un archivo no existe queda en null
// y la portada usa un placeholder (papel) o lo omite (ramas, tul).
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
  fuentes: [
    'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap',
  ],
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
  // Componente de portada del tema (props: evento, tema, onAbierta)
  portada: PortadaLacreOlivo,
}

export default tema
