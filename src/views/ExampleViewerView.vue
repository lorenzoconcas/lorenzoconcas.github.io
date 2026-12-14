<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, ExternalLink, Monitor, Smartphone, Tablet } from 'lucide-vue-next'
import { useLocalizedHead } from '../i18n/head'
import { useI18n } from '../i18n'
import { portfolio } from '../data/portfolio'
import { demoUrl, examples } from '../data/examples'

// Il sito dimostrativo in un riquadro, per guardarlo senza uscire dal portfolio.
const props = defineProps<{ slug: string }>()
const { lang, to } = useI18n()
const p = computed(() => portfolio(lang.value))
const example = computed(() => examples.find((e) => e.slug === props.slug)!)
useLocalizedHead(() => ({
  title: `${example.value.name} – ${p.value.examplesPage.title}`,
  description: example.value[lang.value === 'it' ? 'it' : 'en'].text,
}))

const devices = [
  { key: 'phone', icon: Smartphone, width: '390px' },
  { key: 'tablet', icon: Tablet, width: '820px' },
  { key: 'desktop', icon: Monitor, width: '100%' },
] as const
const device = ref<(typeof devices)[number]['key']>('desktop')
const width = computed(() => devices.find((d) => d.key === device.value)!.width)
</script>

<template>
  <div class="flex h-[100svh] min-h-[560px] flex-col gap-3 px-3 pb-3 pt-30 sm:px-4 sm:pb-4 sm:pt-34 lg:pt-23">
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <div class="flex items-center gap-4">
        <RouterLink
          :to="to('/esempi')"
          class="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold !text-muted no-underline hover:!text-fg"
          ><ArrowLeft class="size-4" />{{ p.examplesPage.title }}</RouterLink
        >
        <h1 class="m-0 font-display text-lg font-semibold">{{ example.name }}</h1>
      </div>
      <!-- su uno schermo stretto si vede già la versione da telefono -->
      <div
        class="hidden gap-1 rounded-full border border-line bg-surface p-1 md:flex"
        role="group"
        :aria-label="p.examplesPage.preview"
      >
        <button
          v-for="d in devices"
          :key="d.key"
          type="button"
          :aria-pressed="device === d.key"
          :aria-label="p.examplesPage[d.key]"
          :title="p.examplesPage[d.key]"
          class="flex h-9 w-12 cursor-pointer items-center justify-center rounded-full"
          :class="device === d.key ? 'bg-fg text-bg' : 'text-muted hover:text-fg'"
          @click="device = d.key"
        >
          <component :is="d.icon" class="size-4" />
        </button>
      </div>
      <a
        :href="demoUrl(slug)"
        target="_blank"
        rel="noopener"
        class="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold"
        >{{ p.examplesPage.open }}<ExternalLink class="size-4"
      /></a>
    </div>
    <div class="min-h-0 flex-1">
      <iframe
        :src="demoUrl(slug)"
        :title="example.name"
        class="mx-auto block h-full max-w-full rounded-2xl border border-line bg-white transition-[width] duration-300"
        :style="{ width }"
      />
    </div>
  </div>
</template>
