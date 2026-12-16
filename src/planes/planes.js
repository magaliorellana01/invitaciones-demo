// Funciones extra de cada plan. Las secciones compartidas las leen (prop "funciones") para mostrar u ocultar lo extra.
//   portadaAnimada    portada con animación propia (en Lacre y olivo, el velo); si es false, fundido simple
//   calendario      botón "Agendar en el calendario" en Lugar
//   iconosDressCode íconos de vestimenta (Ellas / Ellos) en Dress code
//   enlaces         botón de playlist en el pie
//   musica          botón flotante de música (si el tema tiene assets/musica.*)
//   animaciones     aparición suave de los bloques al hacer scroll
// Solo Pro:
//   iconosAnimados    movimiento suave en los íconos (vestimenta, ubicación y programa)
//   invitadoPersonal  con ?i=CODIGO la bienvenida nombra al invitado y sus lugares
//   formulario        formulario de confirmación en lugar de los botones de WhatsApp
//   regaloDinero      regalo en dinero (simulado en la demo)
//   album             álbum compartido con código QR
//   panel             panel de los novios
const SIN_EXTRAS = {
  portadaAnimada: false,
  calendario: false,
  iconosDressCode: false,
  enlaces: false,
  musica: false,
  animaciones: false,
  invitadoPersonal: false,
  formulario: false,
  regaloDinero: false,
  album: false,
  panel: false,
  iconosAnimados: false,
}
const PREMIUM = { ...SIN_EXTRAS, portadaAnimada: true, calendario: true, iconosDressCode: true, enlaces: true, musica: true, animaciones: true }
const PRO = { ...PREMIUM, invitadoPersonal: true, formulario: true, regaloDinero: true, album: true, panel: true, iconosAnimados: true }

export const planes = {
  estandar: {
    nombre: 'Estándar',
    descripcion: 'Portada clásica',
    secciones: ['bienvenida', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
    funciones: SIN_EXTRAS,
  },
  premium: {
    nombre: 'Premium',
    descripcion: 'Portada animada, música y galería',
    secciones: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'regalos', 'confirmacion'],
    funciones: PREMIUM,
  },
  pro: {
    nombre: 'Pro',
    descripcion: 'Portada animada y tarjeta para cada invitado',
    secciones: [
      'bienvenida',
      'cuentaRegresiva',
      'lugar',
      'programa',
      'historia',
      'dresscode',
      'hospedaje',
      'mesa',
      'regalos',
      'album',
      'confirmacion',
    ],
    funciones: PRO,
  },
}
