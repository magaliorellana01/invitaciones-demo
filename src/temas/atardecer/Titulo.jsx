// Título: la inicial grande en manuscrita (con su signo de apertura, si tiene) y el resto en mayúsculas
export default function Titulo({ children, como: Etiqueta = 'h2', id }) {
  const [, inicial, resto] = /^([¡¿]?.)(.*)$/.exec(children)
  return (
    <Etiqueta className="at-titulo" id={id} aria-label={children}>
      <span className="at-titulo__inicial" aria-hidden="true">
        {inicial}
      </span>
      <span aria-hidden="true">{resto}</span>
    </Etiqueta>
  )
}
