import { inject, provide, type InjectionKey } from 'vue'
import type { AvatarGroupSize } from '@/components/AvatarGroup/types'
import type { AvatarVariant } from '@/components/Avatar/types'

export interface AvatarGroupContext {
  variant: () => AvatarVariant
  color: () => string
  size: () => AvatarGroupSize
}

const avatarGroupKey: InjectionKey<AvatarGroupContext> = Symbol('avatar-group')

export function provideAvatarGroup(context: AvatarGroupContext) {
  provide(avatarGroupKey, context)
}

export function useAvatarGroup() {
  return inject(avatarGroupKey, null)
}
