<template>
  <div class="grid md:grid-cols-3 gap-10">
    <!-- STARTER -->
    <div class="p-6 border rounded-xl shadow bg-white dark:bg-slate-800 dark:border-slate-700">
      <h3 class="text-xl font-bold mb-2">Starter</h3>
      <p class="text-2xl font-semibold mb-4">$149<span class="text-sm text-gray-600">/mo</span></p>

      <ul class="text-gray-600 space-y-2 text-sm dark:text-slate-300">
        <li>Up to 2 automations</li>
        <li>Managed hosting for simple sites</li>
        <li>Basic monitoring & alerts</li>
        <li>15 mins monthly improvements</li>
        <li>Email support</li>
      </ul>

      <div class="mt-6">
        <NuxtLink
          to="/contact"
          class="block text-center px-6 py-3 bg-primary-900 text-white rounded hover:bg-primary-800 dark:bg-white dark:text-gray-900 dark:hover:bg-slate-100"
        >
          Get Started
        </NuxtLink>
      </div>
    </div>

    <!-- BUSINESS -->
    <div
      class="p-6 border-2 border-primary-600 rounded-xl shadow bg-white dark:bg-slate-800 dark:border-primary-600"
    >
      <h3 class="text-xl font-bold mb-2">Business</h3>
      <p class="text-2xl font-semibold mb-4">$299<span class="text-sm text-gray-600">/mo</span></p>

      <ul class="text-gray-600 space-y-2 text-sm dark:text-slate-300">
        <li>Up to 4 automations</li>
        <li>Managed website hosting</li>
        <li>Monitoring for key services</li>
        <li>1 hour improvements monthly</li>
        <li>Monthly automation review</li>
      </ul>

      <div class="mt-6">
        <NuxtLink
          to="/contact"
          class="block text-center px-6 py-3 bg-primary-600 text-white rounded hover:bg-primary-700 dark:bg-primary-500 dark:text-white"
        >
          Most Popular — Start Now
        </NuxtLink>
      </div>
    </div>

    <!-- OPERATIONS PLUS -->
    <div class="p-6 border rounded-xl shadow bg-white dark:bg-slate-800 dark:border-slate-700">
      <h3 class="text-xl font-bold mb-2">Operations Plus</h3>
      <p class="text-2xl font-semibold mb-4">$599<span class="text-sm text-gray-600">/mo</span></p>

      <ul class="text-gray-600 space-y-2 text-sm dark:text-slate-300">
        <li>Up to 8 automations</li>
        <li>Advanced hosting & internal systems</li>
        <li>On-site automation appliance (optional)</li>
        <li>2–3 hrs improvements monthly</li>
        <li>Business-hours phone support</li>
      </ul>

      <div class="mt-6">
        <NuxtLink
          to="/contact"
          class="block text-center px-6 py-3 bg-primary-900 text-white rounded hover:bg-primary-800 dark:bg-white dark:text-gray-900 dark:hover:bg-slate-100"
        >
          Talk to Us
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
// No script needed
</script>

<style scoped></style>
