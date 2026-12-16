<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocalizedHead } from '../i18n/head'
import { useI18n } from '../i18n'
import { apps, privacyPath } from '../data/apps'
import { portfolio } from '../data/portfolio'
import CardArrow from '../components/CardArrow.vue'
import CardReflection from '../components/CardReflection.vue'
import SearchBox from '../components/SearchBox.vue'
import { matches, SEARCH_THRESHOLD } from '../lib/search'

const { t, to, lang, app: appI18n } = useI18n()
const p = computed(() => portfolio(lang.value))
useLocalizedHead(() => ({ title: `${p.value.appsPage.title} – Lorenzo Concas`, description: p.value.appsPage.lead }))

const filters = [
  { key: 'all', label: '', re: /./ },
  { key: 'ios', label: 'iOS', re: /ios|ipados|apple watch/i },
  { key: 'mac', label: 'macOS', re: /macos/i },
  { key: 'windows', label: 'Windows', re: /^windows$/i },
  { key: 'android', label: 'Android', re: /^android$/i },
  { key: 'web', label: 'Web', re: /^web$/i },
]
const active = ref('all')
const query = ref('')
const shown = computed(() => {
  const f = filters.find((x) => x.key === active.value)!
  return apps
    .filter((a) => a.platforms.some((x) => f.re.test(x)))
    .map((a) => ({
      ...a,
      summary: appI18n(a.slug as never)?.summary ?? a.summary,
      devices: a.platforms.map((x) => (x === 'Android in arrivo' ? t('platform.androidSoon') : x)).join(', '),
    }))
    .filter((a) => matches(query.value, [a.name, a.summary, a.devices]))
})
const linkLabel = (label: string) =>
  label === 'DMG macOS'
    ? t('link.dmg')
    : label === 'Setup Windows'
      ? t('link.win')
      : label === 'APK Android'
        ? t('link.apk')
        : label === "Apri l'app web"
          ? t('link.webApp')
          : label
</script>

<template>
  <div class="mx-auto max-w-6xl px-6 pb-24 pt-40">
    <h1 class="m-0 font-display text-[clamp(36px,5vw,56px)] font-semibold leading-tight tracking-tight">
      {{ p.appsPage.title }}
    </h1>
    <p class="mb-8 mt-3 max-w-[600px] text-lg text-muted">{{ p.appsPage.lead }}</p>

    <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div class="flex flex-wrap gap-2" role="group" :aria-label="p.appsPage.filter">
        <button
          v-for="f in filters"
          :key="f.key"
          type="button"
          :aria-pressed="active === f.key"
          class="min-h-11 cursor-pointer rounded-full border px-5 text-sm font-semibold"
          :class="active === f.key ? 'border-fg bg-fg text-bg' : 'border-line bg-surface text-muted hover:border-fg'"
          @click="active = f.key"
        >
          {{ f.key === 'all' ? p.appsPage.all : f.label }}
        </button>
      </div>
      <SearchBox v-if="apps.length > SEARCH_THRESHOLD" v-model="query" :label="p.appsPage.search" />
    </div>

    <p v-if="!shown.length" role="status" class="text-muted">{{ p.appsPage.empty }}</p>

    <div class="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
      <article
        v-for="a in shown"
        :key="a.slug"
        v-reveal
        class="group relative flex flex-col gap-4 rounded-2xl bg-surface p-7 border border-line transition hover:-translate-y-1 hover:border-fg/20 hover:shadow-lg"
      >
        <CardReflection :src="a.icon" :size="96" :padding="28" />
        <div class="flex items-start justify-between gap-4">
          <img
            :src="a.icon"
            alt=""
            width="96"
            height="96"
            class="size-24 rounded-[22px] ring-1 ring-line"
            :style="{ viewTransitionName: `icon-${a.slug}` }"
          />
          <CardArrow />
        </div>
        <h2 class="m-0 font-display text-2xl font-semibold">
          <RouterLink
            :to="to(`/${a.slug}`)"
            class="!text-fg no-underline after:absolute after:inset-0 after:rounded-2xl"
            >{{ a.name }}</RouterLink
          >
        </h2>
        <p class="m-0 text-[15px] text-muted">{{ a.summary }}</p>
        <p class="m-0 mt-auto text-[13px] text-muted">
          {{ a.devices }}<strong v-if="a.soon" class="text-fg"> · {{ t('app.soon') }}</strong>
        </p>
        <div
          v-if="a.homeLinks.length || a.privacy.length"
          class="pointer-events-none relative z-10 flex flex-wrap gap-x-5 border-t border-line pt-2 text-sm font-semibold [&>a]:pointer-events-auto"
        >
          <a
            v-for="l in a.homeLinks"
            :key="l.href"
            :href="l.href"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-11 items-center"
            >{{ linkLabel(l.label) }}</a
          >
          <RouterLink
            v-if="a.privacy.length"
            :to="to(privacyPath(a, lang))"
            class="inline-flex min-h-11 items-center !text-muted"
            >{{ t('card.privacy') }}</RouterLink
          >
        </div>
      </article>
    </div>
  </div>
</template>
