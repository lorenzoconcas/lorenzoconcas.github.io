<script setup lang="ts">
import MaterialIcon from '@/components/common/MaterialIcon.vue'

const currentYear = new Date().getFullYear()
const quickLinks = [
  { label: 'I nostri servizi', href: '#servizi' },
  { label: 'Azienda', href: '#azienda' },
  { label: 'Contatti', href: '#contatti' },
  { label: 'Scrivici via email', href: 'mailto:info@example.com' },
]
</script>

<template>
  <footer id="contatti" class="border-t border-outline-variant/10 bg-primary py-24 md:py-section-gap">
    <div class="mx-auto grid max-w-container-max grid-cols-1 gap-10 px-5 md:grid-cols-3 md:gap-gutter md:px-gutter">
      <div>
        <div class="mb-6 font-headline-md text-headline-md text-on-primary">IDROVENTO</div>
        <p class="mb-8 font-body-md text-body-md text-on-primary/70">
          Impianti fotovoltaici, termoidraulici, di condizionamento e soluzioni tecnologiche per case e aziende a
          Villasole e in Sardegna.
        </p>
        <div class="flex gap-4">
          <a
            href="tel:+390000000000"
            aria-label="Chiama Idrovento Impianti"
            class="text-on-primary transition-colors hover:text-secondary-fixed"
          >
            <MaterialIcon name="call" />
          </a>
          <a
            href="mailto:info@example.com"
            aria-label="Invia una email a Idrovento Impianti"
            class="text-on-primary transition-colors hover:text-secondary-fixed"
          >
            <MaterialIcon name="mail" />
          </a>
        </div>
      </div>

      <div class="md:px-12">
        <h2 class="mb-6 font-bold text-on-primary">Link Veloci</h2>
        <ul class="space-y-3">
          <li v-for="link in quickLinks" :key="link.label">
            <a
              :href="link.href"
              class="font-body-md text-body-md text-on-primary/70 transition-colors hover:text-on-primary hover:underline hover:decoration-secondary hover:underline-offset-4"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="mb-6 font-bold text-on-primary">Contatti</h2>
        <address class="not-italic font-body-md text-body-md text-on-primary/70">
          <p class="mb-2">Via dell’Esempio, 1 - 00000 Villasole</p>
          <p class="mb-2"><a href="tel:+390000000000" class="hover:text-on-primary">Tel: 000 000 0000</a></p>
          <p class="mb-2"><a href="mailto:info@example.com" class="hover:text-on-primary">info@example.com</a></p>
          <p>P.IVA: 00000000000</p>
        </address>
        <div class="mt-8">
          <a
            href="mailto:info@example.com"
            class="inline-flex rounded-lg bg-on-tertiary-fixed-variant px-6 py-3 font-label-sm text-label-sm font-bold uppercase tracking-widest text-white transition-all hover:bg-secondary-container hover:text-on-secondary-container"
          >
            Inviaci una Mail
          </a>
        </div>
      </div>
    </div>

    <div class="mx-auto mt-20 max-w-container-max border-t border-on-primary/10 px-5 pt-8 md:px-gutter">
      <p class="text-center font-label-sm text-label-sm text-on-primary/50">
        © {{ currentYear }} Idrovento Impianti (azienda inventata). P.IVA 00000000000. Via dell’Esempio, 1 - 00000
        Villasole.
      </p>
    </div>
  </footer>
</template>
