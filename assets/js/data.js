/*
 * Fuente única de contenido del portafolio (bilingüe).
 * Los textos traducibles usan t("inglés", "español"); app.js elige el idioma activo.
 * La paleta de comandos, el filtro cruzado, el inspector y el CV se generan desde aquí.
 */
(function () {
  const t = (en, es) => ({ en, es });

  window.PROFILE = {
    name: "Ariel Erick Arteaga Torrico",
    shortName: "Ariel Arteaga",
    displayName: "Ariel Arteaga Torrico", // nombre que se muestra en whoami
    role: "Senior Fullstack Engineer",
    location: "Cochabamba, Bolivia",
    timezone: "America/La_Paz",
    tzLabel: "BOT / UTC-4",
    availability: t("Open to Remote Senior Roles", "Disponible para roles senior remotos"),
    links: {
      github: "https://github.com/stragari02",
      linkedin: "https://www.linkedin.com/in/ariel-erick-arteaga",
      email: "ariel.arteaga.torrico@gmail.com",
      cv: "cv/Ariel-Arteaga-Torrico-CV-EN.pdf" // PDF en inglés (se descarga desde "Download CV")
    },

    hero: {
      headline: t(
        "I design and deliver modular systems end to end, and lead the teams that build them.",
        "Diseño y entrego sistemas modulares de punta a punta, y lidero a los equipos que los construyen."
      ),
      bio: t(
        "Systems Engineer and Senior Full Stack Software Engineer with 14+ years building enterprise applications, microservices, real-time systems and hardware/device integrations. I work from the architecture (Hexagonal, Clean, Event-Driven) down to the interface, and I have led multidisciplinary teams as Scrum Master and Technical Lead.",
        "Ingeniero de Sistemas y Senior Fullstack Software Engineer con más de 14 años construyendo aplicaciones empresariales, microservicios, sistemas en tiempo real e integraciones con hardware y dispositivos. Trabajo desde la arquitectura (Hexagonal, Clean, Event-Driven) hasta la interfaz, y he liderado equipos multidisciplinarios como Scrum Master y Technical Lead."
      ),
      metrics: [
        { value: "14+", label: t("years in software engineering", "años en ingeniería de software") },
        { value: "~15", label: t("people coordinated as Tech Lead", "personas coordinadas como Tech Lead") },
        { value: "2.5", label: t("years as Scrum Master / Tech Lead", "años como Scrum Master / Tech Lead") },
        { value: "E2E", label: t("from architecture to deployment", "de la arquitectura al despliegue") }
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
      "event-driven": "Event-Driven", "ddd-layers": t("Strict layer separation", "Separación estricta de capas"),
      sql: "SQL Server", postgres: "PostgreSQL", mysql: "MySQL", oracle: "Oracle PL/SQL",
      mongodb: "MongoDB", redis: "Redis", docker: "Docker", cicd: "CI/CD", gitlab: "Git / GitLab",
      aws: "AWS", azure: "Azure",
      hardware: t("Device integration", "Integración de dispositivos"),
      leadership: t("Technical leadership", "Liderazgo técnico"),
      scrum: "Scrum",
      avalonia: "Avalonia UI", winui: "WinUI 3", mvvm: "MVVM", powershell: "PowerShell",
      "modular-monolith": t("Modular monolith", "Monolito modular"),
      security: t("Security / privacy", "Seguridad / privacidad"),
      phaser: "Phaser 3", gamedev: "Game dev", vite: "Vite"
    },

    stack: [
      { group: "Frontend", items: ["angular", "react", "typescript", "rxjs", "ngrx", "signals", "microfrontends", "native-federation", "web-components", "monaco", "crdt", "vite"] },
      { group: "Backend / APIs", items: ["java", "spring-boot", "spring-security", "jwt", "eureka", "spring-cloud", "mapstruct", "websocket", "kafka", "dotnet", "csharp", "ef", "node", "php"] },
      { group: t("Architecture", "Arquitectura"), items: ["hexagonal", "onion", "clean", "event-driven", "ddd-layers", "microfrontends", "mvvm", "modular-monolith"] },
      { group: t("Desktop, games & tooling", "Desktop, juegos y tooling"), items: ["avalonia", "winui", "powershell", "security", "phaser", "gamedev"] },
      { group: t("Databases", "Bases de datos"), items: ["sql", "postgres", "mysql", "oracle", "mongodb", "redis"] },
      { group: "DevOps / Cloud", items: ["docker", "cicd", "gitlab", "aws", "azure"] }
    ],

    experience: [
      {
        id: "tech-lead",
        role: "Scrum Master & Technical Lead",
        period: t("2.5 years", "2.5 años"),
        summary: t(
          "Coordination of a ~15-person multidisciplinary team across core development, integrations, QA, reporting and product.",
          "Coordinación de un equipo multidisciplinario de ~15 personas entre desarrollo core, integraciones, QA, reporting y producto."
        ),
        points: [
          t("Facilitated Scrum ceremonies, sprint planning and dependency management across squads.",
            "Facilitación de ceremonias Scrum, planificación de sprints y gestión de dependencias entre células."),
          t("Defined technical guidelines, code reviews and shared quality criteria.",
            "Definición de lineamientos técnicos, revisiones de código y criterios de calidad compartidos."),
          t("Mentored developers and bridged business, product and the technical team.",
            "Mentoría de desarrolladores y puente entre negocio, producto y equipo técnico.")
        ],
        tags: ["leadership", "scrum", "java", "spring-boot", "angular", "sql", "gitlab", "cicd"],
        team: [
          { area: t("Core development", "Desarrollo core"), share: 6 },
          { area: t("Integrations", "Integraciones"), share: 3 },
          { area: "QA", share: 3 },
          { area: "Reporting", share: 2 },
          { area: t("Product", "Producto"), share: 1 }
        ]
      },
      {
        id: "fullstack",
        role: "Senior Fullstack Software Engineer",
        period: t("14+ years", "14+ años"),
        summary: t(
          "Design and delivery of enterprise applications, microservices and real-time systems, from the data model to the interface.",
          "Diseño y entrega de aplicaciones empresariales, microservicios y sistemas en tiempo real, del modelo de datos a la interfaz."
        ),
        points: [
          t("Java/Spring Boot microservices and .NET Core APIs with Hexagonal, Onion and Clean architectures.",
            "Microservicios en Java/Spring Boot y APIs en .NET Core con arquitecturas Hexagonal, Onion y Clean."),
          t("Angular and React frontends with reactive state (RxJS, NgRx, Signals) and microfrontends.",
            "Frontends en Angular y React con estado reactivo (RxJS, NgRx, Signals) y microfrontends."),
          t("Data modeling and optimization on SQL Server, PostgreSQL, MySQL, Oracle (PL/SQL) and MongoDB.",
            "Modelado y optimización sobre SQL Server, PostgreSQL, MySQL, Oracle (PL/SQL) y MongoDB.")
        ],
        tags: ["java", "spring-boot", "dotnet", "csharp", "angular", "react", "typescript", "hexagonal", "onion", "clean", "sql", "postgres", "oracle", "mongodb", "docker", "node", "php", "mysql", "aws", "azure"]
      },
      {
        id: "devices",
        role: t("Hardware & device integrations", "Integraciones de hardware y dispositivos"),
        period: t("Cross-cutting", "Transversal"),
        summary: t(
          "Connecting enterprise systems with physical devices and real-time data sources.",
          "Conexión de sistemas empresariales con dispositivos físicos y fuentes de datos en tiempo real."
        ),
        points: [
          t("Designed adapters that isolate device protocols from the business domain.",
            "Diseño de adaptadores que aíslan protocolos de dispositivos del dominio de negocio."),
          t("Real-time event processing and notifications to the user interfaces.",
            "Procesamiento de eventos y notificaciones en tiempo real hacia las interfaces.")
        ],
        tags: ["hardware", "hexagonal", "event-driven", "websocket", "dotnet", "java"]
      }
    ],

    projects: [
      {
        id: "collab-editor",
        title: t("Real-time collaborative editor", "Editor colaborativo en tiempo real"),
        kicker: "Microfrontends · CRDTs · Event-Driven",
        summary: t(
          "Multi-user code editor with lock-free conflict resolution, built as microfrontends on top of an event-driven backend.",
          "Editor de código multiusuario con resolución de conflictos sin bloqueo, construido como microfrontends sobre un backend orientado a eventos."
        ),
        tags: ["angular", "microfrontends", "native-federation", "monaco", "crdt", "signals", "typescript", "java", "spring-boot", "websocket", "kafka", "redis", "postgres", "event-driven", "hexagonal", "docker"],
        featured: true,
        repo: "",
        nodes: [
          { id: "shell", label: "Angular Shell", kind: "frontend", x: 12, y: 22,
            role: t("Microfrontend host. Loads remotes at runtime and shares dependencies.",
              "Host de microfrontends. Carga remotos en tiempo de ejecución y comparte dependencias."),
            protocols: ["Native Federation", "Web Components"],
            decision: t("Native Federation instead of Webpack Module Federation: aligned with Angular's esbuild builder.",
              "Native Federation en lugar de Module Federation de Webpack: alineado con el builder esbuild de Angular.") },
          { id: "editor", label: "Editor MFE", kind: "frontend", x: 12, y: 72,
            role: t("Microfrontend with Monaco Editor bound to a shared Yjs document.",
              "Microfrontend con Monaco Editor enlazado a un documento Yjs compartido."),
            protocols: ["Yjs", "y-monaco", "Signals"],
            decision: t("Document state lives in the CRDT, not in the store: Signals only reflect presence and UI.",
              "El estado del documento vive en el CRDT, no en el store: Signals sólo refleja presencia y UI.") },
          { id: "gateway", label: "Collab Service", kind: "service", x: 46, y: 47,
            role: t("Spring Boot service that authenticates sessions and relays Yjs updates per room.",
              "Servicio Spring Boot que autentica sesiones y retransmite actualizaciones Yjs por sala."),
            protocols: ["WebSocket / STOMP", "JWT"],
            decision: t("The server does not interpret the CRDT: it relays and persists binary updates, staying stateless.",
              "El servidor no interpreta el CRDT: retransmite y persiste updates binarios, manteniéndose sin estado.") },
          { id: "kafka", label: "Kafka", kind: "broker", x: 80, y: 22,
            role: t("Document event bus (snapshots, auditing, notifications).",
              "Bus de eventos de documento (snapshots, auditoría, notificaciones)."),
            protocols: [t("Per-document topics", "Topics por documento"), "Consumer groups"],
            decision: t("Decouples persistence and auditing from the editing critical path.",
              "Desacopla persistencia y auditoría del camino crítico de edición.") },
          { id: "store", label: "Redis + PostgreSQL", kind: "data", x: 80, y: 72,
            role: t("Redis for presence and fan-out across instances; PostgreSQL for compacted snapshots.",
              "Redis para presencia y fan-out entre instancias; PostgreSQL para snapshots compactados."),
            protocols: ["Pub/Sub", "JDBC"],
            decision: t("Periodic snapshots instead of storing every update: bounds load time.",
              "Snapshots periódicos en vez de guardar cada update: acota el tiempo de carga.") }
        ],
        edges: [["shell", "editor"], ["editor", "gateway"], ["gateway", "kafka"], ["gateway", "store"], ["kafka", "store"]],
        adrs: [
          { title: t("CRDT (Yjs) vs. Operational Transformation", "CRDT (Yjs) frente a Operational Transformation"),
            problem: t("Concurrent editing without losing changes or depending on a central server to order operations.",
              "Edición concurrente sin perder cambios ni depender de un servidor central que ordene operaciones."),
            rejected: t("OT with an authoritative server.", "OT con servidor autoritativo."),
            why: t("Yjs converges without central coordination, supports offline editing and lets the service scale horizontally and statelessly.",
              "Yjs converge sin coordinación central, admite edición offline y permite escalar el servicio horizontalmente sin estado.") },
          { title: t("Microfrontends with Native Federation", "Microfrontends con Native Federation"),
            problem: t("Independent teams and release cycles for the editor and the rest of the application.",
              "Equipos y ciclos de despliegue independientes para el editor y el resto de la aplicación."),
            rejected: t("Angular monolith with lazy loading.", "Monolito Angular con lazy loading."),
            why: t("Independent deployments and explicit domain boundaries, at the cost of managing shared dependency versions.",
              "Despliegues independientes y límites de dominio explícitos, a cambio de gestionar versiones de dependencias compartidas.") },
          { title: t("Hexagonal backend architecture", "Backend en arquitectura hexagonal"),
            problem: t("The transport (WebSocket, Kafka) would change with scale.", "El transporte (WebSocket, Kafka) cambiaría con la escala."),
            rejected: t("Services coupled to the messaging framework.", "Servicios acoplados al framework de mensajería."),
            why: t("Ports isolate the session and document domain; switching brokers is a new adapter.",
              "Los puertos aíslan el dominio de sesiones y documentos; cambiar de broker es un adaptador nuevo.") }
        ]
      },
      {
        id: "dotnet-angular",
        title: t("Enterprise .NET 8 + Angular application", "Aplicación empresarial .NET 8 + Angular"),
        kicker: "Clean Architecture · EF Core · Angular 18",
        summary: t(
          "Full stack application with an ASP.NET Core 8 API organized in Clean/Onion layers and an Angular frontend with reactive state.",
          "Aplicación fullstack con API en ASP.NET Core 8 organizada en capas Clean/Onion y frontend Angular con estado reactivo."
        ),
        tags: ["dotnet", "csharp", "ef", "angular", "typescript", "rxjs", "ngrx", "signals", "clean", "onion", "ddd-layers", "sql", "jwt", "docker", "azure", "cicd"],
        featured: true,
        repo: "",
        nodes: [
          { id: "spa", label: "Angular SPA", kind: "frontend", x: 12, y: 47,
            role: t("UI with standalone components, Signals for local state and NgRx for domain state.",
              "Interfaz con componentes standalone, Signals para estado local y NgRx para estado de dominio."),
            protocols: ["HTTP / JSON", "JWT"],
            decision: t("NgRx only where state is shared across views; Signals for everything else.",
              "NgRx sólo donde hay estado compartido entre vistas; Signals para todo lo demás.") },
          { id: "api", label: "ASP.NET Core API", kind: "service", x: 44, y: 47,
            role: t("Presentation layer: thin controllers, validation and policy-based authorization.",
              "Capa de presentación: controladores delgados, validación y autorización por políticas."),
            protocols: ["REST", "OpenAPI"],
            decision: t("Controllers hold no business logic: they delegate to use cases.",
              "Controladores sin lógica de negocio: delegan en casos de uso.") },
          { id: "app", label: "Application / Domain", kind: "core", x: 74, y: 22,
            role: t("Use cases and entities with no infrastructure dependencies.",
              "Casos de uso y entidades sin dependencias de infraestructura."),
            protocols: [t("Interfaces (ports)", "Interfaces (puertos)")],
            decision: t("Dependencies point toward the domain (Onion).", "Dependencias apuntando hacia el dominio (Onion).") },
          { id: "infra", label: "Infrastructure + SQL", kind: "data", x: 74, y: 72,
            role: t("EF Core, repositories and migrations on SQL Server.", "EF Core, repositorios y migraciones sobre SQL Server."),
            protocols: ["EF Core", "Migrations"],
            decision: t("EF Core behind interfaces so use cases can be tested without a database.",
              "EF Core detrás de interfaces para poder probar casos de uso sin base de datos.") }
        ],
        edges: [["spa", "api"], ["api", "app"], ["app", "infra"], ["api", "infra"]],
        adrs: [
          { title: t("Strict layer separation", "Separación estricta de capas"),
            problem: t("Business logic scattered across controllers and queries.", "Lógica de negocio dispersa entre controladores y consultas."),
            rejected: t("Traditional N-tier architecture with anemic services.", "Arquitectura N-capas tradicional con servicios anémicos."),
            why: t("Clean/Onion makes dependencies explicit and allows testing the domain in isolation.",
              "Clean/Onion hace explícitas las dependencias y permite probar el dominio de forma aislada.") },
          { title: t("Signals + NgRx instead of NgRx only", "Signals + NgRx en lugar de sólo NgRx"),
            problem: t("Excessive boilerplate for local component state.", "Boilerplate excesivo para estado local de componentes."),
            rejected: t("A global store for all state.", "Store global para todo el estado."),
            why: t("Less code and fewer re-renders; NgRx is kept for truly shared state.",
              "Menos código y menos re-renderizados; NgRx queda para el estado realmente compartido.") }
        ]
      },
      {
        id: "enterprise-apis",
        title: t("Enterprise microservices platform", "Plataforma de microservicios empresariales"),
        kicker: "Spring Boot · Spring Cloud · Hexagonal",
        summary: t(
          "Java 17/21 API ecosystem with service discovery, centralized configuration and JWT-based security.",
          "Ecosistema de APIs en Java 17/21 con descubrimiento de servicios, configuración centralizada y seguridad basada en JWT."
        ),
        tags: ["java", "spring-boot", "spring-security", "jwt", "eureka", "spring-cloud", "mapstruct", "kafka", "hexagonal", "event-driven", "oracle", "postgres", "docker", "gitlab", "cicd", "aws"],
        featured: false,
        repo: "",
        nodes: [
          { id: "gw", label: "API Gateway", kind: "service", x: 12, y: 47,
            role: t("Single entry point: routing, JWT validation and rate limiting.",
              "Punto de entrada único: enrutamiento, validación de JWT y rate limiting."),
            protocols: ["HTTP", "JWT"],
            decision: t("Authentication is validated once at the edge; services trust propagated claims.",
              "Autenticación validada una vez en el borde; los servicios confían en claims propagados.") },
          { id: "eureka", label: "Eureka + Config", kind: "infra", x: 44, y: 18,
            role: t("Service discovery and centralized per-environment configuration.",
              "Descubrimiento de servicios y configuración centralizada por entorno."),
            protocols: ["Spring Cloud"],
            decision: t("Externalized configuration to deploy the same image to every environment.",
              "Configuración externalizada para desplegar la misma imagen en todos los entornos.") },
          { id: "svc", label: "Domain Services", kind: "core", x: 44, y: 76,
            role: t("Hexagonal services with MapStruct between DTOs and the domain model.",
              "Servicios hexagonales con MapStruct entre DTOs y modelo de dominio."),
            protocols: ["REST", "Kafka"],
            decision: t("Explicit inbound/outbound ports; MapStruct avoids error-prone manual mapping.",
              "Puertos de entrada/salida explícitos; MapStruct evita mapeos manuales propensos a errores.") },
          { id: "bus", label: "Kafka", kind: "broker", x: 78, y: 47,
            role: t("Integration events between domains.", "Eventos de integración entre dominios."),
            protocols: ["Topics", "Outbox"],
            decision: t("Asynchronous communication between domains to reduce temporal coupling.",
              "Comunicación asíncrona entre dominios para reducir acoplamiento temporal.") },
          { id: "db", label: "Oracle / PostgreSQL", kind: "data", x: 78, y: 82,
            role: t("Database per service.", "Base de datos por servicio."),
            protocols: ["JPA", "PL/SQL"],
            decision: t("Each service owns its schema.", "Cada servicio es dueño de su esquema.") }
        ],
        edges: [["gw", "eureka"], ["gw", "svc"], ["svc", "eureka"], ["svc", "bus"], ["svc", "db"]],
        adrs: [
          { title: t("Asynchronous events between domains", "Eventos asíncronos entre dominios"),
            problem: t("Chains of synchronous calls propagated failures between services.",
              "Cadenas de llamadas síncronas que propagaban fallos entre servicios."),
            rejected: t("Synchronous REST orchestration.", "Orquestación REST síncrona."),
            why: t("Kafka decouples availability between services, at the cost of eventual consistency.",
              "Kafka desacopla disponibilidad entre servicios, a cambio de consistencia eventual.") },
          { title: t("Edge security with JWT", "Seguridad en el borde con JWT"),
            problem: t("Authentication logic duplicated in every service.", "Lógica de autenticación duplicada en cada servicio."),
            rejected: t("Stateful sessions per service.", "Sesiones con estado por servicio."),
            why: t("Stateless signed tokens scale horizontally and centralize the policy.",
              "Tokens firmados sin estado escalan horizontalmente y centralizan la política.") }
        ]
      },

      /* ---------------- Proyectos públicos en GitHub ---------------- */
      {
        id: "picatron",
        title: "Picatron",
        kicker: ".NET 8 · Avalonia · MVVM",
        summary: t(
          "Offline photo and video organizer for Windows: indexes every drive, opens a browsable gallery in about 2 s with 20,000+ images and includes a forensic analyzer for hidden data.",
          "Organizador de fotos y videos offline para Windows: indexa todas las unidades, abre una galería navegable en unos 2 s con más de 20 000 imágenes e incluye un analizador forense de datos ocultos."
        ),
        tags: ["dotnet", "csharp", "avalonia", "mvvm", "modular-monolith", "security", "powershell"],
        featured: false,
        repo: "https://github.com/stragari02/picatron",
        nodes: [
          { id: "views", label: "Views + VirtualGallery", kind: "frontend", x: 10, y: 18,
            role: t("Avalonia views and a custom masonry gallery panel that only materializes cards near the viewport.",
              "Vistas Avalonia y un panel propio de galería en mosaico que sólo materializa las tarjetas cercanas al viewport."),
            protocols: ["Avalonia XAML", "Skia"],
            decision: t("Hand-written virtualized panel: Avalonia's panels target lists and grids and don't fit a masonry layout with columns of different heights.",
              "Panel virtualizado escrito a mano: los paneles de Avalonia están orientados a listas y rejillas y no sirven para un mosaico con columnas de alturas distintas.") },
          { id: "vm", label: "ViewModels", kind: "ui-state", x: 10, y: 82,
            role: t("All UI state in observable properties, split into partial classes by functional area.",
              "Todo el estado de la UI en propiedades observables, dividido en clases parciales por área funcional."),
            protocols: ["CommunityToolkit.Mvvm"],
            decision: t("Source generators instead of manual INotifyPropertyChanged: no runtime reflection cost.",
              "Generadores de código en lugar de INotifyPropertyChanged manual: sin coste de reflexión en ejecución.") },
          { id: "services", label: "Services", kind: "core", x: 36, y: 50,
            role: t("Pure file and image logic with no UI: thumbnails, file operations, duplicates, editor, video engine.",
              "Lógica pura de archivos e imagen sin UI: miniaturas, operaciones de archivo, duplicados, editor, motor de video."),
            protocols: ["SkiaSharp", "Windows Shell", "LibVLC"],
            decision: t("Kept apart from the UI so it can be tested and reused without opening a window.",
              "Separado de la UI para poder probarlo y reutilizarlo sin abrir una ventana.") },
          { id: "scanner", label: "Scanner + Watcher", kind: "service", x: 86, y: 14,
            role: t("Walks the drives in the background applying only differences; then the watcher batches file system events.",
              "Recorre las unidades en segundo plano aplicando sólo diferencias; después, el watcher agrupa eventos del sistema de archivos."),
            protocols: ["FileSystemWatcher", t("Drive hot-plug", "Hot-plug de unidades")],
            decision: t("Pictures and Desktop are indexed first, so the gallery has content within a second or two.",
              "Imágenes y Escritorio se indexan primero, así la galería tiene contenido en uno o dos segundos.") },
          { id: "analysis", label: t("Forensic analyzer", "Analizador forense"), kind: "service", x: 86, y: 50,
            role: t("Detects the real format by signature, tampered EXIF, data after the end of the image and LSB / JPEG-DCT steganography.",
              "Detecta el formato real por firma, EXIF manipulado, datos tras el final de la imagen y esteganografía LSB / JPEG-DCT."),
            protocols: [t("Custom parsers", "Parsers propios"), "SHA-256"],
            decision: t("Custom parsers: metadata libraries hide exactly the anomalies the analyzer needs to see.",
              "Parsers propios: las librerías de metadatos ocultan justo las anomalías que el analizador necesita ver.") },
          { id: "index", label: "index.bin + JSON", kind: "data", x: 86, y: 86,
            role: t("Compact binary index for instant reopening; user data in readable JSON.",
              "Índice binario compacto para reabrir al instante; datos del usuario en JSON legible."),
            protocols: [t("Binary", "Binario"), t("Atomic JSON", "JSON atómico")],
            decision: t("Atomic writes (temp file + rename) and an undo log before any destructive action.",
              "Escrituras atómicas (archivo temporal + renombrado) y registro de deshacer antes de cualquier acción destructiva.") }
        ],
        edges: [["views", "vm"], ["vm", "services"], ["services", "scanner"], ["services", "analysis"], ["services", "index"], ["scanner", "index"]],
        adrs: [
          { title: t("Custom virtualized gallery for 20,000+ images", "Galería virtualizada propia para más de 20 000 imágenes"),
            problem: t("One control per image and every thumbnail in memory made memory grow with the library size.",
              "Un control por imagen y todas las miniaturas en memoria hacían crecer la memoria con el tamaño de la biblioteca."),
            rejected: t("Avalonia's built-in virtualized panels (list and grid oriented).",
              "Paneles virtualizados integrados de Avalonia (orientados a listas y rejillas)."),
            why: t("VirtualGallery computes the whole masonry but only materializes what is visible, decodes thumbnails at on-screen width (multiples of 80 px) and releases them with hysteresis. In exchange, layout, keyboard and focus are maintained by hand.",
              "VirtualGallery calcula todo el mosaico pero sólo materializa lo visible, decodifica miniaturas al ancho en pantalla (múltiplos de 80 px) y las libera con histéresis. A cambio, el layout, el teclado y el foco se mantienen a mano.") },
          { title: t("Startup from ~6 s to ~1.8 s", "Arranque de ~6 s a ~1,8 s"),
            problem: t("The gallery took about 6 s to appear even when nothing had changed on disk.",
              "La galería tardaba unos 6 s en aparecer aunque nada hubiera cambiado en disco."),
            rejected: t("Creating every view at startup and waiting for the full drive scan.",
              "Crear todas las vistas al inicio y esperar a recorrer la unidad completa."),
            why: t("LazyView for rarely used dialogs, ReadyToRun in release and the Pictures folder first. The cost is a larger package due to precompiled code.",
              "LazyView para diálogos poco usados, ReadyToRun en release y la carpeta Imágenes primero. El coste es un paquete más grande por el código precompilado.") },
          { title: t("Avalonia vs. WPF and MAUI", "Avalonia frente a WPF y MAUI"),
            problem: t("A gallery-style app needs full control over custom panels and good drawing performance.",
              "Una app tipo galería necesita control total sobre paneles personalizados y buen rendimiento de dibujo."),
            rejected: t("WPF (Windows only, older drawing stack) and MAUI (weaker desktop support and layout control).",
              "WPF (sólo Windows, pila de dibujo antigua) y MAUI (soporte de escritorio y control de layout más débiles)."),
            why: t("Cross-platform XAML with a Skia renderer and full control of panels.",
              "XAML multiplataforma con renderizador Skia y control total de los paneles.") },
          { title: t("Single-process MVVM monolith", "Monolito MVVM de un solo proceso"),
            problem: t("Separate UI, state and heavy logic without adding unnecessary pieces.",
              "Separar UI, estado y lógica pesada sin añadir piezas innecesarias."),
            rejected: t("More layers or separate services.", "Más capas o servicios separados."),
            why: t("There is no server, multi-user state or deployment pipeline to justify them; strict Views / ViewModels / Services separation is enough to test the heavy code.",
              "No hay servidor, estado multiusuario ni pipeline de despliegue que los justifique; la separación estricta Views / ViewModels / Services basta para probar el código pesado.") }
        ]
      },
      {
        id: "des-telemetria",
        title: "des-telemetria",
        kicker: ".NET 8 · WinUI 3 · PowerShell",
        summary: t(
          "Windows desktop app that shows what your PC sends, what starts on its own and what takes up space, and lets you change it with a backup before every change so everything can be undone.",
          "App de escritorio para Windows que muestra qué envía tu PC, qué arranca solo y qué ocupa espacio, y permite cambiarlo con una copia de respaldo antes de cada cambio para poder deshacerlo todo."
        ),
        tags: ["dotnet", "csharp", "winui", "powershell", "modular-monolith", "security"],
        featured: false,
        repo: "https://github.com/stragari02/des-telemetria",
        nodes: [
          { id: "shell", label: "WinUI 3 Shell", kind: "frontend", x: 10, y: 18,
            role: t("Navigation, tool registry, themes, language and native dialogs.",
              "Navegación, registro de herramientas, temas, idioma y diálogos nativos."),
            protocols: ["WinUI 3", "Windows App SDK"],
            decision: t("Unpackaged app (no MSIX): runs from a folder, with no installer or store.",
              "App sin empaquetar (sin MSIX): se ejecuta desde una carpeta, sin instalación ni tienda.") },
          { id: "views", label: t("Per-tool views", "Views por herramienta"), kind: "frontend", x: 10, y: 82,
            role: t("Thin layer: calls Core, shows results and handles user input.",
              "Capa delgada: llama a Core, muestra resultados y gestiona la entrada del usuario."),
            protocols: ["XAML", "Activate / Deactivate"],
            decision: t("Each view is created on first open and stops timers and watchers when left.",
              "Cada vista se crea al abrirla por primera vez y detiene timers y watchers al salir.") },
          { id: "core", label: "Core", kind: "core", x: 36, y: 50,
            role: t("Scanner, change engine, backups, migration and each tool's logic, with no UI code.",
              "Escáner, motor de cambios, respaldos, migración y la lógica de cada herramienta, sin código de UI."),
            protocols: [t("Registry", "Registro"), t("Services", "Servicios"), "Task Scheduler COM", "Firewall COM", "WMI"],
            decision: t("Uses the same APIs as Windows: no third-party agents or hidden network traffic.",
              "Usa las mismas APIs que Windows: sin agentes de terceros ni tráfico de red oculto.") },
          { id: "ps", label: t("PowerShell module", "Módulo PowerShell"), kind: "cli", x: 86, y: 14,
            role: t("Audit, Apply and Revert scripts that use the same catalog, backups and translations as the app.",
              "Scripts Audit, Apply y Revert que usan el mismo catálogo, respaldos y traducciones que la app."),
            protocols: ["PowerShell 5.1"],
            decision: t("PowerShell 5.1 ships with every Windows 10/11: the scripts need nothing installed.",
              "PowerShell 5.1 viene en todo Windows 10/11: los scripts no necesitan instalar nada.") },
          { id: "catalog", label: "catalog.json", kind: "data", x: 86, y: 50,
            role: t("Defines what is checked: control type, how to read its state and the recommended value.",
              "Define qué se revisa: tipo de control, cómo leer su estado y el valor recomendado."),
            protocols: ["JSON"],
            decision: t("Adding a setting means adding a JSON entry, not writing code.",
              "Añadir un ajuste es añadir una entrada JSON, no escribir código.") },
          { id: "backups", label: "backups/*.json", kind: "data", x: 86, y: 86,
            role: t("Typed record of each control's previous state, including 'did not exist'.",
              "Registro tipado del estado anterior de cada control, incluido 'no existía'."),
            protocols: ["JSON"],
            decision: t("Revert reads the record, not the catalog, so it works even if the catalog entry changes.",
              "Revert lee el registro y no el catálogo, así funciona aunque la entrada del catálogo cambie.") }
        ],
        edges: [["shell", "views"], ["views", "core"], ["core", "catalog"], ["core", "backups"], ["ps", "catalog"], ["ps", "backups"]],
        adrs: [
          { title: t("Modular monolith instead of services", "Monolito modular en lugar de servicios"),
            problem: t("Single-user tool on a single machine, with no server and nothing to scale.",
              "Herramienta de un solo usuario en una sola máquina, sin servidor ni nada que escalar."),
            rejected: t("Splitting into services.", "Dividir en servicios."),
            why: t("It would only add moving parts and new ways to fail; boundaries live in the code (UI-free Core, Shell, thin views).",
              "Sólo añadiría piezas móviles y nuevas formas de fallar; los límites viven en el código (Core sin UI, Shell, vistas delgadas).") },
          { title: t("Every change reversible from two front ends", "Cada cambio reversible desde dos front ends"),
            problem: t("The app and the scripts change the same settings, and a change made in one must be undoable from the other months later.",
              "La app y los scripts cambian los mismos ajustes, y un cambio hecho en uno debe poder deshacerse desde el otro meses después."),
            rejected: t("Storing only the current value or relying on the catalog to revert.",
              "Guardar sólo el valor actual o depender del catálogo para revertir."),
            why: t("A typed backup per control before writing anything; Revert replays that record. It costs more writes and more code per control type, acceptable for a tool whose promise is being able to go back.",
              "Respaldo tipado por control antes de escribir nada; Revert reproduce ese registro. Cuesta más escrituras y más código por tipo de control, aceptable para una herramienta cuya promesa es poder volver atrás.") },
          { title: t("Data-driven settings", "Ajustes guiados por datos"),
            problem: t("Hundreds of controls spread across registry, services, tasks and firewall.",
              "Cientos de controles repartidos entre registro, servicios, tareas y firewall."),
            rejected: t("Hard-coding each setting in C#.", "Codificar cada ajuste en C#."),
            why: t("catalog.json declares each control; rules only activate if the scanner finds the matching program or vendor.",
              "catalog.json declara cada control; las reglas sólo se activan si el escáner encuentra el programa o fabricante correspondiente.") },
          { title: t("One translation source for C# and PowerShell 5.1", "Una sola traducción para C# y PowerShell 5.1"),
            problem: t("The same strings in two languages for the app and the scripts, without two copies drifting apart.",
              "Las mismas cadenas en dos idiomas para la app y los scripts, sin dos copias que se desincronicen."),
            rejected: t(".resw / .resx files (impractical from PowerShell).", "Archivos .resw / .resx (poco prácticos desde PowerShell)."),
            why: t("Flat JSON with the English text as key and automated checks for keys and placeholders. The cost: changing an English sentence forces updating its translation.",
              "JSON plano con el texto en inglés como clave y comprobaciones automáticas de claves y marcadores. El coste: cambiar una frase en inglés obliga a actualizar su traducción.") }
        ]
      },
      {
        id: "nova",
        title: "NOVA: Salto Estelar",
        kicker: "Phaser 3 · TypeScript · Vite",
        summary: t(
          "2D platformer built for learning: 8 worlds with a map and about 90 challenges, with original art, characters and levels. Playable web version; native MonoGame version planned.",
          "Juego de plataformas 2D con fines de aprendizaje: 8 mundos con mapa y unos 90 retos, con arte, personajes y niveles propios. Versión web jugable; versión nativa en MonoGame planificada."
        ),
        tags: ["typescript", "phaser", "vite", "gamedev", "node", "csharp"],
        featured: false,
        repo: "https://github.com/stragari02/nova-salto-estelar",
        nodes: [
          { id: "gen", label: "tools/gen-data", kind: "tooling", x: 10, y: 18,
            role: t("Node script that generated the initial world and level JSON.",
              "Script Node que generó los JSON iniciales de mundos y niveles."),
            protocols: ["Node.js (.mjs)"],
            decision: t("Data is generated and then edited as files, not hand-written from scratch.",
              "Los datos se generan y luego se editan como archivos, no se escriben a mano desde cero.") },
          { id: "shared", label: "shared/ (JSON)", kind: "data", x: 10, y: 74,
            role: t("Data shared by both versions: worlds.json (8 worlds, 90 challenges) and levels as ASCII maps.",
              "Datos comunes a ambas versiones: worlds.json (8 mundos, 90 retos) y niveles como mapas ASCII."),
            protocols: ["JSON", t("ASCII maps", "Mapas ASCII")],
            decision: t("A single level source for the web and native versions.",
              "Una sola fuente de niveles para la versión web y la nativa.") },
          { id: "web", label: "Web: Phaser 3 + TS", kind: "frontend", x: 48, y: 26,
            role: t("Playable web version (level 1-1) with keyboard controls, world map and pause.",
              "Versión web jugable (nivel 1-1) con controles de teclado, mapa de mundos y pausa."),
            protocols: ["Phaser 3", "TypeScript", "Vite"],
            decision: t("Typed TypeScript on top of Phaser, with Vite for fast development.",
              "TypeScript tipado sobre Phaser, con Vite para desarrollo rápido.") },
          { id: "art", label: t("Art in code", "Arte por código"), kind: "service", x: 48, y: 78,
            role: t("Nova and the enemies are drawn in code (NovaSprites, EnemySprites, TextureFactory).",
              "Nova y los enemigos se dibujan por código (NovaSprites, EnemySprites, TextureFactory)."),
            protocols: [t("Generated textures", "Texturas generadas"), "overrides.json"],
            decision: t("Any sprite can be replaced by a PNG registered under the same key in overrides.json.",
              "Cualquier sprite se puede reemplazar por un PNG registrándolo con la misma clave en overrides.json.") },
          { id: "native", label: t("Native: MonoGame", "Nativa: MonoGame"), kind: "planned", x: 84, y: 50,
            role: t("Native C# version with MonoGame, pending (phase 4 of the plan).",
              "Versión nativa en C# con MonoGame, pendiente (fase 4 del plan)."),
            protocols: ["C#", "MonoGame"],
            decision: t("Will reuse the same shared/ data as the web version.",
              "Reutilizará los mismos datos de shared/ que la versión web.") }
        ],
        edges: [["gen", "shared"], ["shared", "web"], ["shared", "native"], ["art", "web"]],
        adrs: [
          { title: t("Levels shared as JSON across versions", "Niveles compartidos en JSON entre versiones"),
            problem: t("Two versions of the game (web and native) must have the same worlds and levels.",
              "Dos versiones del juego (web y nativa) deben tener los mismos mundos y niveles."),
            rejected: t("Defining levels inside each engine's code.", "Definir los niveles dentro del código de cada motor."),
            why: t("A single source in shared/: ASCII maps are readable and easy to diff in git, and each engine only interprets them.",
              "Una sola fuente en shared/: los mapas ASCII son legibles y fáciles de comparar en git, y cada motor sólo los interpreta.") },
          { title: t("Code-generated art with PNG overrides", "Arte generado por código con reemplazo por PNG"),
            problem: t("Iterate on character and enemy design without depending on finished assets.",
              "Iterar el diseño de personajes y enemigos sin depender de assets terminados."),
            rejected: t("Using only static sprites from the start.", "Usar sólo sprites estáticos desde el inicio."),
            why: t("Art in code allows fast design tweaks, and overrides.json lets any texture be replaced by a custom PNG with the same key.",
              "El arte por código permite ajustar diseños rápido, y overrides.json deja sustituir cualquier textura por un PNG propio con la misma clave.") }
        ]
      }
    ],

    /* ------------------------------------------------------------------ *
     * CV (mismo contenido que el .docx optimizado para ATS).
     * El teléfono se omite a propósito en la versión web.
     * ------------------------------------------------------------------ */
    cv: {
      en: {
        title: "Senior Full Stack Software Engineer",
        location: "Cochabamba, Bolivia (Open to Remote)",
        summary: "Senior Full Stack Software Engineer with 14+ years of experience turning complex requirements into modular, integrable, production-ready backend and full stack solutions. Combines architectural design with hands-on execution, from technical definition through development and delivery. Specialized in decoupled systems (Hexagonal / Clean Architecture), microservices and microfrontends, real-time collaborative editing (Yjs, CRDT) and cross-platform integration of micro-applications built with Java / Spring Boot, C# / .NET, Node.js, Angular and React. Complemented by 2.5 years as Scrum Master leading a 15-member multidisciplinary team.",
        skills: [
          ["Backend & Architecture", "Java (17/21), Spring Boot, Spring Security, Spring Cloud (Eureka, Config), MapStruct, C# / .NET (ASP.NET Core, Entity Framework), Node.js, NestJS, Express, PHP, REST APIs, Microservices, JWT, OAuth 2.0, Kafka, WebSockets (STOMP), Hexagonal / Onion / Clean Architecture, Event-Driven Architecture, Yjs (CRDT)."],
          ["Frontend", "Angular (17/18/20), React, Next.js, TypeScript, JavaScript (ES6+), RxJS, NgRx, Signals, Redux, Microfrontends (Native Federation / Module Federation, Web Components), SCSS, HTML5."],
          ["Data, Cloud & DevOps", "PostgreSQL, SQL Server, MySQL, Oracle (PL/SQL), MongoDB, Redis, Couchbase, Docker, AWS (CodeCommit, CodeBuild, CodePipeline, Bedrock), Azure, CI/CD, Jenkins, TeamCity, Git, GitLab."]
        ],
        jobs: [
          { role: "Frontend Developer", company: "DigitalHarbor", period: "November 2025 – May 2026",
            tech: "Angular 18, CSS, Spring Boot, Java, MongoDB, Yjs (CRDT), Kafka, Docker, Module Federation, Native Federation, REST APIs, JWT, JUnit, Scrum",
            bullets: [
              "Designed and implemented an architecture of independent micro-applications, each with its own frontend, backend, REST API, and database, enabling seamless on-demand integration into platforms built on different technologies.",
              "Architected a modular Spring Boot backend following Hexagonal principles (Rest, Adapter, Core, and Repository layers), decoupling business logic from external frameworks to ensure maintainability and testability.",
              "Enabled communication between micro-applications and host applications using Native Federation and Angular Module Federation, adding new capabilities without coupling them to the core architecture and allowing integration with hosts built on other technologies.",
              "Resolved consistency and conflict issues in real-time collaborative editing using Yjs (CRDT) and implemented REST-based snapshotting to restore previous editing states.",
              "Optimized real-time synchronization memory usage by designing Time-To-Live (TTL) and tombstoning lifecycle policies for CRDT objects and related states, preventing memory leaks during extended user sessions.",
              "Defined the unit testing strategy (JUnit) for core business logic, reducing continuous refactoring overhead and ensuring backend stability.",
              "Authored technical architecture guidelines and comprehensive documentation for designing micro-applications and seamlessly integrating them into host platforms via Native Federation.",
              "Engineered distributed JWT-based authentication and authorization to ensure secure, stateless communication between the host application and micro-applications."
            ] },
          { role: "Full Stack Developer", company: "FFactory", period: "October 2024 – July 2025",
            tech: "NestJS, Next.js, React, Node.js, TypeScript, CSS, MongoDB, Amazon Bedrock, AWS CodeCommit, CodeBuild, CodePipeline, Docker",
            bullets: [
              "Integrated Amazon Bedrock as a microservice to generate automated answers to questions asked during virtual meetings, so speakers no longer had to interrupt their presentations.",
              "Designed an architecture capable of handling multiple concurrent meetings and interactions on a single server without request loss.",
              "Modernized the UI and workflows to make controls more intuitive; reduced database query response times by 5% and implemented preloading strategies to accelerate initial rendering."
            ] },
          { role: "Software Engineer | Full Stack & Frontend", company: "Jalasoft", period: "March 2014 – July 2024",
            tech: "JavaScript (ES6+), Angular, Redux, C# / .NET, MUI, Node.js, Express, SQL Server, MySQL, MongoDB, PostgreSQL, OAuth 2.0, REST APIs, WebSockets, Docker, Karma, Jasmine, Leaflet, OpenVidu, Scrum, GitHub, GitLab, CI/CD, Jenkins, NUnit",
            legacy: "PHP, CodeIgniter, Knockout.js",
            bullets: [
              "Served as Scrum Master for 2.5 years, leading a 15-member multidisciplinary team across core development, device integration, reporting, QA, architecture and product; facilitated onboarding and code reviews, tracked daily progress and coordinated weekly goals and project scope.",
              "Led technical onboarding and mentored incoming engineers through rigorous code reviews, emphasizing performance optimization, client-side memory management, and efficient rendering strategies.",
              "Accelerated data retrieval by 10% through API and query optimization (caching, filtering and stored procedures for cost and status calculations) in a purchasing web application.",
              "Designed and implemented unit and integration testing strategies for core business logic, reducing refactoring overhead and improving backend stability.",
              "Improved activity scheduling time by 15% by optimizing system logic and separating concerns.",
              "Architected a real-time 3D indoor positioning system using Leaflet, WebSockets and Redux, enabling dynamic tracking and interactive visualization of assets and personnel in complex indoor environments.",
              "Improved loading performance of video meeting components in Angular through caching and preloading.",
              "Achieved 100% unit test coverage for the virtual environment module and integrated test suites for the video conferencing features.",
              "Implemented text-to-speech features for a tourism platform to improve user interaction; expanded frontend test coverage with Jasmine/Karma and added end-to-end integration tests with Karma and NUnit.",
              "Streamlined the CI/CD pipeline by optimizing Docker container builds and hosting an internal artifact repository server, reducing deployment times across Dev, QA, and Production environments by up to 80%.",
              "Improved content rendering across screen sizes by 5% by simplifying the objects used to build templates.",
              "Optimized attendance report generation by 5% through separation of concerns and stored procedures that recalculate hours per activity.",
              "Developed APIs and guided the creation of an SDK for RFID devices and biometric sensors, enabling third-party integrations and real-time reporting."
            ] },
          { role: "Systems Engineering Intern", company: "Fundación Jala", period: "November 2013 – March 2014",
            tech: "JavaScript, C#, RFID, XML, CSV, Node.js, AngularJS",
            bullets: [
              "Contributed to the Full Stack development of an RFID access control platform, incorporating XML and CSV reporting modules to strengthen data traceability."
            ] },
          { role: "Full Stack Developer", company: "Skidi-On", period: "July 2010 – December 2012",
            tech: "Web Development, Server Migration, Booking Systems, PHP, MySQL, WordPress",
            bullets: [
              "Developed web platforms for news aggregation and hotel reservations, modernized user interfaces, executed server migrations, and optimized availability and rates logic."
            ] }
        ],
        education: [
          ["Bachelor’s Degree in Systems Engineering", "Universidad Católica Boliviana “San Pablo”, Cochabamba (2019)"],
          ["Jalasoft Certified Software Development Professional", "Fundación Jala, Cochabamba (2015)"],
          ["Associate Degree in Programming (Técnico Medio)", "Instituto C.E.C., La Paz (2003)"]
        ],
        certs: [
          "Microsoft Certified Professional (MCPS)",
          "Microsoft Technology Associate (MTA): Software, Web, .NET, and Windows Development Fundamentals",
          "HTML Essentials – Cisco (2025)",
          "Additional training in Python, Artificial Intelligence, and Cybersecurity (2025)"
        ],
        extra: [
          ["UI & Tools", "Redux, MUI, Kendo UI, Knockout.js, HTML5, CSS3, Bootstrap, Monaco Editor, GitHub, GitLab, Postman"],
          ["Methodologies", "Scrum, Agile, User Story Management, Code Review, Mentoring, Trello, Pivotal Tracker"]
        ],
        languages: [["Spanish", "Native"], ["English", "Professional Working Proficiency"]]
      },
      es: {
        title: "Ingeniero de Software Full Stack Senior",
        location: "Cochabamba, Bolivia (disponible para trabajo remoto)",
        summary: "Ingeniero de Software Full Stack Senior con más de 14 años de experiencia transformando requerimientos complejos en soluciones backend y full stack modulares, integrables y listas para producción. Combina el diseño arquitectónico con la ejecución práctica, desde la definición técnica hasta el desarrollo y la entrega. Especializado en sistemas desacoplados (arquitectura Hexagonal / Clean), microservicios y microfrontends, edición colaborativa en tiempo real (Yjs, CRDT) e integración multiplataforma de microaplicaciones construidas con Java / Spring Boot, C# / .NET, Node.js, Angular y React. Complementa su perfil con 2,5 años como Scrum Master liderando un equipo multidisciplinario de 15 personas.",
        skills: [
          ["Backend y Arquitectura", "Java (17/21), Spring Boot, Spring Security, Spring Cloud (Eureka, Config), MapStruct, C# / .NET (ASP.NET Core, Entity Framework), Node.js, NestJS, Express, PHP, APIs REST, Microservicios, JWT, OAuth 2.0, Kafka, WebSockets (STOMP), Arquitectura Hexagonal / Onion / Clean, Arquitectura orientada a eventos, Yjs (CRDT)."],
          ["Frontend", "Angular (17/18/20), React, Next.js, TypeScript, JavaScript (ES6+), RxJS, NgRx, Signals, Redux, Microfrontends (Native Federation / Module Federation, Web Components), SCSS, HTML5."],
          ["Datos, Cloud y DevOps", "PostgreSQL, SQL Server, MySQL, Oracle (PL/SQL), MongoDB, Redis, Couchbase, Docker, AWS (CodeCommit, CodeBuild, CodePipeline, Bedrock), Azure, CI/CD, Jenkins, TeamCity, Git, GitLab."]
        ],
        jobs: [
          { role: "Desarrollador Frontend", company: "DigitalHarbor", period: "Noviembre 2025 – Mayo 2026",
            tech: "Angular 18, CSS, Spring Boot, Java, MongoDB, Yjs (CRDT), Kafka, Docker, Module Federation, Native Federation, APIs REST, JWT, JUnit, Scrum",
            bullets: [
              "Diseñé e implementé una arquitectura de microaplicaciones independientes, cada una con su propio frontend, backend, API REST y base de datos, lo que permitió integrarlas bajo demanda y sin fricción en plataformas construidas con distintas tecnologías.",
              "Diseñé un backend modular en Spring Boot siguiendo los principios de la arquitectura Hexagonal (capas Rest, Adapter, Core y Repository), desacoplando la lógica de negocio de los frameworks externos para garantizar la mantenibilidad y la testeabilidad.",
              "Habilité la comunicación entre las microaplicaciones y las aplicaciones anfitrionas mediante Native Federation y Angular Module Federation, añadiendo nuevas capacidades sin acoplarlas a la arquitectura central y permitiendo la integración con anfitriones construidos en otras tecnologías.",
              "Resolví problemas de consistencia y conflictos en la edición colaborativa en tiempo real con Yjs (CRDT) e implementé snapshots mediante APIs REST para restaurar estados de edición anteriores.",
              "Optimicé el uso de memoria de la sincronización en tiempo real diseñando políticas de ciclo de vida con Time-To-Live (TTL) y tombstoning para los objetos CRDT y sus estados relacionados, evitando fugas de memoria en sesiones de usuario prolongadas.",
              "Definí la estrategia de pruebas unitarias (JUnit) para la lógica de negocio central, reduciendo el esfuerzo de refactorización continua y garantizando la estabilidad del backend.",
              "Redacté lineamientos de arquitectura técnica y documentación completa para diseñar microaplicaciones e integrarlas sin fricción en plataformas anfitrionas mediante Native Federation.",
              "Diseñé la autenticación y autorización distribuidas basadas en JWT para garantizar una comunicación segura y sin estado entre la aplicación anfitriona y las microaplicaciones."
            ] },
          { role: "Desarrollador Full Stack", company: "FFactory", period: "Octubre 2024 – Julio 2025",
            tech: "NestJS, Next.js, React, Node.js, TypeScript, CSS, MongoDB, Amazon Bedrock, AWS CodeCommit, CodeBuild, CodePipeline, Docker",
            bullets: [
              "Integré Amazon Bedrock como microservicio para generar respuestas automáticas a las preguntas planteadas en reuniones virtuales, de modo que los expositores ya no tuvieran que interrumpir sus presentaciones.",
              "Diseñé una arquitectura capaz de gestionar múltiples reuniones e interacciones concurrentes en un solo servidor sin pérdida de solicitudes.",
              "Modernicé la interfaz y los flujos de trabajo para que los controles fueran más intuitivos; reduje en un 5% los tiempos de respuesta de las consultas a la base de datos e implementé estrategias de precarga para acelerar el renderizado inicial."
            ] },
          { role: "Ingeniero de Software | Full Stack y Frontend", company: "Jalasoft", period: "Marzo 2014 – Julio 2024",
            tech: "JavaScript (ES6+), Angular, Redux, C# / .NET, MUI, Node.js, Express, SQL Server, MySQL, MongoDB, PostgreSQL, OAuth 2.0, APIs REST, WebSockets, Docker, Karma, Jasmine, Leaflet, OpenVidu, Scrum, GitHub, GitLab, CI/CD, Jenkins, NUnit",
            legacy: "PHP, CodeIgniter, Knockout.js",
            bullets: [
              "Me desempeñé como Scrum Master durante 2,5 años, liderando un equipo multidisciplinario de 15 personas en desarrollo core, integración de dispositivos, reportes, QA, arquitectura y producto; facilité el onboarding y las revisiones de código, hice el seguimiento diario del avance y coordiné los objetivos semanales y el alcance del proyecto.",
              "Lideré el onboarding técnico y fui mentor de los nuevos ingenieros mediante revisiones de código rigurosas, con énfasis en la optimización del rendimiento, la gestión de memoria en el cliente y estrategias de renderizado eficientes.",
              "Aceleré en un 10% la obtención de datos optimizando APIs y consultas (caché, filtrado y procedimientos almacenados para el cálculo de costos y estados) en una aplicación web de compras.",
              "Diseñé e implementé estrategias de pruebas unitarias y de integración para la lógica de negocio central, reduciendo el esfuerzo de refactorización y mejorando la estabilidad del backend.",
              "Mejoré en un 15% el tiempo de programación de actividades optimizando la lógica del sistema y separando responsabilidades.",
              "Diseñé un sistema de posicionamiento 3D en interiores en tiempo real con Leaflet, WebSockets y Redux, que permitió el seguimiento dinámico y la visualización interactiva de activos y personal en entornos interiores complejos.",
              "Mejoré el rendimiento de carga de los componentes de videoconferencia en Angular mediante caché y precarga.",
              "Alcancé un 100% de cobertura de pruebas unitarias en el módulo de entorno virtual e integré suites de pruebas para las funcionalidades de videoconferencia.",
              "Implementé funcionalidades de texto a voz (text-to-speech) en una plataforma de turismo para mejorar la interacción del usuario; amplié la cobertura de pruebas de frontend con Jasmine/Karma y añadí pruebas de integración de extremo a extremo con Karma y NUnit.",
              "Optimicé el pipeline de CI/CD agilizando la construcción de contenedores Docker y alojando un servidor interno de repositorio de artefactos, lo que redujo hasta en un 80% los tiempos de despliegue en los entornos de Desarrollo, QA y Producción.",
              "Mejoré en un 5% el renderizado de contenido en distintos tamaños de pantalla simplificando los objetos usados para construir las plantillas.",
              "Optimicé en un 5% la generación de reportes de asistencia mediante la separación de responsabilidades y procedimientos almacenados que recalculan las horas por actividad.",
              "Desarrollé APIs y guié la creación de un SDK para dispositivos RFID y sensores biométricos, habilitando integraciones de terceros y reportes en tiempo real."
            ] },
          { role: "Pasante de Ingeniería de Sistemas", company: "Fundación Jala", period: "Noviembre 2013 – Marzo 2014",
            tech: "JavaScript, C#, RFID, XML, CSV, Node.js, AngularJS",
            bullets: [
              "Contribuí al desarrollo Full Stack de una plataforma de control de acceso RFID, incorporando módulos de reportes en XML y CSV para reforzar la trazabilidad de los datos."
            ] },
          { role: "Desarrollador Full Stack", company: "Skidi-On", period: "Julio 2010 – Diciembre 2012",
            tech: "Desarrollo web, Migración de servidores, Sistemas de reservas, PHP, MySQL, WordPress",
            bullets: [
              "Desarrollé plataformas web de agregación de noticias y de reservas hoteleras, modernicé interfaces de usuario, ejecuté migraciones de servidores y optimicé la lógica de disponibilidad y tarifas."
            ] }
        ],
        education: [
          ["Licenciatura en Ingeniería de Sistemas", "Universidad Católica Boliviana “San Pablo”, Cochabamba (2019)"],
          ["Profesional en Desarrollo de Software certificado por Jalasoft", "Fundación Jala, Cochabamba (2015)"],
          ["Técnico Medio en Programación", "Instituto C.E.C., La Paz (2003)"]
        ],
        certs: [
          "Microsoft Certified Professional (MCPS)",
          "Microsoft Technology Associate (MTA): Fundamentos de Desarrollo de Software, Web, .NET y Windows",
          "HTML Essentials – Cisco (2025)",
          "Formación complementaria en Python, Inteligencia Artificial y Ciberseguridad (2025)"
        ],
        extra: [
          ["UI y herramientas", "Redux, MUI, Kendo UI, Knockout.js, HTML5, CSS3, Bootstrap, Monaco Editor, GitHub, GitLab, Postman"],
          ["Metodologías", "Scrum, Desarrollo Ágil, Gestión de Historias de Usuario, Revisión de Código, Mentoría, Trello, Pivotal Tracker"]
        ],
        languages: [["Español", "Nativo"], ["Inglés", "Nivel profesional"]]
      }
    }
  };

  /* Cuerpo JSON que muestra la consola API del hero (GET /api/v1/aboutme/). */
  const P = window.PROFILE;
  P.aboutme = {
    title: P.role,
    location: P.location,
    timezone: "America/La_Paz (UTC-4)",
    availability: {
      status: "open",
      roles: ["Senior Fullstack Engineer", "Technical Lead", "Backend/Frontend Architect"],
      modality: t("remote", "remoto"),
      regions: ["LATAM", t("International", "Internacional")]
    },
    experience: {
      years: 14,
      leadership: { role: "Scrum Master & Technical Lead", years: 2.5, teamSize: 15 }
    },
    focus: [
      t("Modular architecture", "Arquitectura modular"),
      t("End-to-end delivery", "Entrega end-to-end"),
      t("Real-time systems", "Sistemas en tiempo real"),
      t("Technical leadership", "Liderazgo técnico")
    ],
    coreStack: {
      frontend: ["Angular", "React", "TypeScript", "RxJS", "NgRx"],
      backend: ["Java 21", "Spring Boot", ".NET 8", "Node.js"],
      architecture: ["Hexagonal", "Clean", "Event-Driven", "Microfrontends"],
      data: ["PostgreSQL", "SQL Server", "Oracle", "MongoDB", "Redis"],
      devops: ["Docker", "CI/CD", "AWS", "Azure"]
    },
    languages: { es: "native", en: "professional" },
    links: {
      github: P.links.github,
      linkedin: P.links.linkedin,
      email: P.links.email
    }
  };
})();
