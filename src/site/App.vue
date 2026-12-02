<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import SiteHero from './components/SiteHero.vue'
import SiteMarquee from './components/SiteMarquee.vue'
import SiteFeatures from './components/SiteFeatures.vue'
import SiteInstall from './components/SiteInstall.vue'
import SiteRelease from './components/SiteRelease.vue'
import SiteSupport from './components/SiteSupport.vue'
import SiteCta from './components/SiteCta.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <div class="relative min-h-screen bg-background text-foreground">
    <div class="site-edge-glow site-edge-glow-left" aria-hidden="true" />
    <div class="site-edge-glow site-edge-glow-right" aria-hidden="true" />
    <SiteHeader />
    <main class="relative z-10">
      <SiteHero />
      <SiteMarquee />
      <SiteFeatures />
      <SiteInstall />
      <SiteRelease />
      <SiteSupport />
      <SiteCta />
    </main>
    <SiteFooter />
  </div>
</template>
