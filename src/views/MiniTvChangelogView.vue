<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import AppBackground from '../components/AppBackground.vue'
import { bySlug } from '../data/apps'
import { minitvChangelog } from '../data/minitv-changelog'
import { useI18n } from '../i18n'
import { useLocalizedHead } from '../i18n/head'

const app = bySlug('minitv')
const { t, to, lang } = useI18n()
useLocalizedHead(() => ({ title: `MiniTV – ${t('changelog.title')}`, description: t('changelog.lead') }))

// Fuso fisso: la data generata in build e quella nel browser devono coincidere.
const date = (iso: string) =>
  new Intl.DateTimeFormat(lang.value === 'en' ? 'en-GB' : lang.value === 'pt' ? 'pt-PT' : lang.value, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(iso))
</script>

<template>
  <div :style="{ '--accent': app.color }" class="relative">
    <AppBackground :color="app.color" />
    <div class="relative z-10 mx-auto max-w-3xl px-6 pb-16 pt-32 sm:pt-36">
      <RouterLink
        :to="to('/minitv')"
        class="mb-8 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold !text-muted no-underline hover:!text-fg"
        ><ArrowLeft class="size-4" />MiniTV</RouterLink
      >
      <h1 class="mb-4 mt-0 font-display text-[clamp(32px,5vw,48px)] font-semibold leading-tight tracking-tight">
        {{ t('changelog.title') }}
      </h1>
      <p class="mb-12 mt-0 text-xl text-muted">{{ t('changelog.lead') }}</p>
      <ol class="m-0 list-none p-0">
        <li v-for="r in minitvChangelog" :key="`${r.channel}-${r.version}`" class="border-t border-line py-8">
          <h2 class="mb-1 mt-0 font-display text-2xl font-semibold">{{ t('app.version', { v: r.version }) }}</h2>
          <p class="mb-4 mt-0 text-sm text-muted">
            <time :datetime="r.date">{{ date(r.date) }}</time> ·
            {{ r.channel === 'apk' ? t('changelog.apk') : 'App Store' }}
          </p>
          <ul class="m-0 pl-5 text-[15px]">
            <li v-for="n in r.notes[lang]" :key="n" class="mb-1">{{ n }}</li>
          </ul>
        </li>
      </ol>
    </div>
  </div>
</template>
