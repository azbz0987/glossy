import { getImage } from '@/lib/images'
import { ParallaxImage } from '@/components/ui/ParallaxImage'
import { RevealLines } from '@/components/ui/RevealLines'
import { TextLink } from '@/components/ui/TextLink'

const MAIN = getImage('editorial-silver-jewel-eye', 'tall')
const SUB = getImage('product-serum-pink-bottle', 'product')

/** 브랜드 소개: 대형 타이틀이 세로 화보를 가로질러 겹치는 에디토리얼 레이아웃 */
export function BrandIntroSection() {
  return (
    <section id="intro" data-surface="light" aria-labelledby="intro-title" className="section scroll-mt-[calc(var(--header-h)*-1)] overflow-hidden lg:pb-[calc(var(--section-y)+7vw)]">
      <div className="container-gl grid-12">
        <ParallaxImage
          image={MAIN}
          sizes="(min-width: 1024px) 42vw, 80vw"
          className="ratio-tall rounded-xl row-start-1 col-start-2! md:col-start-3! lg:col-span-5! lg:col-start-5!"
        />

        <h2
          id="intro-title"
          data-reveal="lines"
          className="t-display z-[1] row-start-1 -mb-[15vw] self-end max-md:text-[15vw] md:-mb-[7vw] md:text-[12vw] lg:-mb-[5vw] lg:text-[min(10.5vw,11rem)]"
        >
          <RevealLines lines={['Less cover,', 'more glow']} lineClassName={[undefined, 'lg:text-right']} />
        </h2>

        <div
          data-reveal="fade"
          className="mt-[calc(15vw+2rem)] grid content-start gap-5 md:mt-[calc(7vw+2.5rem)] md:col-span-5! md:col-start-4! lg:col-span-3! lg:col-start-10! lg:row-start-1 lg:mt-0 lg:self-start lg:pl-4 lg:pt-10"
        >
          <p className="t-ko-heading text-balance text-[clamp(1.5rem,1.2rem+0.9vw,2rem)]!">가릴수록 흐려지고, 덜수록 맑아진다</p>
          <p className="t-body text-fg-muted">
            GLOSSY는 피부를 덮는 대신 비추는 색을 고릅니다. 볼에 스민 혈색과 입술의 물기처럼, 원래 있던 빛을 조금 더 또렷하게 보여 줍니다.
          </p>
          <TextLink to="/about" arrow>
            Read our story
          </TextLink>
        </div>

        <ParallaxImage
          image={SUB}
          sizes="(min-width: 1024px) 24vw, 45vw"
          className="ratio-portrait rounded-xl mt-10 col-span-2! md:col-span-3! md:row-start-2 md:mt-[calc(7vw+2.5rem)] lg:col-span-3! lg:col-start-1! lg:row-start-1 lg:mt-10 lg:self-start"
        />
      </div>
    </section>
  )
}
