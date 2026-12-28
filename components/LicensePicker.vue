<template>
  <fieldset class="licence-picker" :disabled="disabled">
    <legend class="field-label">{{ label }}</legend>
    <div class="licence-options">
      <label
        v-for="option in sortedOptions"
        :key="option.type"
        class="licence-card"
        :class="{ selected: modelValue === option.type }"
      >
        <input
          class="sr-only"
          type="radio"
          name="rijbewijs"
          :value="option.type"
          :checked="modelValue === option.type"
          :disabled="disabled"
          @change="emit('update:modelValue', option.type)"
        />
        <span class="licence-flag" aria-hidden="true">NL</span>
        <svg v-if="modelValue === option.type" class="licence-tick" viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="10" fill="#1D395E" />
          <path d="M5.5,10.5 L8.8,13.6 L14.6,7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="licence-code">
          {{ code(option.type) }}<small v-if="note(option.type)">{{ note(option.type) }}</small>
        </span>
        <span class="licence-limit">tot {{ formatKg(option.maxCombinationWeight) }}</span>
      </label>
    </div>
  </fieldset>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: 'Rijbewijs' },
  disabled: { type: Boolean, default: false },
  // [{ type: 'B', maxCombinationWeight: 3500 }, ...]
  options: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:modelValue'])

const sortedOptions = computed(() =>
  [...props.options].sort((a, b) => a.maxCombinationWeight - b.maxCombinationWeight)
)

// "B+ (code 96)" -> code "B+", note "code 96"
const code = (type) => type.replace(/\s*\(.*\)$/, '')
const note = (type) => (type.match(/\((.*)\)$/) || [])[1] || ''
const formatKg = (kg) => `${kg.toLocaleString('nl-NL')} kg`
</script>

<style scoped>
.licence-picker {
  min-width: 0;
}

.field-label {
  display: block;
  padding: 0;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 700;
  color: #1d395e;
}

.licence-options {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

/* A small Dutch driving licence: pink card, blue EU corner. */
.licence-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 98px;
  padding: 34px 12px 10px;
  border-radius: 10px;
  border: 2px solid #f0bcd0;
  background: #fdecf3;
  color: #14283f;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.licence-card:hover {
  border-color: #b4476f;
}

.licence-card.selected {
  border-color: #1d395e;
  background: #f6c3d7;
  box-shadow: 0 6px 14px -8px rgba(29, 57, 94, 0.6);
}

.licence-card:has(:focus-visible) {
  outline: 3px solid #1f5fa9;
  outline-offset: 3px;
}

.licence-picker:disabled .licence-card {
  cursor: default;
}

.licence-picker:disabled .licence-card:not(.selected) {
  opacity: 0.5;
}

.licence-picker:disabled .licence-card:hover:not(.selected) {
  border-color: #f0bcd0;
}

.licence-flag {
  position: absolute;
  top: 8px;
  left: 10px;
  padding: 2px 4px 1px;
  border-radius: 3px;
  background: #2d5aa0;
  color: #fff;
  font-size: 9px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.04em;
}

.licence-tick {
  position: absolute;
  top: 7px;
  right: 8px;
  width: 18px;
  height: 18px;
}

.licence-code {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 26px;
  font-weight: 800;
  line-height: 1;
}

.licence-code small {
  font-size: 11px;
  font-weight: 700;
  color: #b4476f;
  white-space: nowrap;
}

.licence-limit {
  margin-top: 5px;
  font-size: 12.5px;
  font-weight: 600;
  color: rgba(20, 40, 63, 0.75);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

@media (max-width: 420px) {
  .licence-options {
    gap: 7px;
  }

  .licence-card {
    padding: 8px 8px 8px;
  }

  .licence-code {
    font-size: 22px;
    flex-direction: column;
    gap: 2px;
  }

  .licence-code small {
    order: -1;
    font-size: 10px;
  }

  .licence-flag {
    left: 8px;
  }

  .licence-limit {
    font-size: 11.5px;
  }
}
</style>
