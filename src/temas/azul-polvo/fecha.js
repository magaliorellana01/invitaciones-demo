// Partes de la fecha del evento ('AAAA-MM-DD'), armadas en UTC como en src/logica/fechas.js
export function partesFecha(iso) {
  const [a, m, d] = iso.split('-').map(Number)
  const fecha = new Date(Date.UTC(a, m - 1, d))
  const formato = (opciones) => new Intl.DateTimeFormat('es-AR', { ...opciones, timeZone: 'UTC' }).format(fecha)
  return {
    diaSemana: formato({ weekday: 'long' }),
    dia: formato({ day: 'numeric' }),
    mes: formato({ month: 'long' }),
    anio: formato({ year: 'numeric' }),
  }
}
