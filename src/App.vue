<script setup lang="ts">
  import { computed, watch, onMounted, onUnmounted } from 'vue'
  import { Infusion } from '@/components/ui/infusion'
  import { useAutoUnhighlight } from '@/composables/useAutoUnhighlight'
  import { useUpdateChecker } from '@/composables/useUpdateChecker'
  import { isChromeStoreBuild } from '@/distribution'
  import { inspectorState, useInspectorSettings } from '@/settings/useInspectorSettings'
  import { mediaUrls } from '@/settings/mediaStore'
  import { wallpapers, defaultWallpaperUrl } from '@/assets/wallpapers'
  import Navigation from '@/features/Navigation.vue'
  import { Toaster } from '@/components/ui/Toaster'
  import { PhysicalKey } from '@/utils/keyboardLayoutShortcuts'
  import { useRuntime } from '@/runtime'
  import StoreMigrationDialog from '@/features/migration/StoreMigrationDialog.vue'
  import StoreImportDialog from '@/features/migration/StoreImportDialog.vue'

  useAutoUnhighlight()
  if (!isChromeStoreBuild) useUpdateChecker()

  const isExtension = useRuntime().capabilities.mode === 'extension'

  function applyTheme(theme: 'dark' | 'light') {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  watch(() => inspectorState.theme, (theme) => {
    if (theme) applyTheme(theme)
  }, { immediate: true })

  onMounted(() => useInspectorSettings())

  const customize = computed(() => inspectorState.customize)
  const infusionSrc = computed(() => {
    const img = customize.value?.image
    if (!img) return defaultWallpaperUrl
    if (img.sourceType === 'link' && img.url) return img.url
    if (img.sourceType === 'file' && img.savedFileId) {
      if (img.savedFileId.startsWith('wallpaper:')) {
        return wallpapers.find(w => w.id === img.savedFileId)?.url || defaultWallpaperUrl
      }
      return mediaUrls[img.savedFileId] || defaultWallpaperUrl
    }
    return defaultWallpaperUrl
  })

  const infusionType = computed((): 'image' | 'video' => {
    const img = customize.value?.image
    if (!img) return 'image'
    if (img.sourceType === 'link' && img.url) {
      return /\.(mp4|webm|ogv|mov)(\?|$)/i.test(img.url) ? 'video' : 'image'
    }
    if (img.sourceType === 'file' && img.savedFileId && !img.savedFileId.startsWith('wallpaper:')) {
      const wp = img.wallpapers?.find(w => w.id === img.savedFileId)
      if (wp) return wp.mimeType.startsWith('video/') ? 'video' : 'image'
      const file = inspectorState.savedFiles?.find(f => f.id === img.savedFileId)
      return file?.mimeType.startsWith('video/') ? 'video' : 'image'
    }
    return 'image'
  })

  function selectNodeContents(node: Node) {
    const sel = window.getSelection()
    if (!sel) return
    const range = document.createRange()
    range.selectNodeContents(node)
    sel.removeAllRanges()
    sel.addRange(range)
  }

  function handleSelectAll(e: KeyboardEvent) {
    if (!(e.ctrlKey || e.metaKey) || e.code !== PhysicalKey.A) return

    const target = e.target as HTMLElement | null
    if (!target) return

    // input / textarea handle their own Ctrl+A natively (scoped to the field)
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return

    e.preventDefault()

    // contenteditable — select only within this element
    if (target.isContentEditable) {
      selectNodeContents(target)
      return
    }

    // pre / code (readonly JSON viewer) — select only that code block
    const pre = target.closest('pre')
    if (pre) {
      selectNodeContents(pre)
      return
    }

    // Injected iframe / DevTools — select .app-content to avoid blue frame outline
    if (document.documentElement.hasAttribute('data-injected')) {
      const content = document.querySelector('.app-content') || document.getElementById('app')
      if (content) selectNodeContents(content)
      return
    }

    // Everything else — no selection
    window.getSelection()?.removeAllRanges()
  }

  onMounted(() => document.addEventListener('keydown', handleSelectAll, true))
  onUnmounted(() => document.removeEventListener('keydown', handleSelectAll, true))

  /** Suppress the browser menu on the chrome/wallpaper only — not on vanilla-jsoneditor (.jse-main). */
  function onAppRootContextMenu(e: MouseEvent) {
    const el = e.target as HTMLElement | null
    if (!el) return
    if (el.closest('.jse-main')) return
    if (el.closest('[data-radix-popper-content-wrapper]')) return
    if (el.closest('[role="menu"]')) return
    e.preventDefault()
  }
  </script>

  <template>
    <div class="relative h-screen overflow-hidden" @contextmenu="onAppRootContextMenu">
      <Infusion
      :src="infusionSrc"
      :opacity="customize.imageOpacity"
      :opacityDark="customize.imageOpacity"
      :zIndex="100"
      :blur="customize.blur"
      :positionX="customize.positionX"
      :positionY="customize.positionY"
      :scale="customize.scale"
      blendMode="normal"
      :relative="true"
      :type="infusionType"
      />

      <div class="relative z-10 h-full">
        <div class="app-shell h-full">
          <div class="w-full h-full flex flex-col bg-background relative overflow-hidden">
            <div class="relative z-10 flex-1 min-h-0 overflow-hidden">
              <div class="app-content h-full">
                <Navigation />
              </div>
            </div>
          </div>
          <Toaster :toast-options="{ duration: 5000 }" />
          <template v-if="isExtension">
            <StoreImportDialog v-if="isChromeStoreBuild" />
            <StoreMigrationDialog v-else />
          </template>
        </div>
      </div>
    </div>
  </template>