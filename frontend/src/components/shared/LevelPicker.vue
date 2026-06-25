<script setup>
import { computed } from 'vue'
import { SKILL_LEVELS, SKILL_LEVEL_CONFIG } from '../../constants/predefinedSkills'

const props = defineProps({
  modelValue: { type: String, default: 'Skillful' },
  hidden: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const activeConfig = computed(() => SKILL_LEVEL_CONFIG[props.modelValue] || SKILL_LEVEL_CONFIG.Skillful)

function select(level) {
  emit('update:modelValue', level)
}
</script>

<template>
  <div v-if="!hidden" class="level-picker">
    <label class="level-picker__label">
      Level —
      <span class="level-picker__value" :style="{ color: activeConfig.label }">
        {{ modelValue }}
      </span>
    </label>
    <div
      class="level-picker__track"
      :style="{ background: activeConfig.track }"
    >
      <button
        v-for="level in SKILL_LEVELS"
        :key="level"
        type="button"
        class="level-picker__segment"
        :class="{ active: modelValue === level }"
        :style="
          modelValue === level
            ? { background: SKILL_LEVEL_CONFIG[level].active }
            : {}
        "
        :title="level"
        :aria-label="level"
        @click="select(level)"
      />
    </div>
  </div>
</template>

<style scoped>
.level-picker__label {
  display: block;
  font-size: 13px;
  color: #757575;
  margin-bottom: 10px;
}

.level-picker__value {
  font-weight: 500;
}

.level-picker__track {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0;
  height: 28px;
  border-radius: 6px;
  overflow: hidden;
  padding: 0;
}

.level-picker__segment {
  border: none;
  background: transparent;
  cursor: pointer;
  position: relative;
  padding: 0;
  min-height: 28px;
  border-radius: 0;
  transition: background 0.15s ease;
}

.level-picker__segment:not(:last-child)::after {
  content: '';
  position: absolute;
  right: 0;
  top: 20%;
  height: 60%;
  width: 1px;
  background: rgba(0, 0, 0, 0.08);
}

.level-picker__segment.active {
  border-radius: 4px;
  margin: 2px;
  min-height: 24px;
}

.level-picker__segment.active::after {
  display: none;
}
</style>
