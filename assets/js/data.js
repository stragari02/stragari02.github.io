/*
 * Fuente única de contenido del portafolio.
 * Edita este archivo para cambiar textos, proyectos, ADRs o stack:
 * la paleta de comandos, el filtro cruzado y el inspector se generan desde aquí.
 *
 * TODO(Ariel): completa los campos marcados con TODO antes de publicar.
 */
window.PROFILE = {
  name: "Ariel Erick Arteaga Torrico",
  shortName: "Ariel Arteaga",
  displayName: "Ariel Arteaga Torrico", // nombre que se muestra en whoami
  role: "Senior Fullstack Engineer",
  location: "Cochabamba, Bolivia",
  timezone: "America/La_Paz",
  tzLabel: "BOT / UTC-4",
  availability: "Open to Remote Senior Roles",
  links: {
    github: "https://github.com/stragari02",
    linkedin: "https://www.linkedin.com/in/ariel-erick-arteaga",
    email: "ariel.arteaga.torrico@gmail.com",
    cv: "cv/Ariel-Arteaga-CV.pdf"                        // TODO: sube el PDF a /cv
  },

  hero: {
    headline: "Diseño y entrego sistemas modulares de punta a punta, y lidero a los equipos que los construyen.",
    bio: "Ingeniero de Sistemas y Senior Fullstack Software Engineer con más de 10 años construyendo aplicaciones empresariales, microservicios, sistemas en tiempo real e integraciones con hardware y dispositivos. Trabajo desde la arquitectura (Hexagonal, Clean, Event-Driven) hasta la interfaz, y he liderado equipos multidisciplinarios como Scrum Master y Technical Lead.",
    metrics: [
      { value: "10+", label: "años en ingeniería de software" },
      { value: "~15", label: "personas coordinadas como Tech Lead" },
      { value: "2.5", label: "años como Scrum Master / Tech Lead" },
      { value: "E2E", label: "de la arquitectura al despliegue" }
    ]
  },

  /* Tags: identificadores usados por el filtro cruzado y por Ctrl+K. */
  tags: {
    angular: "Angular", react: "React", typescript: "TypeScript", rxjs: "RxJS", ngrx: "NgRx",
    signals: "Signals", microfrontends: "Microfrontends", "native-federation": "Native Federation",
    "web-components": "Web Components", monaco: "Monaco Editor", crdt: "Yjs / CRDTs",
    java: "Java", "spring-boot": "Spring Boot", "spring-security": "Spring Security", jwt: "JWT",
    eureka: "Eureka", "spring-cloud": "Spring Cloud Config", mapstruct: "MapStruct",
    websocket: "WebSocket / STOMP", kafka: "Kafka", dotnet: ".NET / ASP.NET Core",
    csharp: "C#", ef: "Entity Framework", node: "Node.js", php: "PHP",
    hexagonal: "Hexagonal Architecture", onion: "Onion Architecture", clean: "Clean Architecture",
    "event-driven": "Event-Driven", "ddd-layers": "Separación estricta de capas",
    sql: "SQL Server", postgres: "PostgreSQL", mysql: "MySQL", oracle: "Oracle PL/SQL",
    mongodb: "MongoDB", redis: "Redis", docker: "Docker", cicd: "CI/CD", gitlab: "Git / GitLab",
    aws: "AWS", azure: "Azure", hardware: "Integración de dispositivos", leadership: "Liderazgo técnico",
    scrum: "Scrum",
    avalonia: "Avalonia UI", winui: "WinUI 3", mvvm: "MVVM", powershell: "PowerShell",
    "modular-monolith": "Monolito modular", security: "Seguridad / privacidad",
    phaser: "Phaser 3", gamedev: "Game dev", vite: "Vite"
  },

  stack: [
    { group: "Frontend", items: ["angular", "react", "typescript", "rxjs", "ngrx", "signals", "microfrontends", "native-federation", "web-components", "monaco", "crdt", "vite"] },
    { group: "Backend / APIs", items: ["java", "spring-boot", "spring-security", "jwt", "eureka", "spring-cloud", "mapstruct", "websocket", "kafka", "dotnet", "csharp", "ef", "node", "php"] },
    { group: "Arquitectura", items: ["hexagonal", "onion", "clean", "event-driven", "ddd-layers", "microfrontends", "mvvm", "modular-monolith"] },
    { group: "Desktop, juegos y tooling", items: ["avalonia", "winui", "powershell", "security", "phaser", "gamedev"] },
    { group: "Bases de datos", items: ["sql", "postgres", "mysql", "oracle", "mongodb", "redis"] },
    { group: "DevOps / Cloud", items: ["docker", "cicd", "gitlab", "aws", "azure"] }
  ],

  experience: [
    {
      id: "tech-lead",
      role: "Scrum Master & Technical Lead",
      period: "2.5 años",
      summary: "Coordinación de un equipo multidisciplinario de ~15 personas entre desarrollo core, integraciones, QA, reporting y producto.",
      points: [
        "Facilitación de ceremonias Scrum, planificación de sprints y gestión de dependencias entre células.",
        "Definición de lineamientos técnicos, revisiones de código y criterios de calidad compartidos.",
        "Mentoría de desarrolladores y puente entre negocio, producto y equipo técnico."
      ],
      tags: ["leadership", "scrum", "java", "spring-boot", "angular", "sql", "gitlab", "cicd"],
      team: [
        { area: "Desarrollo core", share: 6 },
        { area: "Integraciones", share: 3 },
        { area: "QA", share: 3 },
        { area: "Reporting", share: 2 },
        { area: "Producto", share: 1 }
      ]
    },
    {
      id: "fullstack",
      role: "Senior Fullstack Software Engineer",
      period: "10+ años",
      summary: "Diseño y entrega de aplicaciones empresariales, microservicios y sistemas en tiempo real, del modelo de datos a la interfaz.",
      points: [
        "Microservicios en Java/Spring Boot y APIs en .NET Core con arquitecturas Hexagonal, Onion y Clean.",
        "Frontends en Angular y React con estado reactivo (RxJS, NgRx, Signals) y microfrontends.",
        "Modelado y optimización sobre SQL Server, PostgreSQL, MySQL, Oracle (PL/SQL) y MongoDB."
      ],
      tags: ["java", "spring-boot", "dotnet", "csharp", "angular", "react", "typescript", "hexagonal", "onion", "clean", "sql", "postgres", "oracle", "mongodb", "docker", "node", "php", "mysql", "aws", "azure"]
    },
    {
      id: "devices",
      role: "Integraciones de hardware y dispositivos",
      period: "Transversal",
      summary: "Conexión de sistemas empresariales con dispositivos físicos y fuentes de datos en tiempo real.",
      points: [
        "Diseño de adaptadores que aíslan protocolos de dispositivos del dominio de negocio.",
        "Procesamiento de eventos y notificaciones en tiempo real hacia las interfaces."
      ],
      tags: ["hardware", "hexagonal", "event-driven", "websocket", "dotnet", "java"]
    }
  ],

  projects: [
    {
      id: "collab-editor",
      title: "Editor colaborativo en tiempo real",
      kicker: "Microfrontends · CRDTs · Event-Driven",
      summary: "Editor de código multiusuario con resolución de conflictos sin bloqueo, construido como microfrontends sobre un backend orientado a eventos.",
      tags: ["angular", "microfrontends", "native-federation", "monaco", "crdt", "signals", "typescript", "java", "spring-boot", "websocket", "kafka", "redis", "postgres", "event-driven", "hexagonal", "docker"],
      featured: true,
      repo: "", // TODO: URL del repo si es público
      nodes: [
        { id: "shell", label: "Shell Angular", kind: "frontend", x: 12, y: 22,
          role: "Host de microfrontends. Carga remotos en tiempo de ejecución y comparte dependencias.",
          protocols: ["Native Federation", "Web Components"],
          decision: "Native Federation en lugar de Module Federation de Webpack: alineado con el builder esbuild de Angular." },
        { id: "editor", label: "Editor MFE", kind: "frontend", x: 12, y: 72,
          role: "Microfrontend con Monaco Editor enlazado a un documento Yjs compartido.",
          protocols: ["Yjs", "y-monaco", "Signals"],
          decision: "El estado del documento vive en el CRDT, no en el store: Signals sólo refleja presencia y UI." },
        { id: "gateway", label: "Collab Service", kind: "service", x: 46, y: 47,
          role: "Servicio Spring Boot que autentica sesiones y retransmite actualizaciones Yjs por sala.",
          protocols: ["WebSocket / STOMP", "JWT"],
          decision: "El servidor no interpreta el CRDT: retransmite y persiste updates binarios, manteniéndose sin estado." },
        { id: "kafka", label: "Kafka", kind: "broker", x: 80, y: 22,
          role: "Bus de eventos de documento (snapshots, auditoría, notificaciones).",
          protocols: ["Topics por documento", "Consumer groups"],
          decision: "Desacopla persistencia y auditoría del camino crítico de edición." },
        { id: "store", label: "Redis + PostgreSQL", kind: "data", x: 80, y: 72,
          role: "Redis para presencia y fan-out entre instancias; PostgreSQL para snapshots compactados.",
          protocols: ["Pub/Sub", "JDBC"],
          decision: "Snapshots periódicos en vez de guardar cada update: acota el tiempo de carga." }
      ],
      edges: [["shell", "editor"], ["editor", "gateway"], ["gateway", "kafka"], ["gateway", "store"], ["kafka", "store"]],
      adrs: [
        { title: "CRDT (Yjs) frente a Operational Transformation",
          problem: "Edición concurrente sin perder cambios ni depender de un servidor central que ordene operaciones.",
          rejected: "OT con servidor autoritativo.",
          why: "Yjs converge sin coordinación central, admite edición offline y permite escalar el servicio horizontalmente sin estado." },
        { title: "Microfrontends con Native Federation",
          problem: "Equipos y ciclos de despliegue independientes para el editor y el resto de la aplicación.",
          rejected: "Monolito Angular con lazy loading.",
          why: "Despliegues independientes y límites de dominio explícitos, a cambio de gestionar versiones de dependencias compartidas." },
        { title: "Backend en arquitectura hexagonal",
          problem: "El transporte (WebSocket, Kafka) cambiaría con la escala.",
          rejected: "Servicios acoplados al framework de mensajería.",
          why: "Los puertos aíslan el dominio de sesiones y documentos; cambiar de broker es un adaptador nuevo." }
      ]
    },
    {
      id: "dotnet-angular",
      title: "Aplicación empresarial .NET 8 + Angular",
      kicker: "Clean Architecture · EF Core · Angular 18",
      summary: "Aplicación fullstack con API en ASP.NET Core 8 organizada en capas Clean/Onion y frontend Angular con estado reactivo.",
      tags: ["dotnet", "csharp", "ef", "angular", "typescript", "rxjs", "ngrx", "signals", "clean", "onion", "ddd-layers", "sql", "jwt", "docker", "azure", "cicd"],
      featured: true,
      repo: "",
      nodes: [
        { id: "spa", label: "Angular SPA", kind: "frontend", x: 12, y: 47,
          role: "Interfaz con componentes standalone, Signals para estado local y NgRx para estado de dominio.",
          protocols: ["HTTP / JSON", "JWT"],
          decision: "NgRx sólo donde hay estado compartido entre vistas; Signals para todo lo demás." },
        { id: "api", label: "ASP.NET Core API", kind: "service", x: 44, y: 47,
          role: "Capa de presentación: controladores delgados, validación y autorización por políticas.",
          protocols: ["REST", "OpenAPI"],
          decision: "Controladores sin lógica de negocio: delegan en casos de uso." },
        { id: "app", label: "Application / Domain", kind: "core", x: 74, y: 22,
          role: "Casos de uso y entidades sin dependencias de infraestructura.",
          protocols: ["Interfaces (puertos)"],
          decision: "Dependencias apuntando hacia el dominio (Onion)." },
        { id: "infra", label: "Infrastructure + SQL", kind: "data", x: 74, y: 72,
          role: "EF Core, repositorios y migraciones sobre SQL Server.",
          protocols: ["EF Core", "Migrations"],
          decision: "EF Core detrás de interfaces para poder probar casos de uso sin base de datos." }
      ],
      edges: [["spa", "api"], ["api", "app"], ["app", "infra"], ["api", "infra"]],
      adrs: [
        { title: "Separación estricta de capas",
          problem: "Lógica de negocio dispersa entre controladores y consultas.",
          rejected: "Arquitectura N-capas tradicional con servicios anémicos.",
          why: "Clean/Onion hace explícitas las dependencias y permite probar el dominio de forma aislada." },
        { title: "Signals + NgRx en lugar de sólo NgRx",
          problem: "Boilerplate excesivo para estado local de componentes.",
          rejected: "Store global para todo el estado.",
          why: "Menos código y menos re-renderizados; NgRx queda para el estado realmente compartido." }
      ]
    },
    {
      id: "enterprise-apis",
      title: "Plataforma de microservicios empresariales",
      kicker: "Spring Boot · Spring Cloud · Hexagonal",
      summary: "Ecosistema de APIs en Java 17/21 con descubrimiento de servicios, configuración centralizada y seguridad basada en JWT.",
      tags: ["java", "spring-boot", "spring-security", "jwt", "eureka", "spring-cloud", "mapstruct", "kafka", "hexagonal", "event-driven", "oracle", "postgres", "docker", "gitlab", "cicd", "aws"],
      featured: false,
      repo: "",
      nodes: [
        { id: "gw", label: "API Gateway", kind: "service", x: 12, y: 47,
          role: "Punto de entrada único: enrutamiento, validación de JWT y rate limiting.",
          protocols: ["HTTP", "JWT"],
          decision: "Autenticación validada una vez en el borde; los servicios confían en claims propagados." },
        { id: "eureka", label: "Eureka + Config", kind: "infra", x: 44, y: 18,
          role: "Descubrimiento de servicios y configuración centralizada por entorno.",
          protocols: ["Spring Cloud"],
          decision: "Configuración externalizada para desplegar la misma imagen en todos los entornos." },
        { id: "svc", label: "Domain Services", kind: "core", x: 44, y: 76,
          role: "Servicios hexagonales con MapStruct entre DTOs y modelo de dominio.",
          protocols: ["REST", "Kafka"],
          decision: "Puertos de entrada/salida explícitos; MapStruct evita mapeos manuales propensos a errores." },
        { id: "bus", label: "Kafka", kind: "broker", x: 78, y: 47,
          role: "Eventos de integración entre dominios.",
          protocols: ["Topics", "Outbox"],
          decision: "Comunicación asíncrona entre dominios para reducir acoplamiento temporal." },
        { id: "db", label: "Oracle / PostgreSQL", kind: "data", x: 78, y: 82,
          role: "Base de datos por servicio.",
          protocols: ["JPA", "PL/SQL"],
          decision: "Cada servicio es dueño de su esquema." }
      ],
      edges: [["gw", "eureka"], ["gw", "svc"], ["svc", "eureka"], ["svc", "bus"], ["svc", "db"]],
      adrs: [
        { title: "Eventos asíncronos entre dominios",
          problem: "Cadenas de llamadas síncronas que propagaban fallos entre servicios.",
          rejected: "Orquestación REST síncrona.",
          why: "Kafka desacopla disponibilidad entre servicios, a cambio de consistencia eventual." },
        { title: "Seguridad en el borde con JWT",
          problem: "Lógica de autenticación duplicada en cada servicio.",
          rejected: "Sesiones con estado por servicio.",
          why: "Tokens firmados sin estado escalan horizontalmente y centralizan la política." }
      ]
    },

    /* ---------------- Proyectos públicos en GitHub ---------------- */
    {
      id: "picatron",
      title: "Picatron",
      kicker: ".NET 8 · Avalonia · MVVM",
      summary: "Organizador de fotos y videos offline para Windows: indexa todas las unidades, abre una galería navegable en unos 2 s con más de 20 000 imágenes e incluye un analizador forense de datos ocultos.",
      tags: ["dotnet", "csharp", "avalonia", "mvvm", "modular-monolith", "security", "powershell"],
      featured: false,
      repo: "https://github.com/stragari02/picatron",
      nodes: [
        { id: "views", label: "Views + VirtualGallery", kind: "frontend", x: 10, y: 18,
          role: "Vistas Avalonia y un panel propio de galería en mosaico que sólo materializa las tarjetas cercanas al viewport.",
          protocols: ["Avalonia XAML", "Skia"],
          decision: "Panel virtualizado escrito a mano: los paneles de Avalonia están orientados a listas y rejillas y no sirven para un mosaico con columnas de alturas distintas." },
        { id: "vm", label: "ViewModels", kind: "ui-state", x: 10, y: 82,
          role: "Todo el estado de la UI en propiedades observables, dividido en clases parciales por área funcional.",
          protocols: ["CommunityToolkit.Mvvm"],
          decision: "Generadores de código en lugar de INotifyPropertyChanged manual: sin coste de reflexión en ejecución." },
        { id: "services", label: "Services", kind: "core", x: 36, y: 50,
          role: "Lógica pura de archivos e imagen sin UI: miniaturas, operaciones de archivo, duplicados, editor, motor de video.",
          protocols: ["SkiaSharp", "Windows Shell", "LibVLC"],
          decision: "Separado de la UI para poder probarlo y reutilizarlo sin abrir una ventana." },
        { id: "scanner", label: "Scanner + Watcher", kind: "service", x: 86, y: 14,
          role: "Recorre las unidades en segundo plano aplicando sólo diferencias; después, el watcher agrupa eventos del sistema de archivos.",
          protocols: ["FileSystemWatcher", "Hot-plug de unidades"],
          decision: "Imágenes y Escritorio se indexan primero, así la galería tiene contenido en uno o dos segundos." },
        { id: "analysis", label: "Analizador forense", kind: "service", x: 86, y: 50,
          role: "Detecta el formato real por firma, EXIF manipulado, datos tras el final de la imagen y esteganografía LSB / JPEG-DCT.",
          protocols: ["Parsers propios", "SHA-256"],
          decision: "Parsers propios: las librerías de metadatos ocultan justo las anomalías que el analizador necesita ver." },
        { id: "index", label: "index.bin + JSON", kind: "data", x: 86, y: 86,
          role: "Índice binario compacto para reabrir al instante; datos del usuario en JSON legible.",
          protocols: ["Binario", "JSON atómico"],
          decision: "Escrituras atómicas (archivo temporal + renombrado) y registro de deshacer antes de cualquier acción destructiva." }
      ],
      edges: [["views", "vm"], ["vm", "services"], ["services", "scanner"], ["services", "analysis"], ["services", "index"], ["scanner", "index"]],
      adrs: [
        { title: "Galería virtualizada propia para más de 20 000 imágenes",
          problem: "Un control por imagen y todas las miniaturas en memoria hacían crecer la memoria con el tamaño de la biblioteca.",
          rejected: "Paneles virtualizados integrados de Avalonia (orientados a listas y rejillas).",
          why: "VirtualGallery calcula todo el mosaico pero sólo materializa lo visible, decodifica miniaturas al ancho en pantalla (múltiplos de 80 px) y las libera con histéresis. A cambio, el layout, el teclado y el foco se mantienen a mano." },
        { title: "Arranque de ~6 s a ~1,8 s",
          problem: "La galería tardaba unos 6 s en aparecer aunque nada hubiera cambiado en disco.",
          rejected: "Crear todas las vistas al inicio y esperar a recorrer la unidad completa.",
          why: "LazyView para diálogos poco usados, ReadyToRun en release y la carpeta Imágenes primero. El coste es un paquete más grande por el código precompilado." },
        { title: "Avalonia frente a WPF y MAUI",
          problem: "Una app tipo galería necesita control total sobre paneles personalizados y buen rendimiento de dibujo.",
          rejected: "WPF (sólo Windows, pila de dibujo antigua) y MAUI (soporte de escritorio y control de layout más débiles).",
          why: "XAML multiplataforma con renderizador Skia y control total de los paneles." },
        { title: "Monolito MVVM de un solo proceso",
          problem: "Separar UI, estado y lógica pesada sin añadir piezas innecesarias.",
          rejected: "Más capas o servicios separados.",
          why: "No hay servidor, estado multiusuario ni pipeline de despliegue que los justifique; la separación estricta Views / ViewModels / Services basta para probar el código pesado." }
      ]
    },
    {
      id: "des-telemetria",
      title: "des-telemetria",
      kicker: ".NET 8 · WinUI 3 · PowerShell",
      summary: "App de escritorio para Windows que muestra qué envía tu PC, qué arranca solo y qué ocupa espacio, y permite cambiarlo con una copia de respaldo antes de cada cambio para poder deshacerlo todo.",
      tags: ["dotnet", "csharp", "winui", "powershell", "modular-monolith", "security"],
      featured: false,
      repo: "https://github.com/stragari02/des-telemetria",
      nodes: [
        { id: "shell", label: "Shell WinUI 3", kind: "frontend", x: 10, y: 18,
          role: "Navegación, registro de herramientas, temas, idioma y diálogos nativos.",
          protocols: ["WinUI 3", "Windows App SDK"],
          decision: "App sin empaquetar (sin MSIX): se ejecuta desde una carpeta, sin instalación ni tienda." },
        { id: "views", label: "Views por herramienta", kind: "frontend", x: 10, y: 82,
          role: "Capa delgada: llama a Core, muestra resultados y gestiona la entrada del usuario.",
          protocols: ["XAML", "Activate / Deactivate"],
          decision: "Cada vista se crea al abrirla por primera vez y detiene timers y watchers al salir." },
        { id: "core", label: "Core", kind: "core", x: 36, y: 50,
          role: "Escáner, motor de cambios, respaldos, migración y la lógica de cada herramienta, sin código de UI.",
          protocols: ["Registro", "Servicios", "Task Scheduler COM", "Firewall COM", "WMI"],
          decision: "Usa las mismas APIs que Windows: sin agentes de terceros ni tráfico de red oculto." },
        { id: "ps", label: "Módulo PowerShell", kind: "cli", x: 86, y: 14,
          role: "Scripts Audit, Apply y Revert que usan el mismo catálogo, respaldos y traducciones que la app.",
          protocols: ["PowerShell 5.1"],
          decision: "PowerShell 5.1 viene en todo Windows 10/11: los scripts no necesitan instalar nada." },
        { id: "catalog", label: "catalog.json", kind: "data", x: 86, y: 50,
          role: "Define qué se revisa: tipo de control, cómo leer su estado y el valor recomendado.",
          protocols: ["JSON"],
          decision: "Añadir un ajuste es añadir una entrada JSON, no escribir código." },
        { id: "backups", label: "backups/*.json", kind: "data", x: 86, y: 86,
          role: "Registro tipado del estado anterior de cada control, incluido 'no existía'.",
          protocols: ["JSON"],
          decision: "Revert lee el registro y no el catálogo, así funciona aunque la entrada del catálogo cambie." }
      ],
      edges: [["shell", "views"], ["views", "core"], ["core", "catalog"], ["core", "backups"], ["ps", "catalog"], ["ps", "backups"]],
      adrs: [
        { title: "Monolito modular en lugar de servicios",
          problem: "Herramienta de un solo usuario en una sola máquina, sin servidor ni nada que escalar.",
          rejected: "Dividir en servicios.",
          why: "Sólo añadiría piezas móviles y nuevas formas de fallar; los límites viven en el código (Core sin UI, Shell, vistas delgadas)." },
        { title: "Cada cambio reversible desde dos front ends",
          problem: "La app y los scripts cambian los mismos ajustes, y un cambio hecho en uno debe poder deshacerse desde el otro meses después.",
          rejected: "Guardar sólo el valor actual o depender del catálogo para revertir.",
          why: "Respaldo tipado por control antes de escribir nada; Revert reproduce ese registro. Cuesta más escrituras y más código por tipo de control, aceptable para una herramienta cuya promesa es poder volver atrás." },
        { title: "Ajustes guiados por datos",
          problem: "Cientos de controles repartidos entre registro, servicios, tareas y firewall.",
          rejected: "Codificar cada ajuste en C#.",
          why: "catalog.json declara cada control; las reglas sólo se activan si el escáner encuentra el programa o fabricante correspondiente." },
        { title: "Una sola traducción para C# y PowerShell 5.1",
          problem: "Las mismas cadenas en dos idiomas para la app y los scripts, sin dos copias que se desincronicen.",
          rejected: "Archivos .resw / .resx (poco prácticos desde PowerShell).",
          why: "JSON plano con el texto en inglés como clave y comprobaciones automáticas de claves y marcadores. El coste: cambiar una frase en inglés obliga a actualizar su traducción." }
      ]
    },
    {
      id: "nova",
      title: "NOVA: Salto Estelar",
      kicker: "Phaser 3 · TypeScript · Vite",
      summary: "Juego de plataformas 2D con fines de aprendizaje: 8 mundos con mapa y unos 90 retos, con arte, personajes y niveles propios. Versión web jugable; versión nativa en MonoGame planificada.",
      tags: ["typescript", "phaser", "vite", "gamedev", "node", "csharp"],
      featured: false,
      repo: "https://github.com/stragari02/nova-salto-estelar",
      nodes: [
        { id: "gen", label: "tools/gen-data", kind: "tooling", x: 10, y: 18,
          role: "Script Node que generó los JSON iniciales de mundos y niveles.",
          protocols: ["Node.js (.mjs)"],
          decision: "Los datos se generan y luego se editan como archivos, no se escriben a mano desde cero." },
        { id: "shared", label: "shared/ (JSON)", kind: "data", x: 10, y: 74,
          role: "Datos comunes a ambas versiones: worlds.json (8 mundos, 90 retos) y niveles como mapas ASCII.",
          protocols: ["JSON", "Mapas ASCII"],
          decision: "Una sola fuente de niveles para la versión web y la nativa." },
        { id: "web", label: "Web: Phaser 3 + TS", kind: "frontend", x: 48, y: 26,
          role: "Versión web jugable (nivel 1-1) con controles de teclado, mapa de mundos y pausa.",
          protocols: ["Phaser 3", "TypeScript", "Vite"],
          decision: "TypeScript tipado sobre Phaser, con Vite para desarrollo rápido." },
        { id: "art", label: "Arte por código", kind: "service", x: 48, y: 78,
          role: "Nova y los enemigos se dibujan por código (NovaSprites, EnemySprites, TextureFactory).",
          protocols: ["Texturas generadas", "overrides.json"],
          decision: "Cualquier sprite se puede reemplazar por un PNG registrándolo con la misma clave en overrides.json." },
        { id: "native", label: "Nativa: MonoGame", kind: "planned", x: 84, y: 50,
          role: "Versión nativa en C# con MonoGame, pendiente (fase 4 del plan).",
          protocols: ["C#", "MonoGame"],
          decision: "Reutilizará los mismos datos de shared/ que la versión web." }
      ],
      edges: [["gen", "shared"], ["shared", "web"], ["shared", "native"], ["art", "web"]],
      adrs: [
        { title: "Niveles compartidos en JSON entre versiones",
          problem: "Dos versiones del juego (web y nativa) deben tener los mismos mundos y niveles.",
          rejected: "Definir los niveles dentro del código de cada motor.",
          why: "Una sola fuente en shared/: los mapas ASCII son legibles y fáciles de comparar en git, y cada motor sólo los interpreta." },
        { title: "Arte generado por código con reemplazo por PNG",
          problem: "Iterar el diseño de personajes y enemigos sin depender de assets terminados.",
          rejected: "Usar sólo sprites estáticos desde el inicio.",
          why: "El arte por código permite ajustar diseños rápido, y overrides.json deja sustituir cualquier textura por un PNG propio con la misma clave." }
      ]
    }
  ]
};

