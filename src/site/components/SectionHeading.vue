<script setup lang="ts">
defineProps<{
  eyebrow: string
  subtitle?: string
}>()
</script>

<template>
  <div class="mx-auto mb-12 max-w-3xl text-center">
    <p class="text-sm font-medium text-muted-foreground">{{ eyebrow }}</p>
    <div class="relative mt-3">
      <span class="site-heading-glow" aria-hidden="true" />
      <h2 class="relative text-3xl font-bold tracking-tight sm:text-4xl"><slot /></h2>
    </div>
    <p v-if="subtitle" class="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
      {{ subtitle }}
    </p>
  </div>
</template>
