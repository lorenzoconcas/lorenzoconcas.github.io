<script setup lang="ts">
import { computed } from 'vue'
import { useLocalizedHead } from '../i18n/head'
import { useI18n } from '../i18n'
import CardArrow from '../components/CardArrow.vue'
import CardReflection from '../components/CardReflection.vue'
import HeroBackground from '../components/HeroBackground.vue'
import CaseStudy from '../components/CaseStudy.vue'
import { apps, bySlug, CONTACT_EMAIL } from '../data/apps'
import { projects, repoUrl } from '../data/projects'
import { portfolio } from '../data/portfolio'
import avatar from '../assets/avatar.png'

const { t, lang, to, app: appI18n, project: projectI18n } = useI18n()
const p = computed(() => portfolio(lang.value))
useLocalizedHead(() => ({ title: p.value.title, description: p.value.desc }))

const travelbuddy = bySlug('travelbuddy')
const minitv = bySlug('minitv')
const storeUrl = (slug: string) => bySlug(slug).stores.find((s) => s.kind === 'ios')!.href

const otherApps = computed(() =>
  apps
    .filter((a) => !['travelbuddy', 'minitv'].includes(a.slug))
    .map((a) => ({
      ...a,
      summary: appI18n(a.slug as never)?.summary ?? a.summary,
      devices: a.platforms.filter((x) => !x.startsWith('Android in')).join(', '),
    })),
)
const rows = ['HSB', 'GeniaLogic', 'typed-linq', 'HA-PrezziCarburante'].map((repo) =>
  projects.find((x) => x.repo === repo)!,
)

const wrap = 'mx-auto max-w-6xl px-6'
const h2 = 'mb-8 mt-0 font-display text-3xl font-semibold leading-tight sm:text-4xl'
const button = 'inline-flex min-h-12 items-center rounded-full border border-fg px-6 font-semibold no-underline'
</script>

