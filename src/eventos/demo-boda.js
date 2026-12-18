const demoBoda = {
  categoria: 'casamiento', // categoría de la URL (/:plan/:categoria): separa los datos guardados de cada evento
  tipo: 'pareja', // 'pareja' (muestra "&" entre los nombres) | 'persona'
  nombres: ['Camila', 'Joaquín'],
  iniciales: ['C', 'J'],
  fecha: '2027-03-20',
  ceremonia: {
    hora: '18:00',
    lugar: 'Parroquia Nuestra Señora del Carmen',
    localidad: 'Ituzaingó',
    provincia: 'Buenos Aires',
    mapsUrl: 'https://maps.google.com/?q=Parroquia+Nuestra+Se%C3%B1ora+del+Carmen+Ituzaing%C3%B3',
  },
  recepcion: {
    hora: '20:00',
    lugar: 'Quinta Los Aromos',
    direccion: 'Camino de los Aromos 450',
    localidad: 'Ituzaingó',
    mapsUrl: 'https://maps.google.com/?q=Camino+de+los+Aromos+450+Ituzaing%C3%B3',
  },
  huso: '-03:00', // huso horario del evento (para la cuenta regresiva y el calendario)
  finFiesta: '04:00', // hora de cierre, del día siguiente (para el calendario)
  fraseBienvenida: 'Con muchísima alegría queremos compartir con vos uno de los días más importantes de nuestras vidas: el día de nuestra boda.',
  dressCode: {
    texto: 'Formal en tonos naturales',
    descripcion: 'Nos encantaría que nos acompañes con un look en la paleta de nuestro día.',
    nota: 'Por favor, evitá el blanco: es para la novia.',
    // Íconos de vestimenta (plan Premium): icono = 'vestido' | 'traje'
    vestimenta: [
      { nombre: 'Ellas', detalle: 'vestido largo', icono: 'vestido' },
      { nombre: 'Ellos', detalle: 'traje y corbata', icono: 'traje' },
    ],
    // variable: nombre de una variable CSS del tema activo; nombre: cómo se muestra al invitado
    colores: [
      { variable: '--t-oliva-oscuro', nombre: 'Oliva' },
      { variable: '--t-salvia', nombre: 'Salvia' },
      { variable: '--t-beige', nombre: 'Arena' },
    ],
  },
  fraseRegalos: 'Tu presencia es nuestro mejor regalo. Si además querés hacernos un presente, podés colaborar con nuestra luna de miel.',
  programa: [
    { hora: '18:00', texto: 'Ceremonia' },
    { hora: '19:30', texto: 'Cóctel de bienvenida' },
    { hora: '21:00', texto: 'Cena y brindis' },
    { hora: '23:00', texto: 'Baile y mesa dulce' },
    { hora: '04:00', texto: 'Cierre de la noche' },
  ],
  // Solo en la demo: muestra el aviso "Fotos de ejemplo" sobre la galería
  fotosDeEjemplo: true,
  // src: nombre de un asset del tema (salon, hortensias, pared...). Si existe assets/historia-N.webp, se usa en su lugar.
  galeria: [
    { src: 'salon', alt: 'Jardín con mesas y luces donde se conocieron', texto: 'Donde todo empezó' },
    { src: 'hortensias', alt: 'Ramo de hortensias blancas de su primer viaje', texto: 'Nuestro primer viaje', ajuste: 'contener' },
    { src: 'pared', alt: 'Nicho con flores donde se dieron el sí', texto: 'El sí' },
  ],
  playlist: 'https://open.spotify.com/playlist/demo-camila-y-joaquin',
  // ---- Plan Pro (demo) ----
  fraseBienvenidaGrupal: 'Con muchísima alegría queremos compartir con ustedes el día de nuestra boda.',
  hospedaje: [
    { nombre: 'Hotel Los Aromos', detalle: 'A 5 minutos de la quinta · código CAMIJOACO', distancia: 'A 5 minutos', texto: 'Descuento para invitados con el código CAMIJOACO.', mapsUrl: 'https://maps.google.com/?q=Hotel+Los+Aromos+Ituzaing%C3%B3' },
    { nombre: 'Posada del Carmen', detalle: 'A 10 minutos · desayuno incluido', distancia: 'A 10 minutos', texto: 'Habitaciones con desayuno incluido.', mapsUrl: 'https://maps.google.com/?q=Posada+del+Carmen+Ituzaing%C3%B3' },
    { nombre: 'Traslado', detalle: 'Combi desde la parroquia 19:15 · regreso 04:15', distancia: 'Sale de la parroquia', texto: 'Combi a la quinta 19:15, regreso 04:15.', mapsUrl: 'https://maps.google.com/?q=Parroquia+Nuestra+Se%C3%B1ora+del+Carmen+Ituzaing%C3%B3' },
  ],
  // Ubicación de cada mesa (la que se muestra en "Buscá tu mesa")
  mesas: [
    { nombre: 'Mesa 2', ubicacion: 'cerca del jardín' },
    { nombre: 'Mesa 4', ubicacion: 'junto a la pista' },
    { nombre: 'Mesa 7', ubicacion: 'al lado del ventanal' },
  ],
  // Invitados de demo. codigo: 8 caracteres al azar (se usa como ?i=CODIGO). respuesta: respuesta ya enviada (opcional).
  invitados: [
    { codigo: 'TSJXLCHV', nombre: 'Familia Pérez', lugares: 2, mesa: 'Mesa 4' },
    {
      codigo: 'TK5Y4KW3',
      nombre: 'Mateo Gómez',
      lugares: 1,
      mesa: 'Mesa 2',
      respuesta: { asiste: true, cuantos: 1, menu: 'Vegetariano', cancion: 'Shut up and dance – Walk the Moon', mensaje: '¡No veo la hora de bailar con ustedes!' },
    },
    { codigo: '66PYYVSL', nombre: 'Sofía Ruiz y Tomás', lugares: 2, mesa: 'Mesa 2' },
    { codigo: '9HJHJ95J', nombre: 'Familia Benítez', lugares: 4, mesa: '', respuesta: { asiste: false, cuantos: 0, menu: '', cancion: '', mensaje: 'Los vamos a extrañar, les mandamos un abrazo enorme.' } },
    {
      codigo: 'W76MD7VS',
      nombre: 'Lucía Fernández',
      lugares: 1,
      mesa: 'Mesa 7',
      respuesta: { asiste: true, cuantos: 1, menu: 'Sin TACC', cancion: 'September – Earth, Wind & Fire', mensaje: '' },
    },
  ],
  menusEspeciales: ['Ninguno', 'Vegetariano', 'Vegano', 'Sin TACC', 'Otro'],
  montosRegalo: [20000, 50000, 100000],
  // Regalos simulados que ya "llegaron" (opcional)
  regalosIniciales: [{ monto: 50000, nombre: 'Lucía Fernández', mensaje: '¡Para la luna de miel!' }],
  alias: 'camila.joaquin.boda',
  titularAlias: 'Camila Fernández',
  cbu: '0000000000000000000000', // ficticio: la demo no recibe dinero
  fechaLimiteConfirmacion: '2027-03-06',
}

export default demoBoda
