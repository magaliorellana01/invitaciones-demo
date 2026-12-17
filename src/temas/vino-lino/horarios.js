// En este tema la ceremonia y la fiesta tienen su propio horario (tema.horarios, como en la referencia):
// el evento demo lo comparten todos los temas y ahí no se toca.
export const conHorarios = (evento, { horarios }) => ({
  ...evento,
  ceremonia: { ...evento.ceremonia, hora: horarios.ceremonia },
  recepcion: { ...evento.recepcion, hora: horarios.fiesta },
})
