<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import {
  Attachment,
  attachmentSizes,
  attachmentStatuses,
  attachmentVariantNames,
  Button,
  Progress,
  type AttachmentStatus,
} from '@nono/ui'
import landscapeImage from '@docs/assets/landscape.svg'
import { dark } from '@docs/components/useDocsTheme'

const files = ref(['report.pdf', 'data.csv', 'photos.zip', 'notes.txt'])
const closed = ref(0)

function remove(name: string) {
  files.value = files.value.filter((file) => file !== name)
}

const uploadStatus = ref<AttachmentStatus>('error')
const percent = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

function retry() {
  clearInterval(timer)
  uploadStatus.value = 'uploading'
  percent.value = 0
  timer = setInterval(() => {
    percent.value += 10
    if (percent.value < 100) return
    clearInterval(timer)
    uploadStatus.value = Math.random() < 0.5 ? 'error' : 'idle'
  }, 300)
}

onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <main class="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <header class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Playground</h1>
      <Button variant="outline" size="sm" :label="dark ? 'Light' : 'Dark'" @click="dark = !dark" />
    </header>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Closable</h2>
      <div class="flex flex-wrap gap-2">
        <Attachment
          v-for="file in files"
          :key="file"
          :label="file"
          description="1.8 MB"
          closable
          @close="remove(file)"
        />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Variants and sizes</h2>
      <div v-for="variant in attachmentVariantNames" :key="variant" class="flex flex-wrap gap-2">
        <Attachment
          v-for="size in attachmentSizes"
          :key="size"
          :variant="variant"
          :size="size"
          :label="`${variant}-${size}.pdf`"
          description="PDF · 1.8 MB"
          closable
          @close="closed++"
        />
      </div>
      <p class="text-sm text-muted-foreground">Closed {{ closed }} times</p>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Statuses</h2>
      <div class="flex max-w-sm flex-col gap-2">
        <Attachment
          v-for="status in attachmentStatuses"
          :key="status"
          class="w-full"
          :status="status"
          label="quarterly-report-with-a-very-long-file-name.pdf"
          :description="status === 'error' ? 'Upload failed, try again' : 'PDF · 1.8 MB'"
          closable
        >
          <template v-if="status === 'uploading'" #content>
            <Progress :value="45" size="xs" class="mt-1" aria-label="Uploading" />
          </template>
        </Attachment>
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Thumbnail variant</h2>
      <div class="flex items-end gap-3 p-2">
        <Attachment
          v-for="size in attachmentSizes"
          :key="size"
          variant="thumbnail"
          :size="size"
          label="landscape.svg"
          :image="landscapeImage"
          closable
        />
        <Attachment variant="thumbnail" label="report.pdf" closable />
        <Attachment
          variant="thumbnail"
          status="uploading"
          label="landscape.svg"
          :image="landscapeImage"
        />
        <Attachment variant="thumbnail" status="error" label="report.pdf" closable />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Vertical cards</h2>
      <div class="flex items-start gap-2 overflow-x-auto">
        <Attachment
          v-for="size in attachmentSizes"
          :key="size"
          orientation="vertical"
          :size="size"
          label="landscape.svg"
          description="SVG · 1.3 KB"
          :image="landscapeImage"
          closable
        />
        <Attachment orientation="vertical" label="report.pdf" description="PDF" closable />
        <Attachment
          orientation="vertical"
          status="uploading"
          label="landscape.svg"
          :image="landscapeImage"
        />
        <Attachment
          orientation="vertical"
          status="error"
          label="landscape.svg"
          description="Too large"
          :image="landscapeImage"
          closable
        />
      </div>
      <div class="flex flex-wrap gap-2">
        <Attachment label="landscape.svg" description="SVG · 1.3 KB" :image="landscapeImage" />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Slots and ui</h2>
      <div class="flex flex-wrap gap-2">
        <Attachment label="report.pdf" closable>
          <template #actions>
            <Button size="xs" variant="outline" color="neutral" label="Download" />
          </template>
          <template #close="{ close }">
            <Button size="xs" variant="soft" color="error" label="Delete" @click="close" />
          </template>
        </Attachment>
        <Attachment label="design.fig">
          <template #media>
            <span class="text-xs font-bold text-primary">FIG</span>
          </template>
          <template #description>Edited by <strong>Ada</strong></template>
        </Attachment>
        <Attachment
          label="styled.pdf"
          radius="full"
          :ui="{
            root: () => ({ class: 'border-primary' }),
            media: () => ({ class: 'bg-primary/10 text-primary' }),
            label: () => ({ class: 'text-primary' }),
          }"
        />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Status slot</h2>
      <p class="text-sm text-muted-foreground">
        Percent while uploading and a retry button on error; it fails half of the time.
      </p>
      <div class="flex flex-wrap items-start gap-3 p-2">
        <Attachment
          v-for="variant in attachmentVariantNames"
          :key="variant"
          :variant="variant"
          orientation="vertical"
          size="lg"
          label="landscape.svg"
          :description="uploadStatus === 'error' ? 'Upload failed' : 'SVG · 1.3 KB'"
          :image="landscapeImage"
          :status="uploadStatus"
        >
          <template #status="{ status }">
            <span
              v-if="status === 'uploading'"
              class="rounded-full bg-background/80 px-2 py-0.5 text-xs font-semibold tabular-nums"
            >
              {{ percent }}%
            </span>
            <Button
              v-else
              size="xs"
              radius="full"
              color="error"
              icon="refresh"
              aria-label="Retry upload"
              @click="retry"
            />
          </template>
        </Attachment>
        <Attachment
          label="report.pdf"
          :description="uploadStatus === 'error' ? 'Upload failed' : 'PDF · 1.8 MB'"
          :status="uploadStatus"
        >
          <template #status="{ status }">
            <span v-if="status === 'uploading'" class="text-[10px] font-semibold tabular-nums">
              {{ percent }}
            </span>
            <Button
              v-else
              size="xs"
              variant="plain"
              color="error"
              icon="refresh"
              aria-label="Retry upload"
              @click="retry"
            />
          </template>
        </Attachment>
      </div>
    </section>
  </main>
</template>
