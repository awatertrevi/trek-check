<template>
  <div class="license-plate-container">
    <label v-if="label" class="plate-label" :for="inputId">{{ label }}</label>
    
    <div class="license-plate" :class="{ 'focused': isFocused, 'disabled': disabled }">
      <!-- EU Stars and NL section -->
      <div class="eu-section">
        <div class="stars-container">
          <svg class="eu-stars" viewBox="0 0 161.735 160" xmlns="http://www.w3.org/2000/svg">
            <!-- Top center star -->
            <polygon fill="#F7CE09" points="80.618,0 83.867,8.795 93.235,9.167 85.875,14.975 88.416,24 80.618,18.795 72.819,24 75.36,14.975 68,9.167 77.368,8.795 "/>
            <!-- Left column stars -->
            <polygon fill="#F7CE09" points="12.618,68.5 15.867,77.295 25.235,77.667 17.875,83.475 20.416,92.5 12.618,87.295 4.819,92.5 7.36,83.475 0,77.667 9.368,77.295 "/>
            <polygon fill="#F7CE09" points="21.446,102.5 24.695,111.295 34.064,111.667 26.704,117.475 29.244,126.5 21.446,121.295 13.648,126.5 16.189,117.475 8.829,111.667 18.197,111.295 "/>
            <polygon fill="#F7CE09" points="21.446,34 24.695,42.795 34.064,43.167 26.704,48.975 29.244,58 21.446,52.795 13.648,58 16.189,48.975 8.829,43.167 18.197,42.795 "/>
            <!-- Right column stars -->
            <polygon fill="#F7CE09" points="149.118,68.5 152.367,77.295 161.735,77.667 154.375,83.475 156.916,92.5 149.118,87.295 141.319,92.5 143.86,83.475 136.5,77.667 145.868,77.295 "/>
            <polygon fill="#F7CE09" points="138.618,102.5 141.867,111.295 151.235,111.667 143.875,117.475 146.416,126.5 138.618,121.295 130.819,126.5 133.36,117.475 126,111.667 135.368,111.295 "/>
            <polygon fill="#F7CE09" points="138.618,34 141.867,42.795 151.235,43.167 143.875,48.975 146.416,58 138.618,52.795 130.819,58 133.36,48.975 126,43.167 135.368,42.795 "/>
            <!-- Inner stars -->
            <polygon fill="#F7CE09" points="80.618,136.386 83.867,145.18 93.235,145.553 85.875,151.361 88.416,160.386 80.618,155.18 72.819,160.386 75.36,151.361 68,145.553 77.368,145.18 "/>
            <polygon fill="#F7CE09" points="115.687,128.386 118.936,137.18 128.305,137.553 120.945,143.361 123.485,152.386 115.687,147.18 107.889,152.386 110.43,143.361 103.07,137.553 112.438,137.18 "/>
            <polygon fill="#F7CE09" points="47.187,128.386 50.436,137.18 59.805,137.553 52.445,143.361 54.985,152.386 47.187,147.18 39.389,152.386 41.93,143.361 34.57,137.553 43.938,137.18 "/>
            <polygon fill="#F7CE09" points="115.687,10.386 118.936,19.18 128.305,19.553 120.945,25.361 123.485,34.386 115.687,29.18 107.889,34.386 110.43,25.361 103.07,19.553 112.438,19.18 "/>
            <polygon fill="#F7CE09" points="47.187,10.386 50.436,19.18 59.805,19.553 52.445,25.361 54.985,34.386 47.187,29.18 39.389,34.386 41.93,25.361 34.57,19.553 43.938,19.18 "/>
          </svg>
        </div>
        <div class="country-code">NL</div>
      </div>
      
      <!-- License plate number input -->
      <div class="plate-input-container">
        <input 
          :id="inputId"
          ref="plateInput"
          v-model="displayValue"
          @input="onInput"
          @focus="onFocus"
          @blur="onBlur"
          @keydown="onKeydown"
          :disabled="disabled"
          :placeholder="placeholder"
          class="plate-input"
          maxlength="8"
          type="text"
          autocomplete="off"
          autocapitalize="characters"
          spellcheck="false"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, useId } from 'vue'
