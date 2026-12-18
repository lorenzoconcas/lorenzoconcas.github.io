<script setup lang="ts">
import { computed } from 'vue'
import { SUPPORT_EMAIL } from '../data/apps'
import { useI18n } from '../i18n'
const props = defineProps<{ name: string }>()
const { t } = useI18n()
// I valori inseriti sono costanti del sito (nome app ed email), non input dell'utente.
const body = computed(() =>
  t('support.body', {
    name: `<strong>${props.name}</strong>`,
    email: `<a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>`,
  }),
)
</script>

<template>
  <section id="support" class="flex flex-wrap items-baseline gap-x-10 gap-y-2 border-t border-line py-8">
    <h2 class="m-0 basis-40 font-display text-xl font-semibold">{{ t('support.title') }}</h2>
    <div class="min-w-0 flex-[1_1_320px] text-[15px]">
      <p class="m-0 [overflow-wrap:anywhere]" v-html="body" />
      <p v-if="t('support.reply')" class="mb-0 mt-1 text-muted">{{ t('support.reply') }}</p>
    </div>
  </section>
</template>
