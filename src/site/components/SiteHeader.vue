<script setup lang="ts">
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { icon32, navLinks, STORE_URL } from '../content'

const open = ref(false)

function close() {
  open.value = false
}
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b bg-background">
    <div class="mx-auto flex h-14 w-full max-w-[1240px] items-center justify-between px-6 md:px-8">
      <a href="./" class="flex items-center gap-2 text-base font-semibold">
        <img :src="icon32" alt="" width="24" height="24" />
        Vue Inspector
      </a>

      <nav class="hidden items-center gap-1 md:flex">
        <Button v-for="link in navLinks" :key="link.href" as="a" variant="ghost" size="sm" :href="link.href">
          {{ link.label }}
        </Button>
      </nav>

      <div class="flex items-center gap-2">
        <Button as="a" size="sm" class="hidden sm:inline-flex" :href="STORE_URL" target="_blank" rel="noopener noreferrer">
          Add to Chrome
        </Button>
        <Button
          class="md:hidden"
          variant="ghost"
          size="icon"
          :aria-expanded="open"
          aria-label="Menu"
          @click="open = !open"
        >
          <X v-if="open" class="h-5 w-5" />
          <Menu v-else class="h-5 w-5" />
        </Button>
      </div>
    </div>

    <nav v-if="open" class="border-t bg-background px-6 py-2 md:hidden">
      <a
        v-for="link in navLinks"
        :key="link.href"
        :href="link.href"
        class="block border-b py-3 text-base text-muted-foreground last:border-b-0 hover:text-foreground"
        @click="close"
      >
        {{ link.label }}
      </a>
    </nav>
  </header>
</template>
