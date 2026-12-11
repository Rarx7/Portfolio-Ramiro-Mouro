# Portfolio · Ramiro Mouro

Portfolio web personal de **Ramiro Mouro**, Software & Game Developer Trainee (Buenos Aires, Argentina). Presenta su perfil, formación, stack técnico y los videojuegos que desarrolló, con una página dedicada por proyecto.

Diseñado y desarrollado por **[TU NOMBRE]** para Ramiro Mouro.

## Características

- **Estética oscura** con fondo negro y detalles en rojo, pensada para un perfil de desarrollo de videojuegos.
- **Una página por proyecto** (`/#/proyecto/<nombre>`) con galería de clips, rol desempeñado, problema, solución y botón de descarga.
- **Carga optimizada:** los clips de gameplay son videos `.mp4` livianos en loop (en lugar de GIFs de varios MB) y se descargan recién cuando entran en pantalla (lazy loading con `IntersectionObserver`).
- **Animaciones fluidas** al hacer scroll y en hover, que respetan `prefers-reduced-motion`.
- **Responsive**, adaptado a celular, tablet y escritorio.
- **Contacto sin depender de `mailto:`:** el botón copia el mail al portapapeles y hay un acceso directo a Gmail.
- **Botón de CV** en el inicio y en la sección de contacto (`public/docs/CV-Ramiro-Mouro.pdf`).
- **Certificado de inglés** (EF SET C1) disponible para ver y verificar.
- **Contenido separado del código:** todos los textos se editan desde un único archivo.

## Tecnologías

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/) (HashRouter, funciona en cualquier hosting estático)
- CSS puro, sin librerías de estilos

## Estructura

```
├── public/
│   ├── media/        # clips de gameplay (.mp4) y portadas (.jpg)
│   ├── docs/         # certificado EF SET y CV (PDF)
│   └── downloads/    # ejecutables (.apk / .rar), opcional
├── src/
│   ├── components/   # Nav, Reveal, LazyMedia, Icons
│   ├── data/
│   │   └── content.js  # ← todos los datos del portfolio
│   ├── hooks/        # useReveal (animaciones de scroll)
│   ├── pages/        # Home y Project
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
└── index.html
```

## Cómo correrlo

Requiere [Node.js](https://nodejs.org/) 18 o superior.

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # genera la carpeta dist/ para publicar
npm run preview   # previsualiza el build
```

## Cómo editar el contenido

Todo el contenido está en `src/data/content.js`: datos personales, bio, formación, skills y proyectos.

**Agregar o cambiar un proyecto:** editá el arreglo `PROJECTS`. Cada proyecto tiene título, descripción, rol, problema, solución, tags y los clips que usa (`media`).

**Agregar clips:** colocá `nombre.mp4` y `nombre.jpg` (imagen de portada) en `public/media/` y agregá `nombre` a la lista `media` del proyecto. Para convertir un GIF a video:

```bash
ffmpeg -i entrada.gif -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 -crf 28 -pix_fmt yuv420p -movflags +faststart -an public/media/nombre.mp4
```

**Agregar descargas:** en el campo `downloads` de cada proyecto:

```js
downloads: [
  { label: "Android (APK)", url: "https://github.com/Rarx7/<repo>/releases/download/v1/juego.apk" },
  { label: "PC (RAR)", file: "juego.rar" }, // archivo ubicado en public/downloads
]
```

Para archivos pesados (más de ~25 MB) se recomienda alojarlos en [GitHub Releases](https://docs.github.com/es/repositories/releasing-projects-on-github) o [itch.io](https://itch.io) y usar `url`.

## Publicación

El proyecto es 100 % estático, por lo que se puede publicar en:

- **Vercel** o **Netlify:** conectar el repositorio. Comando de build `npm run build`, carpeta de salida `dist`.
- **GitHub Pages:** publicar el contenido de `dist/`. Si el sitio queda en una subcarpeta (`usuario.github.io/repo`), agregar `base: "/nombre-del-repo/"` en `vite.config.js` y ajustar las rutas absolutas (`/media`, `/docs`, `/downloads`).

## Autoría

- **Desarrollo y diseño web:** [TU NOMBRE] · [tu GitHub / contacto]
- **Contenido, proyectos y marca personal:** Ramiro Mouro · [LinkedIn](https://www.linkedin.com/in/ramiro-mouro-244b522b3/) · [GitHub](https://github.com/Rarx7)

Los videojuegos, capturas y marcas que aparecen en el portfolio pertenecen a sus respectivos autores y equipos de desarrollo.
