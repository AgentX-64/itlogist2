<template>
  <div class="bg-slate-50 min-h-screen dark:bg-slate-900">
    <div class="container py-16 grid md:grid-cols-2 gap-10">
      <div>
        <h1 class="text-3xl font-semibold text-primary-900 mb-3 dark:text-slate-100">
          Let's look at your workflows
        </h1>
        <p class="text-slate-600 mb-4 dark:text-slate-300">
          Tell us how your business runs today and where the bottlenecks are. We'll come back with
          ideas for automation and integration, plus an estimate of the time and cost savings.
        </p>
        <ul class="text-sm text-slate-600 space-y-2 mb-6 dark:text-slate-300">
          <li>• No obligation, no hard sell</li>
          <li>• Plain-English explanations</li>
          <li>• Focus on ROI and time saved</li>
        </ul>
      </div>

      <form
        class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 dark:bg-slate-800 dark:border-slate-700"
        @submit.prevent="onSubmit"
      >
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1"> Name </label>
          <input
            v-model="form.name"
            type="text"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-600 bg-white dark:bg-slate-700 dark:border-slate-600 text-slate-900 dark:text-slate-100"
            placeholder="Jane Doe"
          />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1 dark:text-slate-200">
            Email
          </label>
          <input
            v-model="form.email"
            type="email"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-600 bg-white dark:bg-slate-700 dark:border-slate-600 text-slate-900 dark:text-slate-100"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1 dark:text-slate-200">
            Business name
          </label>
          <input
            v-model="form.business"
            type="text"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-600 bg-white dark:bg-slate-700 dark:border-slate-600 text-slate-900 dark:text-slate-100"
            placeholder="Your winery or business"
          />
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1 dark:text-slate-200">
            What do you need help with?
          </label>
          <select
            v-model="form.topic"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-600 bg-white dark:bg-slate-700 dark:border-slate-600 text-slate-900 dark:text-slate-100"
          >
            <option>Automating repetitive tasks</option>
            <option>Connecting existing systems</option>
            <option>Building a web application</option>
            <option>Managed hosting</option>
            <option>Not sure yet</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1 dark:text-slate-200">
            Tell us a bit more
          </label>
          <textarea
            v-model="form.details"
            rows="4"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-600 bg-white dark:bg-slate-700 dark:border-slate-600 text-slate-900 dark:text-slate-100"
            placeholder="Describe your current tools, manual tasks, and what you'd love to stop doing."
          />
        </div>
        <button
          type="submit"
          class="w-full inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700 dark:bg-primary-600"
        >
          Send message
        </button>
        <p class="text-[11px] text-slate-500 dark:text-slate-400">
          This demo form doesn't send yet – connect it to your email, CRM, or automation tool of
          choice.
        </p>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const form = reactive({
  name: '',
  email: '',
  business: '',
  topic: 'Automating repetitive tasks',
  details: ''
})

const onSubmit = () => {
  // Placeholder submit – replace with real API / email integration
  // eslint-disable-next-line no-alert
  alert('Form submit placeholder. Wire this up to your backend or email.')
}
</script>
