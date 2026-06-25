<script setup>
defineProps({
  name: { type: String, required: true },
})

const emit = defineEmits(['add'])
</script>

<template>
  <button type="button" class="skill-tag" @click="emit('add', name)">
    {{ name }} +
  </button>
</template>

<style scoped>
.skill-tag {
  border: none;
  background: #eef2f7;
  color: #374151;
  padding: 8px 14px;
  border-radius: 4px;
  font-size: 13px;
  cursor: pointer;
}

.skill-tag:hover {
  background: #dbeafe;
  color: #1a73e8;
}
</style>
