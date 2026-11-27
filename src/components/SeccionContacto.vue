<script setup>
import { ref } from 'vue'
import Icono from './Icono.vue'

const props = defineProps({
  correo: { type: String, required: true },
  github: { type: String, default: '' }
})

const aviso = ref('')
let temporizador = 0

const copiar = async () => {
  try {
    await navigator.clipboard.writeText(props.correo)
    aviso.value = 'Correo copiado'
  } catch {
    aviso.value = props.correo
  }
  clearTimeout(temporizador)
  temporizador = setTimeout(() => { aviso.value = '' }, 1800)
}
</script>

<template>
  <section class="bloque contacto" id="contacto">
    <div class="envoltura">
      <h2>¿Tienes un proyecto en mente?</h2>
      <p>Cuéntame qué necesitas y te respondo con una propuesta. También puedes revisar el código de mis proyectos en GitHub.</p>
      <a class="correo" :href="`mailto:${correo}`">{{ correo }}</a>
      <div class="acciones">
        <a class="btn btn-lleno" :href="`mailto:${correo}`"><Icono nombre="correo" />Enviar correo</a>
        <button class="btn btn-hueco" type="button" @click="copiar"><Icono nombre="copiar" />Copiar correo</button>
        <a v-if="github" class="btn btn-hueco" :href="`https://github.com/${github}`" target="_blank" rel="noopener">
          <Icono nombre="github" />GitHub · {{ github }}
        </a>
      </div>
    </div>
    <div class="aviso" :class="{ visible: aviso }" role="status" aria-live="polite">{{ aviso }}</div>
  </section>
</template>

<style scoped>
/* Mismo azul que el hero: la página abre y cierra igual; el amarillo queda solo como acento */
.contacto{
  background:var(--azul);color:#fff;position:relative;
  background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 1px,transparent 1px 88px);
}
h2{
  font-family:"Bricolage Grotesque",sans-serif;font-size:clamp(2.6rem,7vw,6rem);line-height:.95;
  font-variation-settings:"wght" 750,"wdth" 80;letter-spacing:-.03em;max-width:14ch;margin-bottom:28px;
  text-wrap:balance;
}
p{font-size:1.2rem;max-width:44ch;margin-bottom:48px}
.correo{
  display:block;font-family:"Bricolage Grotesque",sans-serif;font-weight:600;
  font-size:clamp(1.5rem,5.2vw,4rem);line-height:1.1;text-decoration:none;
  overflow-wrap:anywhere;border-bottom:3px solid rgba(255,255,255,.5);padding-bottom:12px;margin-bottom:28px;
  transition:color .25s,border-color .25s;
}
.correo:hover{color:var(--amarillo);border-color:var(--amarillo)}
.btn-lleno{background:var(--amarillo);color:var(--tinta);border-color:var(--amarillo)}
.btn-lleno:hover{background:#fff;border-color:#fff}
.btn-hueco{color:#fff;border-color:#fff}
.btn-hueco:hover{background:#fff;color:var(--azul);border-color:#fff}

.aviso{
  position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);opacity:0;
  background:var(--tinta);color:#fff;padding:12px 20px;border-radius:999px;font-weight:600;
  transition:opacity .25s,transform .25s;pointer-events:none;z-index:20;
}
.aviso.visible{opacity:1;transform:translate(-50%,0)}
</style>
