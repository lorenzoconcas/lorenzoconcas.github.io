<script setup lang="ts">
import { Search } from 'lucide-vue-next'
defineProps<{ label: string }>()
const query = defineModel<string>({ required: true })
</script>

<template>
  <label
    class="ml-auto flex min-h-11 w-full max-w-sm items-center gap-2.5 rounded-full border border-line bg-surface px-4 focus-within:border-fg"
  >
    <Search class="size-4 shrink-0 text-muted" aria-hidden="true" />
    <input
      v-model="query"
      type="search"
      :placeholder="label"
      :aria-label="label"
      class="min-w-0 flex-1 border-0 bg-transparent text-sm text-fg outline-none placeholder:text-muted"
    />
  </label>
</template>
