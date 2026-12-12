/**
 * Contenido académico estructurado y referencias APA 7.ª edición
 * Actividad 7 — Divulgación y publicación científica
 * Competencias investigativas (Pregrados) · Unidad de Aprendizaje III
 * Autor: Daniel García Medina · Programa: Ingeniería en Ciencias de Datos
 * Docente: Gloria Rubio · Corporación Universitaria Iberoamericana (IBERO)
 */

export const METADATA = {
  title: "Divulgación y publicación científica",
  subtitle: "Del rigor investigativo a la apropiación social y al ecosistema de Ciencia de Datos",
  course: "Competencias investigativas (Pregrados)",
  unit: "Unidad de Aprendizaje III",
  activity: "Actividad 7 — Divulgación y publicación científica",
  institution: "Corporación Universitaria Iberoamericana (IBERO)",
  program: "Ingeniería en Ciencias de Datos",
  author: "Daniel García Medina",
  teacher: "Gloria Rubio",
  modality: "Trabajo individual",
  date: "12 de diciembre de 2026",
  isoDate: "2026-12-12",
  repoUrl: "https://github.com/danielgarciamedina/folleto-divulgacion-publicacion-cientifica",
  liveUrl: "https://danielgarciamedina.github.io/folleto-divulgacion-publicacion-cientifica/"
};

