<script setup lang="ts">
import { mdiDelete } from "@quasar/extras/mdi-v7"
import { confirmDialog } from "./confirm.ts"
import { t } from "./i18n.ts"

// round "x" button, confirms before emitting `confirmed`
defineProps<{ label: string }>()
const emit = defineEmits<{ confirmed: [] }>()
</script>

<template>
  <q-btn
    id="btn-deleteAll"
    type="button"
    flat
    round
    color="negative"
    :icon="mdiDelete"
    :aria-label="label"
    @click="confirmDialog(t('Delete all?', 'Alle löschen?'), () => emit('confirmed'))"
  />
</template>
