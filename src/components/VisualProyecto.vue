<script setup>
// Ilustración de cada proyecto según su campo "visual"
defineProps({ proyecto: { type: Object, required: true } })

const base = import.meta.env.BASE_URL
const dominio = u => { try { return new URL(u).host.replace(/^www\./, '') } catch { return u } }
const respuestas = [
  { t: 'Again', c: '#c0392b' }, { t: 'Hard', c: '#d68910' },
  { t: 'Good', c: '#1f8a5b' }, { t: 'Easy', c: '#2b6cb0' }
]
</script>

<template>
  <!-- Kinetic: teléfono con el ícono de la app -->
  <template v-if="proyecto.visual === 'kinetic'">
    <div class="resplandor"></div>
    <div class="telefono kinetic">
      <div class="pantalla">
        <img :src="base + proyecto.imagen" alt="">
        <strong>KINETIC</strong>
      </div>
    </div>
  </template>

  <!-- Sitio web: captura dentro de un navegador -->
  <div v-else-if="proyecto.visual === 'web'" class="navegador">
    <div class="navegador-barra"><i></i><i></i><i></i><span>{{ proyecto.sitio ? dominio(proyecto.sitio) : proyecto.nombre }}</span></div>
    <img :src="base + proyecto.imagen" :alt="`Página de inicio de ${proyecto.nombre}`" loading="lazy">
  </div>

  <!-- Memora: tarjeta de estudio con las cuatro respuestas de SM-2 -->
  <div v-else-if="proyecto.visual === 'memora'" class="telefono memora">
    <div class="pantalla">
      <div class="racha"><span>Racha: 12 días</span><span>87% aciertos</span></div>
      <div class="tarjeta">¿Cuándo vuelve a salir esta tarjeta?</div>
      <div class="respuestas">
        <span v-for="r in respuestas" :key="r.t" :style="{ background: r.c }">{{ r.t }}</span>
      </div>
    </div>
  </div>

  <!-- API: terminal con los endpoints -->
  <div v-else-if="proyecto.visual === 'api'" class="terminal">
    <div class="navegador-barra"><i></i><i></i><i></i><span>api · /api/v1/auth</span></div>
    <pre><span class="m">POST</span> /login     <span class="ok">200</span>
<span class="m">GET </span> /me        <span class="ok">200</span>
<span class="m">POST</span> /refresh   <span class="ok">200</span>
<span class="m">POST</span> /logout    <span class="ok">200</span>

<span class="c">// respuesta</span>
{
  "ok": true,
  "message": "Autenticación exitosa.",
  "data": { "accessToken": "eyJhbGciOiJSUzI1NiIs…" }
}</pre>
  </div>

  <!-- Sistema interno: tablero esquemático, sin datos del cliente -->
  <div v-else-if="proyecto.visual === 'tablero'" class="tablero">
    <div class="navegador-barra"><i></i><i></i><i></i><span>Gestor de inventarios</span></div>
    <div class="tablero-cuerpo">
      <div class="tablero-menu"><i v-for="n in 6" :key="n"></i></div>
      <div class="tablero-datos">
        <div class="kpis"><b></b><b></b><b></b></div>
        <div v-for="n in 13" :key="n" class="fila"><i></i><i></i><i></i><i></i></div>
      </div>
    </div>
  </div>

  <!-- Este portafolio: el propio hero en miniatura -->
  <div v-else-if="proyecto.visual === 'portafolio'" class="navegador">
    <div class="navegador-barra"><i></i><i></i><i></i><span>{{ dominio(proyecto.sitio) }}</span></div>
    <div class="mini-hero">
      <div class="mini-nombre"><span>Di<b>e</b>go</span><span>Blanco</span></div>
      <div class="mini-pie"><i></i><em>Escríbeme</em></div>
    </div>
  </div>
</template>

