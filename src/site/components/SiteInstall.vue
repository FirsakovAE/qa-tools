<script setup lang="ts">
import { Info } from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import chromeLogo from '../../../public/standalone/chrome-logo.svg'
import BookmarkletButton from './BookmarkletButton.vue'
import ChromeButton from './ChromeButton.vue'
import SectionHeading from './SectionHeading.vue'

const chromeSteps = [
  'Open Vue Inspector in the Chrome Web Store',
  'Click “Add to Chrome” and confirm',
  'Open a page with a Vue app and launch the extension',
]

const bookmarkletSteps = [
  'Drag the button below to your bookmarks bar',
  'Open a page with a Vue app',
  'Click the bookmark — the panel appears at the bottom',
]
</script>

<template>
  <section id="install" class="px-6 py-16 md:px-8 md:py-24">
    <div class="mx-auto w-full max-w-[1240px]">
      <SectionHeading eyebrow="Install" subtitle="Pick the way that fits your machine. Both take less than a minute.">
        Up and running in 30 seconds
      </SectionHeading>

      <div class="mx-auto grid max-w-5xl gap-5 lg:grid-cols-2">
        <Card class="flex flex-col">
          <CardHeader class="flex-row items-center justify-between space-y-0">
            <CardTitle class="flex items-center gap-3 text-xl">
              Chrome extension
            </CardTitle>
            <Badge>Recommended</Badge>
          </CardHeader>
          <CardContent class="flex flex-1 flex-col">
            <p class="leading-relaxed text-muted-foreground">Full feature set, auto-updates from the Chrome Web Store.</p>
            <ol class="mt-6 flex-1 space-y-4">
              <li v-for="(step, stepIndex) in chromeSteps" :key="step" class="flex items-start gap-4">
                <Badge variant="secondary" class="h-6 w-6 justify-center rounded-full p-0">{{ stepIndex + 1 }}</Badge>
                <span class="pt-0.5 text-sm text-muted-foreground">{{ step }}</span>
              </li>
            </ol>
            <div class="mt-8"><ChromeButton /></div>
          </CardContent>
        </Card>

        <Card class="flex flex-col">
          <CardHeader class="flex-row items-center justify-between space-y-0">
            <CardTitle class="text-xl">Bookmarklet</CardTitle>
            <Badge variant="outline">Without install</Badge>
          </CardHeader>
          <CardContent class="flex flex-1 flex-col">
            <p class="leading-relaxed text-muted-foreground">For corporate devices where extensions can’t be installed.</p>
            <ol class="mt-6 flex-1 space-y-4">
              <li v-for="(step, stepIndex) in bookmarkletSteps" :key="step" class="flex items-start gap-4">
                <Badge variant="secondary" class="h-6 w-6 justify-center rounded-full p-0">{{ stepIndex + 1 }}</Badge>
                <span class="pt-0.5 text-sm text-muted-foreground">{{ step }}</span>
              </li>
            </ol>
            <p class="mt-6 flex gap-2.5 rounded-md border bg-secondary p-3 text-sm leading-relaxed text-muted-foreground">
              <Info class="mt-0.5 h-4 w-4 shrink-0" />
              Some features may be limited compared to the extension.
            </p>
            <div class="mt-6"><BookmarkletButton /></div>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>
