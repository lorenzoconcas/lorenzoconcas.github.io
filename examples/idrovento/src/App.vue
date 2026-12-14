<script setup lang="ts">
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import PartnersSection from '@/components/sections/PartnersSection.vue'
import ServicesSection from '@/components/sections/ServicesSection.vue'

// Le ancore scorrono senza aggiungere voci alla cronologia: nel riquadro del portfolio il tasto indietro esce subito.
function onAnchor(e: MouseEvent) {
  const href = (e.target as HTMLElement).closest('a')?.getAttribute('href')
  if (e.defaultPrevented || !href?.startsWith('#')) return
  e.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div @click="onAnchor">
    <p class="bg-secondary-container px-5 py-2 text-center text-sm font-semibold text-on-secondary-fixed">
      Sito dimostrativo: azienda, dati e marchi sono inventati.
    </p>
    <AppHeader />
    <main>
      <HeroSection />
      <ServicesSection />
      <PartnersSection />
      <AboutSection />
    </main>
    <AppFooter />
  </div>
</template>
