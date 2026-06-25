<script setup>
import { useCvStore } from '../../stores/cvStore'
import AccordionEntryCard from '../shared/AccordionEntryCard.vue'
import FormField from '../shared/FormField.vue'
import DateRangeInput from '../shared/DateRangeInput.vue'
import RichTextEditor from '../shared/RichTextEditor.vue'
import SectionSaveBar from '../shared/SectionSaveBar.vue'
import { formatDateRange } from '../../utils/date'

const store = useCvStore()

function entryTitle(item) {
  if (!item.degree && !item.school) return '(Not specified)'
  if (item.degree && item.school) return `${item.degree} at ${item.school}`
  return item.degree || item.school
}

function entrySubtitle(item) {
  return formatDateRange(item.startDate, item.endDate) || ''
}
</script>

<template>
  <div>
    <h1 class="section-title">Education</h1>
    <p class="section-desc">
      A varied education on your resume sums up the value that your learnings and background
      will bring to job.
    </p>

    <AccordionEntryCard
      v-for="(item, index) in store.educations"
      :key="item.id ?? `new-${index}`"
      :title="entryTitle(item)"
      :subtitle="entrySubtitle(item)"
      :expanded="item.isExpanded"
      @toggle="store.toggleExpanded('educations', index)"
      @remove="store.removeEducation(index)"
    >
      <div class="form-grid">
        <FormField label="School">
          <input v-model="item.school" type="text" />
        </FormField>
        <FormField label="Degree">
          <input v-model="item.degree" type="text" />
        </FormField>
      </div>
      <div class="form-grid">
        <DateRangeInput
          help
          :start="item.startDate"
          :end="item.endDate"
          @update:start="item.startDate = $event"
          @update:end="item.endDate = $event"
        />
        <FormField label="City">
          <input v-model="item.city" type="text" />
        </FormField>
      </div>
      <FormField label="Description" full>
        <RichTextEditor
          v-model="item.description"
          placeholder="e.g. Graduated with High Honors."
        />
      </FormField>
    </AccordionEntryCard>

    <button type="button" class="link-btn" @click="store.addEducation()">
      + Add one more education
    </button>

    <SectionSaveBar section="education" label="Save Education" />
  </div>
</template>
