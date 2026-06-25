<script setup>
import { useCvStore } from '../../stores/cvStore'
import FormField from '../shared/FormField.vue'
import PhotoUpload from '../shared/PhotoUpload.vue'
import SectionSaveBar from '../shared/SectionSaveBar.vue'

const store = useCvStore()

function onPhotoUpload(base64) {
  store.profile.photoBase64 = base64
}
</script>

<template>
  <div>
    <h1 class="section-title">Personal Details</h1>
    <div class="personal-layout">
      <div class="form-grid personal-form">
        <FormField label="Wanted Job Title" help full>
          <input v-model="store.profile.wantedJobTitle" type="text" placeholder="Software Engineer" />
        </FormField>

        <FormField label="First Name">
          <input v-model="store.profile.firstName" type="text" />
        </FormField>
        <FormField label="Last Name">
          <input v-model="store.profile.lastName" type="text" />
        </FormField>

        <FormField label="Email">
          <input v-model="store.profile.email" type="email" />
        </FormField>
        <FormField label="Phone">
          <input v-model="store.profile.phone" type="tel" />
        </FormField>

        <FormField label="Country">
          <input v-model="store.profile.country" type="text" />
        </FormField>
        <FormField label="City">
          <input v-model="store.profile.city" type="text" />
        </FormField>

        <FormField label="Address" full>
          <input v-model="store.profile.address" type="text" />
        </FormField>

        <FormField label="Postal Code">
          <input v-model="store.profile.postalCode" type="text" />
        </FormField>
        <FormField label="Driving License" help>
          <input v-model="store.profile.drivingLicense" type="text" />
        </FormField>

        <FormField label="Nationality" help>
          <input v-model="store.profile.nationality" type="text" />
        </FormField>
        <FormField label="Place of Birth">
          <input v-model="store.profile.placeOfBirth" type="text" />
        </FormField>

        <FormField label="Date of Birth" help>
          <input v-model="store.profile.dateOfBirth" type="text" placeholder="DD-MM-YYYY" />
        </FormField>
      </div>

      <div class="personal-photo">
        <PhotoUpload
          :photo-url="store.profile.photoUrl"
          @upload="onPhotoUpload"
        />
      </div>
    </div>

    <SectionSaveBar
      section="profile"
      label="Save Personal Details"
      :requires-profile="false"
    />
  </div>
</template>

<style scoped>
.personal-layout {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  align-items: start;
}

.personal-photo {
  padding-top: 28px;
}

@media (max-width: 640px) {
  .personal-layout {
    grid-template-columns: 1fr;
  }

  .personal-photo {
    padding-top: 0;
  }
}
</style>
