---
title: "Portfolio web para Ramiro Mouro"
summary: "Portfolio para un desarrollador de videojuegos recién egresado: una página por juego, videos livianos en lugar de GIFs y contenido editable desde un único archivo."
role: "Desarrollo frontend (freelance)"
year: "2026"
status: "live"
stack: ["React 18", "Vite", "React Router (HashRouter)", "CSS puro", "Git/GitHub", "Netlify"]
order: 1.5
links:
  - { label: "Ver sitio", url: "https://ramiro-mouro.netlify.app/" }
  - { label: "Código", url: "https://github.com/Rarx7/Portfolio-Ramiro-Mouro" }
coverAlt: "Inicio del portfolio de Ramiro Mouro, con estética oscura y detalles en rojo"
images:
  - { file: "lighthouse", alt: "Captura de Lighthouse del sitio de Ramiro Mouro con 98 puntos en rendimiento", caption: "Lighthouse del sitio: 98 en rendimiento." }
---

## Contexto

Ramiro Mouro, Software & Game Developer Trainee de Buenos Aires, necesitaba un portfolio para presentar su perfil, su formación y sus proyectos. Lo diseñé y desarrollé desde cero, a pedido: estética oscura con detalles en rojo, responsive y con animaciones fluidas.

## El desafío

Los videojuegos se muestran mejor en movimiento, pero sus 11 GIFs pesaban entre 1,7 y 12,6 MB cada uno, unos 68 MB en total. La web tenía que mostrarlos sin que la página se volviera lenta.

## Qué hice

- Una **página individual por cada uno de sus 5 videojuegos**: galería de clips, rol desempeñado, problema, solución y botón de descarga.
- **Contenido separado del código:** textos, proyectos y links se editan desde un único archivo de datos, para que el cliente los actualice sin tocar componentes.
- **Animaciones** de scroll y hover que respetan `prefers-reduced-motion`.
- **Contacto sin depender de `mailto`:** botón que copia el mail con feedback visual, acceso directo a Gmail y descarga de CV.
- **Certificado de inglés (EF SET)** con visualización y enlace de verificación.
- **Git y GitHub** (ramas, merges y resolución de conflictos), README y publicación en Netlify con redirecciones para SPA.

## Resultado

- Los 11 GIFs (unos 68 MB) pasaron a **videos mp4 en loop de aproximadamente 1,5 MB en total**, con carga lazy mediante `IntersectionObserver`.
- **98 puntos de rendimiento en Lighthouse.**

## Cómo trabajé

En ciclos cortos de feedback con el cliente: ajustamos el ancho de la vista en desktop, el destacado del proyecto principal y los botones de contacto.

