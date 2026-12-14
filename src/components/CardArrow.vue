<script setup lang="ts">
// Freccia che segnala una card cliccabile; il contenitore deve avere la classe "group".
import { ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <span
    aria-hidden="true"
    class="flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-fg transition-colors group-hover:border-fg group-hover:bg-fg group-hover:text-bg"
  >
    <ArrowRight class="size-5 transition-transform group-hover:translate-x-0.5" />
  </span>
</template>
