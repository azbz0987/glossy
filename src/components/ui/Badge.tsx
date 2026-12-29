import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** 사진 위 작은 라벨: 이슈 번호·컬렉션 태그 전용 */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'pearl inline-flex min-h-8 items-center rounded-full px-3.5 font-heading text-sm',
        className,
      )}
    >
      {children}
    </span>
  )
}
