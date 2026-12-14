<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import SiteFooterLinks from './components/SiteFooterLinks.vue'
import { Github, Moon, Sun } from 'lucide-vue-next'
import LangPicker from './components/LangPicker.vue'
import { useI18n } from './i18n'
import { portfolio } from './data/portfolio'
import avatar from './assets/avatar.png'

const { t, to, lang } = useI18n()
// '/#sezione' punta alla home della lingua corrente
const link = (path: string) => (path.startsWith('/#') ? `${to('/')}${path.slice(1)}` : to(path))
const nav = computed(() => {
  const n = portfolio(lang.value).nav
  return [
    { path: '/#lavori', label: n.work },
    { path: '/app', label: n.apps },
    { path: '/progetti', label: n.code },
    { path: '/esempi', label: n.examples },
    { path: '/#io', label: n.about },
    { path: '/#contatti', label: n.contact },
  ]
})
const dark = ref(false)
onMounted(() => (dark.value = document.documentElement.classList.contains('dark')))
function toggleTheme() {
  dark.value = document.documentElement.classList.toggle('dark')
  try {
    localStorage.theme = dark.value ? 'dark' : 'light'
  } catch {
    /* storage non disponibile */
  }
}
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="glass-nav fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/80 transition-colors duration-300">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center px-6 lg:flex-nowrap">
        <RouterLink :to="to('/')" class="font-display text-lg font-semibold !text-fg no-underline"
          >Lorenzo Concas</RouterLink
        >

        <nav
          class="order-last -mx-3 flex w-[calc(100%+1.5rem)] gap-1 overflow-x-auto whitespace-nowrap pb-2 text-[15px] lg:order-none lg:mx-0 lg:ml-auto lg:mr-3 lg:w-auto lg:pb-0"
        >
          <RouterLink
            v-for="n in nav"
            :key="n.path"
            :to="link(n.path)"
            class="rounded-lg px-3 py-2 !text-fg no-underline hover:bg-surface-2"
            >{{ n.label }}</RouterLink
          >
        </nav>

        <div class="ml-auto flex h-16 items-center gap-2 sm:h-20 sm:gap-3 lg:ml-0">
          <a
            href="https://github.com/lorenzoconcas"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="hidden rounded-xl p-2.5 !text-muted transition-colors hover:bg-surface-2 hover:!text-fg sm:inline-flex"
          >
            <Github class="size-4" />
          </a>
          <LangPicker />
          <div class="mx-0.5 h-5 w-px bg-line" />
          <button
            type="button"
            :aria-label="t('nav.theme')"
            @click="toggleTheme"
            class="cursor-pointer rounded-xl border border-line bg-surface-2 p-2.5 text-muted transition-all hover:text-fg"
          >
            <Sun v-if="dark" class="size-4 text-amber-400" />
            <Moon v-else class="size-4 text-slate-700" />
          </button>
        </div>
      </div>
    </header>

    <main class="flex-grow">
      <router-view />
    </main>

    <footer class="border-t border-line bg-bg py-10">
      <div class="mx-auto flex max-w-6xl flex-col gap-6 px-6">
        <div class="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <div class="flex items-center gap-2.5 whitespace-nowrap">
            <img :src="avatar" alt="" width="32" height="32" class="size-8 rounded-full object-cover" />
            <span class="font-display text-base font-semibold text-fg">Lorenzo Concas</span>
          </div>
          <SiteFooterLinks />
        </div>
        <p class="m-0 border-t border-line pt-5 text-xs text-muted">
          {{ t('footer.rights', { year: new Date().getFullYear() }) }}
        </p>
      </div>
    </footer>
  </div>
</template>
