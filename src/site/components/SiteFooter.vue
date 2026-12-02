<script setup lang="ts">
import { icon16, navLinks } from '../content'
</script>

<template>
  <footer class="relative z-10 border-t px-6 py-8 text-sm text-muted-foreground md:px-8">
    <div class="mx-auto flex w-full max-w-[1240px] flex-col items-center justify-between gap-6 md:flex-row">
      <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <span class="inline-flex items-center gap-2 font-semibold text-foreground">
          <img :src="icon16" alt="" width="16" height="16" />
          Vue Inspector
        </span>
        <span>© 2026 FirsakovAE</span>
        <span>
          Licensed under
          <a
            class="underline underline-offset-2 hover:text-foreground"
            href="https://www.gnu.org/licenses/gpl-3.0.html"
            target="_blank"
            rel="noopener noreferrer"
          >GNU GPLv3</a>
        </span>
      </div>
      <nav class="flex flex-wrap justify-center gap-x-5 gap-y-2">
        <a v-for="link in navLinks" :key="link.href" :href="link.href" class="hover:text-foreground">{{ link.label }}</a>
      </nav>
    </div>
  </footer>
</template>
