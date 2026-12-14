# Portfolio · Ramiro Mouro

Portfolio web personal de **Ramiro Mouro**, Software & Game Developer Trainee (Buenos Aires, Argentina). Presenta su perfil, formación, stack técnico y los videojuegos que desarrolló, con una página dedicada por proyecto.

Diseñado y desarrollado por Patricio Resio para Ramiro Mouro.

## Características

- **Estética oscura** con fondo negro y detalles en rojo, pensada para un perfil de desarrollo de videojuegos.
- **Una página por proyecto** (`/#/proyecto/<nombre>`) con galería de clips, rol desempeñado, problema, solución y botón de descarga.
- **Carga optimizada:** los clips de gameplay son videos `.mp4` livianos en loop (en lugar de GIFs de varios MB) y se descargan recién cuando entran en pantalla (lazy loading con `IntersectionObserver`).
- **Animaciones fluidas** al hacer scroll y en hover, que respetan `prefers-reduced-motion`.
- **Responsive**, adaptado a celular, tablet y escritorio.
- **Contacto sin depender de `mailto:`:** el botón copia el mail al portapapeles y hay un acceso directo a Gmail.
- **Botón de CV** en el inicio y en la sección de contacto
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

## Autoría

- **Desarrollo y diseño web:** Patricio Resio · [LinkedIn](https://www.linkedin.com/in/patricio-resio/) · [GitHub](https://github.com/PatricioResio)

- **Contenido, proyectos y marca personal:** Ramiro Mouro · [LinkedIn](https://www.linkedin.com/in/ramiro-mouro-244b522b3/) · [GitHub](https://github.com/Rarx7)

Los videojuegos, capturas y marcas que aparecen en el portfolio pertenecen a sus respectivos autores y equipos de desarrollo.
