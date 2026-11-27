<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineProps({ correo: { type: String, required: true } })

const filas = ['Diego', 'Blanco'].map(p => [...p])
const hero = ref(null)
const letras = ref([])

// Cada letra engrosa y se ensancha según t (0 = delgada, 1 = gruesa y angosta)
const fijar = (l, t) => {
  const w = 300 + t * 350, wd = 100 - t * 15
  l.style.fontVariationSettings = `"wght" ${w.toFixed(0)},"wdth" ${wd.toFixed(1)},"opsz" 96`
}

let cuadro = 0
let pendiente = null

const alMover = e => {
  if (e.pointerType !== 'mouse') return
  pendiente = e
  cancelAnimationFrame(cuadro)
  cuadro = requestAnimationFrame(() => {
    const { clientX: x, clientY: y } = pendiente
    letras.value.forEach(l => {
      const r = l.getBoundingClientRect()
      const dist = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2))
      fijar(l, Math.max(0, 1 - dist / 340))
    })
  })
}
const alSalir = () => letras.value.forEach(l => fijar(l, 0))

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    letras.value.forEach(l => fijar(l, 0.6))
    return
  }
  // Una sola ola al cargar, luego responde al cursor
  const inicio = performance.now()
  const ola = ahora => {
    const t = (ahora - inicio) / 1400
    letras.value.forEach((l, i) => fijar(l, Math.max(0, Math.sin(Math.min(Math.PI, t * Math.PI * 1.6 - i * 0.28)))))
    if (t < 1.4) cuadro = requestAnimationFrame(ola)
    else alSalir()
  }
  cuadro = requestAnimationFrame(ola)
  hero.value.addEventListener('pointermove', alMover)
  hero.value.addEventListener('pointerleave', alSalir)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(cuadro)
  hero.value?.removeEventListener('pointermove', alMover)
  hero.value?.removeEventListener('pointerleave', alSalir)
})
</script>

<template>
  <section ref="hero" class="hero" id="inicio">
    <div class="envoltura">
      <h1 class="nombre" aria-label="Diego Blanco">
        <span v-for="(fila, f) in filas" :key="f" class="fila" aria-hidden="true">
          <span v-for="(c, i) in fila" :key="i" ref="letras" class="l">{{ c }}</span>
        </span>
      </h1>
      <div class="hero-pie">
        <p>Desarrollador full stack y móvil en Playa del Carmen. Construyo apps, plataformas web y sistemas internos a la medida de tu negocio.</p>
        <div class="acciones">
          <a class="btn btn-lleno" :href="`mailto:${correo}`">Escríbeme</a>
          <a class="btn btn-hueco" href="#proyectos">Ver proyectos</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero{
  background:var(--azul);color:#fff;position:relative;overflow:hidden;
  min-height:78svh;display:flex;align-items:flex-end;
  padding-block:110px 48px;
}
.hero::before{ /* trama de líneas que da textura sin ser un degradado */
  content:"";position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 1px,transparent 1px 88px);
}
.envoltura{position:relative}
.nombre{
  font-family:"Bricolage Grotesque",sans-serif;
  font-size:clamp(3.5rem,12.5vw,12.5rem);font-weight:400;
  line-height:.9;letter-spacing:-.03em;
  margin-left:-.04em;user-select:none;
}
.fila{display:block;white-space:nowrap}
.l{
  display:inline-block;
  font-variation-settings:"wght" 300,"wdth" 100,"opsz" 96;
  will-change:font-variation-settings;
}
.hero-pie{
  display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:40px;
  align-items:end;margin-top:48px;
}
.hero-pie p{font-size:clamp(1.15rem,1.9vw,1.45rem);line-height:1.45;max-width:34ch}
.acciones{justify-content:flex-end}
.btn-lleno{background:var(--amarillo);color:var(--tinta);border-color:var(--amarillo)}
.btn-lleno:hover{background:#fff;border-color:#fff}
.btn-hueco:hover{background:#fff;color:var(--azul);border-color:#fff}

@media (min-width:861px){ .fila + .fila{text-align:right} }
@media (max-width:860px){
  .hero-pie{grid-template-columns:1fr}
  .acciones{justify-content:flex-start}
}
@media (max-width:560px){
  .hero{padding-bottom:40px;min-height:70svh}
  .nombre{font-size:23vw}
}
</style>
