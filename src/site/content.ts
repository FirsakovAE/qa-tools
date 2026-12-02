/** Files copied to the site root with the extension build, not bundled into the landing. */
export const icon16 = './icons/icon16.png'
export const icon32 = './icons/icon32.png'
export const icon48 = './icons/icon48.png'

export const STORE_URL = 'https://chromewebstore.google.com/detail/gedidpmdbpfhefljmlhhpohnjjanlcbn'
export const BOOSTY_URL = 'https://boosty.to/adambarmy'
export const USDT_ADDRESS = 'TPStwFujav3ZZATYb43iwHrrpMCZaoud84'
export const DOCS_HREF = './docs/index.html'
export const RELEASE_HISTORY_HREF = './docs/releases/history.html'

export const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#install', label: 'Install' },
  { href: '#release', label: 'What’s new' },
  { href: '#support', label: 'Support' },
  { href: DOCS_HREF, label: 'Docs' },
] as const

export const heroSlides = [
  { src: './Props_Hero.jpg', alt: 'Props tab', label: 'Props' },
  { src: './Store_Hero.jpg', alt: 'Pinia store tab', label: 'Pinia' },
  { src: './Network_Hero.jpg', alt: 'Network tab', label: 'Network' },
] as const

export const capabilities = [
  'Live props editing',
  'Pinia state control',
  'API response mocks',
  'Emits & events journal',
  'Inspect mode',
  'HTML session report',
  'Works on production',
  'No source code needed',
] as const
