export interface Messages {
  close: string
  clear: string
  cancel: string
  confirm: string
  pagination: string
  firstPage: string
  previousPage: string
  nextPage: string
  lastPage: string
  ratingValue: string
  remove: string
  removeFile: string
  showPassword: string
}

export type MessageKey = keyof Messages

export type MessageParams = Record<string, string | number>
