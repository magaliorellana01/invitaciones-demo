import './ContenedorCelular.css'

// Columna de celular centrada. Los colores los pone el tema activo (variables --t-*).
export default function ContenedorCelular({ tema, children }) {
  return (
    <div className="marco" data-tema={tema.id}>
      <main className="invitacion">{children}</main>
    </div>
  )
}
