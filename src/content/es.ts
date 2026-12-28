import type { Content } from "./en";

export const es: Content = {
  skipLink: "Saltar al contenido",
  homeLabel: "Ir al inicio",
  mainNav: "Navegación principal",
  openMenu: "Abrir menú",
  closeMenu: "Cerrar",
  menuTitle: "Menú",
  switchLanguage: "View this page in English",
  newTab: "(se abre en otra pestaña)",
  nav: {
    home: "Inicio",
    resume: "Perfil",
    work: "Proyectos",
    services: "Servicios",
    contact: "Contacto",
    hire: "Contrátame",
  },
  cvFile: "/Jonathan_Olivos_CV_ES.pdf",
  meta: {
    "/": {
      title: "Jonathan Olivos | Desarrollador backend y administrador de redes",
      description:
        "Desarrollador backend en Colombia, disponible para trabajo remoto. Creé Mi Red Control, la plataforma con la que un ISP de 300 clientes monitorea, factura y atiende el soporte.",
    },
    "/resume": {
      title: "Perfil | Jonathan Olivos",
      description:
        "Experiencia, educación y habilidades de Jonathan Olivos: TypeScript, Node.js, PostgreSQL y cinco años operando la red de un proveedor de internet.",
    },
    "/work": {
      title: "Proyectos | Jonathan Olivos",
      description:
        "Proyectos de Jonathan Olivos, entre ellos Mi Red Control, la plataforma con la que opera un proveedor de internet de 300 clientes.",
    },
    "/work/mi-red-control": {
      title: "Caso de estudio: Mi Red Control | Jonathan Olivos",
      description:
        "Cómo reduje la detección de caídas de 30–60 minutos a cerca de 1 minuto en un ISP de 300 clientes: problema, decisiones técnicas y resultados.",
    },
    "/services": {
      title: "Servicios | Jonathan Olivos",
      description:
        "Desarrollo backend, APIs, bases de datos PostgreSQL, entregas automatizadas, administración de redes y soporte técnico bilingüe.",
    },
    "/contact": {
      title: "Contacto | Jonathan Olivos",
      description:
        "Contacta a Jonathan Olivos para cargos remotos de backend, redes o soporte técnico bilingüe.",
    },
  },
  home: {
    role: "Desarrollador backend · Administrador de redes",
    hello: "Hola, soy",
    pitchStart: "Creé la plataforma con la que opera un proveedor de internet de 300 clientes. Redujo la detección de caídas de 30–60 minutos a ",
    pitchStrong: "cerca de 1 minuto",
    pitchEnd: ".",
    facts: "Remoto desde Colombia · Español nativo · Inglés B2+",
    caseStudy: "Ver Mi Red Control",
    cv: "Descargar CV",
    contact: "Contáctame",
    photoAlt: "Retrato de Jonathan Olivos",
    statsTitle: "Resultados en cifras",
  },
  stats: [
    { value: "300", label: "clientes en la red" },
    { value: "~1 min", label: "para detectar una caída" },
    { value: "350+", label: "facturas al mes" },
    { value: "1.200+", label: "reglas de negocio en la plataforma" },
  ],
  resume: {
    title: "Perfil",
    tabs: {
      experience: "Experiencia",
      education: "Educación",
      skills: "Habilidades",
      about: "Sobre mí",
    },
    experience: {
      title: "Mi experiencia",
      description:
        "Opero la red de un proveedor de internet desde 2020. En 2025 empecé a crear el software con el que se administra.",
      items: [
        {
          position: "Creador y desarrollador de Mi Red Control",
          company: "Insetel (proveedor de internet)",
          duration: "2025 – Actualidad",
          points: [
            "Reduje la detección de caídas de 30–60 minutos a cerca de 1 minuto.",
            "Reuní monitoreo, clientes, facturas, cotizaciones y tickets en una plataforma que genera más de 350 facturas al mes.",
            "Cubrí con pruebas automáticas el 77 % de más de 1.200 reglas de negocio.",
          ],
        },
        {
          position: "Administrador de red",
          company: "Insetel (proveedor de internet)",
          duration: "2020 – Actualidad",
          points: [
            "Opero la red de 300 clientes con equipos MikroTik, Ubiquiti y Mimosa.",
            "Mantengo el servicio sobre 3 proveedores con failover automático.",
          ],
        },
        {
          position: "Asesor bilingüe de ventas",
          company: "Teleperformance",
          duration: "2023",
          points: ["Ventas en inglés y español."],
        },
        {
          position: "Gestor de inventario de infraestructura",
          company: "Universidad Cooperativa",
          duration: "2019 – 2020",
          points: [],
        },
      ],
    },
    education: {
      title: "Mi educación",
      description:
        "Estudio Ingeniería de Software y sigo aprendiendo con cursos técnicos.",
      items: [
        {
          degree: "Ingeniería de Software (en curso)",
          institution: "Universidad Compensar",
          duration: "2024 – Actualidad",
        },
        {
          degree: "Cursos de desarrollo web",
          institution: "Platzi",
          duration: "2019 – Actualidad",
        },
        {
          degree: "Estudios de Ingeniería de Sistemas",
          institution: "Universidad de los Llanos",
          duration: "2021 – 2023",
        },
        {
          degree: "Curso de inglés avanzado",
          institution: "Jamestown",
          duration: "2019 – 2020",
        },
        {
          degree: "Técnico en mantenimiento de hardware",
          institution: "SYSPRO",
          duration: "2019 – 2020",
        },
        {
          degree: "Técnico en sistemas",
          institution: "SENA",
          duration: "2017 – 2018",
        },
      ],
    },
    skills: {
      title: "Mis habilidades",
      description:
        "Las herramientas con las que desarrollo Mi Red Control y opero la red de Insetel.",
      software: "Software",
      network: "Redes",
      architecture: "DDD y Clean Architecture",
      failover: "Failover entre proveedores",
    },
    about: {
      title: "Sobre mí",
      description:
        "Soy desarrollador backend y también opero una red real. Sé lo que pasa cuando se cae una torre, porque soy de los que tienen que arreglarla. Por eso creé Mi Red Control, y así trabajo el software: parto del problema y lo mantengo lo bastante simple para que sea fácil de mantener.",
      info: [
        { name: "Nombre", value: "Jonathan Olivos" },
        { name: "Ubicación", value: "Villavicencio, Colombia" },
        { name: "Trabajo", value: "Remoto" },
        { name: "Idiomas", value: "Español (nativo), inglés (B2+)" },
        { name: "Correo", value: "jonathanolivosdev@gmail.com" },
      ],
    },
  },
  work: {
    title: "Mis proyectos",
    readCase: "Leer el caso de estudio",
    live: "Visitar sitio",
    code: "Ver código",
    screenshot: "captura de pantalla",
    projects: {
      miRedControl: {
        category: "Backend · Full stack · Insetel lo usa a diario",
        description:
          "La plataforma con la que un proveedor de internet monitorea su red y administra clientes, facturas, cotizaciones y tickets de soporte.",
      },
      roadTrip: {
        category: "Frontend",
        description:
          "Planificador de viajes en moto con mapa interactivo: rutas de varios días, tiempos, paradas de gasolina, almuerzo y hotel, peajes y costos.",
      },
      toDo: {
        category: "Frontend",
        description:
          "Gestor para agregar, completar, buscar y eliminar tareas, con contador de progreso y datos guardados en el navegador.",
      },
    },
  },
  caseStudy: {
    back: "Todos los proyectos",
    eyebrow: "Caso de estudio",
    title: "Mi Red Control",
    summary:
      "La plataforma con la que Insetel, un proveedor de internet de 300 clientes, monitorea su red y administra clientes, facturas, cotizaciones y tickets.",
    facts: [
      { name: "Rol", value: "Creador y desarrollador" },
      { name: "Desde", value: "2025" },
      { name: "Lo usa", value: "Insetel" },
    ],
    visit: "Visitar miredcontrol.com",
    imageAlt:
      "Panel de Mi Red Control con datos de prueba: 24 de 25 equipos en línea, una antena caída y dos alertas abiertas",
    imageCaption: "Panel con datos de prueba.",
    problemTitle: "El problema",
    problem: [
      "Insetel solía enterarse de una caída cuando un cliente la reportaba, entre 30 y 60 minutos después de que empezaba. Y ahí todavía faltaba averiguar qué había fallado.",
      "Además, había que manejar los clientes, las facturas, las cotizaciones y el soporte de esos mismos 300 clientes.",
    ],
    solutionTitle: "La solución",
    solution: [
      "Creé una sola plataforma para toda la operación. Revisa los equipos de la red cada minuto y envía por Telegram una alerta que dice qué falló, para que el equipo empiece a repararlo de inmediato.",
      "El mismo sistema administra clientes, facturas, cotizaciones y tickets.",
    ],
    decisionsTitle: "Decisiones técnicas",
    decisions: [
      {
        title: "La API HTTP de Ubiquiti en lugar de SNMP",
        paragraphs: [
          "Al principio planeé leer las antenas Ubiquiti por SNMP, el protocolo estándar de los equipos de red. Las pruebas con equipos reales mostraron que estas antenas entregan muy poco por esa vía.",
          "La señal, la calidad del enlace y la lista de clientes conectados solo están en la API HTTP de la propia antena. Una sola consulta trae más de 50 datos, mientras que SNMP necesitaba varias para traer menos.",
          "A cambio, ese código depende de un solo fabricante. Lo dejé en un módulo separado, así que los radios Mimosa se siguen leyendo por SNMP.",
        ],
      },
      {
        title: "Una alerta en lugar de 41",
        paragraphs: [
          "Cuando una antena con 40 clientes se quedaba sin energía, el sistema enviaba 41 mensajes: uno por la antena y uno por cada cliente. El mensaje importante se perdía entre los demás.",
          "Ahora el sistema sabe qué equipo depende de cuál. Antes de enviar una alerta, sigue esa cadena hasta el equipo caído más alto. Envía un solo mensaje sobre ese equipo e indica quiénes están afectados.",
          "Si no puede leer la cadena, envía la alerta de todas formas. Un mensaje de más cuesta menos que una caída que nadie vio.",
        ],
      },
      {
        title: "Reglas de negocio escritas y probadas",
        paragraphs: [
          "La facturación, los tickets y el monitoreo siguen más de 1.200 reglas de negocio. Cada una tiene su propio código y las pruebas automáticas lo citan, así que puedo medir cuáles están cubiertas. Hoy son el 77 %.",
          "Con DDD y Clean Architecture, esas reglas están separadas de la base de datos y del framework web. Así puedo cambiar una parte sin dañar la otra.",
        ],
      },
    ],
    alertBefore: "Antes",
    alertAfter: "Ahora",
    alertBeforeText: "mensajes cuando se caía una antena",
    alertAfterText: "mensaje que dice la causa y quiénes están afectados",
    resultsTitle: "Resultados",
    results: [
      { value: "~1 min", label: "para detectar una caída, antes 30–60 minutos" },
      {
        value: "3 → 1",
        label:
          "reportes de clientes al día: de unos 3 a 1 o menos (estimado del equipo)",
      },
      { value: "350+", label: "facturas al mes" },
      {
        value: "77 %",
        label: "de más de 1.200 reglas de negocio con pruebas automáticas",
      },
    ],
    stackTitle: "Tecnologías",
    privateNote:
      "El código es privado. Con gusto explico la arquitectura en una entrevista.",
    contact: "Contáctame",
  },
  services: {
    title: "Servicios",
    ask: "Preguntar por",
    items: [
      {
        id: "backend",
        title: "Desarrollo backend",
        description:
          "Aplicaciones de servidor con Node.js, TypeScript y Express, organizadas con DDD y Clean Architecture para que sean fáciles de cambiar.",
      },
      {
        id: "apis",
        title: "APIs e integraciones",
        description:
          "APIs REST para tu producto y conexiones con otros sistemas, como alertas por Telegram o la API de un fabricante de equipos.",
      },
      {
        id: "databases",
        title: "Diseño de bases de datos",
        description:
          "Bases de datos PostgreSQL con Prisma: modelos claros, migraciones seguras y reglas que mantienen los datos correctos.",
      },
      {
        id: "webapps",
        title: "Herramientas web internas",
        description:
          "Paneles, facturación, cotizaciones y tickets con Next.js, pensados para la forma en que ya trabaja tu equipo.",
      },
      {
        id: "testing",
        title: "Pruebas y entregas",
        description:
          "Pruebas automáticas con Jest, contenedores Docker y GitHub Actions, para revisar cada versión antes de publicarla.",
      },
      {
        id: "networks",
        title: "Redes y soporte bilingüe",
        description:
          "Administración de MikroTik, Ubiquiti y Mimosa, failover entre proveedores y soporte técnico en español o inglés.",
      },
    ],
  },
  contact: {
    title: "Hablemos",
    intro:
      "¿Buscas a alguien para un cargo remoto de backend, redes o soporte bilingüe? Escríbeme y te respondo.",
    success: "¡Gracias! Tu mensaje fue enviado.",
    error:
      "No se pudo enviar tu mensaje. Inténtalo de nuevo o escríbeme directamente al correo.",
    firstName: "Nombre",
    lastName: "Apellido (opcional)",
    email: "Correo electrónico",
    phone: "Teléfono (opcional)",
    topic: "¿De qué se trata?",
    job: "Oferta de trabajo",
    other: "Otro tema",
    message: "Tu mensaje",
    send: "Enviar mensaje",
    sending: "Enviando...",
    infoEmail: "Correo",
    infoLinkedIn: "LinkedIn",
    infoLocation: "Ubicación",
    location: "Villavicencio, Colombia · Remoto",
  },
};
