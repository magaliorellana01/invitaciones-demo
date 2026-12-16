// Las fechas llegan como 'AAAA-MM-DD'. Se arman en UTC para evitar corrimientos por zona horaria.
const aFecha = (iso) => {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(a, m - 1, d))
}

export const fechaLarga = (iso) =>
  new Intl.DateTimeFormat('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(aFecha(iso))

export const fechaCorta = (iso) =>
  new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(aFecha(iso))
    .replaceAll('/', '.')

// "6 de marzo"
export const fechaDiaMes = (iso) =>
  new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(aFecha(iso))
