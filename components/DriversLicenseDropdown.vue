<template>
  <div class="drivers-license-container">
    <!-- Label positioned above like form labels -->
    <label v-if="label" class="drivers-license-label">{{ label.toUpperCase() }}</label>
    
    <div class="drivers-license-dropdown" :class="{ 'focused': isFocused, 'disabled': disabled }">
      <!-- Dropdown select -->
      <div class="dropdown-container">
        <select 
          ref="selectInput"
          :value="modelValue"
          @input="onInput"
          @focus="onFocus"
          @blur="onBlur"
          :disabled="disabled"
          class="drivers-license-select"
        >
          <option disabled value="">{{ placeholder }}</option>
          <option v-for="option in options" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
        <!-- Custom dropdown arrow -->
        <div class="dropdown-arrow">
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'Select an option'
  },
  label: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  options: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue'])

const selectInput = ref(null)
const isFocused = ref(false)

const onInput = (event) => {
  emit('update:modelValue', event.target.value)
}

const onFocus = () => {
  isFocused.value = true
}

const onBlur = () => {
  isFocused.value = false
}

// Expose focus method
const focus = () => {
  nextTick(() => {
    if (selectInput.value) {
      selectInput.value.focus()
    }
  })
}

defineExpose({ focus })
</script>

<style scoped>
.drivers-license-container {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.drivers-license-dropdown {
  display: flex;
  align-items: stretch;
  /* Light pink gradient - subtle Dutch driver license theme */
  background: linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%);
  border: 3px solid #1a365d;
  border-radius: 8px;
  box-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  transition: all 0.2s ease;
  min-height: 48px;
  font-family: 'Monaco', 'Consolas', monospace;
  overflow: hidden;
}

.drivers-license-dropdown.focused {
  border-color: #3182ce;
  box-shadow: 
    0 2px 8px rgba(49, 130, 206, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.drivers-license-dropdown.disabled {
  background: linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%);
  border-color: #a0aec0;
  opacity: 0.6;
  cursor: not-allowed;
}

/* Dropdown Container */
.dropdown-container {
  flex: 1;
  display: flex;
  align-items: center;
  position: relative;
}

.drivers-license-select {
  background: transparent;
  border: none;
  outline: none;
  font-size: 18px;
  font-weight: bold;
  font-family: 'Monaco', 'Consolas', monospace;
  color: #1a202c;
  letter-spacing: 1px;
  width: 100%;
  padding: 0 40px 0 16px;
  appearance: none;
  cursor: pointer;
  text-transform: uppercase;
}

.drivers-license-select:disabled {
  cursor: not-allowed;
  color: #718096;
}

.drivers-license-select option {
  background: #FDF2F8;
  color: #1a202c;
  font-weight: bold;
  padding: 8px;
  text-transform: uppercase;
}

.drivers-license-select option:hover,
.drivers-license-select option:focus {
  background: #FCE7F3;
  color: #1a202c;
}

.dropdown-arrow {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: #1a202c;
  transition: transform 0.2s ease;
}

.drivers-license-dropdown.focused .dropdown-arrow {
  transform: translateY(-50%) rotate(180deg);
}

.drivers-license-label {
  display: block;
  text-transform: uppercase;
  font-weight: bold;
  font-size: 12px;
  color: #374151;
  margin-bottom: 8px;
  letter-spacing: 0.05em;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .drivers-license-dropdown {
    min-height: 40px;
  }
  
  .drivers-license-select {
    font-size: 16px;
    letter-spacing: 0.5px;
    padding: 0 36px 0 12px;
  }
  
  .dropdown-arrow {
    right: 10px;
  }
}
</style>
