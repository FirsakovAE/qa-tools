<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/Separator'
import { capabilities } from '../content'
</script>

<template>
  <section class="px-6 py-8 md:px-8" aria-label="Capabilities">
    <Separator />
    <div class="mx-auto flex max-w-[1240px] flex-wrap items-center justify-center gap-2 py-8">
      <Badge v-for="item in capabilities" :key="item" variant="outline" class="px-3 py-1 text-sm font-normal">
        {{ item }}
      </Badge>
    </div>
    <Separator />
  </section>
</template>
