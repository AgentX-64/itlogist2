<template>
  <section id="services" class="py-16 bg-white dark:bg-slate-900">
    <div class="container">
      <h2 class="text-2xl md:text-3xl font-semibold text-primary-900 mb-3 dark:text-slate-100">
        What Itologist does for you
      </h2>
      <p class="text-slate-600 mb-8 max-w-2xl dark:text-slate-300">
        Start small with one workflow or let us become your ongoing automation partner. We focus on
        practical, high-impact changes that pay for themselves in saved time.
      </p>
      <div class="grid md:grid-cols-2 gap-6">
        <div
          v-for="service in services"
          :key="service.title"
          class="rounded-2xl border border-slate-100 bg-slate-50/60 px-5 py-4 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
        >
          <h3 class="text-lg font-semibold text-primary-900 mb-2 dark:text-slate-100">
            {{ service.title }}
          </h3>
          <p class="text-sm text-slate-600 dark:text-slate-300">
            {{ service.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Service {
  title: string
  description: string
}

const services: Service[] = [
  {
    title: 'Automation of recurring tasks',
    description:
      'We identify repetitive work and automate it – from reminders and reports to data sync and approvals.'
  },
  {
    title: 'Systems integration',
    description:
      'We connect your existing tools so data flows automatically between POS, bookings, inventory, CRM, and accounting.'
  },
  {
    title: 'Web application development',
    description:
      'Modern web apps using cost-effective building blocks, or fully bespoke solutions for fine-grained control.'
  },
  {
    title: 'Managed hosting',
    description:
      'Hosting in enterprise-grade, fully redundant data centers with monitoring, backups, and sharp pricing.'
  }
]
</script>
