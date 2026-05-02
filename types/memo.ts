export interface Memo {
  id: string
  title: string
  content: string
  color: string
  createdAt: Date
  updatedAt: Date
  isPinned: boolean
}

export type MemoColor = 
  | 'default'
  | 'coral'
  | 'peach'
  | 'lemon'
  | 'mint'
  | 'sky'

export const memoColors: Record<MemoColor, string> = {
  default: 'bg-white',
  coral: 'bg-orange-100',
  peach: 'bg-amber-50',
  lemon: 'bg-yellow-50',
  mint: 'bg-emerald-50',
  sky: 'bg-sky-50',
}
