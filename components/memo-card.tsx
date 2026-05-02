'use client'

import { Memo, memoColors, MemoColor } from '@/types/memo'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Pin, Trash2, Edit3 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MemoCardProps {
  memo: Memo
  onEdit: (memo: Memo) => void
  onDelete: (id: string) => void
  onTogglePin: (id: string) => void
}

export function MemoCard({ memo, onEdit, onDelete, onTogglePin }: MemoCardProps) {
  const colorClass = memoColors[memo.color as MemoColor] || memoColors.default

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Card 
      className={cn(
        'group relative transition-all duration-200 hover:shadow-lg hover:-translate-y-1 border-0 shadow-sm',
        colorClass
      )}
    >
      <CardHeader className="pb-2 pt-4 px-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-foreground line-clamp-1 flex-1 text-base">
            {memo.title || '제목 없음'}
          </h3>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              'h-7 w-7 shrink-0',
              memo.isPinned ? 'text-primary' : 'text-muted-foreground opacity-0 group-hover:opacity-100'
            )}
            onClick={() => onTogglePin(memo.id)}
          >
            <Pin className={cn('h-4 w-4', memo.isPinned && 'fill-current')} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        <p className="text-sm text-muted-foreground line-clamp-4 whitespace-pre-wrap mb-3 leading-relaxed">
          {memo.content || '내용이 없습니다'}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground/70">
            {formatDate(memo.updatedAt)}
          </span>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-foreground"
              onClick={() => onEdit(memo)}
            >
              <Edit3 className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-destructive"
              onClick={() => onDelete(memo.id)}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
