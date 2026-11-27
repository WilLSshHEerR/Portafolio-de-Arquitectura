/* Ejemplos ficticios. Sustituye textos, datos y fotografías por material propio.
   Las fotografías remotas son ilustrativas y requieren conexión a Internet. */
window.PROJECTS = [
  {
    id: 'camino-sierra-clara', titulo: 'Camino Sierra Clara', categoria: 'carreteras', anio: 2024,
    ubicacion: 'Sierra Clara · ubicación ficticia', superficie: '12 km · dato ficticio', rol: 'Planeación y construcción vial · ejemplo',
    descripcion: 'Ejemplo de rehabilitación vial: levantamiento topográfico y diagnóstico del pavimento, preparación de los frentes, reparación de la base y colocación de la carpeta asfáltica. El cierre incluye revisión del drenaje, señalización y registro de los trabajos. Este caso y sus datos son ficticios.',
    portada: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=80',
    imagenes: [
      { src: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de una carretera entre montañas', tipo: 'fotografía ilustrativa' },
      { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de trabajadores en una obra', tipo: 'fotografía ilustrativa' }
    ],
    // Añade vídeos reales, por ejemplo: { tipo: 'mp4', src: 'assets/video/obra.mp4', titulo: 'Recorrido' }.
    videos: []
  },
  {
    id: 'acceso-valle-norte', titulo: 'Acceso vial Valle Norte', categoria: 'carreteras', anio: 2023,
    ubicacion: 'Valle Norte · ubicación ficticia', superficie: '5 km · dato ficticio', rol: 'Coordinación de obra vial · ejemplo',
    descripcion: 'Caso ficticio de construcción de un acceso vial. Comprende reconocimiento del terreno, definición del trazo, movimiento y compactación de tierras, construcción de capas granulares y pavimentación. Las etapas de drenaje, seguridad y señalización se coordinan antes de la entrega.',
    portada: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=80',
    imagenes: [
      { src: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de una carretera asfaltada en la montaña', tipo: 'fotografía ilustrativa' },
      { src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de personal trabajando en una obra', tipo: 'fotografía ilustrativa' }
    ], videos: []
  },
  {
    id: 'piso-industrial-ladera', titulo: 'Piso industrial Ladera', categoria: 'pavimentos', anio: 2024,
    ubicacion: 'Ladera · ubicación ficticia', superficie: '6.000 m² · dato ficticio', rol: 'Construcción de piso de concreto · ejemplo',
    descripcion: 'Ejemplo ficticio de ejecución de un piso industrial. El proceso plantea preparación y compactación de la base, colocación de formaletas y refuerzo, colado por paños y acabado superficial. Después se considera el curado, el corte de juntas y una inspección antes de la entrega.',
    portada: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80',
    imagenes: [
      { src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de personal en una obra de concreto', tipo: 'fotografía ilustrativa' },
      { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de trabajadores con herramientas en una obra', tipo: 'fotografía ilustrativa' }
    ], videos: []
  },
  {
    id: 'patio-logistico', titulo: 'Patio Logístico Oriente', categoria: 'pavimentos', anio: 2022,
    ubicacion: 'Oriente · ubicación ficticia', superficie: '8.500 m² · dato ficticio', rol: 'Planeación de pavimentos · ejemplo',
    descripcion: 'Propuesta ficticia para pavimentar un patio de maniobras. Tras revisar cargas y pendientes se prepara el terreno, se compactan las capas de base y se ejecutan los paños de concreto y las juntas. La revisión final contempla superficies, escurrimientos y señalización.',
    portada: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80',
    imagenes: [
      { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de trabajadores en una obra', tipo: 'fotografía ilustrativa' },
      { src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de un equipo en construcción', tipo: 'fotografía ilustrativa' }
    ], videos: []
  },
  {
    id: 'drenaje-arroyo-seco', titulo: 'Drenaje Arroyo Seco', categoria: 'obra-civil', anio: 2023,
    ubicacion: 'Arroyo Seco · ubicación ficticia', superficie: '1,5 km · dato ficticio', rol: 'Coordinación de obra civil · ejemplo',
    descripcion: 'Intervención ficticia de drenaje junto a una vialidad. La secuencia incluye levantamiento de niveles, excavación, preparación de plantilla, instalación de conductos y construcción de registros. Finalmente se realizan rellenos compactados, restitución de superficies y limpieza.',
    portada: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80',
    imagenes: [
      { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de trabajadores en una obra civil', tipo: 'fotografía ilustrativa' },
      { src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de una estructura en construcción', tipo: 'fotografía ilustrativa' }
    ], videos: []
  },
  {
    id: 'supervision-tramo-poniente', titulo: 'Supervisión Tramo Poniente', categoria: 'supervision', anio: 2025,
    ubicacion: 'Tramo Poniente · ubicación ficticia', superficie: '7 km · dato ficticio', rol: 'Supervisión de obra · ejemplo',
    descripcion: 'Escenario ficticio de seguimiento de una obra vial. Se revisan planos y programa, se realizan recorridos durante terracerías, drenaje y pavimentación, y se registran avances y observaciones. Al cierre se recopilan evidencias y se revisan pendientes para la entrega.',
    portada: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80',
    imagenes: [
      { src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de personal con equipo de seguridad en una obra', tipo: 'fotografía ilustrativa' },
      { src: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1800&q=80', alt: 'Fotografía ilustrativa de una carretera de montaña', tipo: 'fotografía ilustrativa' }
    ], videos: []
  }
];