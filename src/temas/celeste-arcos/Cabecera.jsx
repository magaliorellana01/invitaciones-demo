// Foto de la pareja con la base en arco, los nombres en caligrafía arriba y la fecha abajo.
// La usan la portada y la tapa, así que se ven iguales.
export default function Cabecera({ evento, tema, className = '' }) {
  const { assets } = tema
  const [a, b] = evento.nombres
  const fecha = evento.fecha.split('-').reverse().join('.')

  return (
    <div className={`ca-cab ${className}`}>
      {assets.pareja && <img className="ca-cab__img" src={assets.pareja} alt="" width="864" height="1152" decoding="async" />}
      <span className="ca-cab__velo" aria-hidden="true" />
      <span className="ca-cab__nombres" role="img" aria-label={`${a} y ${b}`}>
        <span className="ca-cab__y" aria-hidden="true">
          &amp;
        </span>
        <span className="ca-cab__a" aria-hidden="true">
          {a}
        </span>
        <span className="ca-cab__b" aria-hidden="true">
          {b}
        </span>
      </span>
      <span className="ca-cab__fecha">{fecha}</span>
    </div>
  )
}
