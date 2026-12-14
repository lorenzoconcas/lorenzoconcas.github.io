<script setup lang="ts">
import { partners } from '@/data/site-content'
</script>

<template>
  <section class="bg-surface-container py-16">
    <div class="mx-auto max-w-container-max px-5 md:px-gutter">
      <p class="mb-10 text-center font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">
        Partner Autorizzati e Marchi Trattati
      </p>
      <div
        class="flex flex-wrap items-center justify-center gap-8 opacity-70 grayscale transition-all duration-500 hover:grayscale-0 md:gap-12"
      >
        <span
          v-for="partner in partners"
          :key="partner"
          class="font-headline-md text-2xl font-bold text-primary md:text-headline-md"
        >
          <img :src="`./${partner.toLowerCase()}.svg`" :alt="partner" class="w-32" />
        </span>
      </div>
    </div>
  </section>
</template>
