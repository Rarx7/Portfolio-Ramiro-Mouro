// ✏️ Todos los datos del portfolio están acá.
// - media: nombres de archivos en /public/media (sin extensión; hay .mp4 y .jpg de cada uno)
// - downloads: links o archivos descargables. Ejemplos:
//     { label: "Android (APK)", url: "https://github.com/usuario/repo/releases/download/v1/juego.apk" }
//     { label: "PC (RAR)", file: "juego.rar" }   // archivo en /public/downloads
//   Si el array está vacío, la página muestra "Descarga próximamente".

export const PROFILE = {
  first: "RAMIRO",
  last: "MOURO",
  fullName: "Ramiro Mouro",
  role: "Software & Game Developer Trainee",
  location: "Buenos Aires, Argentina",
  availability:
    "Disponible para roles Trainee / Junior en Desarrollo de Software, Game Dev o Soporte IT",
  email: "rarmouro@gmail.com",
  linkedin: "https://www.linkedin.com/in/ramiro-mouro-244b522b3/",
  github: "https://github.com/Rarx7",
  cv: "/docs/CV-Ramiro-Mouro.pdf",
};

// Los fragmentos entre ** ** se muestran en negrita
export const BIO = [
  "**Software & Game Developer Trainee** con base en programación orientada a objetos, arquitectura de sistemas y desarrollo de entornos interactivos.",
  "Gracias a mi dominio de la arquitectura de **C, C++ y C#**, me adapto rápidamente a otros lenguajes y ecosistemas como **Python, SQL, JavaScript, Go o PHP**. Además tengo fundamentos de **Assembly** (microcontroladores PIC16F628A) y experiencia práctica en armado de hardware, instalación de sistemas operativos y diagnóstico técnico.",
  "Integro herramientas de **Inteligencia Artificial** en mi flujo de trabajo con **criterio técnico y pensamiento crítico**: analizo, depuro y adapto el código generado para garantizar calidad, seguridad y coherencia arquitectónica sin perder comprensión del sistema.",
];

export const EDUCATION = [
  {
    title: "Diseño y Programación de Simuladores Virtuales",
    where: "Escuela Da Vinci",
    status: "Graduado",
  },
  { title: "Licenciatura en Sistemas", where: "UNLa", status: "En curso" },
  {
    title: "Desarrollo Web Full Stack",
    where: "Centro Pescar",
    status: "En formación",
  },
];

export const ENGLISH = {
  level: "Inglés · C1 Avanzado",
  detail: "EF SET 67/100 · Lectura C2 · Escucha B2",
  pdf: "/docs/certificado-efset.pdf",
  verify: "https://cert.efset.org/es/FbvDSU",
};

export const SKILL_GROUPS = [
  {
    label: "Lenguajes",
    items: [
      "C#",
      "C++",
      "C",
      "Python",
      "SQL",
      "GDScript",
      "Assembly (PIC16F628A)",
    ],
  },
  {
    label: "Motores y desarrollo",
    items: ["Unity (3D/2D)", "Godot Engine", "Git / GitHub"],
  },
  {
    label: "Sistemas e infraestructura",
    items: [
      "Windows",
      "Armado y diagnóstico de hardware",
      "Soporte técnico IT",
    ],
  },
  {
    label: "Enfoque de ingeniería",
    items: [
      "Programación Orientada a Objetos",
      "Estructuras de datos",
      "Arquitectura limpia",
      "Integración crítica de IA",
    ],
  },
];

