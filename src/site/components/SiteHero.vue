<script setup lang="ts">
import { ArrowRight, Box, Check, Database, FileText, Globe, Sparkles } from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useLatestRelease } from '../useLatestRelease'
import DownloadButtons from './DownloadButtons.vue'

const { release } = useLatestRelease()

const tiles = [
  { icon: Box, label: 'Props' },
  { icon: Database, label: 'Pinia' },
  { icon: Globe, label: 'Network' },
  { icon: FileText, label: 'Events' },
  { icon: Sparkles, label: 'AI' },
]

const trust = ['Free', 'Open source · GPLv3', 'Zero config']
</script>

<template>
  <section class="px-6 pt-28 pb-16 md:px-8 md:pt-36 md:pb-24">
    <div class="mx-auto flex w-full max-w-[1240px] flex-col items-center text-center">
      <Button as="a" variant="outline" size="sm" href="#release" class="rounded-full">
        <Sparkles class="mr-2 h-3.5 w-3.5" />
        <Badge v-if="release?.tag_name" variant="secondary" class="mr-2">{{ release.tag_name }}</Badge>
        See what’s new in the latest release
        <ArrowRight class="ml-2 h-3.5 w-3.5" />
      </Button>

      <div class="relative mt-8">
        <span class="site-heading-glow" aria-hidden="true" />
        <h1 class="relative text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Explore and control<br />your Vue app
        </h1>
      </div>

      <p class="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
        Edit props, rewrite Pinia stores and mock API responses right on the live page.
        No proxies. No rebuilds. No source code required.
      </p>

      <div class="mt-9">
        <DownloadButtons />
      </div>

      <ul class="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
        <li v-for="item in trust" :key="item" class="inline-flex items-center gap-1.5">
          <Check class="h-4 w-4" />
          {{ item }}
        </li>
      </ul>

      <div class="mt-12 flex gap-6">
        <div v-for="tile in tiles" :key="tile.label" class="flex flex-col items-center gap-2">
          <span class="inline-flex h-12 w-12 items-center justify-center rounded-md border bg-secondary">
            <component :is="tile.icon" class="h-5 w-5" />
          </span>
          <span class="text-xs font-medium text-muted-foreground">{{ tile.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
