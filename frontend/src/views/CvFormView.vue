<script setup>
import { onMounted } from 'vue'
import { useCvStore } from '../stores/cvStore'
import AppHeader from '../components/layout/AppHeader.vue'
import PersonalDetailsStep from '../components/steps/PersonalDetailsStep.vue'
import ProfessionalSummaryStep from '../components/steps/ProfessionalSummaryStep.vue'
import EmploymentStep from '../components/steps/EmploymentStep.vue'
import EducationStep from '../components/steps/EducationStep.vue'
import SkillsStep from '../components/steps/SkillsStep.vue'

const store = useCvStore()

onMounted(() => {
  if (store.profileCode) {
    store.loadAll()
  }
})
</script>

<template>
  <div class="page">
    <AppHeader />
    <main class="main">
      <div v-if="store.successMessage" class="success-banner">{{ store.successMessage }}</div>
      <div v-if="store.error" class="error-banner">{{ store.error }}</div>

      <section class="form-section">
        <PersonalDetailsStep />
      </section>

      <section class="form-section">
        <ProfessionalSummaryStep />
      </section>

      <section class="form-section">
        <EmploymentStep />
      </section>

      <section class="form-section">
        <EducationStep />
      </section>

      <section class="form-section">
        <SkillsStep />
      </section>
    </main>
  </div>
</template>

<style scoped>
.form-section {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  padding: 28px 24px;
  margin-bottom: 24px;
}

.success-banner {
  background: #ecfdf5;
  color: #047857;
  border: 1px solid #a7f3d0;
  padding: 10px 14px;
  border-radius: 6px;
  margin-bottom: 16px;
  font-size: 14px;
}
</style>
