<script setup>
import { ref } from 'vue'
import Icono from './Icono.vue'
import VisualProyecto from './VisualProyecto.vue'

const props = defineProps({ proyectos: { type: Array, required: true } })

const pista = ref(null)
const actual = ref(0)
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches

// Desplazamiento nativo con snap; botones, índice y teclado solo lo mueven
const ir = i => {
  i = Math.max(0, Math.min(props.proyectos.length - 1, i))
  pista.value.scrollTo({ left: pista.value.children[i].offsetLeft, behavior: reducido ? 'auto' : 'smooth' })
  actual.value = i
}

let cuadro = 0
const alDesplazar = () => {
  cancelAnimationFrame(cuadro)
  cuadro = requestAnimationFrame(() => {
    const d = pista.value.children
    const paso = d.length > 1 ? d[1].offsetLeft - d[0].offsetLeft : 1
    actual.value = Math.round(pista.value.scrollLeft / paso)
  })
}

const alTeclear = e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); ir(actual.value + 1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); ir(actual.value - 1) }
}
</script>

<template>
  <section class="bloque" id="proyectos" aria-roledescription="carrusel" aria-label="Proyectos">
    <div class="envoltura">
      <div class="titulo-seccion">
        <h2 class="display">Proyectos</h2>
        <div class="controles">
          <span class="contador" aria-live="polite">{{ actual + 1 }} / {{ proyectos.length }}</span>
          <button class="flecha" type="button" aria-label="Proyecto anterior" :disabled="actual === 0" @click="ir(actual - 1)">
            <Icono nombre="anterior" />
          </button>
          <button class="flecha" type="button" aria-label="Proyecto siguiente" :disabled="actual === proyectos.length - 1" @click="ir(actual + 1)">
            <Icono nombre="siguiente" />
          </button>
        </div>
      </div>

      <div ref="pista" class="pista" tabindex="0" aria-label="Usa las flechas del teclado para cambiar de proyecto"
           @scroll.passive="alDesplazar" @keydown="alTeclear">
        <article v-for="(p, i) in proyectos" :key="p.nombre" class="diapo"
                 role="group" aria-roledescription="proyecto" :aria-label="`${i + 1} de ${proyectos.length}: ${p.nombre}`"
                 :inert="i !== actual || undefined">
          <div class="escenario" :style="{ '--fondo-escena': p.escena }">
            <VisualProyecto :proyecto="p" />
          </div>
          <div class="info">
            <div class="tipo">{{ p.tipo }}</div>
            <h3 class="display">{{ p.nombre }}</h3>
            <p>{{ p.descripcion }}</p>
            <ul class="etiquetas">
              <li v-for="t in p.etiquetas" :key="t">{{ t }}</li>
            </ul>
            <div class="enlaces">
              <a v-if="p.sitio" class="btn btn-lleno" :href="p.sitio" target="_blank" rel="noopener">
                <Icono nombre="sitio" />Visitar sitio
              </a>
              <a v-if="p.codigo" class="btn" :class="p.sitio ? 'btn-hueco' : 'btn-lleno'" :href="p.codigo" target="_blank" rel="noopener">
                <Icono nombre="github" />Ver código
              </a>
              <span v-if="!p.sitio && !p.codigo && p.nota" class="nota">{{ p.nota }}</span>
            </div>
          </div>
        </article>
      </div>

      <ul class="indice" aria-label="Ir a un proyecto">
        <li v-for="(p, i) in proyectos" :key="p.nombre">
          <button type="button" :aria-current="i === actual" @click="ir(i)">{{ p.nombre }}</button>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.controles{display:flex;align-items:center;gap:14px}
.contador{font-family:"Bricolage Grotesque",sans-serif;font-weight:600;font-size:1.1rem;min-width:4.5ch;text-align:right;font-variant-numeric:tabular-nums}
.flecha{
  width:56px;height:56px;border-radius:50%;display:grid;place-items:center;
  border:2px solid var(--texto);background:none;color:var(--texto);cursor:pointer;
  transition:background .2s,color .2s,opacity .2s;
}
.flecha:hover:not(:disabled){background:var(--azul);border-color:var(--azul);color:#fff}
.flecha:disabled{opacity:.3;cursor:default}
.flecha svg{width:22px;height:22px}

.pista{
  display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;
  scrollbar-width:none;position:relative;border-radius:24px;
}
.pista::-webkit-scrollbar{display:none}
.diapo{
  flex:0 0 100%;scroll-snap-align:start;
  display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:56px;align-items:center;
}
.escenario{
  aspect-ratio:5/4;max-width:100%;border-radius:24px;position:relative;overflow:hidden;
  display:grid;grid-template:100% / 100%;place-items:center;
  background:var(--fondo-escena,var(--azul-hondo));
}
.escenario > :deep(*){grid-area:1/1}
.info{min-width:0}
.tipo{font-weight:600;color:var(--acento-texto);margin-bottom:10px}
.info h3{font-size:clamp(2.4rem,5vw,3.8rem);line-height:1;font-weight:700;margin-bottom:18px;text-wrap:balance}
.info p{color:var(--suave);margin-bottom:22px;max-width:46ch}
.etiquetas{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin-bottom:28px}
.etiquetas li{font-size:.85rem;font-weight:600;padding:5px 12px;border-radius:999px;border:1.5px solid var(--linea)}
.enlaces{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.btn-lleno{background:var(--azul);border-color:var(--azul);color:#fff}
.btn-lleno:hover{background:var(--amarillo);border-color:var(--amarillo);color:var(--tinta)}
.btn-hueco:hover{background:var(--texto);color:var(--fondo);border-color:var(--texto)}
.nota{font-size:.95rem;color:var(--suave)}

.indice{display:flex;gap:6px 28px;flex-wrap:wrap;list-style:none;margin-top:40px;border-top:2px solid var(--texto);padding-top:18px}
.indice button{
  background:none;border:0;color:var(--suave);cursor:pointer;font:inherit;
  font-family:"Bricolage Grotesque",sans-serif;font-size:1.25rem;font-weight:600;padding:4px 0;
  border-bottom:3px solid transparent;transition:color .2s,border-color .2s;
}
.indice button:hover{color:var(--texto)}
.indice button[aria-current="true"]{color:var(--texto);border-bottom-color:var(--azul)}

@media (max-width:860px){
  .diapo{grid-template-columns:1fr;gap:28px;align-items:start}
  .indice{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
  .indice button{white-space:nowrap}
}
@media (max-width:560px){
  .flecha{width:48px;height:48px}
  .escenario{aspect-ratio:1/1}
}
</style>
