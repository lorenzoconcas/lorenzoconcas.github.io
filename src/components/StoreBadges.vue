<script setup lang="ts">
import type { Store } from '../data/apps'
import { useI18n, type Lang } from '../i18n'
import DesktopDownload from './DesktopDownload.vue'
// Badge ufficiali Apple, nella lingua della pagina, senza modifiche alla grafica.
import appStoreIt from '../assets/badges/app-store/it.svg'
import appStoreEn from '../assets/badges/app-store/en.svg'
import appStoreFr from '../assets/badges/app-store/fr.svg'
import appStoreDe from '../assets/badges/app-store/de.svg'
import appStoreEs from '../assets/badges/app-store/es.svg'
import appStorePt from '../assets/badges/app-store/pt.svg'
import macAppStoreIt from '../assets/badges/mac-app-store/it.svg'
import macAppStoreEn from '../assets/badges/mac-app-store/en.svg'
import macAppStoreFr from '../assets/badges/mac-app-store/fr.svg'
import macAppStoreDe from '../assets/badges/mac-app-store/de.svg'
import macAppStoreEs from '../assets/badges/mac-app-store/es.svg'
import macAppStorePt from '../assets/badges/mac-app-store/pt.svg'
import androidApk from '../assets/badges/androidapk.svg'
defineProps<{ stores: Store[] }>()
const { t, lang } = useI18n()
const appStore: Record<Lang, string> = {
  it: appStoreIt,
  en: appStoreEn,
  fr: appStoreFr,
  de: appStoreDe,
  es: appStoreEs,
  pt: appStorePt,
}
const macAppStore: Record<Lang, string> = {
  it: macAppStoreIt,
  en: macAppStoreEn,
  fr: macAppStoreFr,
  de: macAppStoreDe,
  es: macAppStoreEs,
  pt: macAppStorePt,
}
const badge = {
  ios: { src: (l: Lang) => appStore[l], key: 'store.ios', h: 60 },
  mac: { src: (l: Lang) => macAppStore[l], key: 'store.mac', h: 60 },
  apk: { src: () => androidApk, key: 'store.apk', h: 60 },
} as const
</script>

<template>
  <div class="mt-6 flex flex-wrap items-center gap-3">
    <template v-for="s in stores" :key="s.kind + s.href">
      <a
        v-if="s.kind === 'ios' || s.kind === 'mac' || s.kind === 'apk'"
        :href="s.href"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="t(badge[s.kind].key)"
      >
        <img
          :src="badge[s.kind].src(lang)"
          :alt="t(badge[s.kind].key)"
          :style="{ height: badge[s.kind].h + 'px', width: 'auto' }"
        />
      </a>
      <DesktopDownload
        v-else-if="s.kind === 'dmg' || s.kind === 'win' || s.kind === 'winArm'"
        :kind="s.kind"
        :href="s.href"
      />
      <a
        v-else-if="s.kind === 'testflight'"
        :href="s.href"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex rounded-xl bg-accent px-4 py-2.5 text-base font-semibold !text-white no-underline transition hover:-translate-y-px"
        >{{ t('store.testflight') }}</a
      >
      <a
        v-else
        :href="s.href"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex rounded-xl bg-accent px-4 py-2.5 text-base font-semibold !text-white no-underline transition hover:-translate-y-px"
        >{{ t('store.web') }}</a
      >
    </template>
  </div>
</template>
