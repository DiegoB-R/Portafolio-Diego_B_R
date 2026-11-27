# Portafolio — Diego Blanco Rodriguez

Sitio personal con mis proyectos, el stack con el que trabajo y mi contacto.

**En línea:** https://diegob-r.github.io/Portafolio-Diego_B_R/

## Tecnologías

- [Vue 3](https://vuejs.org/) con `<script setup>`
- [Vite](https://vite.dev/) para desarrollo y compilación
- CSS propio, sin frameworks de estilos (fuentes variables Bricolage Grotesque e Instrument Sans)
- GitHub Actions + GitHub Pages para publicar cada cambio en `main`

## Correr en local

```bash
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente http://localhost:5173).

Para revisar la versión compilada:

```bash
npm run build
npm run preview
```

## Editar el contenido

Todo el contenido vive en [`src/data/portafolio.js`](src/data/portafolio.js): correo, usuario de GitHub, proyectos del carrusel y stack.

- El orden de `proyectos` es el orden del carrusel.
- Deja `sitio` o `codigo` vacío si el proyecto no tiene; su botón no aparece.
- `visual` elige la ilustración del proyecto: `kinetic`, `web`, `memora`, `api`, `tablero` o `portafolio`.
- Las imágenes van en `public/img/` y se referencian como `img/archivo.jpg`.

## Estructura

```
src/
  data/portafolio.js         contenido del sitio
  components/
    BarraNav.vue             navegación superior
    HeroNombre.vue           portada con el nombre cinético
    CarruselProyectos.vue    carrusel de proyectos
    VisualProyecto.vue       ilustración de cada proyecto
    SeccionStack.vue         herramientas por área
    SeccionContacto.vue      correo y GitHub
    PieDePagina.vue
  style.css                  colores, tipografía y estilos compartidos
.github/workflows/deploy.yml publicación en GitHub Pages
```

## Publicación

Cada `push` a `main` compila el sitio y lo publica en GitHub Pages. En el repositorio, **Settings → Pages → Source** debe estar en **GitHub Actions**.
