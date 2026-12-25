<script setup lang="ts">
import {
  Separator,
  Status,
  separatorPositions,
  separatorSizes,
  separatorTypes,
  statusSizes,
  themeColors,
} from '@nono/ui'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Status</h1>

    <section>
      <h2>color</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="color in themeColors" :key="color" class="flex flex-col gap-2">
          <h3>{{ color }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Status :color="color" size="xl" />
            <Status :color="color" size="xl" icon="check" />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>size</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div v-for="size in statusSizes" :key="size" class="flex flex-col gap-2">
          <h3>{{ size }}</h3>
          <div class="flex flex-wrap items-center gap-2">
            <Status :size="size" color="success" />
            <Status :size="size" color="success" icon="check" />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>pulse, icon and slot</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>pulse</h3>
          <p class="flex items-center gap-2 text-sm">
            <Status color="success" pulse aria-label="Online" /> Online
          </p>
        </div>
        <div class="flex flex-col gap-2">
          <h3>pulse + icon</h3>
          <Status color="success" size="xl" pulse icon="check" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>default slot</h3>
          <Status color="error" size="xl">
            <span class="text-[10px] leading-none font-medium">3</span>
          </Status>
        </div>
        <div class="flex flex-col gap-2">
          <h3>named and unnamed</h3>
          <p class="flex items-center gap-2 text-sm">
            <Status color="success" aria-label="Online" /> Ada Lovelace
          </p>
          <p class="flex items-center gap-2 text-sm"><Status color="neutral" /> Grace Hopper</p>
        </div>
        <div class="flex flex-col gap-2">
          <h3>does not shrink</h3>
          <div class="flex w-32 items-center gap-3 border border-dashed p-2">
            <Status color="success" size="xl" />
            <span class="min-w-0 truncate text-sm">Ada Lovelace, team lead of the design</span>
          </div>
        </div>
      </div>
    </section>

    <h1 class="text-2xl font-semibold">Separator</h1>

    <section>
      <h2>color</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="color in themeColors" :key="color" class="flex w-48 flex-col gap-2">
          <h3>{{ color }}</h3>
          <Separator :color="color" label="or" />
        </div>
        <div class="flex w-48 flex-col gap-2">
          <h3>no color</h3>
          <Separator label="or" />
        </div>
      </div>
    </section>

    <section>
      <h2>type and size</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <h3>type</h3>
          <div v-for="type in separatorTypes" :key="type" class="flex w-48 flex-col gap-2">
            <Separator :type="type" size="lg" :label="type" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>size</h3>
          <div v-for="size in separatorSizes" :key="size" class="flex w-48 flex-col gap-2">
            <Separator :size="size" :label="size" />
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2>position</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div
          v-for="position in separatorPositions"
          :key="position"
          class="flex w-48 flex-col gap-2"
        >
          <h3>{{ position }}</h3>
          <Separator :position="position" label="or" />
        </div>
      </div>
    </section>

    <section>
      <h2>orientation</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>horizontal, in a column</h3>
          <div class="flex w-48 flex-col items-center gap-2 border border-dashed p-2 text-sm">
            <span>Sign in</span>
            <Separator label="or" />
            <span>Sign up</span>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>vertical, in a row</h3>
          <div class="flex items-center gap-3 border border-dashed p-2 text-sm">
            <div class="size-12 bg-muted" />
            <Separator orientation="vertical" />
            <span>Ada Lovelace</span>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>vertical with label</h3>
          <div class="h-24 border border-dashed p-2">
            <Separator orientation="vertical" position="center" label="or later" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>not decorative</h3>
          <Separator :decorative="false" label="or" aria-label="Separator" />
        </div>
      </div>
    </section>
  </main>
</template>
