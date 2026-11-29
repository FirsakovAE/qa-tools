<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useI18n } from '@/i18n'
import { useRuntime } from '@/runtime'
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
import { exportSettings, useInspectorSettings } from '@/settings/useInspectorSettings'
import {
  STORE_INSTALL_URL,
  isStoreExtensionInstalled,
  isStoreMigrationEnabled,
  transferSettingsToStore,
} from './storeMigration'

/** Zip build: offers the Chrome Web Store version, moves the settings there and removes itself. */

type Step = 'install' | 'waiting' | 'transferred' | 'failed'

const SNOOZE_KEY = 'store-migration-snoozed-until'
const SNOOZE_MS = 24 * 60 * 60 * 1000
const POLL_MS = 3000

const { t } = useI18n()
const runtime = useRuntime()
const open = ref(false)
const step = ref<Step>('install')
let pollTimer: number | undefined

const title = computed(() => ({
  install: t('migration.installTitle'),
  waiting: t('migration.installTitle'),
  transferred: t('migration.transferredTitle'),
  failed: t('migration.failedTitle'),
}[step.value]))

const body = computed(() => ({
  install: t('migration.installBody'),
  waiting: t('migration.waitingBody'),
  transferred: t('migration.transferredBody'),
  failed: t('migration.failedBody'),
}[step.value]))

async function transfer() {
  await useInspectorSettings()
  const ok = await transferSettingsToStore(await exportSettings())
  step.value = ok ? 'transferred' : 'failed'
  open.value = true
}

function stopPolling() {
  clearTimeout(pollTimer)
  pollTimer = undefined
}

function pollForStore() {
  pollTimer = window.setTimeout(async () => {
    if (await isStoreExtensionInstalled()) await transfer()
    else if (open.value) pollForStore()
  }, POLL_MS)
}

function install() {
  window.open(STORE_INSTALL_URL, '_blank', 'noopener')
  step.value = 'waiting'
  stopPolling()
  pollForStore()
}

async function downloadSettings() {
  await useInspectorSettings()
  const blob = new Blob([await exportSettings()], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `vue-inspector-settings-${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

async function uninstall() {
  try {
    await chrome.management.uninstallSelf({ showConfirmDialog: true })
  } catch {
    // The user cancelled Chrome's confirmation.
  }
}

watch(open, async (isOpen) => {
  if (isOpen) return
  stopPolling()
  if (step.value === 'install' || step.value === 'waiting') {
    await runtime.storage.set(SNOOZE_KEY, Date.now() + SNOOZE_MS)
  }
})

onMounted(async () => {
  if (!(await isStoreMigrationEnabled())) return
  if (await isStoreExtensionInstalled()) {
    await transfer()
    return
  }
  const snoozedUntil = await runtime.storage.get<number>(SNOOZE_KEY)
  if (snoozedUntil && snoozedUntil > Date.now()) return
  step.value = 'install'
  open.value = true
})

onUnmounted(stopPolling)
</script>

<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent class="gap-6 sm:max-w-md">
      <AlertDialogHeader class="text-left">
        <AlertDialogTitle>{{ title }}</AlertDialogTitle>
        <AlertDialogDescription class="text-left">
          {{ body }}
        </AlertDialogDescription>
      </AlertDialogHeader>

      <AlertDialogFooter class="flex-row flex-wrap justify-end gap-2">
        <AlertDialogCancel class="mt-0">{{ t('migration.later') }}</AlertDialogCancel>
        <Button v-if="step === 'install'" @click="install">
          {{ t('migration.install') }}
        </Button>
        <Button v-else-if="step === 'waiting'" variant="outline" @click="install">
          {{ t('migration.openStoreAgain') }}
        </Button>
        <Button v-if="step === 'failed'" variant="outline" @click="downloadSettings">
          {{ t('migration.exportSettings') }}
        </Button>
        <Button v-if="step === 'transferred' || step === 'failed'" @click="uninstall">
          {{ t('migration.uninstall') }}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
