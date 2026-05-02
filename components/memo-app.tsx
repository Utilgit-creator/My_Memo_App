'use client'

import { useState, useMemo } from 'react'
import { Memo } from '@/types/memo'
import { MemoHeader } from './memo-header'
import { MemoGrid } from './memo-grid'
import { MemoEditor } from './memo-editor'

// 샘플 데이터
const initialMemos: Memo[] = [
  {
    id: '1',
    title: '오늘의 할 일',
    content: '• 프로젝트 기획서 작성\n• 팀 미팅 준비\n• 이메일 확인 및 답변',
    color: 'lemon',
    createdAt: new Date('2024-03-15T09:00:00'),
    updatedAt: new Date('2024-03-15T09:00:00'),
    isPinned: true,
  },
  {
    id: '2',
    title: '아이디어 메모',
    content: '새로운 앱 기능 아이디어:\n- 음성 메모 기능 추가\n- 태그 기반 정리\n- 다크 모드 지원\n- 클라우드 동기화',
    color: 'mint',
    createdAt: new Date('2024-03-14T14:30:00'),
    updatedAt: new Date('2024-03-14T14:30:00'),
    isPinned: false,
  },
  {
    id: '3',
    title: '회의 노트',
    content: '금주 회의 안건:\n1. Q2 목표 설정\n2. 신규 프로젝트 논의\n3. 팀 빌딩 활동 계획',
    color: 'sky',
    createdAt: new Date('2024-03-13T11:00:00'),
    updatedAt: new Date('2024-03-13T11:00:00'),
    isPinned: true,
  },
  {
    id: '4',
    title: '독서 목록',
    content: '읽을 책:\n• 클린 코드\n• 리팩터링\n• 디자인 패턴',
    color: 'coral',
    createdAt: new Date('2024-03-12T16:00:00'),
    updatedAt: new Date('2024-03-12T16:00:00'),
    isPinned: false,
  },
  {
    id: '5',
    title: '주말 계획',
    content: '토요일: 카페에서 독서\n일요일: 가족과 브런치',
    color: 'peach',
    createdAt: new Date('2024-03-11T20:00:00'),
    updatedAt: new Date('2024-03-11T20:00:00'),
    isPinned: false,
  },
  {
    id: '6',
    title: '',
    content: '새 프로젝트 시작 전 체크리스트 확인하기',
    color: 'default',
    createdAt: new Date('2024-03-10T08:00:00'),
    updatedAt: new Date('2024-03-10T08:00:00'),
    isPinned: false,
  },
]

export function MemoApp() {
  const [memos, setMemos] = useState<Memo[]>(initialMemos)
  const [searchQuery, setSearchQuery] = useState('')
  const [editingMemo, setEditingMemo] = useState<Memo | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const filteredMemos = useMemo(() => {
    if (!searchQuery.trim()) return memos

    const query = searchQuery.toLowerCase()
    return memos.filter(
      (memo) =>
        memo.title.toLowerCase().includes(query) ||
        memo.content.toLowerCase().includes(query)
    )
  }, [memos, searchQuery])

  const sortedMemos = useMemo(() => {
    return [...filteredMemos].sort((a, b) => {
      // 고정된 메모가 먼저 오도록
      if (a.isPinned !== b.isPinned) {
        return a.isPinned ? -1 : 1
      }
      // 업데이트 날짜 기준 내림차순
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    })
  }, [filteredMemos])

  const handleNewMemo = () => {
    setIsCreating(true)
    setEditingMemo(null)
  }

  const handleEdit = (memo: Memo) => {
    setEditingMemo(memo)
    setIsCreating(false)
  }

  const handleDelete = (id: string) => {
    setMemos((prev) => prev.filter((m) => m.id !== id))
  }

  const handleTogglePin = (id: string) => {
    setMemos((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isPinned: !m.isPinned } : m))
    )
  }

  const handleSave = (memoData: Omit<Memo, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => {
    const now = new Date()

    if (memoData.id) {
      // 수정
      setMemos((prev) =>
        prev.map((m) =>
          m.id === memoData.id
            ? { ...m, ...memoData, updatedAt: now }
            : m
        )
      )
    } else {
      // 새로 생성
      const newMemo: Memo = {
        id: Date.now().toString(),
        title: memoData.title,
        content: memoData.content,
        color: memoData.color,
        isPinned: memoData.isPinned,
        createdAt: now,
        updatedAt: now,
      }
      setMemos((prev) => [newMemo, ...prev])
    }

    setEditingMemo(null)
    setIsCreating(false)
  }

  const handleCancel = () => {
    setEditingMemo(null)
    setIsCreating(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <MemoHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNewMemo={handleNewMemo}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MemoGrid
          memos={sortedMemos}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onTogglePin={handleTogglePin}
        />
      </main>

      {(isCreating || editingMemo) && (
        <MemoEditor
          memo={editingMemo}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  )
}
