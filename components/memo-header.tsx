'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Search, StickyNote } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'

interface MemoHeaderProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  onNewMemo: () => void
}

export function MemoHeader({ searchQuery, onSearchChange, onNewMemo }: MemoHeaderProps) {
  const { data: session, status } = useSession()

  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-primary-foreground shrink-0">
              <StickyNote className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-foreground hidden sm:block">
              메모장
            </h1>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="메모 검색..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 bg-secondary/50 border-0 focus-visible:ring-1 focus-visible:ring-primary"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {status === 'authenticated' && session?.user && (
              <span className="text-xs sm:text-sm text-muted-foreground max-w-[120px] sm:max-w-[200px] truncate hidden md:inline">
                {session.user.name || session.user.email}
              </span>
            )}
            {status === 'authenticated' && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="inline-flex"
                onClick={() =>
                  void signOut({ callbackUrl: '/login', redirect: true })
                }
              >
                로그아웃
              </Button>
            )}

            <Button onClick={onNewMemo} className="gap-2 bg-primary hover:bg-primary/90 shadow-md">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">새 메모</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
