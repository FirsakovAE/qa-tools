/**
 * Settings handoff from the sideloaded zip build to the Chrome Web Store build.
 *
 * Zip builds that already shipped send settings with `chrome.runtime.sendMessage`.
 * The store build keeps them in `chrome.storage.local` until the user confirms the import.
 */

/** Store build, `chrome.storage.local`: settings JSON received from the zip build. */
export const PENDING_IMPORT_KEY = 'store-migration-pending'
/** Store build: settings were imported or declined; later transfers are ignored. */
export const IMPORT_DONE_KEY = 'store-migration-done'
