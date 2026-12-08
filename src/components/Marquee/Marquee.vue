<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { MarqueeItem, MarqueeRoot } from '@/components/Marquee/anatomy'
import { marqueeDefaults, marqueeOrientations } from '@/components/Marquee/constants'
import { marqueeUiExclude } from '@/components/Marquee/exclude'
import type { MarqueeProps, MarqueeSlots } from '@/components/Marquee/types'
import { marqueeItemVariants, marqueeVariants } from '@/components/Marquee/variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<MarqueeProps>(), {
  orientation: marqueeDefaults.orientation,
  reverse: marqueeDefaults.reverse,
  paused: marqueeDefaults.paused,
  pauseOnHover: marqueeDefaults.pauseOnHover,
  repeat: marqueeDefaults.repeat,
  duration: marqueeDefaults.duration,
  gap: marqueeDefaults.gap,
  fade: marqueeDefaults.fade,
})

defineSlots<MarqueeSlots>()
const attrs = useAttrs()

const orientation = computed(() =>
  oneOf(props.orientation, marqueeOrientations, marqueeDefaults.orientation),
)
const repeat = computed(() =>
  Number.isFinite(props.repeat) ? Math.max(2, Math.floor(props.repeat)) : marqueeDefaults.repeat,
)
const duration = computed(() =>
  Number.isFinite(props.duration) && props.duration > 0 ? props.duration : marqueeDefaults.duration,
)

const rootProps = computed(() => ({
  ...useUi({
    base: [
      {
        class: marqueeVariants({ orientation: orientation.value, fade: props.fade }),
        style: {
          '--marquee-duration': `${duration.value}s`,
          '--marquee-gap': props.gap || marqueeDefaults.gap,
        },
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: marqueeUiExclude.root,
  }),
  orientation: orientation.value,
  paused: props.paused,
}))

function itemProps(clone: boolean) {
  return {
    ...useUi({
      base: {
        class: marqueeItemVariants({
          orientation: orientation.value,
          reverse: props.reverse,
          pauseOnHover: props.pauseOnHover,
        }),
      },
      ui: props.ui?.item?.({ clone }),
      exclude: marqueeUiExclude.item,
    }),
    clone,
  }
}
</script>

<template>
  <MarqueeRoot data-ui="marquee-root" v-bind="rootProps">
    <MarqueeItem
      v-for="index in repeat"
      :key="index"
      data-ui="marquee-item"
      v-bind="itemProps(index > 1)"
    >
      <slot />
    </MarqueeItem>
  </MarqueeRoot>
</template>
