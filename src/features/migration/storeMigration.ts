/**
 * Move from the sideloaded zip build to the Chrome Web Store build.
 *
 * The zip build asks the store build whether it is installed and sends it the exported settings
 * (`chrome.runtime.sendMessage` to another extension). The store build keeps them in
 * `chrome.storage.local` until the user confirms the import. The flag that turns the prompt on is
 * `store-migration.json` at the site root (see `store-migration.json` in the repo).
 */
import { SITE_ROOT } from '@/services/releaseService'

/** Settings go only to this extension, so the ID is not part of the remote config. */
export const STORE_EXTENSION_ID = 'gedidpmdbpfhefljmlhhpohnjjanlcbn'

/** Cloudflare Pages `_redirects` sends it to the store listing. */
export const STORE_INSTALL_URL = `${SITE_ROOT}/install`

const MIGRATION_CONFIG_URL = `${SITE_ROOT}/store-migration.json`

export const STORE_PING = 'vue-inspector:store-ping'
export const STORE_TRANSFER = 'vue-inspector:store-transfer'

/** Store build, `chrome.storage.local`: settings JSON received from the zip build. */
export const PENDING_IMPORT_KEY = 'store-migration-pending'
/** Store build: settings were imported or declined; later transfers are ignored. */
export const IMPORT_DONE_KEY = 'store-migration-done'

interface StoreResponse {
  ok?: boolean
}

export async function isStoreMigrationEnabled(): Promise<boolean> {
  try {
    const response = await fetch(MIGRATION_CONFIG_URL, { cache: 'no-store' })
    if (!response.ok) return false
    const config = await response.json()
    return config?.enabled === true
  } catch {
    return false
  }
}

async function sendToStore(message: Record<string, unknown>): Promise<StoreResponse | null> {
  try {
    return (await chrome.runtime.sendMessage(STORE_EXTENSION_ID, message)) ?? null
  } catch {
    // "Could not establish connection" — the store build is not installed or is disabled.
    return null
  }
}

export async function isStoreExtensionInstalled(): Promise<boolean> {
  return (await sendToStore({ type: STORE_PING }))?.ok === true
}

export async function transferSettingsToStore(settingsJson: string): Promise<boolean> {
  return (await sendToStore({ type: STORE_TRANSFER, payload: settingsJson }))?.ok === true
}
