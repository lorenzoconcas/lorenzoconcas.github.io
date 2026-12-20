<script setup lang="ts">
// Schermate dell'App Store (scaricate con tools/app-store-screenshots.py), da scorrere come sullo store.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useI18n } from '../i18n'

const props = defineProps<{ slug: string; name: string }>()
const { t } = useI18n()

const files = import.meta.glob<string>('../assets/store/*/*.webp', { eager: true, import: 'default' })
const shots = computed(() =>
  Object.keys(files)
    .filter((path) => path.split('/').at(-2) === props.slug)
    .sort()
    .map((path) => {
      const [width, height] = size(path) ?? [600, 1300]
      return { src: files[path], width, height, wide: width > height }
    }),
)

// Le app per computer hanno schermate orizzontali, con le proprie misure in pixel.
const landscape: Record<string, [number, number]> = { loom: [1800, 1125], stratos: [1200, 750] }
// Fra quelle orizzontali possono esserci schermate di telefono e tablet, riconoscibili dal nome.
const size = (path: string): [number, number] | undefined =>
  path.endsWith('-iphone.webp') ? [600, 1304] : path.endsWith('-ipad.webp') ? [1000, 1451] : landscape[props.slug]

const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)
function update() {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft <= 4
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
}
const move = (direction: number) =>
  track.value?.scrollBy({ left: direction * track.value.clientWidth * 0.8, behavior: 'smooth' })

let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(update)
  observer.observe(track.value!)
  update()
})
onBeforeUnmount(() => observer?.disconnect())

const arrow =
  'flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface hover:border-fg disabled:cursor-default disabled:opacity-35 disabled:hover:border-line'
</script>

<template>
  <section v-if="shots.length" :aria-label="t('app.screens', { name })" class="pb-14">
    <div
      ref="track"
      tabindex="0"
      class="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"
      @scroll.passive="update"
    >
      <img
        v-for="({ src, width, height, wide }, i) in shots"
        :key="src"
        :src="src"
        :alt="`${name} – ${i + 1}/${shots.length}`"
        :width="width"
        :height="height"
        :loading="i < 5 ? 'eager' : 'lazy'"
        class="shrink-0 snap-start rounded-2xl border border-line"
        :class="wide ? 'h-auto w-full max-w-[900px] self-start' : 'h-[460px] w-auto sm:h-[540px]'"
      />
    </div>
    <div class="mt-2 hidden justify-end gap-2 sm:flex">
      <button type="button" :class="arrow" :disabled="atStart" :aria-label="t('app.prev')" @click="move(-1)">
        <ChevronLeft class="size-5" />
      </button>
      <button type="button" :class="arrow" :disabled="atEnd" :aria-label="t('app.next')" @click="move(1)">
        <ChevronRight class="size-5" />
      </button>
    </div>
  </section>
</template>
