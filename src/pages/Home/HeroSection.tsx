import { useRef } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { gsap, MOTION_LG, MOTION_OK, MOTION_POINTER, useGSAP } from '@/lib/gsap'
import { getImage } from '@/lib/images'
import { Button } from '@/components/ui/Button'
import { RevealLines } from '@/components/ui/RevealLines'
import { SmartImage } from '@/components/ui/SmartImage'

// Laptop+는 배경을 양옆으로 넓힌 사진, 그 이하는 원본 비율(3:4)
const CAMPAIGN = {
  ...getImage('hero-home-clear-rose-wide', 'hero-panorama', { focal: '66.5% 0%' }),
  mobile: getImage('hero-home-clear-rose', 'product'),
}

/**
 * 캠페인 히어로
 * - Laptop+: 왼쪽 카피와 GLOSSY, 화면을 채우는 인물 사진
 * - 그 이하: 사진 → 경계에 걸친 GLOSSY → 카피
 */
export function HeroSection() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          // 첫 프레임부터 이미지 일부가 보이도록 절반쯤 열린 상태에서 시작
          .fromTo(
            '[data-hero-mask]',
            { clipPath: 'inset(0% 0% 52% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut', clearProps: 'clipPath' },
          )
          .from('[data-hero-img]', { scale: 1.08, duration: 1.8 }, 0.1)
          .from('[data-hero-letter]', { yPercent: 115, duration: 1.2, stagger: 0.07 }, 0.75)
          .from('[data-line]', { yPercent: 105, duration: 1, stagger: 0.09 }, 1.1)
          .from('[data-hero-fade]', { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, 1.35)
      })

      // 고정된 히어로 위로 다음 섹션이 덮임 + 이미지 확대
      mm.add(MOTION_LG, () => {
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true, pin: true, pinSpacing: false },
          })
          .to('[data-hero-zoom]', { scale: 1.05 }, 0)
          .to('[data-hero-title]', { yPercent: -18 }, 0)
          .to('[data-hero-copy]', { y: -80 }, 0)
      })

      mm.add(MOTION_POINTER, () => {
        const titleX = gsap.quickTo('[data-hero-title]', 'x', { duration: 0.9, ease: 'power3.out' })
        const onMove = (e: PointerEvent) => titleX((e.clientX / window.innerWidth - 0.5) * 14)
        const el = ref.current
        el?.addEventListener('pointermove', onMove)
        return () => el?.removeEventListener('pointermove', onMove)
      })
    },
    { scope: ref },
  )

  const scrollToIntro = () => {
    const smooth = window.matchMedia(MOTION_OK).matches
    document.getElementById('intro')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
  }

  return (
    <section ref={ref} data-surface="cream" className="relative overflow-hidden pt-[var(--header-h)] lg:h-svh lg:max-h-[78vw] lg:min-h-[36rem]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[var(--header-h)] bg-paper" />

      {/* Laptop+: 사진 배경이 화면 전체를 채움 */}
      <div data-hero-mask className="relative aspect-[3/4] overflow-hidden lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-[var(--header-h)] lg:aspect-auto">
        <div data-hero-zoom className="size-full origin-top">
          <div data-hero-img className="size-full origin-top">
            <SmartImage image={CAMPAIGN} priority sizes="(max-width: 1023px) 100vw, (max-aspect-ratio: 5/2) 260vh, 100vw" />
          </div>
        </div>
      </div>

      <h1
        data-hero-title
        className="container-gl relative z-[1] -mt-[0.62em] overflow-clip font-display text-[24vw] font-light leading-[1.05] tracking-[-0.045em] text-accent lg:absolute lg:inset-x-0 lg:bottom-[2svh] lg:mt-0 lg:text-[min(14vw,28svh)]"
      >
        <span className="sr-only">GLOSSY</span>
        <span aria-hidden="true" className="-ml-[0.05em] inline-flex">
          {[...'GLOSSY'].map((char, i) => (
            <span key={i} data-hero-letter className="inline-block">
              {char}
            </span>
          ))}
        </span>
      </h1>

      <div
        data-hero-copy
        className="container-gl relative z-[2] grid gap-5 pb-14 pt-3 md:grid-cols-2 md:gap-x-8 lg:absolute lg:inset-x-0 lg:top-[calc(var(--header-h)+9svh)] lg:block lg:p-0"
      >
        <p className="t-h1 lg:text-[min(5vw,9svh)]">
          <RevealLines lines={['Beauty is', 'an attitude']} />
        </p>
        <div className="grid justify-items-start gap-6 lg:mt-[3svh] lg:gap-[4svh]">
          <p data-hero-fade className="t-body-lg max-w-[26ch]">
            맑은 피부 위에 물기 한 겹, 가볍게 스미는 색을 모은 뷰티 플랫폼
          </p>
          <div data-hero-fade className="flex items-center gap-3">
            <Button to="/collection" size="lg" icon={<ArrowRight className="size-5" />}>
              Explore collection
            </Button>
            <button
              type="button"
              onClick={scrollToIntro}
              className="pressable grid size-14 place-items-center rounded-full border border-fg/40 transition-colors duration-300 hover:bg-paper"
            >
              <ArrowDown aria-hidden="true" className="scroll-cue size-5" />
              <span className="sr-only">다음 섹션으로 스크롤</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
