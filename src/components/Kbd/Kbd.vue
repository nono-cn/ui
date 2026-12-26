<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useShortcutHint } from '@/composables/useShortcut'
import { useUi } from '@/composables/useUi'
import { KbdRoot } from '@/components/Kbd/anatomy'
import { kbdDefaults, kbdSizes, kbdVariantNames } from '@/components/Kbd/constants'
import { kbdUiExclude } from '@/components/Kbd/exclude'
import type { KbdProps, KbdSlots } from '@/components/Kbd/types'
import { kbdVariants } from '@/components/Kbd/variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<KbdProps>(), {
  variant: kbdDefaults.variant,
  color: kbdDefaults.color,
  size: kbdDefaults.size,
})

defineSlots<KbdSlots>()
const attrs = useAttrs()
const { text } = useShortcutHint(() => props.shortcut)

const rootProps = computed(() =>
  useUi({
    base: [
      {
        class: kbdVariants({
          size: oneOf(props.size, kbdSizes, kbdDefaults.size),
          variant: oneOf(props.variant, kbdVariantNames, kbdDefaults.variant),
        }),
        style: getColorVariables(props.color, 'kbd', kbdDefaults.color),
        translate: 'no',
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: kbdUiExclude.root,
  }),
)
</script>

<template>
  <KbdRoot data-ui="kbd-root" v-bind="rootProps">
    <slot :text="text">{{ text }}</slot>
  </KbdRoot>
</template>
