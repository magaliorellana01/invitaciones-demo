import { Anillos, Corona } from './Adornos.jsx'

// Pantalla negra de la portada animada: los anillos (que laten) y, alrededor, la corona que se dibuja al abrir.
// Cubre todo hasta que se desvanece y deja ver la foto.
export default function AnillosPortada() {
  return (
    <span className="ed-cubierta" aria-hidden="true">
      <span className="ed-cubierta__latido">
        <Corona className="ed-cubierta__corona" />
        <span className="ed-cubierta__giro">
          <Anillos className="ed-cubierta__anillos" />
        </span>
      </span>
    </span>
  )
}
