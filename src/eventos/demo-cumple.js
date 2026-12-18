// Evento de demo de la categoría "cumpleanos". Misma forma que demo-boda.js (ver README.md).
const demoCumple = {
  categoria: 'cumpleanos',
  tipo: 'persona',
  nombres: ['Sofi'],
  iniciales: ['S'],
  fecha: '2027-06-12',
  // Sin ceremonia aparte: mismo lugar y hora que la fiesta (los temas muestran un solo bloque "Ubicación")
  ceremonia: {
    hora: '21:00',
    lugar: 'Bar La Esquina',
    direccion: 'Defensa 1200',
    localidad: 'San Telmo',
    mapsUrl: 'https://maps.google.com/?q=Bar+La+Esquina+Defensa+1200+San+Telmo',
  },
  recepcion: {
    hora: '21:00',
    lugar: 'Bar La Esquina',
    direccion: 'Defensa 1200',
    localidad: 'San Telmo',
    mapsUrl: 'https://maps.google.com/?q=Bar+La+Esquina+Defensa+1200+San+Telmo',
  },
  huso: '-03:00',
  finFiesta: '03:00',
  fraseBienvenida: 'Cumplo 30 y quiero festejarlo con vos: cena, brindis y mucho baile.',
  dressCode: {
    texto: 'Casual elegante',
    descripcion: 'Para pasarla bien: cómodo y con onda.',
    nota: 'Si querés, sumá algo en dorado: es el color de la noche.',
    vestimenta: [
      { nombre: 'Ellas', detalle: 'vestido o mono', icono: 'vestido' },
      { nombre: 'Ellos', detalle: 'camisa y jean oscuro', icono: 'traje' },
    ],
    colores: [
      { variable: '--t-oliva-oscuro', nombre: 'Oliva' },
      { variable: '--t-salvia', nombre: 'Salvia' },
      { variable: '--t-beige', nombre: 'Arena' },
    ],
  },
  fraseRegalos: 'Tu presencia es mi mejor regalo. Si además querés regalarme algo, podés colaborar con mi viaje.',
  programa: [
    { hora: '21:00', texto: 'Recepción y primeros tragos' },
    { hora: '22:00', texto: 'Cena' },
    { hora: '23:30', texto: 'Brindis y torta' },
    { hora: '00:00', texto: 'Baile' },
    { hora: '03:00', texto: 'Cierre de la noche' },
  ],
  fotosDeEjemplo: true,
  galeria: [
    { src: 'salon', alt: 'Sofi y sus amigas en la facultad', texto: 'Mis amigas de siempre' },
    { src: 'hortensias', alt: 'Sofi en su primer viaje sola', texto: 'Mi primer viaje' },
    { src: 'pared', alt: 'Sofi festejando sus 25', texto: 'Los 25' },
  ],
  playlist: 'https://open.spotify.com/playlist/demo-sofi-30',
  fraseBienvenidaGrupal: 'Cumplo 30 y quiero festejarlo con ustedes: cena, brindis y mucho baile.',
  hospedaje: [
    { nombre: 'Hotel San Telmo', detalle: 'A 5 minutos del bar', distancia: 'A 5 minutos', texto: 'Tarifa especial para invitados con el código SOFI30.', mapsUrl: 'https://maps.google.com/?q=Hotel+San+Telmo' },
    { nombre: 'Hostel Plaza Dorrego', detalle: 'A 10 minutos del bar', distancia: 'A 10 minutos', texto: 'Habitaciones compartidas y privadas.', mapsUrl: 'https://maps.google.com/?q=Hostel+Plaza+Dorrego' },
  ],
  mesas: [
    { nombre: 'Mesa 2', ubicacion: 'junto a la barra' },
    { nombre: 'Mesa 4', ubicacion: 'cerca de la pista' },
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
  alias: 'sofi.30',
  titularAlias: 'Sofía Medina',
  cbu: '0000000000000000000000', // ficticio: la demo no recibe dinero
  fechaLimiteConfirmacion: '2027-06-05',
}

export default demoCumple
