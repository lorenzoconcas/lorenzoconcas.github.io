<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import SiteFooterLinks from './components/SiteFooterLinks.vue'
import { Github, Moon, Sun } from 'lucide-vue-next'
import LangPicker from './components/LangPicker.vue'
import { useI18n } from './i18n'
import { portfolio } from './data/portfolio'
import avatar from './assets/avatar.png'

const { t, to, lang } = useI18n()
const nav = computed(() => {
  const n = portfolio(lang.value).nav
  return [
    { hash: 'lavori', label: n.work },
    { hash: 'app', label: n.apps },
    { hash: 'codice', label: n.code },
    { hash: 'io', label: n.about },
    { hash: 'contatti', label: n.contact },
  ]
})
const dark = ref(false)
onMounted(() => (dark.value = document.documentElement.classList.contains('dark')))
function toggleTheme() {
  dark.value = document.documentElement.classList.toggle('dark')
  try { localStorage.theme = dark.value ? 'dark' : 'light' } catch { /* storage non disponibile */ }
}
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="glass-nav fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/80 transition-colors duration-300">
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:h-20">
        <RouterLink :to="to('/')" class="font-display text-lg font-semibold !text-fg no-underline">Lorenzo Concas</RouterLink>

        <div class="flex items-center gap-2 sm:gap-3">
          <nav class="mr-1 hidden items-center gap-1 text-[15px] lg:flex">
            <RouterLink v-for="n in nav" :key="n.hash" :to="`${to('/')}#${n.hash}`" class="rounded-lg px-3 py-2 !text-fg no-underline hover:bg-surface-2">{{ n.label }}</RouterLink>
          </nav>
          <a href="https://github.com/lorenzoconcas" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
            class="hidden rounded-xl p-2.5 !text-muted transition-colors hover:bg-surface-2 hover:!text-fg sm:inline-flex">
            <Github class="size-4" />
          </a>
          <LangPicker />
          <div class="mx-0.5 h-5 w-px bg-line" />
          <button type="button" :aria-label="t('nav.theme')" @click="toggleTheme"
            class="cursor-pointer rounded-xl border border-line bg-surface-2 p-2.5 text-muted transition-all hover:text-fg">
            <Sun v-if="dark" class="size-4 text-amber-400" />
            <Moon v-else class="size-4 text-slate-700" />
          </button>
        </div>
      </div>
    </header>

    <main class="flex-grow">
      <router-view />
    </main>

    <footer class="border-t border-line bg-bg py-8">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div class="flex items-center gap-2.5">
          <img :src="avatar" alt="" width="24" height="24" class="size-6 rounded-full object-cover" />
          <span class="font-display text-sm font-bold text-fg">Lorenzo Concas</span>
          <span class="ml-1 text-xs text-muted">{{ t('footer.rights', { year: new Date().getFullYear() }) }}</span>
        </div>
        <SiteFooterLinks />
      </div>
    </footer>
  </div>
</template>
