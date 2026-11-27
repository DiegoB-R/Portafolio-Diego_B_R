<script setup>
import { iconos } from '../data/iconos.js'
defineProps({ stack: { type: Array, required: true } })
</script>

<template>
  <section class="bloque stack" id="stack">
    <div class="envoltura">
      <div class="titulo-seccion">
        <h2 class="display">Stack</h2>
        <p>Las herramientas con las que trabajo de punta a punta: web, móvil, servidor, datos y despliegue.</p>
      </div>
      <div v-for="g in stack" :key="g.area" class="grupo">
        <h3>{{ g.area }}</h3>
        <ul>
          <li v-for="i in g.items" :key="i">
            <svg v-if="iconos[i]" class="logo" viewBox="0 0 24 24" aria-hidden="true">
              <path :d="iconos[i].path" />
            </svg>
            {{ i }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stack{background:var(--tinta);color:#fff}
.titulo-seccion p{color:#a3a7cf}
.grupo{
  display:grid;grid-template-columns:200px minmax(0,1fr);gap:32px;
  padding-block:28px;border-top:1px solid rgba(255,255,255,.15);align-items:baseline;
}
.grupo h3{font-size:1rem;font-weight:600;color:var(--amarillo)}
.grupo ul{list-style:none;display:flex;flex-wrap:wrap;gap:6px 30px}
.grupo li{
  font-family:"Bricolage Grotesque",sans-serif;font-size:clamp(1.6rem,3.6vw,2.75rem);line-height:1.15;
  font-variation-settings:"wght" 500,"wdth" 85;transition:color .3s;
  display:inline-flex;align-items:center;gap:.3em;
}
/* El hover no cambia el tamaño del texto: si cambiara, el elemento brincaría de línea
   y el cursor saldría y entraría sin parar */
.logo{width:.72em;height:.72em;flex:none;fill:currentColor;opacity:.85;transition:opacity .3s,transform .3s}
.grupo li:hover{color:var(--amarillo)}
.grupo li:hover .logo{opacity:1;transform:scale(1.12) rotate(-6deg)}

@media (max-width:860px){
  .grupo{grid-template-columns:1fr;gap:10px}
}
</style>
