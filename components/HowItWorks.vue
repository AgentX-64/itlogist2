<template>
  <section class="py-16 bg-slate-50 dark:bg-slate-900">
    <div class="container">
      <h2 class="text-2xl md:text-3xl font-semibold text-primary-900 mb-3 dark:text-slate-100">
        How working with Itologist feels
      </h2>
      <p class="text-slate-600 mb-8 max-w-2xl dark:text-slate-300">
        No big bang projects or jargon. We start small, prove the value, and build from there.
      </p>
      <div class="grid md:grid-cols-4 gap-6">
        <div v-for="step in steps" :key="step.title" class="space-y-2">
          <h3 class="text-sm font-semibold text-primary-900 dark:text-slate-100">
            {{ step.title }}
          </h3>
          <p class="text-xs text-slate-600 leading-relaxed dark:text-slate-300">
            {{ step.text }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Step {
  title: string
  text: string
}

const steps: Step[] = [
  {
    title: '1. Understand your workflow',
    text: 'We talk through how your business actually runs today – tools used, bottlenecks, and where time disappears.'
  },
  {
    title: '2. Design small, high-value automations',
    text: 'We pick a few key repetitive jobs and design automations that are safe, testable, and easy to roll back.'
  },
  {
    title: '3. Implement, test & connect systems',
    text: 'We implement integrations and automations, then test with real data so you can trust the results.'
  },
  {
    title: '4. Monitor & support',
    text: 'We host, monitor, and support your automations so they keep running quietly in the background.'
  }
]
</script>
