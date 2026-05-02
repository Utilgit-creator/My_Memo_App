'use client'

import { useState, useEffect, useRef } from 'react'
import { Memo, memoColors, MemoColor } from '@/types/memo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { X, Palette, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

interface MemoEditorProps {
  memo?: Memo | null
  onSave: (memo: Omit<Memo, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => void
  onCancel: () => void
}

const colorOptions: { value: MemoColor; label: string; class: string }[] = [
  { value: 'default', label: '기본', class: 'bg-white border-2' },
  { value: 'coral', label: '코랄', class: 'bg-orange-100' },
  { value: 'peach', label: '피치', class: 'bg-amber-50' },
  { value: 'lemon', label: '레몬', class: 'bg-yellow-50' },
  { value: 'mint', label: '민트', class: 'bg-emerald-50' },
  { value: 'sky', label: '스카이', class: 'bg-sky-50' },
]

export function MemoEditor({ memo, onSave, onCancel }: MemoEditorProps) {
  const [title, setTitle] = useState(memo?.title || '')
  const [content, setContent] = useState(memo?.content || '')
  const [color, setColor] = useState<MemoColor>((memo?.color as MemoColor) || 'default')
  const [isPinned, setIsPinned] = useState(memo?.isPinned || false)
  const titleRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      onCancel()
      return
    }
    onSave({
      id: memo?.id,
      title: title.trim(),
      content: content.trim(),
      color,
      isPinned,
    })
  }

  const colorClass = memoColors[color]

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className={cn('w-full max-w-lg shadow-2xl border-0', colorClass)}>
        <CardContent className="p-4 space-y-3">
          <Input
            ref={titleRef}
            placeholder="제목"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border-0 bg-transparent text-lg font-semibold placeholder:text-muted-foreground/50 focus-visible:ring-0 px-0"
          />
          <Textarea
            placeholder="메모를 작성하세요..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="border-0 bg-transparent resize-none min-h-[200px] placeholder:text-muted-foreground/50 focus-visible:ring-0 px-0 leading-relaxed"
          />
        </CardContent>
        <CardFooter className="p-4 pt-0 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Palette className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2" align="start">
                <div className="flex gap-2">
                  {colorOptions.map((option) => (
                    <button
                      key={option.value}
                      className={cn(
                        'w-8 h-8 rounded-full transition-transform hover:scale-110 flex items-center justify-center',
                        option.class,
                        color === option.value && 'ring-2 ring-primary ring-offset-2'
                      )}
                      onClick={() => setColor(option.value)}
                      title={option.label}
                    >
                      {color === option.value && (
                        <Check className="h-4 w-4 text-muted-foreground" />
                      )}
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={onCancel}>
              취소
            </Button>
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
              저장
            </Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
