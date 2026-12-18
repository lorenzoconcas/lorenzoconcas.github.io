<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '../i18n'
import { portfolio } from '../data/portfolio'
import { screen as src } from '../lib/screens'

type Shape = 'phone' | 'small' | 'wide' | 'diagram'
const props = defineProps<{
  name: string
  slug: string // per la transizione dell'icona verso la pagina dell'app
  icon?: string
  text: { claim: string; meta: string; problem: string; choices: string; result: string }
  shots: { file: string; shape: Shape }[]
  page?: string // pagina dell'app nel sito
  link: { label: string; href: string }
}>()
const { lang } = useI18n()
const p = computed(() => portfolio(lang.value))

const shapes: Record<Shape, string> = {
  phone: 'max-w-[200px] max-h-[400px]',
  small: 'max-w-[150px]  max-h-[400px]',
  wide: 'max-w-[340px]  max-h-[400px]',
  diagram: 'max-w-[440px] aspect-[4/3]',
}
</script>

<template>
  <article class="flex flex-wrap gap-12 border-t border-fg py-14">
    <div class="flex min-w-0 flex-[1_1_400px] flex-col gap-5">
      <div class="flex items-center gap-3.5">
        <img
          v-if="icon"
          :src="icon"
          alt=""
          width="48"
          height="48"
          class="size-12 rounded-xl"
          :style="{ viewTransitionName: `icon-${slug}` }"
        />
        <span
          v-else
          aria-hidden="true"
          class="flex size-12 items-center justify-center rounded-xl bg-fg font-mono text-lg text-bg"
          >&gt;_</span
        >
        <div>
          <div class="font-display text-[22px] font-semibold">{{ name }}</div>
          <div class="text-sm text-muted">{{ text.meta }}</div>
        </div>
      </div>
      <h3 class="m-0 font-display text-3xl font-medium leading-tight">{{ text.claim }}</h3>
      <dl class="m-0">
        <div
          v-for="k in ['problem', 'choices', 'result'] as const"
          :key="k"
          class="flex flex-wrap gap-x-4 gap-y-1 border-t border-line py-3"
        >
          <dt class="w-24 text-sm font-semibold">{{ p.labels[k] }}</dt>
          <dd class="m-0 flex-[1_1_240px] text-[15px] text-muted">{{ text[k] }}</dd>
        </div>
      </dl>
      <div class="flex flex-wrap gap-x-6 font-semibold">
        <RouterLink v-if="page" :to="page" class="inline-flex min-h-11 items-center">{{
          p.more.replace('{name}', name)
        }}</RouterLink>
        <a :href="link.href" target="_blank" rel="noopener" class="inline-flex min-h-11 items-center">{{
          link.label
        }}</a>
      </div>
    </div>
    <div class="flex min-w-0 flex-[1_1_400px] flex-wrap items-center justify-center gap-5">
      <template v-for="s in shots" :key="s.file">
        <img
          v-if="src(s.file)"
          :src="src(s.file)"
          :alt="p.shotAlt.replace('{name}', name)"
          loading="lazy"
          class="rounded-xl object-contain"
          :class="shapes[s.shape]"
        />
        <div
          v-else
          class="flex w-full items-center justify-center rounded-3xl bg-surface-2 p-4 text-center text-[13px] text-muted"
          :class="shapes[s.shape]"
        >
          {{ p.screen }}<br />{{ s.file }}
        </div>
      </template>
    </div>
  </article>
</template>