/* Cuerpo JSON que muestra la consola API del hero (GET /api/v1/aboutme/). */
(function (P) {
  P.aboutme = {
    title: P.role,
    location: P.location,
    timezone: "America/La_Paz (UTC-4)",
    availability: {
      status: "open",
      roles: ["Senior Fullstack Engineer", "Technical Lead", "Backend/Frontend Architect"],
      modality: "remote",
      regions: ["LATAM", "International"]
    },
    experience: {
      years: 10,
      leadership: { role: "Scrum Master & Technical Lead", years: 2.5, teamSize: 15 }
    },
    focus: ["Modular architecture", "End-to-end delivery", "Real-time systems", "Technical leadership"],
    coreStack: {
      frontend: ["Angular", "React", "TypeScript", "RxJS", "NgRx"],
      backend: ["Java 21", "Spring Boot", ".NET 8", "Node.js"],
      architecture: ["Hexagonal", "Clean", "Event-Driven", "Microfrontends"],
      data: ["PostgreSQL", "SQL Server", "Oracle", "MongoDB", "Redis"],
      devops: ["Docker", "CI/CD", "AWS", "Azure"]
    },
    links: {
      github: P.links.github,
      linkedin: P.links.linkedin,
      email: P.links.email
    }
  };
})(window.PROFILE);
