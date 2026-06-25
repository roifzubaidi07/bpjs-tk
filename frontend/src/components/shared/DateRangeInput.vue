<script setup>
defineProps({
  startLabel: { type: String, default: 'Start & End Date' },
  help: { type: Boolean, default: false },
  start: { type: String, default: '' },
  end: { type: String, default: '' },
})

const emit = defineEmits(['update:start', 'update:end'])
</script>

<template>
  <div class="field form-grid--full date-range">
    <label>
      {{ startLabel }}
      <span v-if="help" class="help-icon" title="MM/YYYY">?</span>
    </label>
    <div class="date-range__inputs">
      <input
        :value="start"
        placeholder="MM / YYYY"
        @input="emit('update:start', $event.target.value)"
      />
      <input
        :value="end"
        placeholder="MM / YYYY"
        @input="emit('update:end', $event.target.value)"
      />
    </div>
  </div>
</template>

<style scoped>
.date-range__inputs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.date-range__inputs input {
  width: 100%;
  border: none;
  border-bottom: 1px solid #d1d5db;
  background: #f3f4f6;
  padding: 10px 12px;
}
</style>
