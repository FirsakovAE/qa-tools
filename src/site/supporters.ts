/**
 * Supporters wall on the landing page, newest first. The wall always ends with a
 * "your name here" tile, so an empty list is fine.
 *
 * - `name` — shown as is; use the nickname the supporter asked for.
 * - `kind` — `monthly` (Boosty subscription) or `once` (one-time donation, e.g. USDT).
 * - `url`  — optional link (GitHub, site, Boosty profile).
 * - `note` — optional short line, e.g. a message or "since Jan 2026".
 *
 * Example:
 *   { name: 'Jane Doe', kind: 'monthly', url: 'https://github.com/janedoe', note: 'since Jan 2026' },
 */
export interface Supporter {
  name: string
  kind: 'monthly' | 'once'
  url?: string
  note?: string
}

export const supporters: Supporter[] = [
  { name: 'Nikolay Bulanov', kind: 'monthly'},
  { name: 'Arkadiy', kind: 'once' }

]
