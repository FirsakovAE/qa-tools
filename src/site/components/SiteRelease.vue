<script setup lang="ts">
import { computed } from 'vue'
import { marked } from 'marked'
import { ArrowUpRight, CalendarDays, Rocket } from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/Skeleton'
import '@/assets/markdown.css'
import { RELEASE_HISTORY_HREF } from '../content'
import { useLatestRelease } from '../useLatestRelease'
import SectionHeading from './SectionHeading.vue'

const { release, error, loading } = useLatestRelease()

const dateLabel = computed(() => {
  const published = release.value?.published_at
  if (!published) return ''
  const date = new Date(published)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
})

const bodyHtml = computed(() => {
  const body = release.value?.body?.trim() || 'No release notes available.'
  try {
    const html = marked.parse(body, { async: false })
    return typeof html === 'string' ? html : ''
  } catch (parseError) {
    console.error('[site] release notes parse failed:', parseError)
    return body.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  }
})
</script>

<template>
  <section id="release" class="px-6 py-16 md:px-8 md:py-24">
    <div class="mx-auto w-full max-w-[1240px]">
      <SectionHeading eyebrow="Latest release" subtitle="Vue Inspector ships often. Here is what landed in the newest version.">
        What’s new
      </SectionHeading>

      <Card class="mx-auto max-w-4xl">
        <CardContent class="p-6 sm:p-8">
          <div v-if="loading" class="space-y-3 py-6">
            <Skeleton class="h-7 w-32" />
            <Skeleton class="h-4 w-full" />
            <Skeleton class="h-4 w-4/5" />
          </div>

          <p v-else-if="error" class="py-8 text-center text-sm text-destructive">
            Failed to load release info. Please try again later.
          </p>

          <template v-else>
            <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-4">
                <span class="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-secondary">
                  <Rocket class="h-5 w-5" />
                </span>
                <div>
                  <div class="flex items-center gap-3">
                    <span class="text-2xl font-bold">{{ release?.tag_name }}</span>
                    <Badge variant="secondary">Latest</Badge>
                  </div>
                  <div v-if="dateLabel" class="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <CalendarDays class="h-3.5 w-3.5" />
                    {{ dateLabel }}
                  </div>
                </div>
              </div>
              <Button as="a" variant="ghost" size="sm" :href="RELEASE_HISTORY_HREF">
                All releases
                <ArrowUpRight class="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div class="markdown-body text-sm leading-relaxed text-muted-foreground" v-html="bodyHtml" />
          </template>
        </CardContent>
      </Card>
    </div>
  </section>
</template>
