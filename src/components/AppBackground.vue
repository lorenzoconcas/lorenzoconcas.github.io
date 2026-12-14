<script setup lang="ts">
// Sfumatura nel colore dell'app, dietro l'apertura e le schermate.
defineProps<{ color: string }>()
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-x-0 top-0 h-[1100px] [mask-image:linear-gradient(to_bottom,black_45%,transparent)]"
    :style="{
      background: `linear-gradient(160deg, color-mix(in srgb, ${color} 34%, var(--bg)), color-mix(in srgb, ${color} 10%, var(--bg)) 55%, var(--bg))`,
    }"
  />
</template>
