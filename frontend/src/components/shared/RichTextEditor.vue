<script setup>
import { ref, watch, onMounted } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  showPhrases: { type: Boolean, default: false },
  charMin: { type: Number, default: 0 },
})

const emit = defineEmits(['update:modelValue'])

const editorRef = ref(null)

const phrases = [
  'Achieved measurable results by leading cross-functional teams.',
  'Improved process efficiency and reduced delivery time significantly.',
]

function syncFromProp() {
  if (editorRef.value && editorRef.value.innerHTML !== props.modelValue) {
    editorRef.value.innerHTML = props.modelValue || ''
  }
}

onMounted(syncFromProp)
watch(() => props.modelValue, syncFromProp)

function exec(cmd, value = null) {
  document.execCommand(cmd, false, value)
  emit('update:modelValue', editorRef.value?.innerHTML || '')
}

function onInput() {
  emit('update:modelValue', editorRef.value?.innerHTML || '')
}

function insertPhrase() {
  const phrase = phrases[0]
  exec('insertText', phrase)
}

const plainLength = () => {
  const text = editorRef.value?.innerText || ''
  return text.trim().length
}
</script>

<template>
  <div class="rte">
    <div class="rte__toolbar">
      <button type="button" @click="exec('bold')"><b>B</b></button>
      <button type="button" @click="exec('italic')"><i>I</i></button>
      <button type="button" @click="exec('underline')"><u>U</u></button>
      <button type="button" @click="exec('strikeThrough')"><s>S</s></button>
      <button type="button" @click="exec('insertUnorderedList')">•</button>
      <button type="button" @click="exec('insertOrderedList')">1.</button>
      <button type="button" @click="exec('createLink', prompt('URL:') || '')">🔗</button>
      <button v-if="showPhrases" type="button" class="rte__phrases" @click="insertPhrase">
        Pre-written phrases +
      </button>
    </div>
    <div
      ref="editorRef"
      class="rte__editor"
      contenteditable="true"
      :data-placeholder="placeholder"
      @input="onInput"
    />
    <div v-if="charMin" class="rte__footer">
      <span class="rte__tip">Recruiter tip: write {{ charMin }}+ characters to increase interview chances</span>
      <span>{{ plainLength() }} / {{ charMin }}+</span>
    </div>
  </div>
</template>

<style scoped>
.rte {
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}

.rte__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 8px;
  background: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
}

.rte__toolbar button {
  border: none;
  background: transparent;
  padding: 4px 8px;
  cursor: pointer;
  border-radius: 4px;
}

.rte__toolbar button:hover {
  background: #e5e7eb;
}

.rte__phrases {
  margin-left: auto;
  color: #1a73e8;
  font-size: 13px;
}

.rte__editor {
  min-height: 120px;
  padding: 12px;
  background: #f0f6fc;
  outline: none;
  font-size: 14px;
  line-height: 1.5;
}

.rte__editor:empty::before {
  content: attr(data-placeholder);
  color: #9ca3af;
}

.rte__footer {
  display: flex;
  justify-content: space-between;
  padding: 8px 12px;
  font-size: 12px;
  color: #6b7280;
  border-top: 1px solid #e5e7eb;
}

.rte__tip {
  max-width: 70%;
}
</style>
