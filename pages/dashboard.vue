<template>
  <div class="bg-slate-50 min-h-screen">
    <div class="container py-10 space-y-6">
      <div class="flex items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-semibold text-itologist-navy">
            Automation dashboard (example)
          </h1>
          <p class="text-sm text-slate-600">
            A simple view of what Itologist could be doing for your business each day.
            This is an example dashboard to show what's possible.
          </p>
        </div>
        <NuxtLink
          to="/contact"
          class="hidden md:inline-flex items-center rounded-full bg-itologist-teal px-4 py-2 text-sm font-medium text-white hover:bg-itologist-tealDark"
        >
          Design my dashboard
        </NuxtLink>
      </div>

      <div class="grid md:grid-cols-3 gap-4">
        <div
          v-for="card in cards"
          :key="card.label"
          class="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm"
        >
          <div class="text-xs text-slate-500 mb-1">
            {{ card.label }}
          </div>
          <div class="text-2xl font-semibold text-itologist-navy mb-1">
            {{ card.value }}
          </div>
          <div class="text-[11px] text-slate-500">
            {{ card.hint }}
          </div>
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-4">
        <div
          class="md:col-span-2 rounded-2xl bg-white border border-slate-200 p-5 shadow-sm"
        >
          <h2 class="text-sm font-semibold text-itologist-navy mb-3">
            Today's activity
          </h2>
          <ul class="space-y-3 text-sm text-slate-700">
            <li
              v-for="(item, idx) in activity"
              :key="idx"
              class="flex gap-3"
            >
              <span class="text-xs text-slate-400 mt-0.5 w-12">
                {{ item.time }}
              </span>
              <span>{{ item.text }}</span>
            </li>
          </ul>
        </div>

        <div
          class="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-sm"
        >
          <h2 class="text-sm font-semibold text-itologist-navy mb-3">
            Potential issues watchlist
          </h2>
          <ul class="space-y-2 text-slate-700">
            <li>• Booking system API rate limit approaching 80%.</li>
            <li>• 2 emails bounced from last campaign.</li>
            <li>• Inventory system sync delayed by 5 minutes overnight.</li>
          </ul>
          <p class="text-[11px] text-slate-500 mt-3">
            In a real deployment, this would reflect live status from your systems and
            automations.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Card {
  label: string;
  value: string;
  hint: string;
}

interface ActivityItem {
  time: string;
  text: string;
}

const cards: Card[] = [
  {
    label: "Hours saved this month",
    value: "32",
    hint: "Based on current automation run time vs manual estimates."
  },
  {
    label: "Automated workflows",
    value: "9",
    hint: "Number of active automations."
  },
  {
    label: "Tasks run today",
    value: "124",
    hint: "Individual jobs executed across all workflows."
  }
];

const activity: ActivityItem[] = [
  {
    time: "09:12",
    text: "Synced 27 cellar door sales to accounting."
  },
  {
    time: "08:45",
    text: "Sent 14 tasting reminder emails for tomorrow."
  },
  {
    time: "07:10",
    text: "Updated wine club member segments from CRM."
  },
  {
    time: "06:00",
    text: "Generated daily stock snapshot and emailed to operations."
  }
];
</script>
