/* Respuestas del chat (10 dic 2026).
   Todo sale de lo que ya cuenta la web. Si una pregunta no encaja con nada, el chat
   dice que no lo sabe y ofrece escribir a Gema por email.
   Para añadir una respuesta: copia un bloque, pon palabras clave (sin tildes da igual)
   y el texto. Reglas: nada de clientes, sectores de un caso, países ni cifras de los casos,
   sin punto y coma, «Gema» con mayúscula. */
window.CHAT_RESPUESTAS = [
  { id: 'hola', k: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'hey', 'saludos', 'que tal'],
    t: ['¡Hola! Pregúntame lo que quieras sobre mi trabajo. Por ejemplo, cómo trabajo, qué casos he hecho o cómo uso la IA.'] },

  { id: 'gracias', corto: true, k: ['gracias', 'genial', 'perfecto', 'adios', 'hasta luego', 'chao'],
    t: ['¡A ti! Si te queda alguna duda, aquí sigo. Y si prefieres hablar conmigo directamente, escríbeme un email.'], email: true },

  { id: 'quien', k: ['quien eres', 'quien es', 'tu nombre', 'como te llamas', 'presentate', 'a que te dedicas', 'a que se dedica', 'que haces', 'que hace gema', 'tu perfil', 'perfil', 'sobre ti', 'sobre gema', 'cuentame de ti', 'tu puesto', 'cargo', 'rol'],
    t: ['Soy Gema Díez, Researcher y Service Design Strategist con más de 8 años trabajando en servicios complejos.',
        'Mi trabajo empieza donde las cosas están fragmentadas, con plataformas que no se hablan, equipos con visiones distintas y mensajes que no llegan, y termina cuando funcionan como un solo servicio.'],
    l: [['Más sobre mí', 'sobre-mi.html']] },

  { id: 'experiencia', k: ['experiencia', 'anos', 'trayectoria', 'sectores', 'sector', 'industria', 'banca', 'energia', 'salud', 'seguros', 'retail', 'tercer sector', 'ong', 'ongs', 'internacional', 'paises', 'senior'],
    t: ['Llevo más de 8 años en diseño de servicios, investigación y experiencia de cliente.',
        'He trabajado en energía, banca, salud, seguros, retail y tercer sector, y he hecho investigación internacional con equipos y usuarios en 4 países europeos.'],
    l: [['Ver mi trayectoria', 'sobre-mi.html']] },

  { id: 'como', k: ['como trabajas', 'como trabaja', 'metodo', 'metodologia', 'proceso', 'enfoque', 'forma de trabajar', 'pasos', 'que aportas', 'por que tu', 'diferencia', 'valor'],
    t: ['Trabajo en tres pasos. Primero entiendo el sistema: mapeo cómo funcionan las cosas de verdad, quién las sostiene y dónde se rompe la experiencia.',
        'Después uno las piezas: decido qué importa y qué no puede fallar en cada punto de contacto. Y pienso en las personas y en el negocio, alineando a los equipos para que lo bueno para las personas también lo sea para el negocio.',
        'No diseño píxeles. Diseño lo que hace que esos píxeles tengan sentido.'],
    l: [['Cómo trabajo', 'como-trabajo.html']] },

  { id: 'research', k: ['research', 'investigacion', 'investigar', 'entrevistas', 'test', 'tests', 'testing', 'usabilidad', 'cualitativ', 'cuantitativ', 'heuristic', 'nielsen', 'benchmark', 'card sorting', 'analitica', 'tecnicas', 'herramientas'],
    t: ['La investigación es mi punto de partida, no mi entregable. Escucho a las personas y leo los datos para decidir qué hacer.',
        'En los casos uso entrevistas, tests con usuarios, auditorías con las heurísticas de Nielsen, benchmark, analítica, mapas de clics, tests A/B, card sorting y workshops de co-creación.'],
    l: [['Ver los casos', 'casos.html']] },

  { id: 'servicedesign', k: ['service design', 'diseno de servicios', 'servicio', 'blueprint', 'journey', 'customer journey', 'arquetipos', 'cx', 'experiencia de cliente', 'estrategia'],
    t: ['Hago que lo fragmentado funcione como un solo servicio. Eso incluye mapas del sistema, customer journeys, arquetipos, blueprints y principios de experiencia por canal.',
        'Un ejemplo es el caso «De vender productos a vender una relación», donde el research acabó siendo la hoja de ruta del negocio.'],
    l: [['Ver ese caso', 'caso-relacion.html'], ['Todos los casos', 'casos.html']] },

  { id: 'ux', k: ['ux', 'ui', 'ux ui', 'figma', 'interfaz', 'interfaces', 'diseno visual', 'visual', 'pantallas', 'prototipo', 'prototipos', 'wireframe'],
    t: ['Mi foco es el research y el diseño de servicios. No diseño píxeles, diseño lo que hace que esos píxeles tengan sentido.',
        'En algunos casos llego hasta la nueva arquitectura del menú, los requisitos y los primeros wireframes, o las mejoras de diseño de una app.'],
    l: [['Ver los casos', 'casos.html']] },

  { id: 'casos', k: ['casos', 'proyectos', 'proyecto', 'portfolio', 'portafolio', 'trabajos', 'ejemplos', 'que has hecho', 'en que has trabajado'],
    t: ['Tengo seis casos de Service Design y Research que hice en Sngular, del más reciente al más antiguo:',
        '1. Una web que deje de reflejar el organigrama (2026)\n2. Un formato, dos contextos: decidir qué IA construir primero (2026)\n3. Cuando el nombre promete otra cosa (2026)\n4. De vender productos a vender una relación (2024–25)\n5. Una app que acompañe a la persona, no solo a la tarea (2025)\n6. Research dentro de un equipo de producto (2022–24)',
        'Pregúntame por cualquiera y te lo resumo.'],
    l: [['Ver los casos', 'casos.html']] },

  { id: 'c-web', k: ['web', 'organigrama', 'menu', 'arquitectura de informacion', 'arquitectura', 'wireframes', 'navegacion', 'tres bloques', 'caso 1', 'primer caso'],
    t: ['En «Una web que deje de reflejar el organigrama» (2026), la web estaba ordenada como la organización, no como piensa quien llega a ella.',
        'Lo que decidí: ante un menú ordenado por departamentos, propuse reorganizar la web en tres bloques que cualquiera entiende, quiénes, qué y cómo. Antes de hablar del menú, diseñé un workshop para que todas las áreas acordaran una misma definición de éxito.',
        'El resultado: la dirección aprobó el nuevo menú, que es la base de su próxima web, y sigo en el proyecto.'],
    l: [['Ver el caso', 'caso-web.html']] },

  { id: 'c-ia', k: ['workshop', 'workshops', 'taller', 'talleres', 'adopcion', 'que ia construir', 'priorizar ia', 'compras', 'equipo comercial', 'proyectos de ia', 'proyectos con ia', 'caso 2', 'segundo caso'],
    t: ['En «Un formato, dos contextos: decidir qué IA construir primero» (2026) diseñé un workshop que empieza por el trabajo real, no por la tecnología.',
        'Lo que decidí: ante equipos que esperaban otra demo, empecé por sus tareas reales y diseñé el cierre para que cada persona eligiera una prioridad.',
        'El resultado: ya se están construyendo soluciones a medida a partir de lo que salió, y el formato se ha aplicado con un segundo equipo y se ha compartido con más clientes.'],
    l: [['Ver el caso', 'caso-ia.html']] },

  { id: 'c-promesa', k: ['conversion', 'convierte', 'promesa', 'el nombre', 'anuncios', 'trafico', 'campanas', 'cro', 'pagina de producto', 'caso 3', 'tercer caso'],
    t: ['En «Cuando el nombre promete otra cosa» (2026), una página con mucho tráfico casi no convertía.',
        'Lo que decidí: en lugar de ir directa a la usabilidad, navegué tres hipótesis, el tráfico, la página y el concepto. Demostré que el problema era de promesa: el nombre hacía esperar una cosa y la página ofrecía otra.',
        'Por eso la primera recomendación fue cambiar los anuncios, fuera de la web, y después la página.'],
    l: [['Ver el caso', 'caso-promesa.html']] },

  { id: 'c-relacion', k: ['relacion', 'segmentacion', 'segmentar', 'propuesta de valor', 'b2b', 'empresas', 'gestor', 'crm', 'onboarding', 'decalogo', 'canales', 'canal', 'backlog', 'caso 4', 'cuarto caso'],
    t: ['En «De vender productos a vender una relación» (2024–25) convertimos una estrategia de negocio en un backlog priorizado, un customer journey con KPIs y principios de experiencia para cada canal.',
        'Lo que decidí: la segmentación por tamaño y tipo de negocio no explicaba cómo se comportaba cada cliente. Propuse segmentar por su relación con el gestor y con lo digital.',
        'El resultado: negocio priorizó qué construir a partir de las oportunidades, como el onboarding digital, la atención remota para empresas y un CRM más sencillo. Y el cliente amplió el proyecto dos veces.'],
    l: [['Ver el caso', 'caso-relacion.html']] },

  { id: 'c-app', k: ['app', 'apps', 'aplicacion', 'movil', 'hoja de ruta', 'roadmap', 'perfiles', 'acompanamiento', 'larga duracion', 'caso 5', 'quinto caso'],
    t: ['En «Una app que acompañe a la persona, no solo a la tarea» (2025) escuché a quienes usan la app, de principio a fin yo sola.',
        'Lo que decidí: propuse perfilar a las personas por su actitud y no por las características de su situación. Salieron cuatro perfiles, y con ellos cada mejora dice a quién sirve.',
        'El resultado: mejoras de diseño listas para aplicar, una hoja de ruta por etapa del journey y tipo de usuario, y una segunda fase para evaluar también su web.'],
    l: [['Ver el caso', 'caso-app.html']] },

  { id: 'c-producto', k: ['e-commerce', 'ecommerce', 'comercio electronico', 'equipo de producto', 'integrada', 'registro', 'formulario', 'jovenes', 'gente joven', 'a/b', 'ab test', 'entrega', 'caso 6', 'sexto caso'],
    t: ['En «Research dentro de un equipo de producto» (2022–24) estuve integrada en el equipo de producto de un e-commerce grande, con cada estudio llevado sola de principio a fin.',
        'Los estudios llegaban como encargos concretos y en varios la respuesta cambió la pregunta de partida. Por ejemplo, propuse no pedir el registro durante la compra y ofrecerlo después con ventajas claras.',
        'Para captar gente joven mostré que el problema no era de canal sino de marca.'],
    l: [['Ver el caso', 'caso-producto.html']] },

  { id: 'decisiones', k: ['decisiones', 'decides', 'impacto', 'resultados', 'logros', 'que cambio', 'influencia', 'influir', 'estrategico', 'exito'],
    t: ['En mis casos cuento qué vi, qué propuse y qué cambió. Algunos ejemplos:',
        'Un nuevo menú aprobado por la dirección, prioridades de IA que ya se están construyendo, un research que se convirtió en la hoja de ruta del negocio y una app con una hoja de ruta por etapa y tipo de usuario.',
        'En 2025 y 2026, todos mis clientes han vuelto a contar conmigo para nuevas fases y proyectos.'],
    l: [['Ver los casos', 'casos.html']] },

  { id: 'ia', k: ['ia', 'inteligencia artificial', 'ai', 'chatgpt', 'claude', 'llm', 'automatiz', 'prompt'],
    t: ['La IA es mi herramienta de trabajo, no un extra. Diseño con IA de principio a fin: investigo, sintetizo, facilito y construyo.',
        'La IA acelera. Yo decido. Qué preguntar, qué priorizar y qué se queda fuera se decide con criterio humano, y nada sale sin revisión.',
        'Esta web y mis workshops de adopción de IA están hechos 100% con IA, y los arquetipos y customer journeys los construyo con IA desde el research.'],
    l: [['Ver cómo trabajo con IA', 'ia.html']] },

  { id: 'estaweb', k: ['esta web', 'tu web', 'quien hizo la web', 'como hiciste', 'este chat', 'eres un bot', 'eres real', 'eres una ia', 'robot'],
    t: ['Esta web está diseñada y construida con IA, dirigida y corregida por mí paso a paso.',
        'Este chat responde de forma automática con lo que cuento en la web. Si algo no lo tiene, te propone escribirme y te contesto yo.'],
    l: [['Detalles de esta web', 'ia.html']] },

  { id: 'docencia', k: ['docente', 'docencia', 'profesora', 'clases', 'ensenas', 'mentora', 'mentoria', 'alumnos', 'alumnado', 'uxer', 'escuela', 'valoracion', '9 58', 'formacion que das'],
    t: ['Soy docente desde 2023, mentora de Design y User Research en Uxer School.',
        'Mi alumnado me ha valorado con un 9,58 en las clases de research.'],
    l: [['Más sobre mí', 'sobre-mi.html']] },

  { id: 'estudios', k: ['estudios', 'estudiaste', 'carrera', 'universidad', 'formacion', 'titulacion', 'ciencias politicas', 'grado'],
    t: ['Estudié Ciencias Políticas. De ahí viene mi forma de pensar en sistemas.'],
    l: [['Más sobre mí', 'sobre-mi.html']] },

  { id: 'sngular', k: ['sngular', 'donde trabajas', 'en que empresa', 'empresa', 'trabajo actual', 'consultora'],
    t: ['Trabajo en Sngular. Los casos de esta web son proyectos que hice allí, y el trabajo y sus entregables son propiedad de Sngular.'],
    l: [['Mi LinkedIn', 'https://www.linkedin.com/in/gema-d%C3%ADez-gonz%C3%A1lez-74157943/'], ['Web de Sngular', 'https://www.sngular.com/']] },

  { id: 'clientes', k: ['cliente', 'clientes', 'marca', 'marcas', 'para quien', 'nombre del cliente', 'confidencial'],
    t: ['Los casos los cuento sin marcas, sectores ni datos de los clientes, por confidencialidad.',
        'Lo que sí puedo contarte es qué vi, qué propuse y qué cambió en cada uno.'],
    l: [['Ver los casos', 'casos.html']] },

  { id: 'linkedin', k: ['linkedin', 'redes', 'red social'],
    t: ['Me encuentras en LinkedIn, ahí está mi recorrido.'],
    l: [['Mi LinkedIn', 'https://www.linkedin.com/in/gema-d%C3%ADez-gonz%C3%A1lez-74157943/']] },

  { id: 'cv', k: ['cv', 'curriculum', 'curriculo', 'resume'],
    t: ['El CV en PDF estará en la web próximamente. Mientras, puedes ver mi recorrido en LinkedIn o pedírmelo por email.'],
    l: [['Mi LinkedIn', 'https://www.linkedin.com/in/gema-d%C3%ADez-gonz%C3%A1lez-74157943/']], email: true },

  { id: 'contacto', k: ['contacto', 'contactar', 'email', 'correo', 'mail', 'escribirte', 'hablar contigo', 'llamada', 'reunion', 'quedar', 'telefono'],
    t: ['Lo más directo es un email. Escríbeme con el reto que tienes entre manos y te respondo con una primera idea de por dónde empezaría.'],
    email: true },

  { id: 'contratar', k: ['contratar', 'contratarte', 'trabajar contigo', 'colaborar', 'freelance', 'disponible', 'disponibilidad', 'empleo', 'oferta', 'vacante', 'busco', 'necesito ayuda', 'mi proyecto', 'tengo un proyecto', 'tengo un reto', 'presupuesto', 'precio', 'tarifa', 'cuanto cobras', 'salario', 'sueldo', 'cuando puedes empezar'],
    t: ['Eso prefiero hablarlo contigo directamente. Si tu servicio tiene muchas piezas y no sabes por dónde empezar, empiezo yo.',
        'Escríbeme y te contesto por email.'],
    email: true },

  { id: 'ubicacion', k: ['donde vives', 'ciudad', 'madrid', 'ubicacion', 'remoto', 'presencial', 'hibrido'],
    t: ['Estoy en Madrid. Si quieres saber algo sobre modalidad de trabajo o desplazamientos, mejor pregúntamelo por email.'],
    email: true },

  { id: 'personal', k: ['hobbies', 'aficiones', 'fuera del trabajo', 'tiempo libre', 'gustos', 'personal', 'que te gusta', 'te gusta hacer', 'planes', 'exposiciones', 'charlas'],
    t: ['Fuera del trabajo: cine, música electrónica, libros que enganchan y la luz en los rincones.',
        'Me gusta estar fuera de casa, ir a exposiciones, escuchar música y las buenas charlas. Y hablar de gatos, claro.'],
    l: [['Más sobre mí', 'sobre-mi.html']] },

  { id: 'gatos', k: ['gatos', 'gato', 'gata', 'mascota', 'mascotas', 'oliver', 'benita', 'animales'],
    t: ['¡Me encantan! Hablar de gatos es de mis temas favoritos, y en mi web salen Oliver y Benita. 🐱'],
    l: [['Verlos en Sobre mí', 'sobre-mi.html']] },

  { id: 'musica', k: ['musica', 'electronica', 'conciertos', 'festival', 'festivales', 'montana', 'montanas'],
    t: ['Música electrónica, sobre todo. Y si es música electrónica más montañas, I’m in.'],
    l: [['Más sobre mí', 'sobre-mi.html']] },

  { id: 'cine', k: ['cine', 'peliculas', 'pelicula', 'series', 'libros', 'libro', 'leer', 'lectura'],
    t: ['Me gusta el cine y los libros que enganchan. Eso sí, tiburones ni en foto.'],
    l: [['Más sobre mí', 'sobre-mi.html']] },

  { id: 'tiburones', k: ['tiburon', 'tiburones', 'miedo', 'miedos'],
    t: ['Tiburones, ni en foto. Es uno de mis datos poco útiles.'],
    l: [['Más datos poco útiles', 'sobre-mi.html']] },

  { id: 'comida', k: ['comida', 'comer', 'desayuno', 'yogur', 'vino', 'bebida', 'cocina'],
    t: ['Pan con yogur. Juntos, sí. Y vino naranja, por favor.'],
    l: [['Más datos poco útiles', 'sobre-mi.html']] },

  { id: 'origen', k: ['de donde eres', 'origen', 'familia', 'extremena', 'asturiana', 'asturias', 'extremadura', 'naturaleza', 'paraisos'],
    t: ['Madre extremeña, padre asturiano. Así que sé de paraísos naturales.'],
    l: [['Más sobre mí', 'sobre-mi.html']] },

  { id: 'manias', k: ['datos curiosos', 'curiosidades', 'manias', 'secador', 'sorprendeme', 'algo curioso', 'dato curioso'],
    t: ['Algunos datos poco útiles: soy adicta al chorro de calor del secador, siempre camino por la izquierda y tiburones, ni en foto.'],
    l: [['Más datos poco útiles', 'sobre-mi.html']] }
];

