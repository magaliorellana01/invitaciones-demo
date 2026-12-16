// Link para agendar el evento en Google Calendar (se abre en una pestaña nueva).
// Las horas van "flotantes" (sin Z) con ctz, así Google las interpreta en la zona del evento.
const pad = (n) => String(n).padStart(2, '0')
const compacta = (fecha, hora) => `${fecha.replaceAll('-', '')}T${hora.replace(':', '')}00`

const diaSiguiente = (iso) => {
  const [a, m, d] = iso.split('-').map(Number)
  const f = new Date(Date.UTC(a, m - 1, d + 1))
  return `${f.getUTCFullYear()}-${pad(f.getUTCMonth() + 1)}-${pad(f.getUTCDate())}`
}

export function linkCalendario({ titulo, fecha, horaInicio, horaFin, lugar, detalles, zona = 'America/Argentina/Buenos_Aires' }) {
  // si termina antes de empezar (ej. 04:00), es del día siguiente
  const fechaFin = horaFin <= horaInicio ? diaSiguiente(fecha) : fecha
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: titulo,
    dates: `${compacta(fecha, horaInicio)}/${compacta(fechaFin, horaFin)}`,
    ctz: zona,
    location: lugar,
  })
  if (detalles) params.set('details', detalles)
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}
