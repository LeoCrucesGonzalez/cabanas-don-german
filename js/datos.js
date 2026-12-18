// ======================================================================
//  DATOS EDITABLES DEL SITIO · Cabañas Don Germán
//  Cabañas, eventos y fotos de la galería se editan desde el panel
//  (admin.html con el servidor local). Aquí van los textos generales.
// ======================================================================
window.SITIO = {
  // ⚠ NÚMERO DE PRUEBA. El número real de la ficha de Google es 56957830020.
  telefono: "56941466026",
  telefonoVisible: "+56 9 4146 6026",
  instagram: "cabanas_don_german",
  facebook: "https://www.facebook.com/cabanas.don.german.salto.del.laja/",
  googleMaps: "https://maps.google.com/?cid=5533290406921975423",
  googleLeer: "https://search.google.com/local/reviews?placeid=ChIJt3XjAsFnaZYRfzap904yykw",
  googleOpinar: "https://search.google.com/local/writereview?placeid=ChIJt3XjAsFnaZYRfzap904yykw",
  mapaEmbed: "https://maps.google.com/maps?q=-37.2191312,-72.3863672&z=15&hl=es&output=embed",
  direccion: "Saltos del Laja, Cabrero, Región del Biobío",
  horario: "Todos los días, 8:00 a 24:00",
  checkIn: "14:00",   // desde esta hora
  checkOut: "12:00",  // hasta esta hora
  nota: 4.3,
  opiniones: 66,

  // Lo que ofrecemos (portada y página de inicio): [ícono, título, detalle]
  destacados: [
    ["i-river", "Vista al río", "Junto al río Laja"],
    ["i-moon", "Descanso en familia", "Tranquilo, sin ruido excesivo"],
    ["i-fall", "Cerca de la cascada", "La principal del Salto del Laja"],
    ["i-pool", "Piscina", "Rodeada de jardín"],
    ["i-tub", "Cabañas con tinaja", "Servicio de tinaja aparte"]
  ],

  // Por qué venir a Saltos del Laja. Actualiza o agrega razones aquí.
  // [ícono, título, texto]. Las fuentes consultadas van en "fuentes".
  razones: [
    ["i-fall", "Cuatro cascadas en un solo lugar", "Los Saltos del Laja son un conjunto de cuatro caídas de agua sobre el río Laja, uno de los paisajes más conocidos del sur de Chile."],
    ["i-badge", "Una cascada principal de unos 35 metros", "La caída principal, de alrededor de 35 metros, se ve incluso desde la Ruta 5 y es la postal clásica de la zona."],
    ["i-ticket", "Acceso libre todo el año", "Visitar la cascada principal no tiene costo de entrada y se puede recorrer en cualquier estación."],
    ["i-walk", "Miradores y un sendero nuevo", "Desde la Ruta 5 llegas en minutos a los miradores de la cascada principal, y el Parque La Cantera suma 800 m de pasarelas y miradores hacia las otras caídas."],
    ["i-volcano", "Un paisaje de origen volcánico", "Las cascadas se formaron por antiguas erupciones volcánicas y miles de años de erosión del río Laja, que nace en la Laguna del Laja, a los pies del volcán Antuco."],
    ["i-star", "Zona de Interés Turístico", "Saltos del Laja está declarado Zona de Interés Turístico (ZOIT), con un plan de acción para cuidar y potenciar el destino."],
    ["i-car", "Muy fácil de llegar", "Está junto a la Ruta 5 Sur, a unos 25 km de Los Ángeles y cerca de 100 km de Concepción. Se llega en auto o en bus interprovincial."],
    ["i-sun", "Veranos llenos de vida", "La temporada fuerte va del 15 de enero al 15 de febrero, con fiestas de verano en las comunas cercanas."]
  ],
  // Senderos para conocer los saltos (página Saltos del Laja → Qué hacer)
  senderos: [
    {
      titulo: "Caminata por Saltos del Laja",
      etiqueta: "A pasos de las cabañas",
      foto: "img/saltos/cascada-desde-el-puente.jpg",
      alt: "Cascada principal del Salto del Laja vista desde el puente",
      texto: "La cascada principal queda a pocos minutos caminando. Recorre los miradores junto a la Ruta 5 y baja por el sendero habilitado hasta la orilla para ver el salto de cerca. Un paseo corto, tranquilo y para toda la familia.",
      puntos: ["Miradores frente a la cascada principal", "Sendero inclusivo hacia la orilla del río (abierto en 2023)", "Acceso libre, todo el año"]
    },
    {
      titulo: "Sendero Parque La Cantera",
      etiqueta: "El sendero nuevo",
      foto: "img/saltos/rio-laja-cauce.jpg",
      alt: "El río Laja entre vegetación, aguas abajo de la cascada",
      texto: "Inaugurado a fines de 2025, es un recorrido de unos 800 metros con pasarelas de madera, miradores y zonas de descanso que lleva hacia las cascadas menos conocidas del Laja. Se accede por el paradero Los Coyuches y lo administra la Cámara de Turismo de Saltos del Laja junto a la Municipalidad de Los Ángeles.",
      puntos: ["800 m de pasarelas, miradores y descansos", "Baños y espacio sin comercio ambulante", "Consulta horarios vigentes antes de ir"]
    }
  ],
  consejos: ["Usa calzado cómodo y respeta las zonas habilitadas.", "Lleva agua y protector solar en verano.", "Las mejores fotos de la cascada se logran desde los miradores principales."],
  // Fotos de la cascada con licencia libre (Wikimedia Commons). Al usarlas hay que mencionar autor y licencia.
  creditos: [
    ["cascada-principal.jpg", "Joralt", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Salto_del_Laja_2017_03.jpg"],
    ["rio-laja-cauce.jpg", "Joralt", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Salto_del_Laja_2017_01.jpg"],
    ["cascada-desde-abajo.jpg", "Alonso Jiménez Quesada", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Salto_del_Laja_Chile.jpg"],
    ["cascada-desde-el-puente.jpg", "Lin linao", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Salto_del_Laja_y_sendero.JPG"]
  ],
  fuentes: [
    ["Subsecretaría de Turismo · Plan de acción ZOIT Saltos del Laja", "https://www.subturismo.gob.cl/wp-content/uploads/2021/06/plan-de-accion-zoit-9.pdf"],
    ["Meteored · Los Saltos del Laja son el “Niágara” chileno", "https://www.meteored.cl/noticias/ocio/los-saltos-del-laja-son-el-niagara-chileno-asi-el-agua-y-la-erosion-esculpieron-las-cascadas-mas-famosas-de-la-ruta-cinco.html"],
    ["Go Chile · Salto del Laja", "https://www.gochile.cl/es/salto-del-laja/"],
    ["El Mostrador · Belleza natural y turismo en los Saltos del Laja", "https://www.elmostrador.cl/noticias/2023/12/28/belleza-natural-y-turismo-en-los-saltos-del-laja/"],
    ["La Tribuna · Temporada en los Saltos del Laja", "https://www.latribuna.cl/cronica-ciudadana/2024/12/23/gremio-de-los-saltos-del-laja-preve-una-temporada-dificil-y-buscan-alternativas-para-atraer-turistas.html"],
    ["La Tribuna · Características del nuevo sendero a los Saltos del Laja (2025)", "https://www.latribuna.cl/desarrollo/2025/11/08/sin-comercio-ambulante-detallan-las-caracteristicas-del-nuevo-sendero-a-los-saltos-del-laja.html"],
    ["Diario Concepción · Marcha blanca del Parque Natural La Cantera (2025)", "https://www.diarioconcepcion.cl/economia/2025/11/24/saltos-del-laja-partio-marcha-blanca-de-nuevo-parque-natural-la-cantera.html"],
    ["La Tribuna · Sendero inclusivo en los Saltos del Laja (2023)", "https://www.latribuna.cl/economia/2023/02/02/sendero-inclusivo-en-los-saltos-del-laja-fue-abierto-al-publico.html"]
  ],
  rutas: [["Los Ángeles", "25 km", "25 min"], ["Chillán", "80 km", "1 h"], ["Concepción", "100 km", "1 h 15"], ["Santiago", "480 km", "5 h 25"]],

  // "¿Desde dónde vienes?": kilómetros aproximados por carretera hasta las cabañas.
  // El tiempo se calcula solo. Agrega ciudades con [nombre, km].
  ciudades: [
    ["Cabrero", 20], ["Monte Águila", 16], ["Los Ángeles", 25], ["Yumbel", 35], ["Laja", 40], ["San Rosendo", 45],
    ["Bulnes", 55], ["Quillón", 55], ["Nacimiento", 55], ["Negrete", 55], ["Mulchén", 60], ["Santa Bárbara", 65],
    ["Florida", 70], ["Chillán", 80], ["Chillán Viejo", 80], ["Santa Juana", 80], ["Hualqui", 85], ["Collipulli", 85],
    ["Antuco", 90], ["Angol", 90], ["Quilaco", 90], ["Concepción", 100], ["Chiguayante", 100], ["San Pedro de la Paz", 105],
    ["San Carlos", 105], ["Coihueco", 105], ["Penco", 110], ["Talcahuano", 115], ["Tomé", 120], ["Coronel", 120],
    ["Lota", 130], ["Victoria", 130], ["Parral", 135], ["Arauco", 160], ["Linares", 175], ["Cauquenes", 190],
    ["Temuco", 190], ["Cañete", 195], ["Lebu", 210], ["Talca", 225], ["Villarrica", 270], ["Constitución", 270],
    ["Curicó", 290], ["Pucón", 295], ["San Fernando", 340], ["Valdivia", 345], ["Rancagua", 395], ["Osorno", 440],
    ["Santiago", 480], ["Puerto Montt", 545], ["Los Andes", 560], ["Valparaíso", 590], ["Viña del Mar", 595], ["La Serena", 950]
  ],

  // Opiniones destacadas, copiadas textualmente de la ficha de Google.
  resenas: [
    {t: "Tuvimos una experiencia maravillosa. La señora fue súper amable y atenta, todo estaba muy limpio y las tinajas exquisitas. Fuimos con nuestra bebé de 6 meses y estuvo todo excelente, nos sentimos muy cómodos y disfrutamos muchísimo. Agua caliente, cocina completamente equipada y todo lo necesario para una estadía perfecta. ¡Sin duda volveríamos y las recomendamos totalmente! Literalmente a 5min de los saltos del laja", a: "Daniela Gonzalez", s: 5, d: "diciembre 2026"},
    {t: "Maravillosa experiencia. Teníamos la cabaña n°6, con tinaja, con quincho. Hermoso todo y limpio.", a: "Cynthia Leon", s: 5, d: "enero 2026"},
    {t: "Una vista excepcional y mucha tranquilidad. La atención es muy buena por parte de don German y su hermana, la cabaña es cómoda y fuimos con un perrito pequeño qué lo pasó muy bien junto a la perrita Luna que vive en el lugar. Super recomendado para quienes quieran descansar y el salto del laja queda a pasos del lugar. Aprovechamos de ir al salto del itata en vehículo.", a: "María Alejandra", s: 5, d: "junio 2025"}
  ],

  // Preguntas frecuentes. {tel}, {in} y {out} se reemplazan por el teléfono y los horarios.
  preguntas: [
    ["¿Cómo consulto precios y disponibilidad?", "Escríbenos por WhatsApp al {tel} o usa el formulario de contacto. El valor depende de la cabaña, las fechas y la cantidad de personas, y te respondemos con todo el detalle."],
    ["¿Las tinajas están incluidas?", "Las tinajas son un servicio aparte. Tenemos cabañas con tinaja disponible: pregúntanos por su valor y disponibilidad al consultar."],
    ["¿Es un lugar tranquilo?", "Sí. Somos un lugar de ambiente familiar, sin ruido excesivo, pensado para descansar."],
    ["¿Qué tan cerca está la cascada?", "La cascada principal del Salto del Laja queda a pasos de las cabañas. Nuestros huéspedes destacan lo cerca que está."],
    ["¿Cuál es el horario de check-in y check-out?", "El check-in es desde las {in} y el check-out hasta las {out}. La recepción atiende todos los días de 8:00 a 24:00: avísanos tu hora aproximada de llegada."],
    ["¿Hay piscina?", "Sí, tenemos piscina rodeada de jardín para disfrutar en familia."],
    ["¿Cómo llego?", "Estamos en el sector Saltos del Laja, comuna de Cabrero, junto a la Ruta 5 Sur. En Contacto tienes el mapa y el enlace a Google Maps."]
  ]
};
