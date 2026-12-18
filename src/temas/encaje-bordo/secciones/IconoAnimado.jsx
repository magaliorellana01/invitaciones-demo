// Ícono de línea fina de Pro: se dibuja al entrar y después late muy suave (solo con funciones.iconosAnimados; estilos en pro.css)
export default function IconoAnimado({ icono: Icono, funciones, claro = false }) {
  const animado = Boolean(funciones?.iconosAnimados)
  return (
    <div className={`eb-pro-icono${animado ? ' eb-latido' : ''}${claro ? ' eb-pro-icono--claro' : ''}`} data-aparece aria-hidden="true">
      <Icono />
    </div>
  )
}
