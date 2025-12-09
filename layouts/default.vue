<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md shadow-sm">
      <div class="container flex items-center justify-between py-4">
        <NuxtLink to="/" class="flex items-center gap-2">
          <div
            class="h-8 w-8 rounded-xl bg-gradient-to-br from-itologist-teal to-itologist-tealDark flex items-center justify-center text-white font-bold"
          >
            it
          </div>
          <span class="font-semibold text-lg tracking-tight text-itologist-navy">
            Itologist
          </span>
        </NuxtLink>

        <nav class="flex items-center gap-6 text-sm">
          <NuxtLink to="/#services" class="hover:text-itologist-teal">
            Services
          </NuxtLink>
          <NuxtLink to="/pricing" class="hover:text-itologist-teal">
            Pricing
          </NuxtLink>
          <NuxtLink to="/contact" class="hover:text-itologist-teal">
            Contact
          </NuxtLink>
          <NuxtLink to="/dashboard" class="hover:text-itologist-teal">
            Dashboard
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="inline-flex items-center rounded-full border border-itologist-teal bg-itologist-teal px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-itologist-tealDark"
          >
            Book a free consult
          </NuxtLink>
        </nav>
      </div>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="border-t bg-white">
      <div
        class="container py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500"
      >
        <span>© {{ year }} Itologist. All rights reserved.</span>
        <span>Quiet IT that just makes things work.</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
</script>
