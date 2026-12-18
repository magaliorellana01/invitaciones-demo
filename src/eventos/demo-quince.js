// Evento de demo de la categoría "quince". Misma forma que demo-boda.js (ver README.md).
const demoQuince = {
  categoria: 'quince',
  tipo: 'persona',
  anfitriones: ['Marcela y Diego'], // los padres de la quinceañera
  nombres: ['Valentina'],
  iniciales: ['V'],
  fecha: '2027-05-15',
  // Sin ceremonia aparte: mismo lugar y hora que la fiesta (los temas muestran un solo bloque "Ubicación")
  ceremonia: {
    hora: '21:00',
    lugar: 'Salón Villa Jardín',
    direccion: 'Av. Rivadavia 18500',
    localidad: 'Ituzaingó',
    mapsUrl: 'https://maps.google.com/?q=Sal%C3%B3n+Villa+Jard%C3%ADn+Av.+Rivadavia+18500+Ituzaing%C3%B3',
  },
  recepcion: {
    hora: '21:00',
    lugar: 'Salón Villa Jardín',
    direccion: 'Av. Rivadavia 18500',
    localidad: 'Ituzaingó',
    mapsUrl: 'https://maps.google.com/?q=Sal%C3%B3n+Villa+Jard%C3%ADn+Av.+Rivadavia+18500+Ituzaing%C3%B3',
  },
  huso: '-03:00',
  finFiesta: '05:00',
  fraseBienvenida: 'Con muchísima alegría los invitamos a celebrar los 15 años de Valentina. Su familia la espera para compartir una noche inolvidable.',
  dressCode: {
    texto: 'Elegante sport',
    descripcion: 'Queremos verlos cómodos y elegantes para bailar toda la noche.',
    nota: 'Por favor, evitá el color del vestido de Valentina: es sorpresa.',
    vestimenta: [
      { nombre: 'Ellas', detalle: 'vestido corto o largo', icono: 'vestido' },
      { nombre: 'Ellos', detalle: 'camisa y pantalón de vestir', icono: 'traje' },
    ],
    colores: [
      { variable: '--t-oliva-oscuro', nombre: 'Oliva' },
      { variable: '--t-salvia', nombre: 'Salvia' },
      { variable: '--t-beige', nombre: 'Arena' },
    ],
  },
  fraseRegalos: 'Tu presencia es el mejor regalo para Valentina. Si además querés sumar algo para su viaje de egresados, podés colaborar.',
  programa: [
    { hora: '21:00', texto: 'Recepción de invitados' },
    { hora: '22:00', texto: 'Entrada de Valentina' },
    { hora: '22:30', texto: 'Vals' },
    { hora: '23:00', texto: 'Cena' },
    { hora: '00:30', texto: 'Ceremonia de las velas' },
    { hora: '01:00', texto: 'Baile' },
    { hora: '03:00', texto: 'Carioca' },
    { hora: '05:00', texto: 'Cierre de la noche' },
  ],
  fotosDeEjemplo: true,
  galeria: [
    { src: 'salon', alt: 'Valentina de chiquita en el jardín de la abuela', texto: 'Mi infancia' },
    { src: 'hortensias', alt: 'Valentina con sus primas en un cumple', texto: 'Mis primas' },
    { src: 'pared', alt: 'Valentina en el viaje con sus amigas', texto: 'Mis amigas' },
  ],
  playlist: 'https://open.spotify.com/playlist/demo-valentina-15',
  fraseBienvenidaGrupal: 'Con muchísima alegría los invitamos a ustedes a celebrar los 15 años de Valentina.',
  hospedaje: [
    { nombre: 'Hotel Villa Jardín', detalle: 'A 5 minutos del salón', distancia: 'A 5 minutos', texto: 'Tarifa especial para invitados con el código VALE15.', mapsUrl: 'https://maps.google.com/?q=Hotel+Villa+Jard%C3%ADn' },
    { nombre: 'Hostal del Parque', detalle: 'A 10 minutos del salón', distancia: 'A 10 minutos', texto: 'Habitaciones con desayuno incluido.', mapsUrl: 'https://maps.google.com/?q=Hostal+del+Parque' },
    { nombre: 'Traslado', detalle: 'Combi desde el salón al final de la fiesta', distancia: 'Sale del salón', texto: 'Combi de regreso a las 05:15.', mapsUrl: 'https://maps.google.com/?q=Traslado' },
  ],
  mesas: [
    { nombre: 'Mesa 2', ubicacion: 'cerca de la pista' },
    { nombre: 'Mesa 4', ubicacion: 'junto a la torta' },
    { nombre: 'Mesa 7', ubicacion: 'al lado del ventanal' },
  ],
  invitados: [
    { codigo: 'TSJXLCHV', nombre: 'Familia Pérez', lugares: 2, mesa: 'Mesa 4' },
    {
      codigo: 'TK5Y4KW3',
      nombre: 'Mateo Gómez',
      lugares: 1,
      mesa: 'Mesa 2',
      respuesta: { asiste: true, cuantos: 1, menu: 'Vegetariano', cancion: 'Despechá – Rosalía', mensaje: '¡Ya quiero que sea el día!' },
    },
    { codigo: '66PYYVSL', nombre: 'Sofía Ruiz y Tomás', lugares: 2, mesa: 'Mesa 2' },
    { codigo: '9HJHJ95J', nombre: 'Familia Benítez', lugares: 4, mesa: '', respuesta: { asiste: false, cuantos: 0, menu: '', cancion: '', mensaje: 'Nos queda lejos, pero les mandamos un abrazo enorme.' } },
    {
      codigo: 'W76MD7VS',
      nombre: 'Lucía Fernández',
      lugares: 1,
      mesa: 'Mesa 7',
      respuesta: { asiste: true, cuantos: 1, menu: 'Sin TACC', cancion: 'September – Earth, Wind & Fire', mensaje: '' },
    },
  ],
  menusEspeciales: ['Ninguno', 'Vegetariano', 'Vegano', 'Sin TACC', 'Otro'],
  montosRegalo: [10000, 20000, 50000],
  regalosIniciales: [{ monto: 20000, nombre: 'Lucía Fernández', mensaje: '¡Feliz!' }],
  alias: 'vale.quince',
  titularAlias: 'Marcela Ríos',
  cbu: '0000000000000000000000', // ficticio: la demo no recibe dinero
  fechaLimiteConfirmacion: '2027-05-01',
}

export default demoQuince
