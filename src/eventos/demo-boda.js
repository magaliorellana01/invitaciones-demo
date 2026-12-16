const demoBoda = {
  tipo: 'casamiento',
  nombres: ['Camila', 'Joaquín'],
  iniciales: ['C', 'J'],
  fecha: '2027-03-20',
  ceremonia: {
    hora: '18:00',
    lugar: 'Parroquia Nuestra Señora del Carmen',
    localidad: 'Ituzaingó',
    mapsUrl: 'https://maps.google.com/?q=Parroquia+Nuestra+Se%C3%B1ora+del+Carmen+Ituzaing%C3%B3',
  },
  recepcion: {
    hora: '20:00',
    lugar: 'Quinta Los Aromos',
    direccion: 'Camino de los Aromos 450',
    localidad: 'Ituzaingó',
    mapsUrl: 'https://maps.google.com/?q=Camino+de+los+Aromos+450+Ituzaing%C3%B3',
  },
  fraseBienvenida: 'Con alegría en el corazón, queremos compartir con ustedes el día en que comenzamos nuestra vida juntos.',
  dressCode: {
    texto: 'Formal en tonos naturales',
    descripcion: 'Nos encantaría que nos acompañes con un look en la paleta de nuestro día.',
    nota: 'Por favor, evitá el blanco: es para la novia.',
    // variable: nombre de una variable CSS del tema activo; nombre: cómo se muestra al invitado
    colores: [
      { variable: '--t-oliva', nombre: 'Oliva' },
      { variable: '--t-salvia', nombre: 'Salvia' },
      { variable: '--t-beige', nombre: 'Arena' },
    ],
  },
  alias: 'camila.joaquin.boda',
  fechaLimiteConfirmacion: '2027-03-06',
}

export default demoBoda
