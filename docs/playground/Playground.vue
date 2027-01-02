<script setup lang="ts">
import { Icon, Status, statusSizes, themeColors } from '@nono/ui'
import { ref } from 'vue'

const online = ref(true)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Status</h1>

    <section>
      <h2>color</h2>
      <div class="flex items-center gap-3">
        <Status v-for="color in themeColors" :key="color" :color="color" />
      </div>
    </section>

    <section>
      <h2>size: alone, with an icon, with an icon in the slot and with a text in it</h2>
      <div class="flex items-center gap-3">
        <Status v-for="size in statusSizes" :key="size" :size="size" color="success" />
      </div>
      <div class="flex items-center gap-3">
        <Status v-for="size in statusSizes" :key="size" :size="size" color="success" icon="check" />
      </div>
      <div class="flex items-center gap-3">
        <Status v-for="size in statusSizes" :key="size" :size="size" color="success">
          <Icon name="check" stroke="4" />
        </Status>
      </div>
      <div class="flex items-center gap-3">
        <Status v-for="size in statusSizes" :key="size" :size="size" color="error">
          <span class="text-[0.5rem] leading-none">3</span>
        </Status>
      </div>
    </section>

    <section>
      <h2>pulse: alone, with an icon and with a slot</h2>
      <div class="flex items-center gap-6">
        <Status pulse color="success" size="xl" />
        <Status pulse color="success" size="xl" icon="check" />
        <Status pulse color="error" size="xl">
          <span class="text-[0.5rem] leading-none">3</span>
        </Status>
      </div>
    </section>

    <section>
      <h2>In a line of text: alone, with an icon and with a slot</h2>
      <p>Server <Status color="success" /> online</p>
      <p>Server <Status color="success" size="xl" icon="check" /> online</p>
      <p>
        Server
        <Status color="error" size="xl"><span class="text-[0.5rem] leading-none">3</span></Status>
        errors
      </p>
    </section>

    <section>
      <h2>A name makes it an image, without one it is hidden from screen readers</h2>
      <label class="flex items-center gap-2">
        <input v-model="online" type="checkbox" />
        Online
      </label>
      <Status
        :color="online ? 'success' : 'neutral'"
        :pulse="online"
        :aria-label="online ? 'Online' : undefined"
      />
    </section>

    <section>
      <h2>ui and attrs: ui reaches each node, attrs reach the root</h2>
      <div class="flex items-center gap-6">
        <Status size="xl" icon="check" :ui="{ root: () => ({ class: 'rounded-sm' }) }" />
        <Status
          pulse
          size="xl"
          color="success"
          :ui="{ ping: () => ({ class: 'bg-(--warning)' }) }"
        />
        <Status size="xl" icon="check" :ui="{ icon: () => ({ class: 'rotate-45' }) }" />
        <Status color="info" title="A title" class="size-6 shadow-md" />
      </div>
    </section>
  </main>
</template>
