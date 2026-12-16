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
  fraseBienvenida: 'Con muchísima alegría queremos compartir con vos uno de los días más importantes de nuestras vidas: el día de nuestra boda.',
  dressCode: {
    texto: 'Formal en tonos naturales',
    descripcion: 'Nos encantaría que nos acompañes con un look en la paleta de nuestro día.',
    nota: 'Por favor, evitá el blanco: es para la novia.',
    // variable: nombre de una variable CSS del tema activo; nombre: cómo se muestra al invitado
    colores: [
      { variable: '--t-oliva-oscuro', nombre: 'Oliva' },
      { variable: '--t-salvia', nombre: 'Salvia' },
      { variable: '--t-beige', nombre: 'Arena' },
    ],
  },
  fraseRegalos: 'Tu presencia es nuestro mejor regalo. Si además querés hacernos un presente, podés colaborar con nuestra luna de miel.',
  alias: 'camila.joaquin.boda',
  titularAlias: 'Camila Fernández',
  fechaLimiteConfirmacion: '2027-03-06',
}

export default demoBoda
