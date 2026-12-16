// Funciones extra de cada plan. Las secciones compartidas las leen (prop "funciones") para mostrar u ocultar lo extra.
//   calendario      botón "Agendar en el calendario" en Lugar
//   iconosDressCode íconos de vestimenta (Ellas / Ellos) en Dress code
//   enlaces         botón de playlist en el pie
//   musica          botón flotante de música (si el tema tiene assets/musica.*)
//   animaciones     aparición suave de los bloques al hacer scroll
// Solo Pro:
//   invitadoPersonal  con ?i=CODIGO la bienvenida nombra al invitado y sus lugares
//   formulario        formulario de confirmación en lugar de los botones de WhatsApp
//   regaloDinero      regalo en dinero (simulado en la demo)
//   album             álbum compartido con código QR
//   panel             panel de los novios
const SIN_EXTRAS = {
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
}
const PREMIUM = { ...SIN_EXTRAS, calendario: true, iconosDressCode: true, enlaces: true, musica: true, animaciones: true }
const PRO = { ...PREMIUM, invitadoPersonal: true, formulario: true, regaloDinero: true, album: true, panel: true }

export const planes = {
  estandar: {
    nombre: 'Estándar',
    secciones: ['bienvenida', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
    funciones: SIN_EXTRAS,
  },
  premium: {
    nombre: 'Premium',
    secciones: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'regalos', 'confirmacion'],
    funciones: PREMIUM,
  },
  pro: {
    nombre: 'Pro',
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