export const PANELS = [
  {
    id: "cara-1",
    number: 1,
    shortTitle: "Portada",
    side: "exterior",
    panelIndex: 3, // Exterior derecha (portada cuando el folleto está plegado)
    eyebrow: "FOLLETO INFORMATIVO · UNIDAD III",
    title: "Divulgación y publicación científica",
    accent: "#123c38",
    accentSoft: "#e4efec",
    summary: "Portada editorial, propósito del folleto, datos institucionales y mapa de recorrido por las ocho caras.",
    highlights: [
      "Respuestas fundamentadas en las tres lecturas obligatorias y siete fuentes complementarias verificadas.",
      "Enfoque aplicado a la Ingeniería en Ciencias de Datos y al catálogo real de la Biblioteca IBERO.",
      "Anexo completo de referencias bajo normas APA 7.ª edición."
    ],
    routeMap: [
      { n: "02", label: "¿Qué es la divulgación científica?" },
      { n: "03", label: "Claves para divulgar con rigor" },
      { n: "04", label: "Divulgación y ética investigativa" },
      { n: "05", label: "Proceso de publicación científica" },
      { n: "06", label: "Portales y revistas en Ciencia de Datos" },
      { n: "07", label: "Bases de datos de Biblioteca IBERO" },
      { n: "08", label: "Anexo: Referencias (APA 7.ª ed.)" }
    ]
  },
  {
    id: "cara-2",
    number: 2,
    shortTitle: "Divulgación",
    side: "interior",
    panelIndex: 0,
    eyebrow: "01 / CONCEPTO FUNDAMENTAL",
    title: "¿En qué consiste la divulgación científica?",
    accent: "#123c38",
    accentSoft: "#e4efec",
    lead: "La divulgación científica es el proceso de comunicación pública que traduce, contextualiza y hace comprensibles las teorías, los métodos y los hallazgos de la ciencia para audiencias no especializadas, sin perder fidelidad conceptual.",
    paragraphs: [
      "Lejos de ser un simple ejercicio de entretenimiento, la ciencia constituye un producto eminentemente social que se construye con recursos y esfuerzos colectivos; por ello, el conocimiento generado debe retornar a la ciudadanía de manera accesible (Martínez Morales, 2008). En este marco, Olmedo Estrada (2011) plantea que la divulgación opera principalmente en el ámbito del aprendizaje informal y tiende puentes decisivos con la educación formal para impulsar la alfabetización científica del siglo XXI.",
      "Desde la historia conceptual de la comunicación pública de la ciencia, Alcíbar (2015) advierte que la divulgación ha evolucionado más allá del «modelo de déficit» —que concebía al público como un receptor pasivo carente de saberes— hacia enfoques dialógicos y participativos. En Colombia, esta visión se articula con la Política Pública de Apropiación Social del Conocimiento, que promueve el intercambio de saberes, la democratización científica y la participación ciudadana en decisiones tecnocientíficas (Ministerio de Ciencia, Tecnología e Innovación [Minciencias], 2021)."
    ],
    comparison: {
      title: "Difusión frente a divulgación científica",
      left: {
        label: "Difusión científica",
        points: [
          "Dirigida a pares académicos, especialistas y gremios técnicos.",
          "Usa jerga disciplinar y formatos como artículos indexados o congresos.",
          "Busca validación metodológica y aprovechamiento técnico directo (Martínez Morales, 2008)."
        ]
      },
      right: {
        label: "Divulgación científica",
        points: [
          "Dirigida a un público amplio, diverso y no especializado.",
          "Traduce conceptos con lenguaje claro, contexto y recursos visuales.",
          "Fortalece la cultura científica, el pensamiento crítico y la ciudadanía informada (Olmedo Estrada, 2011)."
        ]
      }
    },
    spectrum: [
      { step: "1", name: "Investigación", desc: "Producción rigurosa de evidencia" },
      { step: "2", name: "Difusión", desc: "Comunicación validada entre pares" },
      { step: "3", name: "Divulgación", desc: "Traducción accesible a la sociedad" },
      { step: "4", name: "Apropiación", desc: "Uso crítico y democrático del saber" }
    ]
  },
  {
    id: "cara-3",
    number: 3,
    shortTitle: "Cómo divulgar",
    side: "interior",
    panelIndex: 1,
    eyebrow: "02 / BUENAS PRÁCTICAS",
    title: "¿Qué aspectos se deben tener en cuenta al divulgar?",
    accent: "#b85d2b",
    accentSoft: "#f7ebe3",
    lead: "Divulgar ciencia con calidad exige equilibrar la precisión epistemológica con la claridad narrativa, reconociendo las necesidades e intereses del público destinatario.",
    paragraphs: [
      "Para Olmedo Estrada (2011), una divulgación eficaz supera los prejuicios académicos que la tildan de superficial y articula rigor con estrategias atractivas propias del aprendizaje informal. Al mismo tiempo, Martínez Morales (2008) recuerda que quien divulga debe explicar no solo los resultados, sino también los métodos, los límites y las implicaciones sociales de la ciencia y la tecnología.",
      "Complementariamente, Alcíbar (2015) subraya la necesidad de adaptar el registro comunicativo al contexto cultural del receptor, mientras que la Organización de las Naciones Unidas para la Educación, la Ciencia y la Cultura (UNESCO, 2021) destaca la apertura, el multilingüismo y el acceso equitativo como pilares para acercar la ciencia a toda la sociedad."
    ],
    pillars: [
      {
        code: "01",
        title: "Fidelidad conceptual",
        desc: "Simplificar el vocabulario sin distorsionar los datos, el alcance ni el margen de incertidumbre."
      },
      {
        code: "02",
        title: "Conocimiento de la audiencia",
        desc: "Ajustar profundidad, ejemplos y formato según edad, contexto sociocultural y nivel previo (Alcíbar, 2015)."
      },
      {
        code: "03",
        title: "Narrativa y recursos visuales",
        desc: "Emplear metáforas precisas, infografías, historias y preguntas detonantes que despierten curiosidad (Olmedo Estrada, 2011)."
      },
      {
        code: "04",
        title: "Visibilidad del proceso",
        desc: "Mostrar cómo se investiga, qué evidencia sustenta una afirmación y por qué el conocimiento científico es revisable."
      },
      {
        code: "05",
        title: "Contextualización social",
        desc: "Conectar el hallazgo con decisiones cotidianas en salud, ambiente, tecnología y democracia (Martínez Morales, 2008)."
      },
      {
        code: "06",
        title: "Diálogo y acceso abierto",
        desc: "Promover la escucha activa, combatir la desinformación y facilitar materiales comprensibles y abiertos (UNESCO, 2021)."
      }
    ],
    appliedCase: {
      label: "Aplicación en Ingeniería en Ciencias de Datos",
      text: "Al divulgar un modelo de aprendizaje automático, el investigador debe explicar qué significan sus métricas (precisión, falsos positivos), qué sesgos puede contener el conjunto de datos y por qué una correlación estadística no equivale a causalidad."
    }
  },
  {
    id: "cara-4",
    number: 4,
    shortTitle: "Ética",
    side: "interior",
    panelIndex: 2,
    eyebrow: "03 / INTEGRIDAD Y SOCIEDAD",
    title: "Relación entre divulgación científica y ética en investigación",
    accent: "#6e2c44",
    accentSoft: "#f4e6eb",
    lead: "La ética en investigación no concluye al recolectar datos ni al aprobar un manuscrito: se extiende hasta la forma en que el conocimiento se comunica y se comparte con la sociedad.",
    paragraphs: [
      "Martínez Morales (2008) sostiene que el investigador asume un compromiso ético y social ineludible al divulgar, pues la ciencia no ocurre en aislamiento sino en diálogo con la comunidad que la financia y experimenta sus efectos. Ocultar el conocimiento en entornos cerrados o desentenderse de su comprensión pública debilita el vínculo democrático entre ciencia y ciudadanía (Minciencias, 2021).",
      "Por su parte, Espinoza (2019) advierte que la integridad científica exige honestidad intelectual, declaración transparente de conflictos de intereses, respeto a la autoría, protección de los participantes y rechazo frontal a la fabricación, falsificación o manipulación de resultados. Cuando esos principios se vulneran en la investigación o se exageran en la divulgación —mediante titulares sensacionalistas o promesas no respaldadas—, se erosiona la confianza pública en la ciencia (Espinoza, 2019; UNESCO, 2021)."
    ],
    ethicsTriangle: [
      {
        vertex: "Veracidad y rigor",
        desc: "Comunicar hallazgos respaldados por evidencia verificable, declarando límites metodológicos e incertidumbre (Espinoza, 2019)."
      },
      {
        vertex: "Transparencia",
        desc: "Explicitar fuentes de financiación, conflictos de intereses, origen de los datos y autorías reales (Espinoza, 2019; UNESCO, 2021)."
      },
      {
        vertex: "Responsabilidad social",
        desc: "Devolver el saber a la ciudadanía para fortalecer decisiones informadas y evitar daños o desinformación (Martínez Morales, 2008)."
      }
    ],
    redFlags: [
      "Sensacionalismo: presentar correlaciones preliminares como certezas definitivas.",
      "Opacidad de intereses: omitir patrocinios comerciales o institucionales que puedan sesgar la interpretación.",
      "Uso indebido de datos: exponer información personal sin consentimiento informado ni anonimización.",
      "Exclusión comunicativa: renunciar a explicar impactos de algoritmos o tecnologías que afectan derechos ciudadanos."
    ]
  },
  {
    id: "cara-5",
    number: 5,
    shortTitle: "Publicación",
    side: "interior",
    panelIndex: 3,
    eyebrow: "04 / RIGOR EDITORIAL",
    title: "Aspectos relevantes al realizar una publicación científica",
    accent: "#123c38",
    accentSoft: "#e4efec",
    lead: "La publicación científica culmina el ciclo investigativo y somete los hallazgos al escrutinio crítico de la comunidad académica mediante estándares editoriales, metodológicos y éticos estrictos.",
    paragraphs: [
      "Espinoza (2019) explica que la presión por publicar ha favorecido malas prácticas y la proliferación de editoriales depredadoras que cobran sin ofrecer una revisión rigurosa. Frente a ello, publicar con calidad demanda verificar la indexación y políticas editoriales de la revista, cumplir criterios estrictos de autoría —evitando la autoría honoraria y la autoría fantasma—, prevenir el plagio y el autoplagio, declarar conflictos de intereses y contar con el aval de un Comité de Ética cuando participen seres humanos o datos sensibles.",
      "Desde la perspectiva normativa, el manual de la American Psychological Association (APA, 2020) establece estándares de estructura lógica (habitualmente IMRyD: Introducción, Método, Resultados y Discusión), redacción precisa y citación verificable. En Ingeniería en Ciencias de Datos, este rigor se complementa con los principios FAIR —datos Localizables, Accesibles, Interoperables y Reutilizables— y la publicación transparente de código y metadatos para asegurar reproducibilidad (UNESCO, 2021; Wilkinson et al., 2016)."
    ],
    workflow: [
      {
        step: "01",
        title: "Aval ético y diseño",
        desc: "Aprobación del Comité de Ética, consentimiento informado y gestión responsable de datos (Espinoza, 2019)."
      },
      {
        step: "02",
        title: "Manuscrito IMRyD y FAIR",
        desc: "Estructura clara, normas APA 7, código reproducible y conjuntos de datos documentados (APA, 2020; Wilkinson et al., 2016)."
      },
      {
        step: "03",
        title: "Autoría y originalidad",
        desc: "Crédito solo por contribución intelectual sustancial y verificación previa contra plagio o autoplagio (Espinoza, 2019)."
      },
      {
        step: "04",
        title: "Selección de revista",
        desc: "Confirmar alcance temático, indexación (Scopus, WoS, DOAJ, Publindex) y descartar revistas depredadoras."
      },
      {
        step: "05",
        title: "Revisión por pares",
        desc: "Evaluación externa confidencial e imparcial (doble ciego o abierta) y respuesta argumentada a dictámenes."
      },
      {
        step: "06",
        title: "Publicación y DOI",
        desc: "Declaración de conflictos de intereses, licencia abierta cuando aplique y asignación de identificador persistente DOI."
      }
    ],
    predatoryAlert: {
      title: "Alerta contra revistas depredadoras (Espinoza, 2019)",
      text: "Desconfíe de revistas que prometen aceptación garantizada en pocos días, envían invitaciones masivas fuera de su disciplina, ocultan tarifas APC o carecen de comité editorial verificable e indexación real."
    }
  },
  {
    id: "cara-6",
    number: 6,
    shortTitle: "Portales y revistas",
    side: "exterior",
    panelIndex: 0,
    eyebrow: "05 / CAMPO PROFESIONAL · CIENCIA DE DATOS",
    title: "Portales científicos y revistas reconocidas para publicar",
    accent: "#25537a",
    accentSoft: "#e4eef6",
    lead: "La consulta articulada entre la Biblioteca IBERO y los portales internacionales de computación y ciencia de datos permite localizar literatura validada y elegir revistas confiables para publicar.",
    paragraphs: [
      "A través del portal de la Biblioteca IBERO, la comunidad universitaria accede al Descubridor EBSCO, al Catálogo bibliográfico, al Repositorio Institucional, al portal de revistas institucionales, a SIBILA y a los servicios de apoyo a la investigación que orientan en citación APA, gestores bibliográficos como EndNote y análisis bibliométrico (Corporación Universitaria Iberoamericana [IBERO], s. f.-a).",
      "En el campo de la Ingeniería en Ciencias de Datos, estos servicios institucionales se articulan con portales globales de referencia en computación, preprints, repositorios de datos abiertos FAIR y revistas arbitradas clasificadas en Scopus, Web of Science y Publindex (Wilkinson et al., 2016)."
    ],
    portals: [
      {
        group: "Ecosistema institucional IBERO",
        items: [
          { name: "Biblioteca IBERO", url: "https://biblioteca.ibero.edu.co/", desc: "Portal central de servicios, guías APA, formación y apoyo investigativo (IBERO, s. f.-a)." },
          { name: "Bases de Datos IBERO", url: "https://basedatos.ibero.edu.co/subjects/databases.php", desc: "Directorio de 94 recursos electrónicos suscritos y de acceso abierto (IBERO, s. f.-b)." },
          { name: "Repositorio Institucional IBERO", url: "https://repositorio.ibero.edu.co/", desc: "Trabajos de grado, producción académica y documentos en acceso abierto." },
          { name: "Catálogo y Descubridor EBSCO", url: "https://catalogo.ibero.edu.co/", desc: "Búsqueda integrada de colecciones físicas, digitales y artículos arbitrados." }
        ]
      },
      {
        group: "Portales científicos globales en Ciencia de Datos",
        items: [
          { name: "IEEE Xplore & ACM Digital Library", url: "https://ieeexplore.ieee.org/", desc: "Referentes mundiales en ingeniería de datos, algoritmos, IA y actas de conferencias." },
          { name: "arXiv (cs.LG · stat.ML · cs.DB)", url: "https://arxiv.org/list/cs.LG/recent", desc: "Repositorio abierto de preprints en aprendizaje automático, estadística y bases de datos." },
          { name: "OpenAlex, DOAJ, SciELO y Redalyc", url: "https://openalex.org/", desc: "Índices y portales abiertos para métricas bibliográficas y revistas iberoamericanas." },
          { name: "ORCID, Zenodo y Publindex", url: "https://orcid.org/", desc: "Identidad persistente de autor, preservación de datasets/código con DOI y clasificación nacional." }
        ]
      }
    ],
    journals: [
      {
        name: "IEEE Transactions on Knowledge and Data Engineering (TKDE)",
        scope: "Internacional · Scopus Q1 / WoS",
        focus: "Ingeniería de datos, bases de datos, minería y aprendizaje automático.",
        url: "https://www.computer.org/csdl/journal/tk"
      },
      {
        name: "Journal of Machine Learning Research (JMLR)",
        scope: "Internacional · Scopus Q1 · Acceso abierto",
        focus: "Teoría, algoritmos y sistemas de aprendizaje automático sin costos al autor.",
        url: "https://www.jmlr.org/"
      },
      {
        name: "Scientific Data (Nature Portfolio)",
        scope: "Internacional · Scopus Q1 · Acceso abierto",
        focus: "Publicación revisada por pares de conjuntos de datos FAIR y descriptores.",
        url: "https://www.nature.com/sdata/"
      },
      {
        name: "Data Mining and Knowledge Discovery (Springer)",
        scope: "Internacional · Scopus Q1 / WoS",
        focus: "Descubrimiento de conocimiento, analítica avanzada y minería a gran escala.",
        url: "https://link.springer.com/journal/10618"
      },
      {
        name: "Revista Facultad de Ingeniería Universidad de Antioquia",
        scope: "Colombia · Scopus / SciELO / Publindex",
        focus: "Ingeniería aplicada, sistemas computacionales y modelado analítico.",
        url: "https://revistas.udea.edu.co/index.php/ingenieria"
      },
      {
        name: "Revista Facultad de Ingeniería (UPTC)",
        scope: "Colombia · Scopus / SciELO / Publindex",
        focus: "Computación, inteligencia artificial, ciencia de datos e industria 4.0.",
        url: "https://revistas.uptc.edu.co/index.php/ingenieria"
      }
    ]
  },
  {
    id: "cara-7",
    number: 7,
    shortTitle: "Bases IBERO",
    side: "exterior",
    panelIndex: 1,
    eyebrow: "06 / CATÁLOGO VERIFICADO · BIBLIOTECA IBERO",
    title: "Bases de datos académicas para Ingeniería en Ciencias de Datos",
    accent: "#25537a",
    accentSoft: "#e4eef6",
    lead: "La consulta directa del directorio de la Biblioteca IBERO (basedatos.ibero.edu.co) registra 94 recursos electrónicos —69 suscritos y 25 de acceso libre—, incluidas seis bases especializadas para la Facultad de Ingeniería y 30 recursos multidisciplinarios.",
    paragraphs: [
      "Los estudiantes de Ingeniería en Ciencias de Datos cuentan en la Biblioteca IBERO con un ecosistema escalonado que combina seis bases especializadas en computación e ingeniería, los dos índices bibliométricos de mayor prestigio global (Scopus y Web of Science), 30 colecciones multidisciplinarias y 25 recursos de acceso libre (IBERO, s. f.-b).",
      "Además, la sección de Servicios de Apoyo a la Investigación de la Biblioteca IBERO integra el gestor bibliográfico EndNote, reportes bibliométricos, directorio de investigadores, obtención de documentos y capacitaciones en normas APA y búsqueda avanzada (IBERO, s. f.-a)."
    ],
    stats: {
      total: 94,
      breakdown: [
        { label: "Ingeniería (especializadas suscritas)", count: 6, color: "#123c38" },
        { label: "Índices bibliométricos (Scopus y WoS)", count: 2, color: "#b85d2b" },
        { label: "Otras bases y libros suscritos", count: 61, color: "#25537a" },
        { label: "Recursos de acceso libre en IBERO", count: 25, color: "#6e2c44" }
      ]
    },
    databases: [
      {
        name: "IEEE Computer Society Digital Library",
        category: "Ingeniería",
        access: "Suscripción IBERO",
        desc: "Revistas arbitradas y conferencias internacionales en informática, sistemas, IA y tecnologías de la información."
      },
      {
        name: "Computer Science Database (ProQuest)",
        category: "Ingeniería",
        access: "Suscripción IBERO",
        desc: "Texto completo y resúmenes en informática, sistemas de información, seguridad y procesamiento de datos."
      },
      {
        name: "Computer Science (Gale)",
        category: "Ingeniería",
        access: "Suscripción IBERO",
        desc: "Más de 690 revistas académicas y publicaciones periódicas líderes en computación, telecomunicaciones y electrónica."
      },
      {
        name: "Engineering Source (EBSCOhost)",
        category: "Ingeniería",
        access: "Suscripción IBERO",
        desc: "Base principal de ingeniería con cientos de revistas arbitradas en texto completo, libros y actas de conferencias."
      },
      {
        name: "Engineering Plus (Gale)",
        category: "Ingeniería",
        access: "Suscripción IBERO",
        desc: "Más de 1.000 publicaciones académicas especializadas en diversas ramas de la ingeniería."
      },
      {
        name: "VirtualPro",
        category: "Ingeniería",
        access: "Suscripción IBERO",
        desc: "Artículos académicos, revistas especializadas, infografías y laboratorios virtuales de ingeniería."
      },
      {
        name: "Scopus",
        category: "Bibliométrica",
        access: "Suscripción IBERO",
        desc: "Índice líder de citas y resúmenes para revisar estado del arte, cuartiles SJR y métricas de impacto."
      },
      {
        name: "Web of Science (WoS)",
        category: "Bibliométrica",
        access: "Suscripción IBERO",
        desc: "Colección principal de citaciones científicas de alto impacto e indicadores de revistas arbitradas."
      },
      {
        name: "Academic Search Premier (EBSCOhost)",
        category: "Multidisciplinaria",
        access: "Suscripción IBERO",
        desc: "Más de 4.600 publicaciones (casi 3.900 arbitradas) en texto completo de todas las áreas."
      },
      {
        name: "Academic OneFile (Gale)",
        category: "Multidisciplinaria",
        access: "Suscripción IBERO",
        desc: "Millones de artículos académicos en texto completo de más de 20.000 títulos arbitrados y fuentes de referencia."
      },
      {
        name: "Dialnet Plus / JSTOR / e-Libro",
        category: "Multidisciplinaria",
        access: "Suscripción IBERO",
        desc: "Revistas hispanoamericanas, archivos académicos retrospectivos y libros digitales técnicos en español."
      },
      {
        name: "OpenAlex, BASE, DOAJ, SciELO, Redalyc, Latindex y La Referencia",
        category: "Acceso abierto",
        access: "Acceso libre en catálogo IBERO",
        desc: "Repositorios e índices abiertos para consulta gratuita de ciencia global y latinoamericana."
      }
    ]
  },
  {
    id: "cara-8",
    number: 8,
    shortTitle: "Referencias APA 7",
    side: "exterior",
    panelIndex: 2,
    eyebrow: "ANEXO · NORMAS APA 7.ª EDICIÓN",
    title: "Referencias bibliográficas consultadas",
    accent: "#123c38",
    accentSoft: "#e4efec",
    lead: "Listado completo de las diez fuentes citadas en el folleto, presentadas en estricto orden alfabético, con sangría francesa y metadatos verificados mediante Crossref y consulta directa de la Biblioteca IBERO.",
    note: "Todas las referencias del anexo cuentan con su correspondiente cita en el cuerpo del folleto (correspondencia 1:1). Se verificaron autorías, volúmenes, números, rangos de páginas y DOI activos."
  }
];