/* Lo que dice el chat cuando no encuentra respuesta */
window.CHAT_NO_SE = ['Eso no lo tengo en la web, y prefiero no inventármelo.', 'Mándame un email y te respondo yo directamente.'];

/* Cuando preguntan algo personal que no está en la web (color favorito, edad…) */
window.CHAT_NO_SE_PERSONAL = ['¡Buena pregunta! Eso no lo cuento en la web.', 'Pregúntamelo por email, que me encantan las buenas charlas.'];
window.CHAT_PERSONAL = ['favorit', 'te gusta', 'te gustan', 'prefieres', 'tu color', 'cuantos anos tienes', 'edad', 'pareja', 'hijos', 'signo', 'vacaciones', 'viaje', 'deporte', 'cumple'];

/* Preguntas sugeridas. Las cuatro primeras salen al abrir el chat. Después de cada respuesta
   salen tres que aún no se hayan preguntado, para poder seguir preguntando. */
window.CHAT_SUGERENCIAS = [
  ['¿Cómo trabajas?', 'como'],
  ['Tus casos', 'casos'],
  ['¿Cómo usas la IA?', 'ia'],
  ['¿Qué decisiones has tomado?', 'decisiones'],
  ['¿Quién eres?', 'quien'],
  ['¿Qué experiencia tienes?', 'experiencia'],
  ['¿Cómo investigas?', 'research'],
  ['¿Das clases?', 'docencia'],
  ['¿Cómo te contacto?', 'contacto']
];
