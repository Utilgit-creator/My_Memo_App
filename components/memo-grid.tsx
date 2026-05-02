'use client'

import { Memo } from '@/types/memo'
import { MemoCard } from './memo-card'

interface MemoGridProps {
  memos: Memo[]
  onEdit: (memo: Memo) => void
  onDelete: (id: string) => void
  onTogglePin: (id: string) => void
}

export function MemoGrid({ memos, onEdit, onDelete, onTogglePin }: MemoGridProps) {
  const pinnedMemos = memos.filter((m) => m.isPinned)
  const otherMemos = memos.filter((m) => !m.isPinned)

  return (
    <div className="space-y-8">
      {pinnedMemos.length > 0 && (
        <section>
          <h2 className="text-sm font-medium text-muted-foreground mb-4 px-1">
            고정됨
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {pinnedMemos.map((memo) => (
              <MemoCard
                key={memo.id}
                memo={memo}
                onEdit={onEdit}
                onDelete={onDelete}
                onTogglePin={onTogglePin}
              />
            ))}
          </div>
        </section>
      )}

      {otherMemos.length > 0 && (
        <section>
          {pinnedMemos.length > 0 && (
            <h2 className="text-sm font-medium text-muted-foreground mb-4 px-1">
              기타
            </h2>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {otherMemos.map((memo) => (
              <MemoCard
                key={memo.id}
                memo={memo}
                onEdit={onEdit}
                onDelete={onDelete}
                onTogglePin={onTogglePin}
              />
            ))}
          </div>
        </section>
      )}

      {memos.length === 0 && (
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-4">
            <svg
              className="w-8 h-8 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">
            메모가 없습니다
          </h3>
          <p className="text-muted-foreground">
            새 메모를 추가해 보세요!
          </p>
        </div>
      )}
    </div>
  )
}
