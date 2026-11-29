<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from '@/i18n'
import { useRuntime } from '@/runtime'
import { toast } from '@/components/ui/Toaster'
import { Button } from '@/components/ui/button'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { importSettings, useInspectorSettings } from '@/settings/useInspectorSettings'
import { IMPORT_DONE_KEY, PENDING_IMPORT_KEY } from './storeMigration'

/** Chrome Web Store build: asks before importing the settings sent by the zip build. */

const { t } = useI18n()
const runtime = useRuntime()
const open = ref(false)
const pending = ref<string | null>(null)

async function refresh() {
  const [payload, done] = await Promise.all([
    runtime.storage.get<string>(PENDING_IMPORT_KEY),
    runtime.storage.get<boolean>(IMPORT_DONE_KEY),
  ])
  pending.value = !done && payload ? payload : null
  open.value = pending.value !== null
}

async function finish(importIt: boolean) {
  const payload = pending.value
  if (importIt && payload) {
    try {
      await useInspectorSettings()
      await importSettings(payload)
      toast.success(t('migration.imported'))
    } catch (error) {
      console.error('[migration/StoreImportDialog] importSettings failed:', error)
      toast.error(t('alert.importFail'))
      return
    }
  }
  await runtime.storage.set(IMPORT_DONE_KEY, true)
  await runtime.storage.remove(PENDING_IMPORT_KEY)
  open.value = false
}

function onStorageChanged(changes: Record<string, chrome.storage.StorageChange>, area: string) {
  if (area === 'local' && PENDING_IMPORT_KEY in changes) refresh()
}

onMounted(() => {
  refresh()
  chrome.storage.onChanged.addListener(onStorageChanged)
})

onUnmounted(() => chrome.storage.onChanged.removeListener(onStorageChanged))
</script>

<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent class="gap-6 sm:max-w-md">
      <AlertDialogHeader class="text-left">
        <AlertDialogTitle>{{ t('migration.importTitle') }}</AlertDialogTitle>
        <AlertDialogDescription class="text-left">
          {{ t('migration.importBody') }}
        </AlertDialogDescription>
      </AlertDialogHeader>

      <AlertDialogFooter class="flex-row flex-wrap justify-end gap-2">
        <AlertDialogCancel class="mt-0" @click="finish(false)">{{ t('migration.skip') }}</AlertDialogCancel>
        <Button @click="finish(true)">{{ t('migration.import') }}</Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
