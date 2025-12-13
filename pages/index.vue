<template>
  <div class="space-y-24">
    <!-- HERO -->
    <section class="pt-20 pb-24 text-center">
      <h1 class="text-4xl md:text-6xl font-bold mb-6">
        Stop Doing Repetitive Work — Get Time Back Every Week
      </h1>
      <p class="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto dark:text-slate-300">
        We automate the small, boring tasks that eat your time so your team can focus on customers.
        No jargon, just results.
      </p>

      <div class="mt-10">
        <NuxtLink
          to="/contact"
          class="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-lg font-semibold dark:bg-primary-600"
        >
          Book a 20‑minute call
        </NuxtLink>
      </div>
    </section>

    <!-- PROBLEMS WE SOLVE -->
    <section class="max-w-5xl mx-auto px-6">
      <h2 class="text-3xl font-bold text-center mb-10 dark:text-slate-100">
        Where businesses lose time
      </h2>

      <div class="grid md:grid-cols-3 gap-10">
        <div
          class="p-6 border rounded-xl shadow-sm bg-white dark:bg-slate-800 dark:border-slate-700"
        >
          <h3 class="font-bold mb-2 dark:text-slate-100">Repetitive admin</h3>
          <p class="text-gray-600 text-sm dark:text-slate-300">
            Manual data entry, sending follow-ups, moving files, chasing invoices — tasks that
            should run automatically.
          </p>
        </div>

        <div
          class="p-6 border rounded-xl shadow-sm bg-white dark:bg-slate-800 dark:border-slate-700"
        >
          <h3 class="font-bold mb-2 dark:text-slate-100">Disconnected systems</h3>
          <p class="text-gray-600 text-sm dark:text-slate-300">
            Your tools don’t talk to each other. We connect them so information flows without you
            lifting a finger.
          </p>
        </div>

        <div
          class="p-6 border rounded-xl shadow-sm bg-white dark:bg-slate-800 dark:border-slate-700"
        >
          <h3 class="font-bold mb-2 dark:text-slate-100">Unexpected issues</h3>
          <p class="text-gray-600 text-sm dark:text-slate-300">
            Website outages, expired SSLs, full disks, missed notifications — you should know before
            your customers do.
          </p>
        </div>
      </div>
    </section>

    <!-- WHAT WE DO -->
    <section class="max-w-5xl mx-auto px-6">
      <h2 class="text-3xl font-bold text-center mb-10 dark:text-slate-100">What I Do</h2>

      <div class="grid md:grid-cols-3 gap-10">
        <div>
          <h3 class="font-semibold text-xl mb-2 dark:text-slate-100">Automation</h3>
          <p class="text-gray-600 dark:text-slate-300">
            Remove repetitive work with small automations that run reliably in the background —
            customised for your business.
          </p>
        </div>

        <div>
          <h3 class="font-semibold text-xl mb-2 dark:text-slate-100">Integration</h3>
          <p class="text-gray-600 dark:text-slate-300">
            Make your systems talk to each other. If it sends email or has an API, we can almost
            always connect it.
          </p>
        </div>

        <div>
          <h3 class="font-semibold text-xl mb-2 dark:text-slate-100">Hosting & Monitoring</h3>
          <p class="text-gray-600 dark:text-slate-300">
            Fast, secure hosting for websites and automation engines — with monitoring that alerts
            you before customers notice issues.
          </p>
        </div>
      </div>
    </section>

    <!-- PRICING TIERS PREVIEW -->
    <section class="max-w-5xl mx-auto px-6">
      <h2 class="text-3xl font-bold text-center mb-10 dark:text-slate-100">
        Simple Monthly Packages
      </h2>

      <div class="grid md:grid-cols-3 gap-10">
        <!-- Starter -->
        <div class="p-6 border rounded-xl shadow bg-white dark:bg-slate-800 dark:border-slate-700">
          <h3 class="text-xl font-bold mb-2 dark:text-slate-100">Starter</h3>
          <p class="text-2xl font-semibold mb-4">
            $149<span class="text-sm text-gray-600 dark:text-slate-300">/mo</span>
          </p>
          <ul class="text-gray-600 space-y-2 text-sm dark:text-slate-300">
            <li>Up to 2 automations</li>
            <li>Managed hosting for simple sites</li>
            <li>Basic monitoring & alerts</li>
            <li>15 mins monthly improvements</li>
            <li>Email support</li>
          </ul>
        </div>

        <!-- Business -->
        <div
          class="p-6 border-2 border-blue-600 rounded-xl shadow bg-white dark:bg-slate-800 dark:border-blue-600"
        >
          <h3 class="text-xl font-bold mb-2 dark:text-slate-100">Business</h3>
          <p class="text-2xl font-semibold mb-4">
            $299<span class="text-sm text-gray-600 dark:text-slate-300">/mo</span>
          </p>
          <ul class="text-gray-600 space-y-2 text-sm dark:text-slate-300">
            <li>Up to 4 automations</li>
            <li>Managed website hosting</li>
            <li>Monitoring for key services</li>
            <li>1 hour improvements monthly</li>
            <li>Monthly automation review</li>
          </ul>
        </div>

        <!-- Ops Plus -->
        <div class="p-6 border rounded-xl shadow bg-white dark:bg-slate-800 dark:border-slate-700">
          <h3 class="text-xl font-bold mb-2 dark:text-slate-100">Operations Plus</h3>
          <p class="text-2xl font-semibold mb-4">
            $599<span class="text-sm text-gray-600 dark:text-slate-300">/mo</span>
          </p>
          <ul class="text-gray-600 space-y-2 text-sm dark:text-slate-300">
            <li>Up to 8 automations</li>
            <li>Advanced hosting & internal systems</li>
            <li>On-site automation appliance (optional)</li>
            <li>2–3 hrs improvements monthly</li>
            <li>Business-hours phone support</li>
          </ul>
        </div>
      </div>

      <div class="mt-12 text-center">
        <NuxtLink
          to="/pricing"
          class="px-8 py-4 bg-gray-900 hover:bg-black text-white rounded-lg text-lg font-semibold dark:bg-white dark:text-gray-900 dark:hover:bg-slate-100"
        >
          View Full Pricing
        </NuxtLink>
      </div>
    </section>

    <!-- CTA FINAL -->
    <section class="py-20 text-center bg-gray-50 dark:bg-slate-900">
      <h2 class="text-3xl font-bold mb-4">Ready to save hours each month?</h2>
      <p class="text-gray-600 max-w-xl mx-auto mb-8 dark:text-slate-300">
        Start with a free call where we identify your biggest time-wasters and explore what can be
        automated quickly.
      </p>

      <NuxtLink
        to="/contact"
        class="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-lg font-semibold"
      >
        Book a Free Automation Call
      </NuxtLink>
    </section>
  </div>
</template>

<script setup>
// Nothing needed yet — static page
</script>

<style scoped>
/* optional styling overrides can go here */
</style>
