<script setup lang="ts">
// Riflesso "liquid glass": una copia sfocata dell'icona, visibile solo sul bordo della card.
// La card deve essere "relative" con la classe "group"; size e padding sono quelli dell'icona vera, in px.
const props = defineProps<{ src: string; size: number; padding: number }>()

// La copia è poco più di due volte l'icona, con lo stesso centro, così arriva fino al bordo e sfuma lungo i lati.
const side = props.size * 2.2
const offset = props.padding + 1 + props.size / 2 - side / 2
const image = { width: `${side}px`, height: `${side}px`, left: `${offset}px`, top: `${offset}px` }
</script>

<template>
  <!-- bordo sottile e acceso, più un alone interno appena percettibile -->
  <span v-for="layer in ['edge', 'halo']" :key="layer" aria-hidden="true" class="reflection" :class="layer">
    <img :src="src" alt="" :style="image" />
  </span>
</template>

<style scoped>
.reflection {
  position: absolute;
  inset: -1px; /* sopra il bordo della card */
  overflow: hidden;
  border-radius: 1rem;
  pointer-events: none;
  transition: opacity 0.2s;
}
/* resta visibile solo la cornice di 1.5px */
.edge {
  padding: 1.5px;
  opacity: 0.5;
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
}
/* sfuma dai bordi verso l'interno, senza margini netti */
.halo {
  opacity: 0.06;
  mask-image:
    linear-gradient(to right, #000, transparent 16px), linear-gradient(to bottom, #000, transparent 16px),
    linear-gradient(to left, #000, transparent 16px), linear-gradient(to top, #000, transparent 16px);
}
.group:hover .edge {
  opacity: 0.75;
}
.group:hover .halo {
  opacity: 0.12;
}
/* sul fondo scuro serve un po' più di intensità per ottenere lo stesso effetto */
:global(.dark .reflection.edge) {
  opacity: 0.8;
}
:global(.dark .reflection.halo) {
  opacity: 0.09;
}
.reflection img {
  position: absolute;
  max-width: none;
  filter: blur(10px) saturate(1.5);
  mask-image: radial-gradient(closest-side, #000 55%, transparent);
}
</style>
