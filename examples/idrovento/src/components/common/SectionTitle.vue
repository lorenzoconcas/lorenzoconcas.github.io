<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <div class="text-center">
    <h2 class="font-headline-lg text-headline-lg text-primary">{{ title }}</h2>
    <div class="mx-auto mt-4 h-1 w-20 bg-secondary"></div>
  </div>
</template>