import { formatLicensePlate } from '@/lib/vehicle-validation.js'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: 'XX-XXX-X'
  },
  label: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const inputId = useId()
const plateInput = ref(null)
const isFocused = ref(false)
const displayValue = ref('')

// Initialize display value
watch(() => props.modelValue, (newValue) => {
  if (newValue !== displayValue.value) {
    displayValue.value = newValue || ''
  }
}, { immediate: true })

const onInput = (event) => {
  const value = event.target.value.toUpperCase()
  displayValue.value = value
  emit('update:modelValue', value)
}

const onFocus = () => {
  isFocused.value = true
}

const onBlur = () => {
  isFocused.value = false
  // Format the license plate when user leaves the input
  if (displayValue.value) {
    const formatted = formatLicensePlate(displayValue.value)
    displayValue.value = formatted
    emit('update:modelValue', formatted)
  }
}

const onKeydown = (event) => {
  // Allow only alphanumeric characters, dashes, and control keys
  const allowedKeys = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']
  const isAlphanumeric = /^[a-zA-Z0-9]$/.test(event.key)
  const isDash = event.key === '-'
  
  if (!allowedKeys.includes(event.key) && !isAlphanumeric && !isDash) {
    event.preventDefault()
  }
}

// Expose focus method
const focus = () => {
  nextTick(() => {
    if (plateInput.value) {
      plateInput.value.focus()
    }
  })
}

defineExpose({ focus })
</script>

<style scoped>
.license-plate-container {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.license-plate {
  display: flex;
  align-items: stretch;
  /* Dutch license plates are yellow! */
  background: linear-gradient(135deg, #FFD700 0%, #FFC700 100%);
  border: 3px solid #1a365d;
  border-radius: 8px;
  /* Removed padding as requested */
  box-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  transition: all 0.2s ease;
  min-height: 52px;
  font-family: 'Overpass Mono', ui-monospace, Menlo, monospace;
  overflow: hidden;
}

.license-plate.focused {
  border-color: #3182ce;
  box-shadow: 
    0 2px 8px rgba(49, 130, 206, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.license-plate.disabled {
  background: linear-gradient(135deg, #FFD700 0%, #FFC700 100%);
  border-color: #1a365d;
}

.eu-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #2d5aa0;
  border-top-left-radius: 5px;
  border-bottom-left-radius: 5px;
  min-width: 32px;
  flex-shrink: 0;
  align-self: stretch;
  gap: 0;
  margin: 0;
  padding: 0;
}

.stars-container {
  width: 20px;
  height: 24px;
  margin: 0;
  padding: 0;
}

.eu-stars {
  width: 100%;
  height: 100%;
}

.country-code {
  font-weight: bold;
  font-size: 10px;
  color: white;
  line-height: 1;
  letter-spacing: 0.5px;
  margin: 0;
  padding: 0;
}

.plate-input-container {
  flex: 1;
  display: flex;
  align-items: center;
}

.plate-input {
  background: transparent;
  border: none;
  outline: none;
  font-size: 22px;
  font-weight: 700;
  font-family: 'Overpass Mono', ui-monospace, Menlo, monospace;
  color: #14283f;
  letter-spacing: 2px;
  text-align: center;
  width: 100%;
  min-width: 0;
  padding: 3px 4px 0;
  text-transform: uppercase;
}

.plate-input::placeholder {
  color: rgba(20, 40, 63, 0.4);
  font-weight: 500;
}

.plate-input:disabled {
  color: #14283f;
  -webkit-text-fill-color: #14283f;
  opacity: 1;
}

.plate-label {
  display: block;
  font-weight: 700;
  font-size: 14px;
  color: #1d395e;
  margin-bottom: 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .license-plate {
    min-height: 46px;
  }
  
  .plate-input {
    font-size: 18px;
    letter-spacing: 0.5px;
  }
  
  .eu-section {
    min-width: 28px;
  }
  
  .stars-container {
    width: 16px;
    height: 20px;
  }
  
  .country-code {
    font-size: 9px;
  }
}
</style>
