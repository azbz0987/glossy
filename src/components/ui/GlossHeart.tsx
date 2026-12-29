import { cn } from '@/lib/cn'

export type HeartTone = 'chrome' | 'coral' | 'silver' | 'pink'

type GlossHeartProps = { tone: HeartTone; className?: string }

/** 광택 하트 아이콘 (장식용). 원본이 224px이라 112px 이하로만 사용 */
export function GlossHeart({ tone, className }: GlossHeartProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/icons/heart-${tone}.webp`}
      alt=""
      width={224}
      height={224}
      loading="lazy"
      decoding="async"
      className={cn('shrink-0', className)}
    />
  )
}
