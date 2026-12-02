import { ref } from 'vue'
import { fetchLatestRelease, type Release } from '@/services/releaseService'

const release = ref<Release | null>(null)
const error = ref<string | null>(null)
const loading = ref(true)

let pending: Promise<void> | null = null

export function useLatestRelease() {
  if (!pending) {
    pending = fetchLatestRelease().then(result => {
      release.value = result.release
      error.value = result.release ? null : (result.error ?? 'Release feed unavailable')
      loading.value = false
    })
  }

  return { release, error, loading }
}
