<script setup lang="ts">
import { Button } from '@/components/ui/button'
import chromeLogo from '../../../public/standalone/chrome-logo.svg'
import { STORE_URL } from '../content'
</script>

<template>
  <Button as="a" size="lg" :href="STORE_URL" target="_blank" rel="noopener noreferrer">
    <img :src="chromeLogo" alt="" width="18" height="18" class="mr-2 h-[18px] w-[18px]" />
    Add to Chrome
  </Button>
</template>
