<script setup>
import { computed } from 'vue'
import { useCvStore } from '../../stores/cvStore'

const props = defineProps({
  section: { type: String, required: true },
  label: { type: String, default: 'Save section' },
  requiresProfile: { type: Boolean, default: true },
})

const store = useCvStore()

const isSaving = computed(() => store.savingSection === props.section)
const isBlocked = computed(() => props.requiresProfile && !store.profileCode)

async function save() {
  await store.saveSection(props.section)
}
</script>

<template>
  <div class="section-save">
    <p v-if="isBlocked" class="section-save__hint">
      Save Personal Details first to enable this section.
    </p>
    <button
      type="button"
      class="section-save__btn"
      :disabled="!!store.savingSection || isBlocked"
      @click="save"
    >
      {{ isSaving ? 'Saving...' : label }}
    </button>
  </div>
</template>

<style scoped>
.section-save {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.section-save__hint {
  margin: 0;
  font-size: 13px;
  color: #b45309;
  align-self: stretch;
  text-align: right;
}

.section-save__btn {
  background: #1a73e8;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 10px 22px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.section-save__btn:hover:not(:disabled) {
  background: #1558b0;
}

.section-save__btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
