<script setup>
defineProps({
  servicios: { type: Array, required: true },
  principios: { type: Array, default: () => [] }
})
const numero = i => String(i + 1).padStart(2, '0')
</script>

<template>
  <section class="bloque servicios" id="servicios">
    <div class="envoltura">
      <div class="titulo-seccion">
        <h2 class="display">Qué ofrezco</h2>
        <p>Construyo software que aguanta el uso diario: de la idea a la app publicada, con el servidor y la base de datos incluidos.</p>
      </div>

      <ol class="lista">
        <li v-for="(s, i) in servicios" :key="s.titulo" class="servicio">
          <span class="num">{{ numero(i) }}</span>
          <h3>{{ s.titulo }}</h3>
          <p>{{ s.descripcion }}</p>
          <p v-if="s.ejemplos?.length" class="ejemplos">
            <span>Lo he hecho en</span> {{ s.ejemplos.join(' · ') }}
          </p>
        </li>
      </ol>

      <div v-if="principios.length" class="principios">
        <h3>Apps resistentes, no solo bonitas</h3>
        <ul>
          <li v-for="p in principios" :key="p.titulo">
            <strong>{{ p.titulo }}</strong>
            <span>{{ p.texto }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.servicios{background:var(--superficie);border-bottom:1px solid var(--linea)}

.lista{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.servicio{
  border:1px solid var(--linea);border-radius:24px;padding:32px;
  display:flex;flex-direction:column;gap:12px;background:var(--fondo);
  transition:border-color .25s,transform .25s;
}
.servicio:hover{border-color:var(--acento-texto);transform:translateY(-3px)}
.num{
  font-family:"Bricolage Grotesque",sans-serif;font-weight:700;font-size:1rem;
  color:var(--acento-texto);font-variant-numeric:tabular-nums;
}
.servicio h3{
  font-family:"Bricolage Grotesque",sans-serif;font-size:clamp(1.6rem,2.6vw,2.1rem);line-height:1.05;
  font-variation-settings:"wght" 700,"wdth" 85;letter-spacing:-.01em;
}
.servicio p{color:var(--suave);max-width:48ch}
.servicio .ejemplos{
  margin-top:auto;padding-top:14px;border-top:1px solid var(--linea);
  color:var(--texto);font-weight:600;font-size:.95rem;
}
.ejemplos span{color:var(--suave);font-weight:400;margin-right:4px}

.principios{margin-top:72px}
.principios h3{
  font-family:"Bricolage Grotesque",sans-serif;font-size:clamp(1.5rem,2.8vw,2.2rem);
  font-variation-settings:"wght" 700,"wdth" 85;margin-bottom:28px;
}
.principios ul{list-style:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px}
.principios li{border-top:3px solid var(--azul);padding-top:16px;display:flex;flex-direction:column;gap:6px}
.principios strong{font-size:1.05rem}
.principios li span{color:var(--suave);font-size:.95rem}

@media (prefers-color-scheme: dark){
  :root:not([data-theme="light"]) .principios li{border-top-color:var(--amarillo)}
}
:root[data-theme="dark"] .principios li{border-top-color:var(--amarillo)}

@media (max-width:960px){
  .principios ul{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:700px){
  .lista,.principios ul{grid-template-columns:1fr}
  .servicio{padding:24px}
}
</style>
