<script setup>
import { computed } from 'vue'
import LevelPicker from './LevelPicker.vue'
import { SKILL_LEVEL_CONFIG } from '../../constants/predefinedSkills'

const props = defineProps({
  skill: { type: String, default: '' },
  level: { type: String, default: 'Skillful' },
  expanded: { type: Boolean, default: false },
  hideLevel: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle', 'remove', 'update:skill', 'update:level'])

const levelColor = computed(() => SKILL_LEVEL_CONFIG[props.level]?.label || '#6b7280')
</script>

<template>
  <div class="skill-card">
    <div class="skill-card__header" @click="emit('toggle')">
      <div>
        <div class="skill-card__name">{{ skill || '(Not specified)' }}</div>
        <div
          v-if="!hideLevel && !expanded"
          class="skill-card__level"
          :style="{ color: levelColor }"
        >
          {{ level }}
        </div>
      </div>
      <span class="skill-card__chevron">{{ expanded ? '▲' : '▼' }}</span>
    </div>
    <div v-if="expanded" class="skill-card__body">
      <div class="field">
        <label>Skill</label>
        <input
          :value="skill"
          @input="emit('update:skill', $event.target.value)"
        />
      </div>
      <LevelPicker
        :model-value="level"
        :hidden="hideLevel"
        @update:model-value="emit('update:level', $event)"
      />
      <button type="button" class="remove-btn" @click.stop="emit('remove')">Remove</button>
    </div>
  </div>
</template>

<style scoped>
.skill-card {
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  background: #fff;
  margin-bottom: 12px;
}

.skill-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  cursor: pointer;
}

.skill-card__header:hover {
  background: #fafafa;
}

.skill-card__name {
  font-weight: 600;
  font-size: 15px;
}

.skill-card__level {
  font-size: 13px;
  margin-top: 4px;
  font-weight: 500;
}

.skill-card__chevron {
  color: #9ca3af;
  font-size: 12px;
}

.skill-card__body {
  padding: 0 16px 16px;
  border-top: 1px solid #f0f0f0;
}

.skill-card__body input {
  width: 100%;
  border: none;
  border-bottom: 1px solid #d1d5db;
  background: #f3f4f6;
  padding: 10px 12px;
}

.remove-btn {
  margin-top: 12px;
  background: none;
  border: none;
  color: #dc2626;
  font-size: 13px;
  cursor: pointer;
}
</style>
