<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { useI18n } from '../i18n'

const { lang } = useI18n()
const labels: Record<string, [string, string]> = {
  it: ['Connettori', 'Come crearne uno'],
  en: ['Connectors', 'How to build one'],
  es: ['Conectores', 'Cómo crear uno'],
  fr: ['Connecteurs', 'Comment en créer un'],
  de: ['Konnektoren', 'Eigenen erstellen'],
  pt: ['Conectores', 'Como criar um'],
}
const text = computed(() => labels[lang.value] ?? labels.it)
// Pagine statiche: non passano dal router.
const base = computed(
  () => `${import.meta.env.BASE_URL}autogarage/connettori/${lang.value === 'it' ? '' : `${lang.value}/`}`,
)
</script>

<template>
  <div class="mt-5 flex flex-wrap items-center gap-3">
    <a
      :href="base"
      class="inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-semibold !text-bg no-underline transition hover:-translate-y-px"
      >{{ text[0] }}<ArrowRight class="size-4"
    /></a>
    <a
      :href="`${base}guida.html`"
      class="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-semibold !text-fg no-underline transition hover:border-fg"
      >{{ text[1] }}</a
    >
  </div>
</template>
