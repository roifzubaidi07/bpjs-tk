<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  photoUrl: { type: String, default: '' },
})

const emit = defineEmits(['upload'])

const localPreview = ref('')
const displayUrl = computed(() => localPreview.value || props.photoUrl || '')
const fileInput = ref(null)

function openPicker() {
  fileInput.value?.click()
}

function onFileChange(event) {
  const file = event.target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    localPreview.value = reader.result
    emit('upload', reader.result)
  }
  reader.readAsDataURL(file)
}
</script>

<template>
  <div class="photo-upload">
    <div class="photo-upload__preview">
      <img v-if="displayUrl" :src="displayUrl" alt="Profile photo" />
      <div v-else class="photo-upload__placeholder">👤</div>
    </div>
    <button type="button" class="link-btn" @click="openPicker">Upload photo</button>
    <input ref="fileInput" type="file" accept="image/*" hidden @change="onFileChange" />
  </div>
</template>

<style scoped>
.photo-upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.photo-upload__preview {
  width: 80px;
  height: 80px;
  border-radius: 4px;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.photo-upload__preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-upload__placeholder {
  font-size: 36px;
  color: #9ca3af;
}
</style>
