<script setup lang="ts">
import { mdiMinus, mdiPlus } from "@quasar/extras/mdi-v7"
import { computed } from "vue"
import { t } from "@/shared/i18n.ts"
import type { StepRange } from "@/workout/workout.ts"

const props = defineProps<{ label: string; steps: StepRange[] }>()
const model = defineModel<number | null>()

function current(): number {
  return model.value ?? 0
}

function snap(value: number): number {
  const first = props.steps[0]
  const last = props.steps[props.steps.length - 1]
  const min = first?.min ?? 0
  const max = last?.max ?? value
  const clamped = Math.min(Math.max(value, min), max)
  const range = props.steps.find((r) => clamped <= r.max)
  const step = range?.step ?? 1
  return Math.round(clamped / step) * step
}

function stepped(value: number, dir: -1 | 1): number {
  const first = props.steps[0]
  const last = props.steps[props.steps.length - 1]
  const min = first?.min ?? 0
  const max = last?.max ?? value
  const cur = snap(value)
  const range =
    dir === 1
      ? (props.steps.find((r) => cur >= r.min && cur < r.max) ?? last)
      : ([...props.steps].reverse().find((r) => cur > r.min && cur <= r.max) ?? first)
  const step = range?.step ?? 1
  const next = dir === 1 ? Math.floor(cur / step) * step + step : Math.ceil(cur / step) * step - step
  return Math.min(Math.max(next, min), max)
}

const sliderValue = computed({
  get: () => current(),
  set: (v: number) => {
    model.value = snap(v)
  },
})

function step(dir: -1 | 1) {
  model.value = stepped(current(), dir)
}
</script>

<template>
  <div class="q-gutter-xs">
    <div class="text-subtitle1 text-weight-medium">
      {{ props.label }}
    </div>
    <q-slider
      v-model="sliderValue"
      :min="props.steps[0]?.min ?? 0"
      :max="props.steps[props.steps.length - 1]?.max ?? 0"
      :step="1"
      fill-handle
      :aria-label="`${props.label} (${t('slider', 'Regler')})`"
      class="col"
    />
    <div class="row items-center q-gutter-md">
      <q-btn
        type="button"
        outline
        round
        size="lg"
        :icon="mdiMinus"
        :aria-label="t('Decrease', 'Verringern')"
        @click="step(-1)"
      />
      <q-input
        v-model.number="model"
        type="number"
        inputmode="numeric"
        outlined
        :aria-label="props.label"
        input-class="text-h5 text-center text-weight-bold stepper-value"
        class="col stepper-input"
      />
      <q-btn
        type="button"
        outline
        round
        size="lg"
        :icon="mdiPlus"
        :aria-label="t('Increase', 'Erhöhen')"
        @click="step(1)"
      />
    </div>
  </div>
</template>

<style scoped>
.stepper-input :deep(.q-field__control) {
  min-height: 56px;
}

.stepper-input :deep(.q-field__native) {
  padding: 0;
  line-height: 56px;
  text-align: center;
}

.stepper-input :deep(.stepper-value) {
  line-height: 56px;
}
</style>
