import { cva } from 'class-variance-authority'
import { marqueeDefaults } from '@/components/Marquee/constants'
import type { MarqueeOrientation } from '@/components/Marquee/types'

export const marqueeVariants = cva(
  'group/marquee flex gap-(--marquee-gap) overflow-hidden motion-reduce:overflow-auto',
  {
    variants: {
      orientation: {
        horizontal: 'w-full flex-row items-center',
        vertical: 'flex-col',
      } satisfies Record<MarqueeOrientation, string>,
      fade: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      {
        orientation: 'horizontal',
        fade: true,
        class:
          '[mask-image:linear-gradient(to_right,transparent,#000_var(--marquee-fade),#000_calc(100%_-_var(--marquee-fade)),transparent)] [--marquee-fade:min(10%,4rem)]',
      },
      {
        orientation: 'vertical',
        fade: true,
        class:
          '[mask-image:linear-gradient(to_bottom,transparent,#000_var(--marquee-fade),#000_calc(100%_-_var(--marquee-fade)),transparent)] [--marquee-fade:min(10%,4rem)]',
      },
    ],
    defaultVariants: {
      orientation: marqueeDefaults.orientation,
      fade: marqueeDefaults.fade,
    },
  },
)

export const marqueeItemVariants = cva(
  'flex shrink-0 justify-around gap-(--marquee-gap) backface-hidden motion-safe:animate-marquee group-has-[:focus-visible]/marquee:[animation-play-state:paused] group-data-paused/marquee:[animation-play-state:paused] motion-reduce:data-clone:hidden',
  {
    variants: {
      orientation: {
        horizontal:
          'min-w-max flex-row items-center [--marquee-translate-x:calc(-100%_-_var(--marquee-gap))] rtl:[--marquee-translate-x:calc(100%_+_var(--marquee-gap))]',
        vertical: 'min-h-max flex-col [--marquee-translate-y:calc(-100%_-_var(--marquee-gap))]',
      } satisfies Record<MarqueeOrientation, string>,
      reverse: {
        true: '[--marquee-direction:reverse]',
        false: '',
      },
      pauseOnHover: {
        true: 'group-hover/marquee:[animation-play-state:paused]',
        false: '',
      },
    },
    defaultVariants: {
      orientation: marqueeDefaults.orientation,
      reverse: marqueeDefaults.reverse,
      pauseOnHover: marqueeDefaults.pauseOnHover,
    },
  },
)
