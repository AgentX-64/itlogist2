<script setup lang="ts">
interface AutomationRowProps {
  label: string
  status: string
}

interface MetricProps {
  label: string
  value: string
}
</script>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import CalculatorSavings from './CalculatorSavings.vue'

export default defineComponent({
  name: 'Hero',
  components: {
    CalculatorSavings
  }
})
</script>

<template>
  <section class="relative min-h-screen flex items-center overflow-hidden">
    <!-- Background Video -->
    <div class="absolute inset-0 w-full h-full bg-slate-900">
      <video
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        class="w-full h-full object-cover"
        style="display: block"
      >
        <source src="/officeBlur.webm" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <!-- Dark overlay for text readability -->
      <div class="absolute inset-0 bg-black/50"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 container py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <span
          class="inline-flex items-center rounded-full bg-primary-600/90 text-white px-3 py-1 text-xs font-medium mb-4"
        >
          Quiet IT that just makes things work
        </span>
        <h1 class="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4">
          Ready to stop doing repetitive work?
        </h1>
        <p class="text-base md:text-lg text-slate-100 mb-6">
          Tell us how your business runs today and we'll suggest the first few automations that will
          save you the most time.
        </p>
        <div class="flex flex-wrap gap-3 mb-3">
          <NuxtLink
            to="/contact"
            class="inline-flex items-center rounded-full bg-primary-600 px-5 py-2.5 text-sm font-medium text-white shadow hover:bg-primary-700 dark:bg-primary-600"
          >
            Book a 20‑minute call
          </NuxtLink>
          <NuxtLink
            to="/dashboard"
            class="inline-flex items-center rounded-full border border-white px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-700/30"
          >
            Show me an example
          </NuxtLink>
        </div>

        <p class="text-xs text-slate-200 mb-4">No hard sell — a short call to show quick wins.</p>

        <div class="text-sm text-slate-200/80">
          Trusted by local small businesses — typical savings: 4–32 hours/month
        </div>
      </div>

      <div class="md:pl-8">
        <div class="md:grid md:grid-cols-2 md:gap-4 md:items-start">
          <div>
            <div
              class="rounded-2xl bg-white/95 backdrop-blur shadow-lg p-5 space-y-4 border border-white/50 dark:bg-slate-800 dark:border-slate-700"
            >
              <h2 class="text-sm font-medium text-slate-700 dark:text-slate-100">
                Today's automated tasks
              </h2>
              <div class="space-y-3 text-xs">
                <div class="flex items-center justify-between">
                  <span class="text-slate-600 dark:text-slate-300"
                    >Sync sales data to accounting automatically</span
                  >
                  <span
                    class="ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300"
                  >
                    Completed
                  </span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-slate-600 dark:text-slate-300"
                    >Send booking reminders and confirmations</span
                  >
                  <span
                    class="ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium bg-sky-100 text-sky-800 dark:bg-sky-900/20 dark:text-sky-300"
                  >
                    Running
                  </span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-slate-600 dark:text-slate-300"
                    >Update customer and member lists</span
                  >
                  <span
                    class="ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300"
                  >
                    Completed
                  </span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-slate-600 dark:text-slate-300"
                    >Generate daily stock snapshot</span
                  >
                  <span
                    class="ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300"
                  >
                    Scheduled
                  </span>
                </div>
              </div>
              <div
                class="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-700"
              >
                <div>
                  <div class="text-lg font-semibold text-primary-900 dark:text-slate-100">32</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">
                    Hours saved this month
                  </div>
                </div>
                <div>
                  <div class="text-lg font-semibold text-primary-900 dark:text-slate-100">9</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">
                    Workflows automated
                  </div>
                </div>
                <div>
                  <div class="text-lg font-semibold text-primary-900 dark:text-slate-100">6</div>
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">
                    Systems connected
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="hidden md:block">
            <CalculatorSavings />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
