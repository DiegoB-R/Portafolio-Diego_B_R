<template>
  <header class="barra">
    <div class="envoltura">
      <a class="marca" href="#inicio">Diego Blanco</a>
      <nav aria-label="Secciones">
        <a href="#servicios" class="opcional">Servicios</a>
        <a href="#proyectos">Proyectos</a>
        <a href="#stack" class="opcional">Stack</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.barra{position:absolute;inset:0 0 auto;z-index:5;color:#fff}
.envoltura{display:flex;justify-content:space-between;align-items:center;padding-block:22px}
.marca{font-family:"Bricolage Grotesque",sans-serif;font-weight:700;font-size:1.15rem;text-decoration:none}
nav{display:flex;gap:28px}
nav a{text-decoration:none;font-weight:500;opacity:.85}
nav a:hover{opacity:1;text-decoration:underline;text-decoration-color:var(--amarillo);text-underline-offset:6px;text-decoration-thickness:2px}

@media (max-width:560px){
  nav{gap:16px;font-size:.95rem}
  nav a.opcional{display:none}
}
</style>
