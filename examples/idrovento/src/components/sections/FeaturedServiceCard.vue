<script setup lang="ts">
import MaterialIcon from '@/components/common/MaterialIcon.vue'
import type { FeaturedService } from '@/data/site-content'

defineProps<{
  service: FeaturedService
  alternateEyebrow?: boolean
}>()
</script>

<template>
  <article class="card-hover group flex flex-col overflow-hidden rounded-xl border border-outline-variant/30 bg-white">
    <div class="relative h-64 overflow-hidden">
      <img
        :src="service.image"
        :alt="service.imageAlt"
        class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div
        class="absolute left-4 top-4 rounded px-3 py-1 font-label-sm text-label-sm font-bold uppercase"
        :class="
          alternateEyebrow ? 'bg-surface-container text-primary' : 'bg-secondary-container text-on-secondary-container'
        "
      >
        {{ service.eyebrow }}
      </div>
    </div>
    <div class="p-8">
      <h3 class="mb-4 font-headline-md text-headline-md text-primary">{{ service.title }}</h3>
      <p class="mb-6 text-on-surface-variant">{{ service.description }}</p>
      <a
        href="#contatti"
        class="group/link flex w-fit items-center gap-2 font-bold text-secondary transition-all hover:gap-4"
      >
        Dettagli servizio
        <MaterialIcon name="trending_flat" />
      </a>
    </div>
  </article>
</template>
