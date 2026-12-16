// Título: la inicial grande en manuscrita (con su signo de apertura, si tiene) montada sobre el resto
// en mayúsculas, y debajo un subtítulo chico opcional.
export default function Titulo({ children, sub, como: Etiqueta = 'h2', id }) {
  const [, inicial, resto] = /^([¡¿]?.)(.*)$/.exec(children)
  return (
    <Etiqueta className="at-titulo" id={id} aria-label={sub ? `${children} ${sub}` : children}>
      <span aria-hidden="true">
        <span className="at-titulo__inicial">{inicial}</span>
        {resto}
      </span>
      {sub && (
        <span className="at-titulo__sub" aria-hidden="true">
          {sub}
        </span>
      )}
    </Etiqueta>
  )
}
