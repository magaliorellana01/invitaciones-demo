export const pesos = (n) => `$${new Intl.NumberFormat('es-AR').format(n)}`
export const lugaresTexto = (n) => (n === 1 ? '1 lugar' : `${n} lugares`)
