// Ramitas de olivo de trazo fino. El color lo da el contenedor (currentColor).
//   ramo    chica, inclinada: va debajo de los títulos
//   filete  horizontal: separa bloques
const FORMAS = {
  ramo: {
    viewBox: '0 0 56 26',
    tallo: 'M4 22C18 19 34 13 50 5',
    hojas:
      'M16 19c-4-4-4-8-2-11 4 2 5 6 2 11zM26 15.500c-3-4-2-9 1-11 3 3 3 7-1 11zM36 11c-2-4 0-8 3-10 2 3 1 7-3 10zM20 18c4-1 9 0 11 3-4 2-8 1-11-3zM31 13.500c5-2 9-1 12 2-4 3-9 2-12-2zM45 8c3-2 7-2 9 0-3 3-6 3-9 0z',
  },
  filete: {
    viewBox: '0 0 110 16',
    tallo: 'M4 9C30 6 70 6 106 9',
    hojas:
      'M34 7.500c-3-4-7-6-11-5 2 3 6 5 11 5zM48 7c-1-4-5-6-9-6 1 3 4 6 9 6zM66 7c2-4 6-6 10-5-2 3-5 5-10 5zM80 7.500c3-3 7-4 11-2-3 3-7 4-11 2zM42 8c-2 4-6 6-10 5 2-3 5-5 10-5zM72 8c2 4 6 6 10 5-2-3-5-5-10-5z',
  },
}

export default function Ramita({ variante = 'ramo', className }) {
  const f = FORMAS[variante]
  return (
    <svg className={`cl-ramita cl-ramita--${variante} ${className ?? ''}`} viewBox={f.viewBox} fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d={f.tallo + f.hojas} />
    </svg>
  )
}
