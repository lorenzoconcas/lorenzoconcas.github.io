<script setup lang="ts">
import MaterialIcon from '@/components/common/MaterialIcon.vue'
import { about, commitments } from '@/data/site-content'
</script>

<template>
  <section id="azienda" class="overflow-hidden bg-white py-24 md:py-section-gap">
    <div
      class="mx-auto grid max-w-container-max grid-cols-1 items-center gap-16 px-5 md:px-gutter lg:grid-cols-2 lg:gap-20"
    >
      <div class="relative">
        <div
          class="absolute -left-10 -top-10 -z-0 h-64 w-64 rounded-full bg-surface-container-high opacity-50 blur-3xl"
        ></div>
        <div class="relative z-10">
          <h2 class="mb-8 font-headline-lg text-headline-lg leading-tight text-primary">
            Eccellenza nella Fornitura e Posa in Opera
          </h2>
          <div class="space-y-6">
            <div v-for="commitment in commitments" :key="commitment.title" class="flex gap-4">
              <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary-container">
                <MaterialIcon :name="commitment.icon" class="text-on-secondary-container" />
              </div>
              <div>
                <h3 class="mb-1 font-bold text-primary">{{ commitment.title }}</h3>
                <p class="text-on-surface-variant">{{ commitment.description }}</p>
              </div>
            </div>
          </div>
          <a
            href="#contatti"
            class="mt-12 inline-flex rounded-lg bg-primary px-8 py-3 text-white transition-colors hover:bg-primary-container"
          >
            Chi Siamo
          </a>
        </div>
      </div>

      <div class="relative">
        <div class="overflow-hidden rounded-2xl shadow-2xl">
          <img :src="about.image" :alt="about.imageAlt" class="h-auto w-full" />
        </div>
        <div
          class="absolute -bottom-6 -right-3 hidden rounded-xl bg-secondary-container p-6 shadow-lg md:block lg:-right-6"
        >
          <p class="mb-1 text-4xl font-bold text-on-secondary-container">{{ new Date().getFullYear() - 1996 }}</p>
          <p class="font-label-sm uppercase tracking-tighter text-on-secondary-container">Anni di Attività</p>
        </div>
      </div>
    </div>
  </section>
</template>
