import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'

/** GLOSSY 워드마크 */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="GLOSSY 홈"
      className={cn('inline-flex font-display text-[1.625rem] font-medium leading-none tracking-[0.04em] md:text-[1.875rem]', className)}
    >
      <span aria-hidden="true">GLOSSY</span>
    </Link>
  )
}
