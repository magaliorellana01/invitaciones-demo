const demoBoda = {
  tipo: 'casamiento',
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
  alias: 'camila.joaquin.boda',
  titularAlias: 'Camila Fernández',
  fechaLimiteConfirmacion: '2027-03-06',
}

export default demoBoda
