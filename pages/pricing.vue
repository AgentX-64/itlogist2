<template>
  <div class="max-w-5xl mx-auto px-6 py-16 space-y-20">
    <!-- HEADER -->
    <section class="text-center">
      <h1 class="text-4xl font-bold mb-4 dark:text-slate-100">Pricing</h1>
      <p class="text-gray-600 text-lg max-w-2xl mx-auto dark:text-slate-300">
        Simple, predictable pricing designed for New Zealand small businesses. No contracts, no
        surprises — stay only if you're getting value.
      </p>
    </section>

    <!-- PROJECT SETUP -->
    <section>
      <h2 class="text-2xl font-bold mb-6 dark:text-slate-100">Project Setup (One-Off)</h2>

      <div class="space-y-6 text-gray-700 dark:text-slate-300">
        <div>
          <h3 class="font-semibold text-lg">Automation Setup</h3>
          <p>$350–$900 per workflow</p>
        </div>

        <div>
          <h3 class="font-semibold text-lg">Website Hosting Setup</h3>
          <p>$250–$700</p>
        </div>

        <div>
          <h3 class="font-semibold text-lg">On-site Automation Appliance</h3>
          <p>$350–$700 (optional for data sovereignty)</p>
        </div>
      </div>
    </section>

    <!-- MONTHLY PACKAGES -->
    <section>
      <h2 class="text-2xl font-bold mb-8 dark:text-slate-100">Monthly Subscriptions</h2>
      <PricingTable />
    </section>

    <!-- ADD-ONS -->
    <section>
      <h2 class="text-2xl font-bold mb-6 dark:text-slate-100">Optional Add-Ons</h2>
      <ul class="list-disc ml-6 text-gray-700 space-y-3 dark:text-slate-300">
        <li>Additional automations — $250–$600/mo each</li>
        <li>Additional monitoring — $10–$30 per device/service</li>
        <li>After-hours support — $99 per incident or $149/mo</li>
      </ul>
    </section>

    <!-- SAVINGS CALCULATOR -->
    <section>
      <h2 class="text-2xl font-bold mb-6 dark:text-slate-100">Savings Calculator</h2>
      <p class="text-gray-600 mb-6 dark:text-slate-300">
        See how much time and money automation could save your business each month.
      </p>
    </section>
    <section>
      <h2 class="text-2xl font-bold mb-6 dark:text-slate-100">Savings Calculator</h2>
      <p class="text-gray-600 mb-6 dark:text-slate-300">
        See how much time and money automation could save your business each month.
      </p>

      <Calculator />
    </section>
  </div>
</template>

<script setup>
import PricingTable from '~/components/PricingTable.vue'
import Calculator from '~/components/CalculatorSavings.vue'
</script>

<style scoped></style>