<style scoped>
/* marcos de dispositivo */
.navegador,.terminal,.tablero{
  width:86%;border-radius:12px;overflow:hidden;
  box-shadow:0 30px 60px -20px rgba(0,0,0,.5);transform:rotate(-2deg);
}
.navegador{background:#fff}
.navegador-barra{display:flex;align-items:center;gap:7px;padding:10px 12px;background:#eceef5;font-size:.8rem;color:#575b80}
.navegador-barra i{width:9px;height:9px;border-radius:50%;background:#c9cce0;display:block}
.navegador-barra span{margin-left:8px;flex:1;background:#fff;border-radius:6px;padding:3px 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.navegador img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top left;display:block}

.telefono{
  height:84%;aspect-ratio:9/18.5;border-radius:34px;border:9px solid #05060c;
  background:#05060c;overflow:hidden;position:relative;
  box-shadow:0 0 0 1.5px rgba(255,255,255,.16),0 30px 60px -20px rgba(0,0,0,.6);transform:rotate(4deg);
}
.telefono::before{content:"";position:absolute;top:8px;left:50%;width:30%;height:16px;border-radius:99px;background:#05060c;transform:translateX(-50%);z-index:2}
.pantalla{position:absolute;inset:0;border-radius:25px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}

/* Kinetic */
.kinetic .pantalla{background:#131311;color:#5fe3ff}
.kinetic .pantalla img{width:78%}
.kinetic .pantalla strong{font-family:"Bricolage Grotesque",sans-serif;font-size:1.6rem;font-variation-settings:"wght" 800,"wdth" 80;letter-spacing:.02em}
.resplandor{width:85%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(66,170,255,.35),transparent 65%)}

/* Memora */
.memora .pantalla{background:#f2f5f0;padding:34px 14px 18px;justify-content:space-between;color:#18322a}
.racha{align-self:stretch;display:flex;justify-content:space-between;font-size:.72rem;font-weight:600;opacity:.7}
.tarjeta{
  align-self:stretch;flex:1;margin-block:14px;border-radius:16px;background:#fff;
  box-shadow:0 8px 20px -10px rgba(24,50,42,.35);display:grid;place-items:center;
  font-family:"Bricolage Grotesque",sans-serif;font-weight:700;font-size:1.05rem;text-align:center;padding:12px;
}
.respuestas{align-self:stretch;display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
.respuestas span{font-size:.6rem;font-weight:700;text-align:center;padding:7px 0;border-radius:8px;color:#fff}

/* API */
.terminal{
  background:#0d0f24;color:#d7dbff;
  font-family:"JetBrains Mono",ui-monospace,monospace;font-size:clamp(.62rem,1.05vw,.85rem);line-height:1.75;
}
.terminal .navegador-barra{background:#1a1d3d;color:#8f94c7}
.terminal .navegador-barra span{background:#0d0f24}
.terminal pre{padding:18px 20px;white-space:pre;overflow:hidden;font:inherit}
.m{color:#ffd447;font-weight:600}
.ok{color:#66e0a3}
.c{color:#6b70a8}

/* Tablero */
.tablero{background:#fff}
.tablero-cuerpo{display:grid;grid-template-columns:22% 1fr;aspect-ratio:16/10}
.tablero-menu{background:#14163a;padding:14px 10px;display:flex;flex-direction:column;gap:9px}
.tablero-menu i{display:block;height:8px;border-radius:4px;background:rgba(255,255,255,.18)}
.tablero-menu i:first-child{background:#ffd447;width:70%;margin-bottom:8px}
.tablero-datos{padding:14px;display:flex;flex-direction:column;gap:8px;overflow:hidden}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:6px}
.kpis b{display:block;height:38px;border-radius:8px;background:#eef0ff;border-left:4px solid #2b2bf5}
.fila{display:grid;grid-template-columns:1fr 2fr 1fr .7fr;gap:8px}
.fila i{display:block;height:9px;border-radius:4px;background:#e3e5ef}
.fila i:last-child{background:#cfe9d9}

/* Portafolio */
.mini-hero{
  aspect-ratio:16/10;background:#2b2bf5;color:#fff;padding:7% 7% 6%;
  display:flex;flex-direction:column;justify-content:flex-end;gap:8%;
  background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.07) 0 1px,transparent 1px 12%);
}
.mini-nombre{
  font-family:"Bricolage Grotesque",sans-serif;font-size:clamp(2rem,6.2vw,5rem);line-height:.86;letter-spacing:-.035em;
  font-variation-settings:"wght" 300,"wdth" 100;display:flex;flex-direction:column;
}
.mini-nombre span + span{align-self:flex-end}
.mini-nombre b{font-weight:inherit;font-variation-settings:"wght" 800,"wdth" 75}
.mini-pie{display:flex;justify-content:space-between;align-items:center}
.mini-pie i{display:block;width:45%;height:8px;border-radius:4px;background:rgba(255,255,255,.4)}
.mini-pie em{font-style:normal;font-size:.75rem;font-weight:700;background:#ffd447;color:#14163a;padding:4px 12px;border-radius:99px}
</style>
