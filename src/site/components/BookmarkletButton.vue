<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Bookmark } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { createBookmarkletHref } from '../bookmarklet'

const BOOKMARK_NAME = 'Vue inspector'

const bookmarkletHref = ref('#')
const siteIcon = new Image()
siteIcon.src = '/icons/icon32.png'
let dragPreview: HTMLCanvasElement | null = null

function onClick(event: MouseEvent) {
  event.preventDefault()
  window.alert('Drag this button to your bookmarks bar, then click it on any page with a Vue application.')
}

function onDragStart(event: DragEvent) {
  if (!event.dataTransfer || !siteIcon.complete || !siteIcon.naturalWidth) return
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.font = '600 13px Segoe UI, sans-serif'
  const textWidth = Math.ceil(ctx.measureText(BOOKMARK_NAME).width)
  canvas.width = textWidth + 42
  canvas.height = 28
  ctx.font = '600 13px Segoe UI, sans-serif'
  ctx.fillStyle = '#171717'
  ctx.beginPath()
  ctx.roundRect(0, 0, canvas.width, canvas.height, 6)
  ctx.fill()
  ctx.drawImage(siteIcon, 8, 6, 16, 16)
  ctx.fillStyle = '#ffffff'
  ctx.fillText(BOOKMARK_NAME, 30, 18)
  dragPreview = canvas
  event.dataTransfer.setDragImage(canvas, 16, 14)
}

onMounted(() => {
  bookmarkletHref.value = createBookmarkletHref()
})
</script>

<template>
  <Button
    as="a"
    variant="outline"
    size="lg"
    class="cursor-grab active:cursor-grabbing"
    :href="bookmarkletHref"
    title="Drag me to your bookmarks bar"
    aria-label="Bookmarklet"
    @click="onClick"
    @dragstart="onDragStart"
  >
    <Bookmark class="mr-2 h-4 w-4" aria-hidden="true" />
    <span class="text-[0px] after:text-sm after:font-medium after:leading-none after:text-inherit after:content-['Bookmarklet']">{{ BOOKMARK_NAME }}</span>
  </Button>
</template>
