import Seccion from './Seccion.jsx'

// Panel con arco arriba. Con funciones.animaciones el fondo y el cuerpo son bloques aparte (el arco "crece" al entrar);
// sin ellas el marcado es el de siempre (Estándar queda igual).
// pie: lo que va pegado al final del panel (las manos), fuera del cuerpo animado para que su multiply se funda con el fondo.
export default function Panel({ clase = '', funciones, pie = null, children }) {
  const animar = Boolean(funciones?.animaciones)
  return (
    <Seccion base="" clase={`ca-panel ${clase}`} funciones={funciones}>
      {animar && <span className="ca-panel__fondo" data-aparece aria-hidden="true" />}
      {animar ? (
        <div className="ca-panel__cuerpo" data-aparece>
          {children}
        </div>
      ) : (
        children
      )}
      {pie}
    </Seccion>
  )
}
