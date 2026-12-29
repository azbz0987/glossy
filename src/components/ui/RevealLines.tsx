import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type RevealLinesProps = { lines: ReactNode[]; lineClassName?: Array<string | undefined> }

/** 대형 타이틀을 줄 단위로 감싸 순차 등장시킴. 아래 여백은 g·y 꼬리 잘림 방지. 부모(또는 조상)에 data-reveal="lines" 필요 */
export function RevealLines({ lines, lineClassName }: RevealLinesProps) {
  return lines.map((line, i) => (
    <span key={i} className={cn('-mb-[0.2em] block overflow-clip pb-[0.2em]', lineClassName?.[i])}>
      <span data-line className="block">
        {line}{' '}
      </span>
    </span>
  ))
}
