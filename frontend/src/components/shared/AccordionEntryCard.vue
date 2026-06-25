<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  expanded: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle', 'remove'])
</script>

<template>
  <div class="accordion-card">
    <div class="accordion-card__header" @click="emit('toggle')">
      <div>
        <div class="accordion-card__title">{{ title }}</div>
        <div v-if="subtitle && !expanded" class="accordion-card__subtitle">{{ subtitle }}</div>
      </div>
      <span class="accordion-card__chevron">{{ expanded ? '▲' : '▼' }}</span>
    </div>
    <div v-if="expanded" class="accordion-card__body">
      <slot />
      <button type="button" class="remove-btn" @click.stop="emit('remove')">Remove</button>
    </div>
  </div>
</template>

<style scoped>
.remove-btn {
  margin-top: 12px;
  background: none;
  border: none;
  color: #dc2626;
  font-size: 13px;
  cursor: pointer;
}
</style>
