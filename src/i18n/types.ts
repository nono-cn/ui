export interface Messages {
  close: string
  clear: string
  loading: string
  ratingValue: string
  remove: string
  removeFile: string
  showPassword: string
}

export type MessageKey = keyof Messages

export type MessageParams = Record<string, string | number>
