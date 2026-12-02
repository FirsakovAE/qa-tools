<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import { icon48 } from '../content'
import DownloadButtons from './DownloadButtons.vue'
</script>

<template>
  <section class="px-6 pb-16 md:px-8 md:pb-24">
    <Card class="mx-auto w-full max-w-[1240px]">
      <CardContent class="px-6 py-16 text-center md:py-20">
        <img :src="icon48" alt="" width="48" height="48" class="mx-auto" />
        <div class="relative mx-auto mt-6 max-w-3xl">
          <span class="site-heading-glow" aria-hidden="true" />
          <h2 class="relative text-3xl font-bold tracking-tight sm:text-4xl">
            Stop guessing. Start inspecting.
          </h2>
        </div>
        <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Get full control over any Vue app in your browser — in less than a minute.
        </p>
        <div class="mt-8">
          <DownloadButtons />
        </div>
      </CardContent>
    </Card>
  </section>
</template>
