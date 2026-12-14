<script setup lang="ts">
// Sfondo animato dell'apertura: Threads di Vue Bits (licenza in backgrounds/LICENSE.md).
import { defineAsyncComponent, onBeforeUnmount, onMounted, ref } from 'vue'

const Threads = defineAsyncComponent(() => import('./backgrounds/Threads.vue'))

// Solo nel browser: nell'HTML pre-renderizzato non c'è nessun canvas.
const mounted = ref(false)
const dark = ref(false)
let themeObserver: MutationObserver | undefined

onMounted(() => {
  const root = document.documentElement
  const sync = () => (dark.value = root.classList.contains('dark'))
  sync()
  themeObserver = new MutationObserver(sync)
  themeObserver.observe(root, { attributes: true, attributeFilter: ['class'] })
  mounted.value = true
})
onBeforeUnmount(() => themeObserver?.disconnect())
</script>

<template>
  <div
    v-if="mounted"
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]"
  >
    <!-- Più tenue sotto il testo (a sinistra, o ovunque su schermi stretti), pieno a destra. -->
    <div
      class="h-full opacity-60 lg:opacity-100 lg:[mask-image:linear-gradient(to_right,rgb(0_0_0/0.15)_25%,black_80%)]"
    >
      <Threads
        :color="dark ? '#8ea2ff' : '#1f3fbf'"
        :line-count="40"
        :angle="12"
        :opacity="0.45"
        :speed="0.4"
        enable-mouse-interaction
      />
    </div>
  </div>
</template>
