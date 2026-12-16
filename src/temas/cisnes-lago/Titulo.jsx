import Ramita from './Ramita.jsx'

// Título de sección en mayúsculas con la ramita de olivo debajo
export default function Titulo({ children }) {
  return (
    <>
      <h2 className="cl-titulo">{children}</h2>
      <Ramita />
    </>
  )
}
