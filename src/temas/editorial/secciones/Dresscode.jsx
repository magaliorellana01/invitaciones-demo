export default function Dresscode({ evento, tema }) {
  const { textos, assets, paletaDressCode } = tema
  // primero ellos y después ellas, en texto
  const vestimenta = [...(evento.dressCode.vestimenta ?? [])].reverse()

  return (
    <section className="ed-s ed-dresscode">
      <div className="ed-dresscode__cabeza">
        <h2 className="ed-dresscode__titulo">{textos.dressCode}</h2>
        {assets.escalera && <img className="ed-dresscode__foto" src={assets.escalera} alt="Los novios subiendo una escalera de la mano" loading="lazy" decoding="async" />}
      </div>
      <p className="ed-dresscode__paleta">{textos.paleta}</p>
      <ul className="ed-colores">
        {paletaDressCode.map(({ variable, nombre }) => (
          <li key={variable} style={{ background: `var(${variable})` }} role="img" aria-label={nombre} title={nombre} />
        ))}
      </ul>
      <p className="ed-dresscode__texto">{textos.dressCodeTexto}</p>
      {vestimenta.map((v) => (
        <p key={v.nombre}>
          Para {v.nombre.toLowerCase()}: {v.detalle}
        </p>
      ))}
    </section>
  )
}
