<script setup lang="ts">
import { Separator } from '@nono/ui'

const types = ['solid', 'dashed', 'dotted'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const positions = ['left', 'center', 'right'] as const
const colors = ['primary', 'success', 'warning', 'error', 'color-violet-500'] as const
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Separator</h1>

    <section>
      <h2>Default</h2>
      <h3>No props: horizontal, solid, sm, decorative</h3>
      <Separator />
    </section>

    <section>
      <h2>Label</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <h3>label prop</h3>
          <Separator label="Or continue with" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>Default slot</h3>
          <Separator>
            <span>Section <strong>2</strong></span>
          </Separator>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Slot wins over label</h3>
          <Separator label="From the prop">From the slot</Separator>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Long label</h3>
          <Separator label="A much longer label that does not wrap onto a second line" />
        </div>
      </div>
    </section>

    <section>
      <h2>position</h2>
      <div class="flex flex-col gap-6">
        <div v-for="position in positions" :key="position" class="flex flex-col gap-2">
          <h3>{{ position }}</h3>
          <Separator :position="position" label="Label" />
        </div>
      </div>
    </section>

    <section>
      <h2>type</h2>
      <div class="flex flex-col gap-6">
        <div v-for="type in types" :key="type" class="flex flex-col gap-2">
          <h3>{{ type }}</h3>
          <Separator :type="type" />
          <Separator :type="type" size="lg" label="With label, lg" />
        </div>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="flex flex-col gap-6">
        <div v-for="size in sizes" :key="size" class="flex flex-col gap-2">
          <h3>{{ size }}</h3>
          <Separator :size="size" />
        </div>
      </div>
    </section>

    <section>
      <h2>color</h2>
      <div class="flex flex-col gap-6">
        <div v-for="color in colors" :key="color" class="flex flex-col gap-2">
          <h3>{{ color }}</h3>
          <Separator :color="color" size="md" :label="color" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>Not a token (#8b5cf6): ignored, keeps the border color</h3>
          <Separator color="#8b5cf6" size="md" />
        </div>
      </div>
    </section>

    <section>
      <h2>orientation vertical</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <h3>Between inline items</h3>
          <div class="flex h-6 items-center gap-3 text-sm">
            <span>Docs</span>
            <Separator orientation="vertical" />
            <span>Blog</span>
            <Separator orientation="vertical" type="dashed" size="md" />
            <span>Changelog</span>
            <Separator orientation="vertical" color="primary" size="lg" />
            <span>GitHub</span>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>With label, every position</h3>
          <div class="flex h-48 gap-8">
            <Separator
              v-for="position in positions"
              :key="position"
              orientation="vertical"
              :position="position"
              label="Or"
            />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Every size</h3>
          <div class="flex h-24 gap-6">
            <Separator v-for="size in sizes" :key="size" orientation="vertical" :size="size" />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>decorative</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <h3>decorative (default): hidden from assistive tech</h3>
          <Separator label="Decorative" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>decorative false: role separator with aria-orientation</h3>
          <Separator :decorative="false" label="Semantic" />
        </div>
      </div>
    </section>

    <section>
      <h2>Attrs and ui</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <h3>class attr on the root</h3>
          <Separator class="my-4 border-primary" label="Custom class" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>ui.label</h3>
          <Separator
            label="Styled label"
            :ui="{ label: () => ({ class: 'rounded-full bg-muted px-3 font-medium' }) }"
          />
        </div>
      </div>
    </section>
  </main>
</template>
