export interface Messages {
  close: string
  clear: string
  cancel: string
  confirm: string
  next: string
  previous: string
  ratingValue: string
  remove: string
  showPassword: string
}

export type MessageKey = keyof Messages

export type MessageParams = Record<string, string | number>
