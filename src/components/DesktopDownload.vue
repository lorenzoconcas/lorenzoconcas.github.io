<script setup lang="ts">
// Download diretto di un'app desktop: logo del sistema e nome della piattaforma.
import { computed } from 'vue'
import { useI18n } from '../i18n'

const props = defineProps<{ kind: 'dmg' | 'win' | 'winArm'; href: string }>()
const { t } = useI18n()
const label = computed(() => ({ dmg: 'macOS', win: 'Windows x64', winArm: 'Windows arm64' })[props.kind])
const description = computed(() =>
  props.kind === 'dmg' ? t('store.dmg') : `${t('store.win')} (${props.kind === 'win' ? 'x64' : 'arm64'})`,
)
</script>

<template>
  <a
    :href="href"
    :aria-label="description"
    :title="description"
    class="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-fg pl-5 pr-6 text-base font-medium !text-bg no-underline transition hover:-translate-y-px hover:opacity-90"
  >
    <svg v-if="kind === 'dmg'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="-mt-0.5 size-5">
      <path
        d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
      />
    </svg>
    <svg v-else viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-[18px]">
      <path d="M0 0h11.4v11.4H0zM12.6 0H24v11.4H12.6zM0 12.6h11.4V24H0zM12.6 12.6H24V24H12.6z" />
    </svg>
    {{ label }}
  </a>
</template>
