<script setup>
import { useCvStore } from '../../stores/cvStore'
import RichTextEditor from '../shared/RichTextEditor.vue'
import SectionSaveBar from '../shared/SectionSaveBar.vue'

const store = useCvStore()
</script>

<template>
  <div>
    <h1 class="section-title">Professional Summary</h1>
    <p class="section-desc">
      Write 2-4 short & energetic sentences to interest the reader! Mention your role, experience
      & most importantly - your biggest achievements, best qualities and skills.
    </p>
    <RichTextEditor
      v-model="store.workingExperience"
      placeholder="e.g. Passionate science teacher with 8+ years of experience and a track record of ..."
      :show-phrases="true"
    />
    <SectionSaveBar section="summary" label="Save Summary" />
  </div>
</template>
