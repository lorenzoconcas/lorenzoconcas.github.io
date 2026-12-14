<script setup lang="ts">
import { computed } from 'vue'
import { useLocalizedHead } from '../i18n/head'
import { useI18n } from '../i18n'
import { portfolio } from '../data/portfolio'
import { examples } from '../data/examples'
import CardArrow from '../components/CardArrow.vue'

const { lang, to } = useI18n()
const p = computed(() => portfolio(lang.value))
const text = computed(() => (lang.value === 'it' ? 'it' : 'en'))
useLocalizedHead(() => ({
  title: `${p.value.examplesPage.title} – Lorenzo Concas`,
  description: p.value.examplesPage.lead,
}))
</script>

<template>
  <div class="mx-auto max-w-6xl px-6 pb-24 pt-40">
    <h1 class="m-0 font-display text-[clamp(36px,5vw,56px)] font-semibold leading-tight tracking-tight">
      {{ p.examplesPage.title }}
    </h1>
    <p class="mb-10 mt-3 max-w-[600px] text-lg text-muted">{{ p.examplesPage.lead }}</p>

    <article
      v-for="e in examples"
      :key="e.slug"
      v-reveal
      class="group relative mb-5 flex flex-wrap overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:border-fg/20 hover:shadow-lg"
    >
      <img
        :src="e.shot"
        alt=""
        width="1280"
        height="800"
        class="h-auto w-full min-w-0 flex-[3_1_460px] object-cover object-left-top"
      />
      <div class="flex flex-[2_1_300px] flex-col gap-4 p-7 lg:p-10">
        <p class="m-0 text-sm text-muted">{{ e[text].kind }}</p>
        <h2 class="m-0 font-display text-3xl font-semibold leading-tight">
          <RouterLink :to="to(`/esempi/${e.slug}`)" class="!text-fg no-underline after:absolute after:inset-0">{{
            e.name
          }}</RouterLink>
        </h2>
        <p class="m-0 text-[15px] text-muted">{{ e[text].text }}</p>
        <div class="mt-auto flex items-center justify-between gap-4 pt-4">
          <span class="text-[13px] text-muted">{{ e.stack }}</span>
          <CardArrow />
        </div>
      </div>
    </article>
  </div>
</template>
