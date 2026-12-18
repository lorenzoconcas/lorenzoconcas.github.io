<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLocalizedHead } from '../i18n/head'
import { useI18n } from '../i18n'
import { ArrowLeft, ChevronDown, TriangleAlert } from 'lucide-vue-next'
import SupportSection from '../components/SupportSection.vue'
import StoreBadges from '../components/StoreBadges.vue'
import MiniTvExtras from '../components/MiniTvExtras.vue'
import AutoGarageExtras from '../components/AutoGarageExtras.vue'
import { bySlug } from '../data/apps'
import AppBackground from '../components/AppBackground.vue'
import ScreenshotCarousel from '../components/ScreenshotCarousel.vue'

const props = defineProps<{ slug: string }>()
const base = computed(() => bySlug(props.slug))
const { t, to, lang: siteLang, app: appI18n } = useI18n()
// Testi nella lingua del sito; se manca la traduzione resta l'italiano di riferimento.
const app = computed(() => ({ ...base.value, ...(appI18n(props.slug as never) ?? {}) }))
const route = useRoute()
const router = useRouter()

// Il link in cima torna alla home se si arriva da lì, altrimenti porta a tutte le app.
const previous = ref('')
const readPrevious = () =>
  (previous.value = String(window.history.state?.back ?? '')
    .split(/[?#]/)[0]
    .replace(/(.)\/$/, '$1'))
onMounted(readPrevious)
watch(() => route.path, readPrevious, { flush: 'post' })
const fromHome = computed(() => previous.value === to('/'))
const backTo = computed(() => to(fromHome.value ? '/' : '/app'))
function goBack(e: MouseEvent) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return // nuova scheda: fa il browser
  e.preventDefault()
  // tornando indietro nella cronologia si ritrova il punto della pagina in cui si era
  if (previous.value === backTo.value) router.back()
  else router.push(backTo.value)
}

useLocalizedHead(() => ({ title: app.value.title, description: app.value.lead, type: 'website' }))

const multi = computed(() => app.value.privacy.length > 1)
// Tab dell'informativa: parte dalla lingua del sito se disponibile.
const lang = ref((app.value.privacy.find((p) => p.lang === siteLang.value) ?? app.value.privacy[0])?.lang ?? 'it')
const privacyRef = ref<HTMLDetailsElement | null>(null)
// L'informativa è richiusa; i link #privacy e #privacy-<lingua> (usati anche dagli store) la aprono.
const privacyOpen = ref(false)
const devices = computed(() =>
  app.value.platforms.map((p) => (p === 'Android in arrivo' ? t('platform.androidSoon') : p)).join(', '),
)

function syncFromHash() {
  const m = /^#privacy-(\w+)$/.exec(route.hash)
  if (m && app.value.privacy.some((p) => p.lang === m[1])) lang.value = m[1]
  if (route.hash.startsWith('#privacy')) {
    privacyOpen.value = true
    nextTick(() => privacyRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }
}
function pick(l: string) {
  lang.value = l
  router.replace({ hash: `#privacy-${l}` })
}
onMounted(syncFromHash)
watch(() => route.hash, syncFromHash)
// Passando da un'app all'altra il componente viene riusato: si riparte da capo.
watch(
  () => props.slug,
  () => {
    privacyOpen.value = false
    lang.value = (app.value.privacy.find((p) => p.lang === siteLang.value) ?? app.value.privacy[0])?.lang ?? 'it'
    syncFromHash()
  },
)

const h2 = 'mb-8 mt-0 font-display text-3xl font-semibold leading-tight'
</script>

<template>
  <div :style="{ '--accent': app.color }" class="relative">
    <AppBackground :color="app.color" />
    <div class="relative z-10 mx-auto max-w-6xl px-6 pb-8 pt-32 sm:pt-36">
      <a
        :href="router.resolve(backTo).href"
        class="mb-8 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold !text-muted no-underline hover:!text-fg"
        @click="goBack"
        ><ArrowLeft class="size-4" />{{ t(fromHome ? 'app.backHome' : 'app.back') }}</a
      >

      <header class="pb-12">
        <div>
          <img
            :src="app.icon"
            :alt="t('card.icon', { name: app.name })"
            width="96"
            height="96"
            class="size-24 rounded-[22px] ring-1 ring-line"
            :style="{ viewTransitionName: `icon-${slug}` }"
          />
          <h1 class="mb-4 mt-6 font-display text-[clamp(40px,6vw,64px)] font-semibold leading-[1.05] tracking-tight">
            {{ app.name }}
          </h1>
          <p class="m-0 max-w-[46ch] text-xl text-muted">{{ app.summary }}</p>
          <span
            v-if="app.soon"
            class="mt-6 inline-flex min-h-11 items-center rounded-full border border-fg px-5 text-sm font-semibold"
            >{{ t('app.soon') }}</span
          >
          <template v-else>
            <div
              v-if="app.disclaimer"
              role="note"
              class="mt-6 flex max-w-[70ch] gap-3 rounded-2xl border-2 border-amber-500 bg-surface p-4"
            >
              <TriangleAlert class="mt-0.5 size-5 shrink-0 text-amber-600" aria-hidden="true" />
              <div>
                <p class="m-0 font-display font-semibold">{{ app.disclaimer.title }}</p>
                <p class="mb-0 mt-1 text-sm text-muted">{{ app.disclaimer.text }}</p>
              </div>
            </div>
            <StoreBadges :stores="app.stores" />
          </template>
          <AutoGarageExtras v-if="slug === 'autogarage'" />
          <p class="mb-0 mt-4 text-sm text-muted">
            {{ devices }}<template v-if="app.version"> · {{ t('app.version', { v: app.version }) }}</template>
          </p>
        </div>
      </header>

      <ScreenshotCarousel :key="slug" v-reveal :slug="slug" :name="app.name" />

      <section class="border-t border-fg py-14">
        <h2 v-reveal :class="h2">{{ t('app.features') }}</h2>
        <ul class="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-x-10 gap-y-8 p-0">
          <li v-for="f in app.features" :key="f.title" v-reveal class="border-t-2 border-accent pt-4">
            <h3 class="mb-1.5 mt-0 font-display text-lg font-semibold">{{ f.title }}</h3>
            <p class="m-0 text-[15px] text-muted">{{ f.text }}</p>
          </li>
        </ul>
        <MiniTvExtras v-if="slug === 'minitv'" />
      </section>

      <SupportSection v-reveal :name="app.name" />

      <details
        v-if="app.privacy.length"
        id="privacy"
        ref="privacyRef"
        class="group border-t border-line"
        :open="privacyOpen"
        @toggle="privacyOpen = ($event.target as HTMLDetailsElement).open"
      >
        <summary
          class="flex min-h-16 cursor-pointer list-none items-center justify-between font-display text-xl font-semibold"
        >
          {{ t('app.privacyHeading') }}<ChevronDown class="size-5 transition-transform group-open:rotate-180" />
        </summary>
        <div class="max-w-[72ch] pb-8 text-[15px]">
          <template v-if="!multi">
            <p v-if="app.privacy[0].lang !== siteLang" class="mb-3 mt-0 text-muted">
              {{ t('app.privacyUnavailable') }}
            </p>
            <div class="policy" lang="it" v-html="app.privacy[0].html" />
          </template>
          <template v-else>
            <p v-if="!app.privacy.some((p) => p.lang === siteLang)" class="mb-3 mt-0 text-muted">
              {{ t('app.privacyUnavailable') }}
            </p>
            <div class="mb-2 flex flex-wrap gap-2" role="tablist" :aria-label="t('app.privacyLang')">
              <button
                v-for="p in app.privacy"
                :key="p.lang"
                type="button"
                role="tab"
                :aria-selected="lang === p.lang"
                class="min-h-9 cursor-pointer rounded-full border px-3.5 text-sm font-medium"
                :class="lang === p.lang ? 'border-fg bg-fg text-bg' : 'border-line bg-surface text-muted hover:text-fg'"
                @click="pick(p.lang)"
              >
                {{ p.label }}
              </button>
            </div>
            <div
              v-for="p in app.privacy"
              v-show="lang === p.lang"
              :id="`privacy-${p.lang}`"
              :key="p.lang"
              :lang="p.lang"
              role="tabpanel"
            >
              <h2 class="mb-1 mt-5 font-display text-xl font-semibold">{{ p.heading }}</h2>
              <div class="policy" v-html="p.html" />
            </div>
          </template>
        </div>
      </details>

      <div v-if="app.notes.length" class="border-t border-line pt-6">
        <h2 class="mb-2 mt-0 text-sm font-semibold">{{ t('app.notes') }}</h2>
        <p v-for="n in app.notes" :key="n" class="mb-1.5 mt-0 max-w-[90ch] text-[13px] text-muted">{{ n }}</p>
      </div>
    </div>
  </div>
</template>
