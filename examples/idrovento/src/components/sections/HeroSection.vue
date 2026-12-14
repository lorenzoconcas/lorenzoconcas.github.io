<script setup lang="ts">
import MaterialIcon from '@/components/common/MaterialIcon.vue'
import { hero } from '@/data/site-content'
</script>

<template>
  <header id="top" class="relative flex min-h-[700px] items-center overflow-hidden md:min-h-[870px]">
    <div class="absolute inset-0 z-0">
      <img :src="hero.image" :alt="hero.imageAlt" class="h-full w-full object-cover" />
      <div class="hero-gradient absolute inset-0"></div>
    </div>

    <div
      class="relative z-10 mx-auto grid w-full max-w-container-max grid-cols-1 gap-gutter px-5 py-24 md:px-gutter md:py-section-gap lg:grid-cols-2"
    >
      <div class="flex flex-col justify-center">
        <span class="mb-4 font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed-dim">
          {{ hero.eyebrow }}
        </span>
        <h1 class="mb-6 font-display-lg text-5xl font-bold leading-tight text-white md:text-display-lg">
          {{ hero.title }}<br />
          <span class="text-secondary-fixed-dim">{{ hero.highlightedTitle }}</span>
        </h1>
        <p class="mb-10 max-w-lg font-body-lg text-body-lg text-on-primary-container">
          {{ hero.description }}
        </p>
        <div class="flex flex-wrap gap-4">
          <a
            href="#contatti"
            class="flex items-center gap-3 rounded-xl bg-secondary-container px-8 py-4 font-bold text-on-secondary-container shadow-xl transition-colors hover:bg-secondary-fixed md:px-10"
          >
            Richiedi un Preventivo
            <MaterialIcon name="arrow_forward" />
          </a>
          <a
            href="#servizi"
            class="rounded-xl border border-on-primary-container px-8 py-4 font-bold text-white transition-colors hover:bg-white/10 md:px-10"
          >
            Scopri i Servizi
          </a>
        </div>
      </div>
    </div>
  </header>
</template>
