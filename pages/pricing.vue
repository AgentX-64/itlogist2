<template>
  <div class="bg-slate-50 min-h-screen">
    <div class="container py-16">
      <h1 class="text-3xl font-semibold text-itologist-navy mb-3">
        Simple, transparent pricing
      </h1>
      <p class="text-slate-600 mb-10 max-w-2xl">
        Every business is different, but the pattern is the same: a few well-chosen
        automations can save hours every week. These example plans give a sense of how
        we typically work. We'll confirm exact pricing after understanding your
        workflows.
      </p>

      <div class="grid md:grid-cols-3 gap-6">
        <div
          v-for="plan in plans"
          :key="plan.name"
          class="rounded-2xl border p-6 flex flex-col"
          :class="plan.featured ? 'border-itologist-teal bg-white shadow-lg' : 'border-slate-200 bg-white shadow-sm'"
        >
          <h2 class="text-lg font-semibold text-itologist-navy mb-1">
            {{ plan.name }}
          </h2>
          <p class="text-sm text-itologist-teal font-medium mb-2">
            {{ plan.price }}
          </p>
          <p class="text-sm text-slate-600 mb-4">
            {{ plan.description }}
          </p>
          <ul class="text-sm text-slate-600 space-y-2 mb-6">
            <li
              v-for="feature in plan.features"
              :key="feature"
              class="flex items-start gap-2"
            >
              <span
                class="mt-1 h-1.5 w-1.5 rounded-full bg-itologist-teal"
              />
              <span>{{ feature }}</span>
            </li>
          </ul>
          <div class="mt-auto">
            <NuxtLink
              to="/contact"
              class="inline-flex w-full items-center justify-center rounded-full border border-itologist-teal bg-itologist-teal px-4 py-2 text-sm font-medium text-white hover:bg-itologist-tealDark"
            >
              Talk about this plan
            </NuxtLink>
          </div>
        </div>
      </div>

      <div class="mt-10 text-xs text-slate-500 max-w-2xl">
        All pricing excludes GST and is subject to final scoping. We'll always be
        clear about costs before any work begins.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Plan {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
}

const plans: Plan[] = [
  {
    name: "Starter Automation",
    price: "From $XXX / month",
    description: "For automating one core workflow in your business.",
    features: [
      "1–2 key automations",
      "Connects 2–3 existing systems",
      "Monitoring & email support",
      "Monthly report of time saved"
    ]
  },
  {
    name: "Operations Pack",
    price: "From $XXX / month",
    description: "For businesses ready to automate multiple processes.",
    features: [
      "Up to 5 automations",
      "Connects 3–6 systems",
      "Priority support",
      "Quarterly optimisation review"
    ],
    featured: true
  },
  {
    name: "Full Stack Partner",
    price: "Custom",
    description:
      "For businesses wanting ongoing automation, web app development and managed hosting.",
    features: [
      "Unlimited automation roadmap",
      "Custom web app development",
      "Managed hosting in redundant data centers",
      "Dedicated contact & SLA"
    ]
  }
];
</script>
