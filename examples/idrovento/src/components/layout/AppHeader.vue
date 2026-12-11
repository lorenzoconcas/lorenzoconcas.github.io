<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import MaterialIcon from '@/components/common/MaterialIcon.vue'
import { navigationItems } from '@/data/site-content'

const HEADER_OFFSET = 96
const SCROLL_LOCK_MS = 700
const SCROLL_SNAP_THRESHOLD = 20

const mobileMenuOpen = ref(false)
const activeHref = ref<string | null>(null)
const activeLabel = ref<string | null>(null)

type SectionTarget = {
  href: string
  element: HTMLElement
}

const sectionHrefs = [...new Set(navigationItems.map((item) => item.href))]
let sectionTargets: SectionTarget[] = []
let scrollLockTimeout: number | null = null
let lockedNavigation:
  | {
      href: string
      label: string | null
      top: number
    }
  | null = null

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

function clearNavigationLock() {
  lockedNavigation = null

  if (scrollLockTimeout !== null) {
    window.clearTimeout(scrollLockTimeout)
    scrollLockTimeout = null
  }
}

function getDefaultLabel(href: string) {
  return navigationItems.find((item) => item.href === href)?.label ?? null
}

function setActiveItem(href: string | null, label?: string | null) {
  activeHref.value = href

  if (!href) {
    activeLabel.value = null
    return
  }

  if (label) {
    activeLabel.value = label
    return
  }

  if (activeLabel.value && navigationItems.some((item) => item.href === href && item.label === activeLabel.value)) {
    return
  }

  activeLabel.value = getDefaultLabel(href)
}

function collectSectionTargets() {
  sectionTargets = sectionHrefs
    .map((href) => {
      const element = document.querySelector<HTMLElement>(href)

      if (!element) {
        return null
      }

      return { href, element }
    })
    .filter((target): target is SectionTarget => target !== null)
    .sort((left, right) => left.element.offsetTop - right.element.offsetTop)
}

function updateActiveSection() {
  if (lockedNavigation) {
    const reachedTarget = Math.abs(window.scrollY - lockedNavigation.top) <= SCROLL_SNAP_THRESHOLD

    if (!reachedTarget) {
      setActiveItem(lockedNavigation.href, lockedNavigation.label)
      return
    }

    clearNavigationLock()
  }

  const currentScroll = window.scrollY + HEADER_OFFSET
  let nextActiveHref: string | null = null

  for (const target of sectionTargets) {
    if (currentScroll >= target.element.offsetTop) {
      nextActiveHref = target.href
      continue
    }

    break
  }

  setActiveItem(nextActiveHref)
}

function syncSections() {
  collectSectionTargets()
  updateActiveSection()
}

function lockNavigation(href: string, top: number, label?: string | null) {
  clearNavigationLock()

  lockedNavigation = {
    href,
    label: label ?? getDefaultLabel(href),
    top,
  }

  scrollLockTimeout = window.setTimeout(() => {
    clearNavigationLock()
    updateActiveSection()
  }, SCROLL_LOCK_MS)
}

function scrollToSection(href: string, label?: string) {
  closeMobileMenu()

  if (href === '#top') {
    lockNavigation(href, 0, label ?? getDefaultLabel(href))
    setActiveItem(href, label ?? getDefaultLabel(href))
    window.history.replaceState(null, '', href)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  const target = document.querySelector<HTMLElement>(href)

  if (!target) {
    return
  }

  setActiveItem(href, label)
  window.history.replaceState(null, '', href)

  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET)
  lockNavigation(href, top, label)

  window.scrollTo({
    top,
    behavior: 'smooth',
  })
}

function handleNavigationClick(item: (typeof navigationItems)[number]) {
  scrollToSection(item.href, item.label)
}

function isItemActive(item: (typeof navigationItems)[number]) {
  return item.href === activeHref.value && item.label === activeLabel.value
}

onMounted(() => {
  syncSections()
  window.addEventListener('scroll', updateActiveSection, { passive: true })
  window.addEventListener('resize', syncSections)
  window.addEventListener('load', syncSections)
})

onBeforeUnmount(() => {
  clearNavigationLock()
  window.removeEventListener('scroll', updateActiveSection)
  window.removeEventListener('resize', syncSections)
  window.removeEventListener('load', syncSections)
})
</script>

<template>
  <nav class="sticky top-0 z-50 h-20 border-b border-outline-variant/30 bg-surface/90 backdrop-blur-md">
    <div class="mx-auto flex h-full w-full max-w-container-max items-center justify-between px-5 md:px-gutter">
      <a
        href="#top"
        class="font-headline-md text-headline-md font-bold tracking-tight text-primary"
        @click.prevent="scrollToSection('#top', 'Energia')"
      >
        IDROVENTO
      </a>

      <div class="hidden items-center gap-8 md:flex">
        <a
          v-for="item in navigationItems"
          :key="item.label"
          :href="item.href"
          class="font-body-md text-body-md transition-colors"
          :class="
            isItemActive(item)
              ? 'border-b-2 border-secondary font-bold text-secondary'
              : 'text-on-surface-variant hover:text-primary'
          "
          @click.prevent="handleNavigationClick(item)"
        >
          {{ item.label }}
        </a>
      </div>

      <div class="hidden md:block">
        <a
          href="#contatti"
          class="inline-flex rounded-lg bg-secondary-container px-6 py-2 font-semibold text-on-secondary-container transition-all duration-200 hover:bg-secondary hover:text-white active:scale-95"
          @click.prevent="scrollToSection('#contatti', 'Contatti')"
        >
          Richiedi un preventivo
        </a>
      </div>

      <button
        type="button"
        class="rounded-lg p-2 text-primary transition-colors hover:bg-surface-container md:hidden"
        :aria-expanded="mobileMenuOpen"
        aria-label="Apri menu di navigazione"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <MaterialIcon :name="mobileMenuOpen ? 'close' : 'menu'" class="text-3xl" />
      </button>
    </div>

    <Transition name="mobile-menu">
      <div v-if="mobileMenuOpen" class="border-b border-outline-variant/30 bg-surface px-5 py-5 shadow-xl md:hidden">
        <div class="mx-auto flex max-w-container-max flex-col gap-1">
          <a
            v-for="item in navigationItems"
            :key="item.label"
            :href="item.href"
            class="rounded-lg px-4 py-3 font-semibold transition-colors"
            :class="
              isItemActive(item)
                ? 'bg-surface-container text-primary'
                : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
            "
            @click.prevent="handleNavigationClick(item)"
          >
            {{ item.label }}
          </a>
          <a
            href="#contatti"
            class="mt-3 rounded-lg bg-secondary-container px-4 py-3 text-center font-bold text-on-secondary-container"
            @click.prevent="scrollToSection('#contatti', 'Contatti')"
          >
            Richiedi un preventivo
          </a>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
