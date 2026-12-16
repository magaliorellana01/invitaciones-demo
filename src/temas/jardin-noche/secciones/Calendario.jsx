// Grilla del mes del evento (semana de lunes a domingo) con un corazón en el día de la boda.
const DIAS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do']

export default function Calendario({ fecha }) {
  const [anio, mes, dia] = fecha.split('-').map(Number)
  const primero = new Date(Date.UTC(anio, mes - 1, 1))
  const huecos = (primero.getUTCDay() + 6) % 7
  const largo = new Date(Date.UTC(anio, mes, 0)).getUTCDate()
  const nombreMes = new Intl.DateTimeFormat('es-AR', { month: 'long', timeZone: 'UTC' }).format(primero)
  const celdas = [...Array(huecos).fill(null), ...Array.from({ length: largo }, (_, i) => i + 1)]
  const semanas = []
  for (let i = 0; i < celdas.length; i += 7) semanas.push(celdas.slice(i, i + 7))

  return (
    <table className="jn-calendario">
      <caption>
        {nombreMes} {anio}
      </caption>
      <thead>
        <tr>
          {DIAS.map((d) => (
            <th key={d} scope="col">
              {d}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {semanas.map((semana, i) => (
          <tr key={i}>
            {semana.map((n, j) =>
              n === dia ? (
                <td key={j} className="jn-calendario__boda">
                  <svg viewBox="0 0 24 22" aria-hidden="true" focusable="false">
                    <path d="M12 21C4 15 0 11 0 6.500 0 3 2.800 0 6.200 0 8.700 0 11 1.600 12 3.800 13 1.600 15.300 0 17.800 0 21.200 0 24 3 24 6.500 24 11 20 15 12 21z" />
                  </svg>
                  <span>{n}</span>
                  <span className="jn-solo-lector">, día de la boda</span>
                </td>
              ) : (
                <td key={j}>{n}</td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
