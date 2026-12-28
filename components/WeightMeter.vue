<template>
  <!-- One measure against one limit: the weighbridge readout. -->
  <div class="meter">
    <div class="meter-figures">
      <p class="meter-total">
        <span class="meter-number">{{ formatKg(total) }}</span>
        <span class="meter-caption">auto en aanhangwagen samen</span>
      </p>
      <p class="meter-limit">
        <span class="meter-number small">{{ formatKg(limit) }}</span>
        <span class="meter-caption">maximum rijbewijs {{ licence }}</span>
      </p>
    </div>
    <div
      class="meter-track"
      role="meter"
      aria-valuemin="0"
      :aria-valuemax="limit"
      :aria-valuenow="total"
      :aria-valuetext="`${formatKg(total)} van maximaal ${formatKg(limit)}`"
    >
      <div class="meter-fill" :class="over ? 'over' : 'ok'" :style="{ width: `${fillPct}%` }"></div>
      <div v-if="over" class="meter-excess" :style="{ left: `${limitPct}%`, width: `${fillPct - limitPct}%` }"></div>
      <div class="meter-tick" :style="{ left: `${limitPct}%` }"></div>
    </div>
    <p class="meter-note">
      <template v-if="over">{{ formatKg(total - limit) }} te zwaar</template>
      <template v-else>{{ formatKg(limit - total) }} ruimte over</template>
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  total: { type: Number, required: true },
  limit: { type: Number, required: true },
  licence: { type: String, default: '' },
})

const over = computed(() => props.total > props.limit)
// Leave headroom so the limit tick never sits on the edge of the track.
const scaleMax = computed(() => Math.max(props.total, props.limit) * (over.value ? 1 : 1.12))
const fillPct = computed(() => Math.min(100, (props.total / scaleMax.value) * 100))
const limitPct = computed(() => (props.limit / scaleMax.value) * 100)
const formatKg = (kg) => `${kg.toLocaleString('nl-NL')} kg`
</script>

<style scoped>
.meter-figures {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
}

.meter-total,
.meter-limit {
  display: flex;
  flex-direction: column;
  margin: 0;
}

.meter-limit {
  text-align: right;
}

.meter-number {
  font-size: 30px;
  font-weight: 800;
  line-height: 1.05;
  color: #14283f;
  font-variant-numeric: tabular-nums;
}

.meter-number.small {
  font-size: 18px;
  font-weight: 700;
}

.meter-caption {
  margin-top: 2px;
  font-size: 13px;
  color: #5b6f8a;
}

.meter-track {
  position: relative;
  height: 12px;
  margin-top: 12px;
  border-radius: 6px;
  background: #e3eaf2;
}

.meter-fill {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: 6px;
  transition: width 0.5s ease;
}

.meter-fill.ok {
  background: #37a761;
}

.meter-fill.over {
  background: #8fa3ba;
}

.meter-excess {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 0 6px 6px 0;
  background: #d23b30;
}

.meter-tick {
  position: absolute;
  top: -5px;
  bottom: -5px;
  width: 3px;
  margin-left: -1.5px;
  border-radius: 2px;
  background: #14283f;
  box-shadow: 0 0 0 2px #fff;
}

.meter-note {
  margin: 10px 0 0;
  font-size: 14px;
  font-weight: 700;
  color: #14283f;
}
</style>
