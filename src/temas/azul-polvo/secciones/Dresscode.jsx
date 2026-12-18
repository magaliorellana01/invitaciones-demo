export default function Dresscode({ evento, tema }) {
  const { textos, paletaDressCode } = tema

  return (
    <section className="az-s az-dresscode">
      <h2 className="az-titulo">{textos.vestimenta}</h2>
      <p className="az-dresscode__codigo">{evento.dressCode?.codigo ?? textos.codigoVestimenta}</p>
      <ul className="az-colores">
        {paletaDressCode.map(({ variable, nombre }) => (
          <li key={variable} style={{ background: `var(${variable})` }} role="img" aria-label={nombre} title={nombre} />
        ))}
      </ul>
      <p className="az-chico">{textos.dressCodeTexto}</p>
    </section>
  )
}
