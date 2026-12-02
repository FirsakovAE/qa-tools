<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Bookmark } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { createBookmarkletHref } from '../bookmarklet'

const bookmarkletHref = ref('#')

function onClick(event: MouseEvent) {
  event.preventDefault()
  window.alert('Drag this button to your bookmarks bar, then click it on any page with a Vue application.')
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
    @click="onClick"
  >
    <Bookmark class="mr-2 h-4 w-4" />
    Bookmarklet
  </Button>
</template>
