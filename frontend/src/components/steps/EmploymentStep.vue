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
  if (!item.jobTitle && !item.employer) return '(Not specified)'
  if (item.jobTitle && item.employer) return `${item.jobTitle} at ${item.employer}`
  return item.jobTitle || item.employer
}

function entrySubtitle(item) {
  return formatDateRange(item.startDate, item.endDate) || ''
}
</script>

<template>
  <div>
    <h1 class="section-title">Employment History</h1>
    <p class="section-desc">
      Show your relevant experience (last 10 years). Use bullet points to note your achievements,
      if possible - use numbers/facts (Achieved X, measured by Y, by doing Z).
    </p>

    <AccordionEntryCard
      v-for="(item, index) in store.employments"
      :key="item.id ?? `new-${index}`"
      :title="entryTitle(item)"
      :subtitle="entrySubtitle(item)"
      :expanded="item.isExpanded"
      @toggle="store.toggleExpanded('employments', index)"
      @remove="store.removeEmployment(index)"
    >
      <div class="form-grid">
        <FormField label="Job title">
          <input v-model="item.jobTitle" type="text" />
        </FormField>
        <FormField label="Employer">
          <input v-model="item.employer" type="text" />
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
          placeholder="e.g. Created and implemented lesson plans based on child-led interests and curiosities."
          :show-phrases="true"
          :char-min="200"
        />
      </FormField>
    </AccordionEntryCard>

    <button type="button" class="link-btn" @click="store.addEmployment()">
      + Add one more employment
    </button>

    <SectionSaveBar section="employment" label="Save Employment" />
  </div>
</template>
