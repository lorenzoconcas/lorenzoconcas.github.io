<script setup lang="ts">
withDefaults(
  defineProps<{
    name: string
    filled?: boolean
  }>(),
  { filled: false },
)
</script>

<template>
  <span
    class="material-symbols-outlined inline-flex leading-none"
    :class="{ 'material-icon-filled': filled }"
    aria-hidden="true"
  >
    {{ name }}
  </span>
</template>

<style scoped>
.material-icon-filled {
  font-variation-settings:
    'FILL' 1,
    'wght' 400,
    'GRAD' 0,
    'opsz' 24;
}
</style>
