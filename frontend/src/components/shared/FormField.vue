<script setup>
defineProps({
  label: { type: String, default: '' },
  help: { type: Boolean, default: false },
  full: { type: Boolean, default: false },
})
</script>

<template>
  <div class="field" :class="{ 'form-grid--full': full }">
    <label v-if="label">
      {{ label }}
      <span v-if="help" class="help-icon" title="Help">?</span>
    </label>
    <slot />
  </div>
</template>
