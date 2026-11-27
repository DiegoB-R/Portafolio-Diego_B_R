<script setup>
import datos from './data/portafolio.js'
import BarraNav from './components/BarraNav.vue'
import HeroNombre from './components/HeroNombre.vue'
import SeccionServicios from './components/SeccionServicios.vue'
import CarruselProyectos from './components/CarruselProyectos.vue'
import SeccionStack from './components/SeccionStack.vue'
import SeccionContacto from './components/SeccionContacto.vue'
import PieDePagina from './components/PieDePagina.vue'
</script>

<template>
  <BarraNav />
  <main>
    <HeroNombre :correo="datos.correo" />
    <SeccionServicios :servicios="datos.servicios" :principios="datos.principios" />
    <CarruselProyectos :proyectos="datos.proyectos" />
    <SeccionStack :stack="datos.stack" />
    <SeccionContacto :correo="datos.correo" :github="datos.github" />
  </main>
  <PieDePagina />
</template>
