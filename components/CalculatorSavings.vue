<template>
  <div
    class="p-8 border rounded-xl bg-white shadow-md max-w-xl mx-auto dark:bg-slate-800 dark:border-slate-700"
  >
    <h3 class="text-2xl font-bold mb-6 text-center text-slate-900 dark:text-slate-100">
      Automation ROI Calculator
    </h3>

    <!-- INPUTS -->
    <div class="space-y-4">
      <div>
        <label class="font-semibold text-slate-700 dark:text-slate-200">Hours saved per week</label>
        <input
          v-model.number="hours"
          type="number"
          min="0"
          class="w-full p-3 mt-1 border rounded-lg bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100"
          placeholder="e.g. 3"
        />
      </div>

      <div>
        <label class="font-semibold text-slate-700 dark:text-slate-200"
          >Staff hourly cost ($)</label
        >
        <input
          v-model.number="rate"
          type="number"
          min="0"
          class="w-full p-3 mt-1 border rounded-lg bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100"
          placeholder="e.g. 35"
        />
      </div>

      <div>
        <label class="font-semibold text-slate-700 dark:text-slate-200">Monthly subscription</label>
        <select
          v-model.number="tierCost"
          class="w-full p-3 mt-1 border rounded-lg bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100"
        >
          <option :value="149">Starter – $149/mo</option>
          <option :value="299">Business – $299/mo</option>
          <option :value="599">Operations Plus – $599/mo</option>
        </select>
      </div>
    </div>

    <!-- RESULTS -->
    <div
      class="mt-10 p-6 bg-gray-50 border rounded-xl text-center space-y-4 dark:bg-slate-700 dark:border-slate-600"
    >
      <div>
        <p class="text-gray-700 font-medium dark:text-slate-200">Estimated Monthly Savings</p>
        <p class="text-4xl font-bold text-green-600 dark:text-green-400">
          ${{ animatedMonthlySavings }}
        </p>
      </div>

      <div>
        <p class="text-gray-700 font-medium dark:text-slate-200">Return After Subscription</p>
        <p :class="['text-3xl font-bold', roi >= 0 ? 'text-blue-600' : 'text-red-600']">
          ${{ animatedRoi }}
        </p>
      </div>

      <!-- SAVINGS BADGE -->
      <div
        v-if="roi >= 0"
        class="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium dark:bg-green-900/20 dark:text-green-300"
      >
        You save approximately ${{ animatedRoi }} every month
      </div>

      <div
        v-else
        class="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium dark:bg-red-900/20 dark:text-red-300"
      >
        Your plan costs more than you save — consider a lower tier
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useIntervalFn } from '@vueuse/core'

// Inputs
const hours = ref(3)
const rate = ref(35)
const tierCost = ref(299)

// Core calculations
const monthlySavings = computed(() => (hours.value * rate.value * 4.33).toFixed(0))

const roi = computed(() => (monthlySavings.value - tierCost.value).toFixed(0))

// Animated states
const animatedMonthlySavings = ref(0)
const animatedRoi = ref(0)

function animateValue(source, targetRef) {
  const target = Number(source.value)
  const step = Math.max(1, Math.floor(target / 20))

  const { pause } = useIntervalFn(() => {
    if (targetRef.value < target) {
      targetRef.value += step
    } else {
      targetRef.value = target
      pause()
    }
  }, 20)
}

// Re-animate when inputs change
watch([hours, rate, tierCost], () => {
  animatedMonthlySavings.value = 0
  animatedRoi.value = 0
  animateValue(monthlySavings, animatedMonthlySavings)
  animateValue(roi, animatedRoi)
})

// Trigger initial animation
animateValue(monthlySavings, animatedMonthlySavings)
animateValue(roi, animatedRoi)
</script>

<style scoped></style>