export const PROJECTS = [
  {
    slug: "arrange-the-heaven",
    title: "Arrange the Heaven",
    featured: true,
    tagline: "Aventura no euclidiana",
    context: "Proyecto Final · Escuela Da Vinci",
    desc: "Juego de aventura no euclidiano desarrollado en Unity y C#. Fue el proyecto final de la carrera, realizado en equipo.",
    role: "Programación de la inteligencia artificial de los enemigos con HTN (Hierarchical Task Networks), gestor de audio con FMOD, flujo de tutorial, sistema de diálogo, diseño de niveles y sistemas generales de gameplay.",
    problem: "Las IAs enemigas tenían poca variedad de acciones.",
    solution:
      "Implementé un sistema HTN que divide cada acción de la IA en tareas primitivas, que pueden combinarse para construir comportamientos más complejos.",
    tags: ["Unity", "C#", "IA · HTN", "FMOD"],
    media: ["arrange1", "arrange2", "arrange3"],
    downloads: [],
  },
  {
    slug: "haters-hunter",
    title: "Haters Hunter",
    tagline: "Moderador de streamer: simulación y puzzles",
    context: "Proyecto Intermedio · Escuela Da Vinci",
    desc: "Juego de simulación y puzzles en el que se hace de moderador de un streamer, desarrollado en Unity y C#.",
    role: "Lectura y selección aleatoria de datos (usuarios, comentarios y eventos) desde archivos JSON/Excel, integrando un parser existente del equipo.",
    problem:
      "Hacían falta nombres, comentarios, ratings y otros datos para mostrar de forma aleatoria durante el gameplay.",
    solution:
      "Creé los archivos Excel y JSON con la información necesaria y la lectura aleatoria de sus datos.",
    tags: ["Unity", "C#", "JSON / Excel"],
    media: ["haters"],
    downloads: [],
  },
  {
    slug: "back-in-the-woods",
    title: "Back In The Woods",
    tagline: "Terror y fantasía inspirado en Inside",
    context: "Proyecto Intermedio · Escuela Da Vinci",
    desc: "Juego de terror y fantasía inspirado en Inside, ambientado en el universo de Winnie Pooh. Desarrollado en Unity y C#.",
    role: "Arquitectura de movimiento e IA principal de enemigos con máquinas de estados finitos (FSM); mecánicas de físicas para agarrar, lanzar y empujar objetos pesados; sistemas de audio, interacción y diálogos; diseño de niveles y puzzles; composición de música original y sistemas generales de gameplay.",
    problem: "El movimiento del personaje era muy limitado.",
    solution:
      "Creé una Finite State Machine para controlar cada estado del personaje, sus controles y sus limitaciones.",
    tags: ["Unity", "C#", "FSM", "Música original"],
    media: ["back1", "back2", "back3", "back4"],
    downloads: [],
  },
  {
    slug: "blockbuster",
    title: "Blockbuster",
    tagline: "Arcade estilo Arkanoid para Android",
    context: "Proyecto Intermedio · Escuela Da Vinci",
    desc: "Videojuego arcade estilo Arkanoid optimizado para Android, desarrollado en Unity y C#.",
    role: "Game feel y efectos visuales (trails), lógica y comportamiento de los bloques, sistema de sonido y mecánicas generales de gameplay.",
    problem: "La destrucción de bloques se sentía poco interesante.",
    solution:
      "Integré sonidos para el golpe y la destrucción, y vibración de pantalla con cada impacto.",
    tags: ["Unity", "C#", "Android", "Game feel"],
    media: ["arkanoid1", "arkanoid2"],
    downloads: [],
  },
  {
    slug: "cuidando-a-katniss",
    title: "Cuidando a Katniss",
    tagline: "Prototipo mobile de cuidado virtual",
    context: "Proyecto Personal",
    desc: "Prototipo de juego mobile de cuidado de una mascota virtual, desarrollado en Unity y C#.",
    role: "Diseño, arquitectura e integración completa mediante desarrollo asistido por IA (Gemini), aplicando criterio técnico propio para la persistencia de datos (PlayerPrefs), ciclos de audio continuos e interacción táctil.",
    problem: "Había solo un par de días para terminar el juego.",
    solution:
      "Usé la IA de forma crítica para ganar agilidad y velocidad, revisando y adaptando el código generado.",
    tags: ["Unity", "C#", "Mobile", "Proyecto personal"],
    media: ["katnis"],
    portrait: true,
    downloads: [],
  },
];
