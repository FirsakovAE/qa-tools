<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpRight, Check, Copy, Heart, Plus } from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/Dialog'
import usdtQr from '@/assets/usdt.jpg'
import { BOOSTY_URL, USDT_ADDRESS } from '../content'
import { supporters } from '../supporters'
import SectionHeading from './SectionHeading.vue'

const open = ref(false)
const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | null = null

function markCopied() {
  copied.value = true
  if (copiedTimer) clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => {
    copied.value = false
    copiedTimer = null
  }, 2000)
}

async function copyAddress() {
  try {
    await navigator.clipboard.writeText(USDT_ADDRESS)
    markCopied()
  } catch (error) {
    console.error('[site] copy USDT address failed:', error)
  }
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]!.toUpperCase())
    .join('')
}
</script>

<template>
  <section id="support" class="px-6 py-16 md:px-8 md:py-24">
    <div class="mx-auto w-full max-w-[1240px]">
      <SectionHeading
        eyebrow="Support the project"
        subtitle="Vue Inspector is free and open source. Your support funds new features, experiments and the time to build them."
      >
        Help Vue Inspector grow
      </SectionHeading>

      <div class="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
        <Card class="h-full">
            <CardContent class="flex h-full flex-col p-6">
              <div class="flex items-center justify-between">
                <span class="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-secondary">
                  <Heart class="h-5 w-5" />
                </span>
                <ArrowUpRight class="h-5 w-5 text-muted-foreground" />
              </div>
              <h3 class="mt-5 text-xl font-semibold tracking-tight">Monthly support</h3>
              <p class="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                Subscribe on Boosty and keep development going month after month.
              </p>
              <Button as="a" class="mt-6 self-start" :href="BOOSTY_URL" target="_blank" rel="noopener noreferrer">
                Support on Boosty
              </Button>
            </CardContent>
          </Card>

        <div class="cursor-pointer text-left" role="button" tabindex="0" @click="open = true" @keydown.enter="open = true">
          <Card class="h-full w-full">
            <CardContent class="flex h-full flex-col p-6">
              <div class="flex items-center justify-between">
                <span class="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-secondary">
                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.7538 10.5176c0 .6251-2.2379 1.1483-5.2381 1.2812l.0028.0007c-.0848.0064-.5233.0325-1.5012.0325-.7778 0-1.33-.0233-1.5237-.0325-3.0059-.1322-5.2495-.6555-5.2495-1.2819s2.2436-1.149 5.2495-1.2834v2.0442c.1965.0142.7594.0474 1.5372.0474.9334 0 1.4008-.0389 1.4849-.0466V9.2356c2.9994.1337 5.2381.657 5.2381 1.282zm5.19.5466L12.1248 22.389a.1803.1803 0 0 1-.2496 0L.0562 11.0635a.1781.1781 0 0 1-.0382-.2079l4.3762-9.1921a.1767.1767 0 0 1 .1626-.1026h14.8878a.1768.1768 0 0 1 .1612.1032l4.3762 9.1922a.1782.1782 0 0 1-.0382.2079zm-4.478-.4038c0-.8068-2.5515-1.4799-5.9473-1.6369V7.195h4.186V4.4055H6.3076V7.195h4.1852v1.8286c-3.4018.1562-5.9601.83-5.9601 1.6376 0 .8075 2.5583 1.4806 5.9601 1.6376v5.8618h3.025v-5.8639c3.394-.1563 5.948-.8295 5.948-1.6363z" />
                  </svg>
                </span>
                <Badge variant="outline">TRC-20</Badge>
              </div>
              <h3 class="mt-5 text-xl font-semibold tracking-tight">One-time donation</h3>
              <p class="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                Send USDT on Tron directly to the author — any amount helps.
              </p>
              <Button variant="outline" class="mt-6 self-start">Donate with USDT</Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <div class="mx-auto mt-16 max-w-5xl">
        <div class="mb-8 text-center">
          <p class="text-sm font-medium text-muted-foreground">Wall of supporters</p>
          <h3 class="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
            Thank you to everyone who backs the project
          </h3>
        </div>

        <ul class="flex flex-wrap justify-center gap-3">
          <li v-for="person in supporters" :key="person.name">
            <component
              :is="person.url ? 'a' : 'div'"
              :href="person.url"
              :target="person.url ? '_blank' : undefined"
              :rel="person.url ? 'noopener noreferrer' : undefined"
              class="flex items-center gap-3 rounded-lg border bg-card px-4 py-2.5"
            >
              <span class="inline-flex h-9 w-9 items-center justify-center rounded-md bg-secondary text-sm font-semibold">
                {{ initials(person.name) }}
              </span>
              <span>
                <span class="block text-sm font-semibold">{{ person.name }}</span>
                <span class="block text-xs text-muted-foreground">
                  {{ person.kind === 'monthly' ? 'Monthly supporter' : 'Donor' }}<template v-if="person.note"> · {{ person.note }}</template>
                </span>
              </span>
            </component>
          </li>
          <li>
            <a
              :href="BOOSTY_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3 rounded-lg border border-dashed px-4 py-2.5 text-muted-foreground hover:text-foreground"
            >
              <span class="inline-flex h-9 w-9 items-center justify-center rounded-md bg-secondary"><Plus class="h-4 w-4" /></span>
              <span>
                <span class="block text-sm font-semibold">Your name here</span>
                <span class="block text-xs">Become a supporter</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <Dialog v-model:open="open">
      <DialogContent class="max-w-sm text-center">
        <DialogHeader class="text-center sm:text-center">
          <DialogTitle>Donate with USDT</DialogTitle>
          <DialogDescription>
            A one-time transfer directly to the author. USDT on Tron (TRC-20).
          </DialogDescription>
        </DialogHeader>
        <img
          :src="usdtQr"
          alt="USDT TRC-20 QR code"
          width="220"
          height="220"
          class="mx-auto w-full max-w-[220px] rounded-md bg-white p-2"
        />
        <p class="select-all break-all rounded-md bg-secondary px-3 py-2 text-center font-mono text-xs leading-relaxed">
          {{ USDT_ADDRESS }}
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <Button variant="outline" type="button" @click="open = false">Close</Button>
          <Button variant="outline" type="button" @click="copyAddress">
            <component :is="copied ? Check : Copy" class="mr-2 h-4 w-4" />
            {{ copied ? 'Copied' : 'Copy address' }}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  </section>
</template>
