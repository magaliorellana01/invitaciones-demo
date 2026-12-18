// Evento de demo de la categoría "infantil". Misma forma que demo-boda.js (ver README.md).
const demoInfantil = {
  categoria: 'infantil',
  tipo: 'persona',
  nombres: ['Benja'],
  iniciales: ['B'],
  fecha: '2027-04-10',
  // Sin ceremonia aparte: mismo lugar y hora que la fiesta (los temas muestran un solo bloque "Ubicación")
  ceremonia: {
    hora: '16:00',
    lugar: 'Pelotero Mundo Aventura',
    direccion: 'Calle Las Heras 320',
    localidad: 'Morón',
    mapsUrl: 'https://maps.google.com/?q=Pelotero+Mundo+Aventura+Calle+Las+Heras+320+Mor%C3%B3n',
  },
  recepcion: {
    hora: '16:00',
    lugar: 'Pelotero Mundo Aventura',
    direccion: 'Calle Las Heras 320',
    localidad: 'Morón',
    mapsUrl: 'https://maps.google.com/?q=Pelotero+Mundo+Aventura+Calle+Las+Heras+320+Mor%C3%B3n',
  },
  huso: '-03:00',
  finFiesta: '20:00',
  fraseBienvenida: '¡Benja cumple 5 años y quiere festejarlo con vos! Vení a jugar, a saltar y a comer torta.',
  dressCode: {
    texto: 'Ropa cómoda',
    descripcion: 'Para saltar y jugar sin parar.',
    nota: 'Zapatillas y medias antideslizantes para el pelotero.',
    vestimenta: [
      { nombre: 'Ellas', detalle: 'ropa cómoda', icono: 'vestido' },
      { nombre: 'Ellos', detalle: 'ropa cómoda', icono: 'traje' },
    ],
    colores: [
      { variable: '--t-oliva-oscuro', nombre: 'Oliva' },
      { variable: '--t-salvia', nombre: 'Salvia' },
      { variable: '--t-beige', nombre: 'Arena' },
    ],
  },
  fraseRegalos: '¡Tu presencia es el mejor regalo! Si querés hacerle un regalito a Benja, podés colaborar.',
  programa: [
    { hora: '16:00', texto: 'Llegada y juegos libres' },
    { hora: '17:00', texto: 'Show de burbujas' },
    { hora: '18:00', texto: 'Merienda' },
    { hora: '18:30', texto: 'Torta y canción' },
    { hora: '19:00', texto: 'Piñata y bolsitas' },
    { hora: '20:00', texto: 'Fin de la fiesta' },
  ],
  fotosDeEjemplo: true,
  galeria: [
    { src: 'salon', alt: 'Benja soplando su primera velita', texto: 'Sus primeros años' },
    { src: 'hortensias', alt: 'Benja jugando en la plaza', texto: 'Su gran amor: la plaza' },
    { src: 'pared', alt: 'Benja disfrazado de dinosaurio', texto: 'Su dino favorito' },
  ],
  playlist: 'https://open.spotify.com/playlist/demo-benja-5',
  fraseBienvenidaGrupal: '¡Benja cumple 5 años y quiere festejarlo con ustedes! Vengan a jugar y a comer torta.',
  hospedaje: [
    { nombre: 'Hotel Morón Centro', detalle: 'A 10 minutos del pelotero', distancia: 'A 10 minutos', texto: 'Tarifa especial para familias que vienen de lejos.', mapsUrl: 'https://maps.google.com/?q=Hotel+Mor%C3%B3n+Centro' },
    { nombre: 'Estacionamiento', detalle: 'Cochera a una cuadra', distancia: 'A 1 cuadra', texto: 'Cochera gratuita para invitados.', mapsUrl: 'https://maps.google.com/?q=Estacionamiento' },
  ],
  mesas: [
    { nombre: 'Mesa 2', ubicacion: 'junto a los juegos' },
    { nombre: 'Mesa 4', ubicacion: 'cerca de la torta' },
    { nombre: 'Mesa 7', ubicacion: 'al lado de la entrada' },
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
  montosRegalo: [5000, 10000, 20000],
  regalosIniciales: [{ monto: 20000, nombre: 'Lucía Fernández', mensaje: '¡Feliz!' }],
  alias: 'benja.cumple5',
  titularAlias: 'Lucía Torres',
  cbu: '0000000000000000000000', // ficticio: la demo no recibe dinero
  fechaLimiteConfirmacion: '2027-04-03',
}

export default demoInfantil
