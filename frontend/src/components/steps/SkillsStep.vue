<script setup>
import { computed } from 'vue'
import { useCvStore } from '../../stores/cvStore'
import { PREDEFINED_SKILLS } from '../../constants/predefinedSkills'
import SkillSuggestionTag from '../shared/SkillSuggestionTag.vue'
import SkillAccordionItem from '../shared/SkillAccordionItem.vue'
import SectionSaveBar from '../shared/SectionSaveBar.vue'

const store = useCvStore()

const availableSuggestions = computed(() => {
  const selected = new Set(store.skills.map((s) => s.skill.toLowerCase()))
  return PREDEFINED_SKILLS.filter((name) => !selected.has(name.toLowerCase()))
})

function addFromSuggestion(name) {
  store.addSkill(name)
}
</script>

<template>
  <div>
    <h1 class="section-title">Skills</h1>
    <p class="section-desc">
      Choose 5 of the most important skills to show your talents! Make sure they match the keywords
      of the job listing if applying via an online system.
    </p>

    <label class="toggle-row">
      <input v-model="store.hideExperienceLevel" type="checkbox" />
      Don't show experience level
    </label>

    <div class="skill-suggestions">
      <SkillSuggestionTag
        v-for="name in availableSuggestions"
        :key="name"
        :name="name"
        @add="addFromSuggestion"
      />
    </div>

    <SkillAccordionItem
      v-for="(item, index) in store.skills"
      :key="item.id ?? `new-${index}`"
      :skill="item.skill"
      :level="item.level"
      :expanded="item.isExpanded"
      :hide-level="store.hideExperienceLevel"
      @toggle="store.toggleExpanded('skills', index)"
      @remove="store.removeSkill(index)"
      @update:skill="item.skill = $event"
      @update:level="item.level = $event"
    />

    <button type="button" class="link-btn" @click="store.addSkill()">
      + Add one more skill
    </button>

    <SectionSaveBar section="skills" label="Save Skills" />
  </div>
</template>

<style scoped>
.toggle-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #4b5563;
  margin-bottom: 20px;
  cursor: pointer;
}

.skill-suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}
</style>
