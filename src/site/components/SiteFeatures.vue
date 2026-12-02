<script setup lang="ts">
import { Box, Database, EyeOff, FileCode2, FileText, Globe, MousePointerClick, ServerOff, Sparkles } from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import SectionHeading from './SectionHeading.vue'

const mocks = [
  { status: '200', method: 'GET', path: '/api/products', mocked: true },
  { status: '500', method: 'POST', path: '/api/checkout', mocked: true },
  { status: '200', method: 'GET', path: '/api/user', mocked: false },
]

const journal = [
  { kind: 'emit', text: 'ProductCard → add-to-cart' },
  { kind: 'store', text: 'cart.items.length 2 → 3' },
  { kind: 'route', text: '/catalog → /cart' },
  { kind: 'error', text: 'TypeError in CheckoutForm' },
]

const aiPrompts = [
  'Why did the last request fail?',
  'Why is this button disabled?',
  'What changed in the cart store?',
]

const anywhere = [
  { icon: EyeOff, title: 'No source code', text: 'Inspect any running Vue app — staging, test stands or production.' },
  { icon: ServerOff, title: 'No local build', text: 'No dev server, no project checkout, no environment to prepare.' },
  { icon: FileCode2, title: 'No debug code', text: 'Reproduce edge cases without touching or redeploying the app.' },
]
</script>

<template>
  <section id="features" class="px-6 py-16 md:px-8 md:py-24">
    <div class="mx-auto w-full max-w-[1240px]">
      <SectionHeading
        eyebrow="Features"
        subtitle="One panel on top of the page gives you the runtime of the app — and the power to change it."
      >
        Everything you need to debug Vue
      </SectionHeading>

      <div class="grid gap-5 lg:grid-cols-6">
        <Card class="lg:col-span-2">
          <CardContent class="flex h-full flex-col p-6 md:p-8">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-secondary">
              <Box class="h-5 w-5" />
            </span>
            <h3 class="mt-5 text-2xl font-semibold tracking-tight">Change props in real time</h3>
            <p class="mt-3 leading-relaxed text-muted-foreground">
              Find any component on the page, see what it received and what it declares — then edit the value and watch the UI react instantly.
            </p>
            <div class="mt-6 flex-1 rounded-md bg-secondary p-4 font-mono text-xs leading-6">
              <div class="mb-2 text-muted-foreground">&lt;ProductCard&gt;</div>
              <div class="flex items-center justify-between gap-3">
                <span>price</span>
                <span class="text-muted-foreground line-through">109.95</span>
              </div>
              <div class="flex items-center justify-between gap-3">
                <span class="text-muted-foreground">edited</span>
                <Badge>0.99</Badge>
              </div>
              <div class="flex items-center justify-between gap-3">
                <span>inStock</span>
                <span>true</span>
              </div>
              <div class="flex items-center justify-between gap-3">
                <span>rating</span>
                <span>4.6</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card class="lg:col-span-2">
          <CardContent class="flex h-full flex-col p-6">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-secondary">
              <MousePointerClick class="h-5 w-5" />
            </span>
            <h3 class="mt-5 text-xl font-semibold tracking-tight">Inspect mode</h3>
            <p class="mt-3 text-sm leading-relaxed text-muted-foreground">Point at any element on the page and jump straight to its component and data.</p>
            <div class="relative mt-6 flex flex-1 items-center justify-center rounded-md border border-dashed p-6">
              <Badge class="absolute -top-3 left-4">&lt;ProductCard&gt;</Badge>
              <div class="w-full space-y-2">
                <div class="h-2.5 w-2/3 rounded-full bg-muted" />
                <div class="h-2.5 w-1/2 rounded-full bg-muted" />
                <div class="h-7 w-24 rounded-md bg-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card class="lg:col-span-2">
          <CardContent class="flex h-full flex-col p-6 md:p-8">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-secondary">
              <Database class="h-5 w-5" />
            </span>
            <h3 class="mt-5 text-2xl font-semibold tracking-tight">Control Pinia state</h3>
            <p class="mt-3 leading-relaxed text-muted-foreground">Edit stores live and put the app into any state in seconds.</p>
            <pre class="mt-6 flex-1 overflow-hidden rounded-md bg-secondary p-4 font-mono text-xs leading-6 text-secondary-foreground"><span class="text-muted-foreground">// cart store</span>
{
  items: […3],
  total: 0,
  promo: "QA-100"
}</pre>
          </CardContent>
        </Card>

        <Card class="lg:col-span-2">
          <CardContent class="flex flex-col p-6">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-secondary">
              <Globe class="h-5 w-5" />
            </span>
            <h3 class="mt-5 text-xl font-semibold tracking-tight">Mock API responses</h3>
            <p class="mt-3 text-sm leading-relaxed text-muted-foreground">Intercept and rewrite responses in the browser. No proxy, no certificates.</p>
            <div class="mt-6 space-y-2">
              <div
                v-for="row in mocks"
                :key="row.path"
                class="flex items-center gap-3 rounded-md bg-secondary px-3 py-2 font-mono text-xs"
              >
                <span class="w-8">{{ row.status }}</span>
                <span class="w-9 text-muted-foreground">{{ row.method }}</span>
                <span class="flex-1 truncate">{{ row.path }}</span>
                <Badge v-if="row.mocked" variant="outline">mock</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card class="lg:col-span-2">
          <CardContent class="flex flex-col p-6">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-secondary">
              <FileText class="h-5 w-5" />
            </span>
            <h3 class="mt-5 text-xl font-semibold tracking-tight">One session journal</h3>
            <p class="mt-3 text-sm leading-relaxed text-muted-foreground">Requests, props, emits, store changes, navigation and errors — exported as an HTML report for your bug ticket.</p>
            <ul class="mt-6 space-y-2 border-l pl-4 text-sm">
              <li v-for="entry in journal" :key="entry.text">
                <span class="mr-2 font-mono text-xs uppercase text-muted-foreground">{{ entry.kind }}</span>{{ entry.text }}
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card class="lg:col-span-2">
          <CardContent class="flex h-full flex-col p-6">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-secondary">
              <Sparkles class="h-5 w-5" />
            </span>
            <h3 class="mt-5 text-xl font-semibold tracking-tight">Ask the AI assistant</h3>
            <p class="mt-3 text-sm leading-relaxed text-muted-foreground">
              Describe the problem. The assistant reads the captured logs, props and Pinia state and explains the cause. Ask AI on any row attaches that item to the question.
            </p>
            <ul class="mt-6 space-y-2">
              <li
                v-for="prompt in aiPrompts"
                :key="prompt"
                class="rounded-md bg-secondary px-3 py-2 text-sm text-secondary-foreground"
              >
                {{ prompt }}
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card class="lg:col-span-6">
          <CardContent class="grid items-center gap-8 p-6 md:p-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <p class="text-sm font-medium text-muted-foreground">Beyond DevTools</p>
              <h3 class="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Works where Vue Devtools can’t</h3>
            </div>
            <div class="grid gap-5 sm:grid-cols-3">
              <div v-for="item in anywhere" :key="item.title">
                <component :is="item.icon" class="h-5 w-5 text-muted-foreground" />
                <div class="mt-3 font-semibold">{{ item.title }}</div>
                <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">{{ item.text }}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>