<template>
  <section class="relative overflow-hidden">
    <HeroBackground />
    <div :class="wrap" class="relative z-10 pb-28 pt-40">
      <h1
        class="m-0 max-w-[940px] font-display text-[clamp(40px,6.4vw,76px)] font-semibold leading-[1.04] tracking-tight"
      >
        {{ p.hero }}
      </h1>
      <p class="mb-9 mt-8 max-w-[600px] text-lg text-muted">{{ p.lead }}</p>
      <div class="flex flex-wrap gap-3">
        <a href="#lavori" :class="button" class="bg-fg !text-bg">{{ p.seeWork }}</a>
        <a href="#contatti" :class="button" class="!text-fg">{{ p.write }}</a>
      </div>
    </div>
  </section>

  <section id="lavori" :class="wrap" class="pb-16">
    <h2 v-reveal :class="h2">{{ p.workTitle }}</h2>
    <CaseStudy
      v-reveal
      slug="travelbuddy"
      name="TravelBuddy"
      :icon="travelbuddy.icon"
      :text="p.cases.travelbuddy"
      :shots="[
        { file: 'travelbuddy-1', shape: 'phone' },
        { file: 'travelbuddy-2', shape: 'phone' },
      ]"
      :page="to('/travelbuddy')"
      :link="{ label: p.onStore, href: storeUrl('travelbuddy') }"
    />
    <CaseStudy
      v-reveal
      slug="minitv"
      name="MiniTV"
      :icon="minitv.icon"
      :text="p.cases.minitv"
      :shots="[
        { file: 'minitv-1', shape: 'wide' },
        { file: 'minitv-2', shape: 'small' },
      ]"
      :page="to('/minitv')"
      :link="{ label: p.onStore, href: storeUrl('minitv') }"
    />
  </section>

  <section id="app" :class="wrap" class="pb-24">
    <h2 v-reveal :class="h2">{{ p.otherApps }}</h2>
    <div class="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
      <RouterLink
        v-for="a in otherApps"
        :key="a.slug"
        v-reveal
        :to="to(`/${a.slug}`)"
        class="group relative flex flex-col gap-3 rounded-2xl bg-surface p-6 !text-fg no-underline border border-line transition hover:-translate-y-1 hover:border-fg/20 hover:shadow-lg"
      >
        <CardReflection :src="a.icon" :size="56" :padding="24" />
        <span class="flex items-start justify-between gap-3">
          <img
            :src="a.icon"
            alt=""
            width="56"
            height="56"
            class="size-14 rounded-[14px] ring-1 ring-line"
            :style="{ viewTransitionName: `icon-${a.slug}` }"
          />
          <CardArrow />
        </span>
        <span class="font-display text-xl font-semibold">{{ a.name }}</span>
        <span class="text-[15px] text-muted">{{ a.summary }}</span>
        <span class="mt-auto text-[13px] text-muted"
          >{{ a.devices }}<strong v-if="a.soon" class="text-fg"> · {{ t('app.soon') }}</strong></span
        >
      </RouterLink>
    </div>
    <RouterLink :to="to('/app')" class="mt-4 inline-flex min-h-11 items-center font-semibold">{{
      p.allApps
    }}</RouterLink>
  </section>

  <section id="codice" :class="wrap" class="pb-24">
    <h2 v-reveal :class="h2">{{ p.openSource }}</h2>
    <a
      v-for="r in rows"
      :key="r.repo"
      v-reveal
      :href="r.site ?? repoUrl(r)"
      target="_blank"
      rel="noopener"
      class="flex flex-wrap items-baseline gap-x-6 gap-y-1.5 border-t border-line py-4.5 !text-fg no-underline hover:bg-surface"
    >
      <span class="basis-56 font-display text-lg font-semibold">{{ r.name }}</span>
      <span class="flex-[1_1_300px] text-[15px] text-muted">{{ projectI18n(r.repo as never) ?? r.description }}</span>
      <span class="text-sm text-muted">{{ r.language }}</span>
    </a>
    <RouterLink :to="to('/progetti')" class="mt-3 inline-flex min-h-11 items-center font-semibold">{{
      p.allProjects
    }}</RouterLink>
  </section>

  <section id="io" class="bg-surface">
    <div :class="wrap" class="flex flex-wrap gap-12 py-24">
      <div class="min-w-0 flex-[1_1_360px]">
        <h2 v-reveal :class="h2">{{ p.aboutTitle }}</h2>
        <img :src="avatar" alt="Lorenzo Concas" width="160" height="160" class="size-40 rounded-full object-cover" />
        <p class="text-[17px] text-muted">{{ p.about }}</p>
      </div>
      <div v-reveal class="min-w-0 flex-[1_1_440px]">
        <template
          v-for="block in [
            { title: p.howTitle, rows: p.how },
            { title: p.toolsTitle, rows: p.tools },
          ]"
          :key="block.title"
        >
          <h3 class="mb-5 mt-0 font-display text-[22px] font-semibold">{{ block.title }}</h3>
          <dl class="mb-11 mt-0">
            <div v-for="[k, v] in block.rows" :key="k" class="flex flex-wrap gap-x-4 gap-y-1 border-t border-line py-3">
              <dt class="w-24 text-sm font-semibold">{{ k }}</dt>
              <dd class="m-0 flex-[1_1_240px] text-[15px] text-muted">{{ v }}</dd>
            </div>
          </dl>
        </template>
      </div>
    </div>
  </section>

  <section id="contatti" class="bg-[#111318] text-white dark:bg-black">
    <div :class="wrap" class="py-24">
      <h2 v-reveal :class="h2">{{ p.talk }}</h2>
      <a
        v-reveal
        :href="`mailto:${CONTACT_EMAIL}`"
        class="inline-flex min-h-12 items-center font-display text-[clamp(22px,4vw,40px)] !text-white [overflow-wrap:anywhere]"
        >{{ CONTACT_EMAIL }}</a
      >
    </div>
  </section>
</template>
