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
      websocket: "WebSocket / STOMP", sse: "REST + SSE", kafka: "Kafka", dotnet: ".NET / ASP.NET Core",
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
      { group: "Backend / APIs", items: ["java", "spring-boot", "spring-security", "jwt", "eureka", "spring-cloud", "mapstruct", "websocket", "sse", "kafka", "dotnet", "csharp", "ef", "node", "php"] },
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
          "Multi-user code editor with live cursors and conflict-free merging (Yjs), built as a pluggable microfrontend platform over Kafka, using REST + SSE instead of WebSockets.",
          "Editor de código multiusuario con cursores en vivo y fusión sin conflictos (Yjs), construido como plataforma de microfrontends enchufables sobre Kafka, con REST + SSE en lugar de WebSockets."
        ),
        tags: ["angular", "microfrontends", "native-federation", "monaco", "crdt", "signals", "typescript", "java", "spring-boot", "spring-cloud", "jwt", "sse", "kafka", "redis", "mongodb", "node", "event-driven", "hexagonal", "docker"],
        featured: true,
        repo: "https://github.com/stragari02/microAppAR",
        nodes: [
          { id: "host", label: "Host shell", kind: "frontend", x: 10, y: 18,
            role: t("Angular 21 shell (zoneless, signals): login, tabs / split / modal workspace and a plugin loader driven by a manifest.",
              "Shell en Angular 21 (zoneless, signals): login, workspace con pestañas / split / modal y un cargador de plugins guiado por un manifiesto."),
            protocols: ["Native Federation", "@platform/plugin-sdk"],
            decision: t("Framework-agnostic contract mount(element, ctx) → { destroy() }; if a plugin is down the host shows error + retry and the rest of the workspace keeps working.",
              "Contrato agnóstico de framework mount(element, ctx) → { destroy() }; si un plugin cae, el host muestra error + reintento y el resto del workspace sigue funcionando.") },
          { id: "editor", label: "Editor plugin", kind: "frontend", x: 10, y: 82,
            role: t("Native Federation remote with Monaco bound to a Yjs document; each mount gets its own instanceId, stream and state.",
              "Remoto de Native Federation con Monaco enlazado a un documento Yjs; cada montaje tiene su propio instanceId, stream y estado."),
            protocols: ["Yjs + Awareness", "Monaco", "Signals"],
            decision: t("Monaco's CSS injected as a string and its worker created from a same-origin blob:, so the editor runs inside a cross-origin remote.",
              "El CSS de Monaco se inyecta como texto y su worker se crea desde un blob: del mismo origen, para que el editor funcione dentro de un remoto de otro origen.") },
          { id: "gateway", label: "API Gateway", kind: "infra", x: 40, y: 22,
            role: t("Spring Cloud Gateway: JWT validation, CORS and routing to auth-service, workspaces-host and editor-service, configured from Config Server.",
              "Spring Cloud Gateway: validación de JWT, CORS y enrutamiento a auth-service, workspaces-host y editor-service, configurado desde Config Server."),
            protocols: ["JWT", "REST + SSE"],
            decision: t("Strips identity headers sent by the client and re-injects them from the validated token.",
              "Elimina las cabeceras de identidad enviadas por el cliente y las vuelve a inyectar desde el token validado.") },
          { id: "service", label: "editor-service", kind: "service", x: 40, y: 78,
            role: t("Hexagonal Spring Boot service: checks role and pause status, dedups by eventId, assigns a monotonic seq, publishes to Kafka and serves the SSE streams.",
              "Servicio Spring Boot hexagonal: verifica rol y estado de pausa, deduplica por eventId, asigna un seq monótono, publica en Kafka y sirve los streams SSE."),
            protocols: ["REST + SSE", t("Virtual threads", "Hilos virtuales")],
            decision: t("Domain and use cases in plain Java with no Spring, Kafka or Mongo imports: the ordering logic is unit-tested without containers.",
              "Dominio y casos de uso en Java puro, sin imports de Spring, Kafka ni Mongo: la lógica de orden se prueba con tests unitarios sin contenedores.") },
          { id: "kafka", label: "Kafka", kind: "broker", x: 86, y: 14,
            role: t("Deltas, events and awareness topics keyed by resourceId: ordered per document, durable and replayable.",
              "Topics de deltas, eventos y awareness con clave resourceId: ordenados por documento, durables y reproducibles."),
            protocols: [t("Key = resourceId", "Clave = resourceId"), "Consumer groups", "DLT"],
            decision: t("One group persists once and another (one per node) fans out to every SSE connection; at-least-once is safe because Yjs updates are idempotent.",
              "Un grupo persiste una vez y otro (uno por nodo) reparte a cada conexión SSE; at-least-once es seguro porque los updates de Yjs son idempotentes.") },
          { id: "compactor", label: "editor-compactor", kind: "service", x: 86, y: 50,
            role: t("Node.js sidecar that merges snapshot + deltas into a new snapshot every 15 edits or when a document is paused.",
              "Sidecar en Node.js que fusiona snapshot + deltas en un nuevo snapshot cada 15 ediciones o cuando un documento se pausa."),
            protocols: ["kafkajs", "yjs"],
            decision: t("Merging in JS with Yjs itself avoids a second, less mature CRDT implementation on the JVM.",
              "Fusionar en JS con el propio Yjs evita una segunda implementación de CRDT, menos madura, en la JVM.") },
          { id: "store", label: "Redis + MongoDB", kind: "data", x: 86, y: 86,
            role: t("Redis for seq, dedup keys, locks and activity (Lua scripts); MongoDB for resources, deltas, snapshots and workspaces.",
              "Redis para seq, claves de deduplicación, locks y actividad (scripts Lua); MongoDB para recursos, deltas, snapshots y workspaces."),
            protocols: ["Lua", t("Optimistic versioning (ETag)", "Versionado optimista (ETag)")],
            decision: t("Deltas are read before the snapshot and the compactor deletes only what it merged: no locks on the read path.",
              "Se leen los deltas antes que el snapshot y el compactador borra sólo lo que fusionó: sin locks en la ruta de lectura.") }
        ],
        edges: [["host", "editor"], ["host", "gateway"], ["editor", "gateway"], ["gateway", "service"], ["service", "kafka"], ["service", "store"], ["kafka", "compactor"], ["compactor", "store"]],
        adrs: [
          { title: t("CRDT (Yjs) vs. Operational Transformation", "CRDT (Yjs) frente a Operational Transformation"),
            problem: t("Concurrent edits without losing work, even on flaky networks.",
              "Ediciones concurrentes sin perder trabajo, incluso con redes inestables."),
            rejected: t("OT with a central server that understands every operation.", "OT con un servidor central que entiende cada operación."),
            why: t("Yjs merges are deterministic, idempotent and commutative: the server only stores and relays bytes, and duplicates or reordering are harmless.",
              "Las fusiones de Yjs son deterministas, idempotentes y conmutativas: el servidor sólo guarda y retransmite bytes, y los duplicados o el desorden no causan daño.") },
          { title: t("REST + SSE instead of WebSockets", "REST + SSE en lugar de WebSockets"),
            problem: t("Corporate gateways and proxies make long-lived WebSockets painful.",
              "Los gateways y proxies corporativos complican los WebSockets de larga duración."),
            rejected: t("One WebSocket per app with shared global state.", "Un WebSocket por aplicación con estado global compartido."),
            why: t("REST for writes and SSE over fetch for reads: works through standard proxies, keeps the JWT in a header and replays with Last-Event-ID on reconnect.",
              "REST para escrituras y SSE sobre fetch para lecturas: atraviesa proxies estándar, mantiene el JWT en una cabecera y reproduce con Last-Event-ID al reconectar.") },
          { title: t("Microfrontends with Native Federation", "Microfrontends con Native Federation"),
            problem: t("The editor must ship and version independently, and mount several times (tab, split, modal) without leaking state.",
              "El editor debe desplegarse y versionarse por separado, y montarse varias veces (pestaña, split, modal) sin filtrar estado."),
            rejected: t("Webpack Module Federation runtime.", "Runtime de Module Federation de Webpack."),
            why: t("Standards-based (ES modules + import maps) and aligned with Angular's esbuild builder, at the cost of managing shared dependency versions.",
              "Basado en estándares (módulos ES + import maps) y alineado con el builder esbuild de Angular, a cambio de gestionar versiones de dependencias compartidas.") },
          { title: t("Hexagonal editor-service", "editor-service hexagonal"),
            problem: t("Tricky per-document ordering logic and a transport that might change.",
              "Lógica de orden por documento delicada y un transporte que podía cambiar."),
            rejected: t("Use cases coupled to Spring, Kafka and MongoDB.", "Casos de uso acoplados a Spring, Kafka y MongoDB."),
            why: t("Ports isolate the domain: ordering is unit-testable without containers, and REST + SSE could be swapped without touching the core.",
              "Los puertos aíslan el dominio: el orden se prueba sin contenedores y REST + SSE podría reemplazarse sin tocar el núcleo.") }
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
        id: "sales-dashboard",
        title: t("Sales dashboard", "Panel de ventas"),
        kicker: "React 19 · TypeScript · Vite",
        summary: t(
          "Dashboard for a small online store: orders, payments, stock and metrics, with search, undo, dark mode and two languages. Runs without a backend over sample data.",
          "Panel para una tienda en línea pequeña: pedidos, pagos, stock y métricas, con buscador, deshacer, modo oscuro y dos idiomas. Funciona sin servidor, con datos de ejemplo."
        ),
        tags: ["react", "typescript", "vite"],
        featured: false,
        repo: "https://github.com/stragari02/sales-dashboard",
        demo: "sales-dashboard/",
        nodes: [
          { id: "views", label: t("Screens", "Pantallas"), kind: "frontend", x: 14, y: 24,
            role: t("Overview, orders, payments and products, with a detail panel and a phone layout.",
              "Resumen, pedidos, pagos y productos, con panel de detalle y versión para celular."),
            protocols: ["React 19", "CSS @layer"],
            decision: t("Each screen has its own hash address, so the Back button and shared links work.",
              "Cada pantalla tiene su dirección con hash: funcionan el botón Atrás y los enlaces compartidos.") },
          { id: "store", label: "Store", kind: "core", x: 48, y: 50,
            role: t("Keeps orders and products in memory and shares them with every screen.",
              "Guarda pedidos y productos en memoria y los comparte con todas las pantallas."),
            protocols: ["React Context"],
            decision: t("Every order change goes through one function that also adjusts the stock.",
              "Todo cambio de un pedido pasa por una sola función que también ajusta el stock.") },
          { id: "sales", label: "sales.ts", kind: "service", x: 84, y: 22,
            role: t("Totals, comparison with the previous period, days of stock left and sales by city.",
              "Totales, comparación con el período anterior, días de stock y ventas por ciudad."),
            protocols: ["TypeScript"],
            decision: t("Pure functions that receive the current date, so they can be tested without a browser.",
              "Funciones puras que reciben la fecha actual: se prueban sin navegador.") },
          { id: "data", label: t("Sample data", "Datos de ejemplo"), kind: "data", x: 84, y: 80,
            role: t("Invented orders and products in two JSON files.",
              "Pedidos y productos inventados en dos archivos JSON."),
            protocols: ["JSON"],
            decision: t("Dates are stored as time ago, so the dashboard always shows recent sales.",
              "Las fechas se guardan como hace cuánto, así el panel siempre muestra ventas recientes.") }
        ],
        edges: [["views", "store"], ["views", "sales"], ["store", "sales"], ["store", "data"]],
        adrs: [
          { title: t("Flat data instead of a backend", "Datos planos en lugar de un servidor"),
            problem: t("Anyone should be able to run the project and try every action without accounts or setup.",
              "Cualquiera debe poder ejecutar el proyecto y probar cada acción sin cuentas ni configuración."),
            rejected: t("Requiring a database and sign-in.", "Exigir una base de datos e inicio de sesión."),
            why: t("JSON files and in-memory state are enough for a demo. The cost: changes are lost on reload.",
              "Archivos JSON y estado en memoria alcanzan para una demo. El coste: los cambios se pierden al recargar.") }
        ]
      },
      {
        id: "react-ui-kit",
        title: "React UI Kit",
        kicker: "React 19 · TypeScript · Design tokens",
        summary: t(
          "Accessible component library with calendar, toasts, dialogs and forms, styled with design tokens and 8 themes. Includes a demo and automated tests.",
          "Librería de componentes accesibles con calendario, avisos, diálogos y formularios, con design tokens y 8 temas. Incluye demo y pruebas automáticas."
        ),
        tags: ["react", "typescript", "vite"],
        featured: false,
        repo: "https://github.com/stragari02/react-ui-kit",
        nodes: [
          { id: "tokens", label: "Design tokens", kind: "data", x: 14, y: 50,
            role: t("Colors, spacing, type and motion as CSS variables.",
              "Colores, espacios, tipografía y movimiento como variables CSS."),
            protocols: ["CSS custom properties", "JSON"],
            decision: t("Components only read tokens, never fixed colors.",
              "Los componentes solo leen tokens, nunca colores fijos.") },
          { id: "themes", label: t("8 themes", "8 temas"), kind: "service", x: 48, y: 20,
            role: t("Each theme changes the tokens for light and dark mode.",
              "Cada tema cambia los tokens para modo claro y oscuro."),
            protocols: ["CSS @layer", "light-dark()"],
            decision: t("Changing the theme is changing one HTML attribute.",
              "Cambiar de tema es cambiar un atributo HTML.") },
          { id: "components", label: t("Components", "Componentes"), kind: "core", x: 48, y: 80,
            role: t("Buttons, fields, dialogs, toasts, navigation and calendar.",
              "Botones, campos, diálogos, avisos, navegación y calendario."),
            protocols: ["React 19", "TypeScript"],
            decision: t("Labels, hints and errors are connected to their field automatically.",
              "Etiquetas, ayudas y errores se conectan solos con su campo.") },
          { id: "demo", label: "Demo", kind: "frontend", x: 84, y: 50,
            role: t("Page to try the components and switch themes.",
              "Página para probar los componentes y cambiar de tema."),
            protocols: ["Vite"],
            decision: t("Uses the same source as the library, with no separate copy.",
              "Usa el mismo código de la librería, sin una copia aparte.") }
        ],
        edges: [["tokens", "themes"], ["tokens", "components"], ["themes", "demo"], ["components", "demo"]],
        adrs: [
          { title: t("Themes in CSS instead of JavaScript", "Temas en CSS en lugar de JavaScript"),
            problem: t("One set of components has to look different on each site.",
              "Un mismo conjunto de componentes debe verse distinto en cada sitio."),
            rejected: t("Computing styles in JavaScript at run time.", "Calcular los estilos con JavaScript al ejecutar."),
            why: t("CSS variables and layers change the whole look without rendering the components again. The cost: it needs recent browsers.",
              "Las variables y capas de CSS cambian todo el aspecto sin volver a dibujar los componentes. El coste: requiere navegadores recientes.") }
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
    ]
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
    languages: { es: "native", en: "intermediate (B1)" },
    links: {
      github: P.links.github,
      linkedin: P.links.linkedin,
      email: P.links.email
    }
  };
})();
