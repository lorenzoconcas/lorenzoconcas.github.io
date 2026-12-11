<script setup lang="ts">
import MaterialIcon from '@/components/common/MaterialIcon.vue'
import type { CompactService } from '@/data/site-content'

defineProps<{
  service: CompactService
}>()
</script>

<template>
  <article class="card-hover rounded-xl border border-outline-variant/30 bg-surface-container-low p-8">
    <MaterialIcon :name="service.icon" class="mb-4 text-4xl text-primary" />
    <h3 class="mb-3 font-headline-md text-headline-md text-primary">{{ service.title }}</h3>
    <p class="text-on-surface-variant">{{ service.description }}</p>
  </article>
</template>
