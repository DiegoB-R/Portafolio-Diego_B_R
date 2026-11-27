<script setup>
const anio = new Date().getFullYear()
</script>

<template>
  <footer>
    <div class="envoltura">
      <span>© {{ anio }} Diego Blanco Rodriguez</span>
      <span>Playa del Carmen, Quintana Roo</span>
    </div>
  </footer>
</template>

<style scoped>
footer{background:var(--tinta);color:#a3a7cf;font-size:.9rem}
.envoltura{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-block:28px}
</style>
