<template>
  <div class="min-h-screen flex flex-col">
    <header
      class="sticky top-0 z-50 border-b bg-white/95 dark:bg-slate-900 backdrop-blur-md shadow-sm"
    >
      <div class="container flex items-center relative py-4 w-full">
        <!-- Mobile: Hamburger (hard left) -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded hover:bg-slate-100 dark:hover:bg-slate-800 flex-shrink-0"
          :title="mobileMenuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="mobileMenuOpen"
          aria-label="Toggle navigation menu"
        >
          <span v-if="!mobileMenuOpen" class="text-xl">☰</span>
          <span v-else class="text-xl">✕</span>
        </button>

        <!-- Logo: centered on mobile, left on desktop -->
        <div class="flex-1 md:flex-none flex items-center justify-center md:justify-start gap-2">
          <NuxtLink to="/" class="flex items-center gap-2">
            <div
              class="h-8 w-8 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold"
            >
              it
            </div>
            <span class="font-semibold text-lg tracking-tight text-primary-900 dark:text-slate-100">
              Itologist
            </span>
          </NuxtLink>
        </div>

        <!-- Desktop: centered nav -->
        <nav
          class="hidden md:flex absolute left-1/2 transform -translate-x-1/2 gap-6 text-sm text-slate-700 dark:text-slate-200"
        >
          <NuxtLink to="/#services" class="hover:text-primary-600"> Services </NuxtLink>
          <NuxtLink to="/pricing" class="hover:text-primary-600"> Pricing </NuxtLink>
          <NuxtLink to="/contact" class="hover:text-primary-600"> Contact </NuxtLink>
          <NuxtLink to="/dashboard" class="hover:text-primary-600"> Dashboard </NuxtLink>
        </nav>

        <!-- Right: controls (theme + login button) -->
        <div class="hidden md:flex ml-auto items-center gap-4">
          <!-- Theme toggle: both icons visible; active one highlighted -->
          <button
            @click="toggle"
            class="inline-flex items-center gap-2 rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-800"
            :title="theme === 'dark' ? 'Switch to light' : 'Switch to dark'"
            :aria-pressed="theme === 'dark'"
            aria-label="Toggle color theme"
          >
            <span
              class="flex items-center justify-center w-8 h-8 rounded transition-colors duration-150"
              :class="
                theme === 'light'
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-slate-400 dark:text-slate-400'
              "
              >🌞</span
            >

            <span
              class="flex items-center justify-center w-8 h-8 rounded transition-colors duration-150"
              :class="
                theme === 'dark'
                  ? 'bg-primary-100 text-primary-700 dark:bg-slate-700'
                  : 'text-slate-400 dark:text-slate-400'
              "
              >🌙</span
            >
          </button>
          <NuxtLink
            to="/contact"
            class="inline-flex items-center rounded-full border border-primary-600 bg-primary-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-primary-700 dark:border-primary-600 dark:bg-primary-600"
          >
            Client Login
          </NuxtLink>
        </div>
      </div>

      <!-- Mobile menu drawer (slides in on small screens) -->
      <transition
        enter-active-class="transition-all duration-300"
        leave-active-class="transition-all duration-300"
        enter-from-class="max-h-0 opacity-0"
        enter-to-class="max-h-96 opacity-100"
        leave-from-class="max-h-96 opacity-100"
        leave-to-class="max-h-0 opacity-0"
      >
        <nav
          v-show="mobileMenuOpen"
          class="md:hidden flex flex-col gap-3 border-t bg-slate-50 dark:bg-slate-800 px-4 py-4 text-sm text-slate-700 dark:text-slate-200"
        >
          <NuxtLink to="/#services" class="hover:text-primary-600" @click="mobileMenuOpen = false">
            Services
          </NuxtLink>
          <NuxtLink to="/pricing" class="hover:text-primary-600" @click="mobileMenuOpen = false">
            Pricing
          </NuxtLink>
          <NuxtLink to="/contact" class="hover:text-primary-600" @click="mobileMenuOpen = false">
            Contact
          </NuxtLink>
          <NuxtLink to="/dashboard" class="hover:text-primary-600" @click="mobileMenuOpen = false">
            Dashboard
          </NuxtLink>
          <div class="border-t border-slate-200 dark:border-slate-700 pt-3 mt-3">
            <NuxtLink
              to="/contact"
              class="inline-flex w-full items-center justify-center rounded-full border border-primary-600 bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-700 dark:border-primary-600 dark:bg-primary-600"
              @click="mobileMenuOpen = false"
            >
              Client Login
            </NuxtLink>
          </div>
        </nav>
      </transition>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="border-t bg-white dark:bg-slate-900">
      <div
        class="container py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400"
      >
        <span>© {{ year }} Itologist. All rights reserved.</span>
        <span>Quiet IT that just makes things work.</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useTheme } from '~/composables/useTheme'
import { ref, onMounted } from 'vue'

const { theme, toggle } = useTheme()
const year = new Date().getFullYear()
const mobileMenuOpen = ref(false)

onMounted(() => {
  // On mobile, detect and apply system preference without showing toggle
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768 // md breakpoint
  if (isMobile && typeof window !== 'undefined') {
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    const preferredTheme = prefersDark ? 'dark' : 'light'
    // Apply the system preference (theme composable already handles this on mount)
    // Just ensure it's applied for consistency
    if (theme.value !== preferredTheme) {
      theme.value = preferredTheme
    }
  }
})
</script>
