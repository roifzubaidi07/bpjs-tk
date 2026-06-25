<script setup>
import { computed } from 'vue'
import { STEPS } from '../../constants/steps'

const props = defineProps({
  currentStep: { type: Number, required: true },
  loading: { type: Boolean, default: false },
})

const emit = defineEmits(['prev', 'next'])

const step = computed(() => STEPS[props.currentStep])
const isFirst = computed(() => props.currentStep === 0)
const isLast = computed(() => props.currentStep === STEPS.length - 1)
</script>

<template>
  <nav class="step-nav">
    <button type="button" :disabled="isFirst || loading" @click="emit('prev')">‹</button>
    <div class="step-nav__label">
      <div>{{ step.label }}</div>
      <div class="step-nav__count">{{ currentStep + 1 }} / {{ STEPS.length }}</div>
    </div>
    <button type="button" :disabled="loading" @click="emit('next')">
      {{ isLast ? '✓' : '›' }}
    </button>
  </nav>
</template>

<style scoped>
.step-nav__count {
  font-size: 11px;
  opacity: 0.7;
  margin-top: 2px;
}
</style>