/**
 * Referencias bibliográficas en estricto formato APA 7.ª edición (orden alfabético).
 * Cada entrada incluye versión estructurada (para renderizar cursivas exactas en Canvas y HTML)
 * y versión plana para validación automática.
 */
export const REFERENCES = [
  {
    id: "ref-alcibar",
    type: "Complementaria",
    citationKey: "Alcíbar, 2015",
    segments: [
      { text: "Alcíbar, M. (2015). Comunicación pública de la ciencia y la tecnología: una aproximación crítica a su historia conceptual. " },
      { text: "Arbor, 191", italic: true },
      { text: "(773), Artículo a242. " },
      { text: "https://doi.org/10.3989/arbor.2015.773n3012", url: "https://doi.org/10.3989/arbor.2015.773n3012" }
    ]
  },
  {
    id: "ref-apa",
    type: "Complementaria",
    citationKey: "APA, 2020",
    segments: [
      { text: "American Psychological Association. (2020). " },
      { text: "Publication manual of the American Psychological Association", italic: true },
      { text: " (7.ª ed.). " },
      { text: "https://doi.org/10.1037/0000165-000", url: "https://doi.org/10.1037/0000165-000" }
    ]
  },
  {
    id: "ref-ibero-a",
    type: "Biblioteca IBERO",
    citationKey: "IBERO, s. f.-a",
    segments: [
      { text: "Corporación Universitaria Iberoamericana. (s. f.-a). " },
      { text: "Biblioteca IBERO: servicios de apoyo a la investigación y recursos electrónicos", italic: true },
      { text: ". " },
      { text: "https://biblioteca.ibero.edu.co/", url: "https://biblioteca.ibero.edu.co/" }
    ]
  },
  {
    id: "ref-ibero-b",
    type: "Biblioteca IBERO",
    citationKey: "IBERO, s. f.-b",
    segments: [
      { text: "Corporación Universitaria Iberoamericana. (s. f.-b). " },
      { text: "Servicio de consulta de bases de datos académicas", italic: true },
      { text: ". " },
      { text: "https://basedatos.ibero.edu.co/subjects/databases.php", url: "https://basedatos.ibero.edu.co/subjects/databases.php" }
    ]
  },
  {
    id: "ref-espinoza",
    type: "Lectura obligatoria",
    citationKey: "Espinoza, 2019",
    segments: [
      { text: "Espinoza, D. M. (2019). Consideraciones éticas en el proceso de una publicación científica. " },
      { text: "Revista Médica Clínica Las Condes, 30", italic: true },
      { text: "(3), 226–230. " },
      { text: "https://doi.org/10.1016/j.rmclc.2019.04.001", url: "https://doi.org/10.1016/j.rmclc.2019.04.001" }
    ]
  },
  {
    id: "ref-martinez",
    type: "Lectura obligatoria",
    citationKey: "Martínez Morales, 2008",
    segments: [
      { text: "Martínez Morales, M. (2008). La responsabilidad del investigador en la divulgación de la ciencia. " },
      { text: "La Ciencia y el Hombre, 21", italic: true },
      { text: "(1)." }
    ]
  },
  {
    id: "ref-minciencias",
    type: "Complementaria",
    citationKey: "Minciencias, 2021",
    segments: [
      { text: "Ministerio de Ciencia, Tecnología e Innovación. (2021). " },
      { text: "Política pública de apropiación social del conocimiento en el marco de la ciencia, tecnología e innovación", italic: true },
      { text: ". " },
      { text: "https://repositorio.minciencias.gov.co/handle/20.500.14143/49946", url: "https://repositorio.minciencias.gov.co/handle/20.500.14143/49946" }
    ]
  },
  {
    id: "ref-olmedo",
    type: "Lectura obligatoria",
    citationKey: "Olmedo Estrada, 2011",
    segments: [
      { text: "Olmedo Estrada, J. C. (2011). Educación y divulgación de la ciencia: tendiendo puentes hacia la alfabetización científica. " },
      { text: "Revista Eureka sobre Enseñanza y Divulgación de las Ciencias, 8", italic: true },
      { text: "(2), 137–148. " },
      { text: "https://doi.org/10.25267/Rev_Eureka_ensen_divulg_cienc.2011.v8.i2.01", url: "https://doi.org/10.25267/Rev_Eureka_ensen_divulg_cienc.2011.v8.i2.01" }
    ]
  },
  {
    id: "ref-unesco",
    type: "Complementaria",
    citationKey: "UNESCO, 2021",
    segments: [
      { text: "Organización de las Naciones Unidas para la Educación, la Ciencia y la Cultura. (2021). " },
      { text: "Recomendación de la UNESCO sobre la Ciencia Abierta", italic: true },
      { text: ". " },
      { text: "https://doi.org/10.54677/ydog4702", url: "https://doi.org/10.54677/ydog4702" }
    ]
  },
  {
    id: "ref-wilkinson",
    type: "Complementaria",
    citationKey: "Wilkinson et al., 2016",
    segments: [
      { text: "Wilkinson, M. D., Dumontier, M., Aalbersberg, I. J., Appleton, G., Axton, M., Baak, A., Blomberg, N., Boiten, J.-W., da Silva Santos, L. B., Bourne, P. E., Bouwman, J., Brookes, A. J., Clark, T., Crosas, M., Dillo, I., Dumon, O., Edmunds, S., Evelo, C. T., Finkers, R., ... Mons, B. (2016). The FAIR guiding principles for scientific data management and stewardship. " },
      { text: "Scientific Data, 3", italic: true },
      { text: "(1), Artículo 160018. " },
      { text: "https://doi.org/10.1038/sdata.2016.18", url: "https://doi.org/10.1038/sdata.2016.18" }
    ]
  }
];
