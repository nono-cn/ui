<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import Children from '@/components/Children/Children'
import {
  bubbleAligns,
  bubbleDefaults,
  bubbleReactionsAligns,
  bubbleReactionsSides,
  bubbleVariantNames,
} from '@/components/Bubble/constants'
import { BubbleContent, BubbleReactions, BubbleRoot } from '@/components/Bubble/anatomy'
import { bubbleUiExclude } from '@/components/Bubble/exclude'
import type { BubbleProps, BubbleSlots } from '@/components/Bubble/types'
import {
  bubbleContentVariants,
  bubbleReactionsVariants,
  bubbleVariants,
} from '@/components/Bubble/variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<BubbleProps>(), {
  variant: bubbleDefaults.variant,
  color: bubbleDefaults.color,
  align: bubbleDefaults.align,
  reactionsSide: bubbleDefaults.reactionsSide,
  reactionsAlign: bubbleDefaults.reactionsAlign,
  as: bubbleDefaults.as,
})

const slots = defineSlots<BubbleSlots>()
const attrs = useAttrs()

const variant = computed(() => oneOf(props.variant, bubbleVariantNames, bubbleDefaults.variant))
const align = computed(() => oneOf(props.align, bubbleAligns, bubbleDefaults.align))
const reactionsSide = computed(() =>
  oneOf(props.reactionsSide, bubbleReactionsSides, bubbleDefaults.reactionsSide),
)
const reactionsAlign = computed(() =>
  oneOf(props.reactionsAlign, bubbleReactionsAligns, bubbleDefaults.reactionsAlign),
)
const hasReactions = computed(() => Boolean(slots.reactions))

const rootProps = computed(() => ({
  ...useUi({
    base: {
      class: bubbleVariants({
        variant: variant.value,
        align: align.value,
        reactions: hasReactions.value ? reactionsSide.value : 'none',
      }),
      style: getColorVariables(props.color, 'bubble', bubbleDefaults.color),
    },
    ui: props.ui?.root?.(),
    exclude: bubbleUiExclude.root,
  }),
  align: align.value,
}))

const contentProps = computed(() =>
  useUi({
    base: [{ class: bubbleContentVariants({ variant: variant.value }) }, attrs],
    ui: props.ui?.content?.(),
    exclude: bubbleUiExclude.content,
  }),
)

const reactionsProps = computed(() => ({
  ...useUi({
    base: {
      class: bubbleReactionsVariants({ side: reactionsSide.value, align: reactionsAlign.value }),
    },
    ui: props.ui?.reactions?.(),
    exclude: bubbleUiExclude.reactions,
  }),
  side: reactionsSide.value,
  align: reactionsAlign.value,
}))
</script>

<template>
  <BubbleRoot data-ui="bubble-root" v-bind="rootProps">
    <BubbleContent data-ui="bubble-content" v-bind="contentProps">
      <template #render="{ props: contentAttrs }">
        <Children :as="as" v-bind="contentAttrs">
          <slot>{{ text }}</slot>
        </Children>
      </template>
    </BubbleContent>
    <BubbleReactions v-if="hasReactions" data-ui="bubble-reactions" v-bind="reactionsProps">
      <slot name="reactions" />
    </BubbleReactions>
  </BubbleRoot>
</template>
