<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocalizedHead } from '../i18n/head'
import { useI18n } from '../i18n'
import { projects, repoUrl } from '../data/projects'
import { portfolio } from '../data/portfolio'
import SearchBox from '../components/SearchBox.vue'
import { matches, SEARCH_THRESHOLD } from '../lib/search'

const { t, lang, project: projectI18n } = useI18n()
const p = computed(() => portfolio(lang.value))
const query = ref('')
const shown = computed(() =>
  projects
    .map((r) => ({ ...r, description: projectI18n(r.repo as never) ?? r.description }))
    .filter((r) => matches(query.value, [r.name, r.description, r.language])),
)
useLocalizedHead(() => ({
  title: `${p.value.projectsPage.title} – Lorenzo Concas`,
  description: p.value.projectsPage.lead,
}))
</script>

<template>
  <div class="mx-auto max-w-6xl px-6 pb-24 pt-40">
    <h1 class="m-0 font-display text-[clamp(36px,5vw,56px)] font-semibold leading-tight tracking-tight">
      {{ p.projectsPage.title }}
    </h1>
    <p class="mb-8 mt-3 max-w-[600px] text-lg text-muted">{{ p.projectsPage.lead }}</p>
    <SearchBox v-if="projects.length > SEARCH_THRESHOLD" v-model="query" :label="p.projectsPage.search" class="mb-8" />
    <p v-if="!shown.length" role="status" class="text-muted">{{ p.projectsPage.empty }}</p>

    <div class="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
      <article v-for="r in shown" :key="r.repo" v-reveal class="flex flex-col gap-4 rounded-2xl bg-surface p-7">
        <img v-if="r.icon" :src="r.icon" alt="" width="56" height="56" class="size-14 rounded-[14px] object-cover" />
        <span
          v-else
          aria-hidden="true"
          class="flex size-14 items-center justify-center rounded-[14px] bg-fg text-bg [&>svg]:size-7 [&>svg]:fill-current"
          v-html="r.symbol"
        />
        <h2 class="m-0 font-display text-xl font-semibold">{{ r.name }}</h2>
        <p class="m-0 text-[15px] text-muted">{{ r.description }}</p>
        <p class="m-0 mt-auto text-[13px] text-muted">{{ r.language }}</p>
        <div class="flex flex-wrap gap-x-5 border-t border-line pt-2 text-sm font-semibold">
          <a :href="repoUrl(r)" target="_blank" rel="noopener" class="inline-flex min-h-11 items-center">{{
            t('project.code')
          }}</a>
          <a v-if="r.site" :href="r.site" target="_blank" rel="noopener" class="inline-flex min-h-11 items-center">{{
            t('project.site')
          }}</a>
        </div>
      </article>
    </div>

    <a
      href="https://github.com/lorenzoconcas"
      target="_blank"
      rel="noopener"
      class="mt-8 inline-flex min-h-11 items-center font-semibold"
      >{{ p.allGithub }}</a
    >
  </div>
</template>
