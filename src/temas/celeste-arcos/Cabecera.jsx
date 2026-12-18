// Foto de la pareja con la base en arco, los nombres en caligrafía arriba y la fecha abajo.
// La usan la portada y la tapa, así que se ven iguales.
// ventana (portada animada de Premium y Pro): la foto y el degradé van dentro de un "vidrio" que se abre solo.
export default function Cabecera({ evento, tema, className = '', ventana = false }) {
  const { assets } = tema
  const [a, b] = evento.nombres
  const fecha = evento.fecha.split('-').reverse().join('.')
  const foto = (
    <>
      {assets.pareja && <img className="ca-cab__img" src={assets.pareja} alt="" width="864" height="1152" decoding="async" />}
      <span className="ca-cab__velo" aria-hidden="true" />
    </>
  )

  return (
    <div className={`ca-cab${ventana ? ' ca-cab--ventana' : ''} ${className}`}>
      {ventana ? (
        <span className="ca-cab__vidrio">
          <span className="ca-cab__abre">{foto}</span>
        </span>
      ) : (
        foto
      )}
      <span className="ca-cab__nombres" role="img" aria-label={`${a} y ${b}`}>
        <span className="ca-cab__y" aria-hidden="true">
          &amp;
        </span>
        <span className="ca-cab__a" aria-hidden="true">
          <span>{a}</span>
        </span>
        <span className="ca-cab__b" aria-hidden="true">
          <span>{b}</span>
        </span>
      </span>
      <span className="ca-cab__fecha">{fecha}</span>
    </div>
  )
}
