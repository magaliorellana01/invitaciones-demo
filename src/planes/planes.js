// Funciones extra de cada plan. Las secciones compartidas las leen (prop "funciones") para mostrar u ocultar lo extra.
//   calendario      botón "Agendar en el calendario" en Lugar
//   iconosDressCode íconos de vestimenta (Ellas / Ellos) en Dress code
//   enlaces         botón de playlist en el pie
//   musica          botón flotante de música (si el tema tiene assets/musica.mp3)
//   animaciones     aparición suave de los bloques al hacer scroll
const SIN_EXTRAS = { calendario: false, iconosDressCode: false, enlaces: false, musica: false, animaciones: false }
const TODOS = { calendario: true, iconosDressCode: true, enlaces: true, musica: true, animaciones: true }

export const planes = {
  estandar: {
    nombre: 'Estándar',
    secciones: ['bienvenida', 'lugar', 'dresscode', 'regalos', 'confirmacion'],
    funciones: SIN_EXTRAS,
  },
  premium: {
    nombre: 'Premium',
    secciones: ['bienvenida', 'cuentaRegresiva', 'lugar', 'programa', 'historia', 'dresscode', 'regalos', 'confirmacion'],
    funciones: TODOS,
  },
  // TODO: definir las secciones del plan Pro (incluirá todas las funciones).
  pro: {
    nombre: 'Pro',
    secciones: [],
    funciones: TODOS,
  },
}
