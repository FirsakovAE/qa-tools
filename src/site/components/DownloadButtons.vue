<script setup lang="ts">
import BookmarkletButton from './BookmarkletButton.vue'
import ChromeButton from './ChromeButton.vue'
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-3 sm:flex-row">
    <ChromeButton />
    <BookmarkletButton />
  </div>
</template>
