// Dress code: foto horizontal, título, texto y los 5 círculos de la paleta (sin íconos en Estándar)
export default function Dresscode({ evento, tema }) {
  const { textos, assets, paletaDressCode } = tema

  return (
    <section className="ca-dresscode">
      {assets.parejaRecorte && <img className="ca-dresscode__foto" src={assets.parejaRecorte} alt="" width="864" height="518" loading="lazy" decoding="async" />}
      <div className="ca-dresscode__cuerpo">
        <h2 className="ca-caligrafia ca-caligrafia--titulo">{textos.vestimenta}</h2>
        <p>{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
        <ul className="ca-colores">
          {paletaDressCode.map(({ variable, nombre }) => (
            <li key={variable} style={{ background: `var(${variable})` }} role="img" aria-label={nombre} title={nombre} />
          ))}
        </ul>
      </div>
    </section>
  )
}
