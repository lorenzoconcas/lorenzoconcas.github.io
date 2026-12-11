<script setup lang="ts">
import SectionTitle from '@/components/common/SectionTitle.vue'
import CompactServiceCard from './CompactServiceCard.vue'
import FeaturedServiceCard from './FeaturedServiceCard.vue'
import { compactServices, featuredServices } from '@/data/site-content'
</script>

<template>
  <section id="servizi" class="mx-auto max-w-container-max px-5 py-24 md:px-gutter md:py-section-gap">
    <SectionTitle title="Fotovoltaico, Termoidraulica e Condizionamento" />

    <div class="mt-16 grid grid-cols-1 gap-6 md:grid-cols-6 lg:grid-cols-12">
      <FeaturedServiceCard
        v-for="(service, index) in featuredServices"
        :key="service.title"
        :service="service"
        :alternate-eyebrow="index === 1"
        class="md:col-span-3 lg:col-span-6"
      />
      <CompactServiceCard
        v-for="service in compactServices"
        :key="service.title"
        :service="service"
        class="md:col-span-2 lg:col-span-4"
      />
    </div>
  </section>
</template>
