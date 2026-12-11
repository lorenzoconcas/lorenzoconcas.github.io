<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocalizedHead } from '../i18n/head'
import { useI18n } from '../i18n'
import { apps, privacyPath } from '../data/apps'
import { portfolio } from '../data/portfolio'

const { t, to, lang, app: appI18n } = useI18n()
const p = computed(() => portfolio(lang.value))
useLocalizedHead(() => ({ title: `${p.value.appsPage.title} – Lorenzo Concas`, description: p.value.appsPage.lead }))

const filters = [
  { key: 'all', label: '', re: /./ },
  { key: 'ios', label: 'iOS', re: /ios|ipados|apple watch/i },
  { key: 'mac', label: 'macOS', re: /macos/i },
  { key: 'android', label: 'Android', re: /^android$/i },
  { key: 'web', label: 'Web', re: /^web$/i },
]
const active = ref('all')
const shown = computed(() => {
  const f = filters.find((x) => x.key === active.value)!
  return apps
    .filter((a) => a.platforms.some((x) => f.re.test(x)))
    .map((a) => ({
      ...a,
      summary: appI18n(a.slug as never)?.summary ?? a.summary,
      devices: a.platforms.map((x) => (x === 'Android in arrivo' ? t('platform.androidSoon') : x)).join(', '),
    }))
})
const linkLabel = (label: string) =>
  label === 'APK Android' ? t('link.apk') : label === "Apri l'app web" ? t('link.webApp') : label
</script>

<template>
  <div class="mx-auto max-w-6xl px-6 pb-24 pt-40">
    <h1 class="m-0 font-display text-[clamp(36px,5vw,56px)] font-semibold leading-tight tracking-tight">{{ p.appsPage.title }}</h1>
    <p class="mb-8 mt-3 max-w-[600px] text-lg text-muted">{{ p.appsPage.lead }}</p>

    <div class="mb-8 flex flex-wrap gap-2" role="group" :aria-label="p.appsPage.filter">
      <button v-for="f in filters" :key="f.key" type="button" :aria-pressed="active === f.key"
        class="min-h-11 cursor-pointer rounded-full border px-5 text-sm font-semibold"
        :class="active === f.key ? 'border-fg bg-fg text-bg' : 'border-line bg-surface text-muted hover:border-fg'"
        @click="active = f.key">{{ f.key === 'all' ? p.appsPage.all : f.label }}</button>
    </div>

    <div class="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
      <article v-for="a in shown" :key="a.slug" class="flex flex-col gap-4 rounded-2xl bg-surface p-7">
        <img :src="a.icon" alt="" width="96" height="96" class="size-24 rounded-[22px]" />
        <h2 class="m-0 font-display text-2xl font-semibold">
          <RouterLink :to="to(`/${a.slug}`)" class="!text-fg no-underline hover:underline">{{ a.name }}</RouterLink>
        </h2>
        <p class="m-0 text-[15px] text-muted">{{ a.summary }}</p>
        <p class="m-0 mt-auto text-[13px] text-muted">{{ a.devices }}</p>
        <div class="flex flex-wrap gap-x-5 border-t border-line pt-2 text-sm font-semibold">
          <RouterLink :to="to(`/${a.slug}`)" class="inline-flex min-h-11 items-center">{{ p.more.replace('{name}', a.name) }}</RouterLink>
          <a v-for="l in a.homeLinks" :key="l.href" :href="l.href" target="_blank" rel="noopener" class="inline-flex min-h-11 items-center">{{ linkLabel(l.label) }}</a>
          <RouterLink :to="to(privacyPath(a, lang))" class="inline-flex min-h-11 items-center !text-muted">{{ t('card.privacy') }}</RouterLink>
        </div>
      </article>
    </div>
  </div>
</template>
