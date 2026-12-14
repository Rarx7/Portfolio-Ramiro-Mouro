---
title: "Web portfolio for Ramiro Mouro"
summary: "Portfolio for a newly graduated game developer: one page per game, lightweight videos instead of GIFs and content editable from a single file."
role: "Frontend development (freelance)"
year: "2026"
status: "live"
stack: ["React 18", "Vite", "React Router (HashRouter)", "Plain CSS", "Git/GitHub", "Netlify"]
order: 1.5
links:
  - { label: "Live site", url: "https://ramiro-mouro.netlify.app/" }
  - { label: "Code", url: "https://github.com/Rarx7/Portfolio-Ramiro-Mouro" }
coverAlt: "Home page of Ramiro Mouro's portfolio, with a dark look and red accents"
images:
  - { file: "lighthouse", alt: "Lighthouse screenshot of Ramiro Mouro's site showing a performance score of 98", caption: "Lighthouse for the site: 98 performance." }
---

## Context

Ramiro Mouro, a Software & Game Developer Trainee from Buenos Aires, needed a portfolio to present his profile, education and projects. I designed and built it from scratch, on commission: dark look with red accents, responsive and with smooth animations.

## The challenge

Games are best shown in motion, but his 11 GIFs weighed between 1.7 and 12.6 MB each, about 68 MB in total. The site had to show them without making the page slow.

## What I did

- An **individual page for each of his 5 games**: clip gallery, role played, problem, solution and download button.
- **Content separated from code:** texts, projects and links are edited from a single data file, so the client can update them without touching components.
- Scroll and hover **animations** that respect `prefers-reduced-motion`.
- **Contact without relying on `mailto`:** a button that copies the email with visual feedback, a direct Gmail shortcut and CV downloads.
- **English certificate (EF SET)** with a viewer and a verification link.
- **Git and GitHub** (branches, merges and conflict resolution), README and deployment on Netlify with SPA redirects.

## Result

- The 11 GIFs (about 68 MB) became **looping mp4 videos of roughly 1.5 MB in total**, lazy-loaded with `IntersectionObserver`.
- **98 performance score in Lighthouse.**

## How I worked

In short feedback cycles with the client: we adjusted the desktop view width, the featured main project and the contact buttons.

