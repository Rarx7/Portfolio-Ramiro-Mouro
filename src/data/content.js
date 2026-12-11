// ✏️ Editá acá tus datos. Para imágenes reales: poné los archivos en /public/img
// y usá la ruta, por ejemplo img: "/img/proyecto-final.webp"

export const PROFILE = {
  name: "Ramiro Mouro",
  email: "ramiro-mouro@gmail.com",
  linkedin: "/RamiroMouro",
  github: "#RamiroMouro",
  degree: "Título universitario (completar)",
  school: "Universidad · Año de egreso",
};

const ph = (t, c) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#0a0a0a'/><stop offset='1' stop-color='${c}'/></linearGradient></defs><rect width='640' height='360' fill='url(#g)'/><text x='320' y='190' fill='#fff' fill-opacity='.8' font-family='sans-serif' font-size='30' text-anchor='middle'>${t}</text></svg>`,
  );

export const PROJECTS = [
  {
    id: 1,
    big: true,
    title: "Proyecto Final de Carrera",
    desc: "Videojuego desarrollado en equipo como trabajo final de la carrera, con la colaboración de múltiples personas.",
    role: "Rol / contribución: (completar)",
    tags: ["Unity", "C#", "Trabajo en equipo"],
    img: ph("Proyecto Final", "#5a0710"),
  },
  {
    id: 2,
    title: "Videojuego 2",
    desc: "Breve descripción del juego, género y objetivo.",
    role: "Rol: (completar)",
    tags: ["Unity", "C#"],
    img: ph("Videojuego 2", "#3d0a10"),
  },
  {
    id: 3,
    title: "Videojuego 3",
    desc: "Breve descripción del juego, género y objetivo.",
    role: "Rol: (completar)",
    tags: ["Game Jam", "2D"],
    img: ph("Videojuego 3", "#6b0d18"),
  },
];

export const SKILLS = [
  "Unity",
  "C#",
  "Unreal Engine",
  "Git",
  "Game Design",
  "Blender",
  "Trabajo en equipo",
  "Prototipado",
];
