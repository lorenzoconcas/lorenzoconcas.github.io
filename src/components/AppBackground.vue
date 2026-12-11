<script setup lang="ts">
// PROVA: sfondo delle pagine app nel colore dell'app, con un selettore provvisorio.
import { defineAsyncComponent, onMounted, ref } from 'vue'

defineProps<{ color: string }>()
const Threads = defineAsyncComponent(() => import('./backgrounds/Threads.vue'))

const options = [
  { key: 'none', label: 'Nessuno' },
  { key: 'tint', label: 'Sfumatura' },
  { key: 'threads', label: 'Threads' },
] as const
type Key = (typeof options)[number]['key']
const mounted = ref(false)
const active = ref<Key>('threads')
function choose(key: Key) {
  active.value = key
  try { localStorage.appBg = key } catch { /* storage non disponibile */ }
}
onMounted(() => {
  let saved: unknown = new URLSearchParams(location.search).get('bg')
  try { saved ||= localStorage.appBg } catch { /* storage non disponibile */ }
  if (options.some((o) => o.key === saved)) active.value = saved as Key
  mounted.value = true
})
</script>

<template>
  <template v-if="mounted">
    <div v-if="active === 'tint'" aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-[1100px] [mask-image:linear-gradient(to_bottom,black_45%,transparent)]"
      :style="{ background: `linear-gradient(160deg, color-mix(in srgb, ${color} 34%, var(--bg)), color-mix(in srgb, ${color} 10%, var(--bg)) 55%, var(--bg))` }" />
    <div v-else-if="active === 'threads'" aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-[640px] [mask-image:linear-gradient(to_bottom,black_65%,transparent)]">
      <div class="h-full opacity-70 lg:opacity-100 lg:[mask-image:linear-gradient(to_right,rgb(0_0_0/0.15)_25%,black_80%)]">
        <Threads :color="color" :line-count="40" :angle="12" :opacity="0.65" :speed="0.4" enable-mouse-interaction />
      </div>
    </div>

    <div class="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 whitespace-nowrap rounded-full border border-line bg-surface p-1 text-xs font-semibold shadow-lg" role="group" aria-label="Sfondo (prova)">
      <button v-for="o in options" :key="o.key" type="button" :aria-pressed="active === o.key"
        class="min-h-9 cursor-pointer rounded-full px-3" :class="active === o.key ? 'bg-fg text-bg' : 'text-muted'" @click="choose(o.key)">{{ o.label }}</button>
    </div>
  </template>
</template>
