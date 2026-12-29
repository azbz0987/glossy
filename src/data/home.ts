import type { ArticleSummary, Finish, ImageAsset, ProductDetail } from '@/types/content'
import { getImage } from '@/lib/images'

export type Collection = { id: string; name: string; note: string }

export const COLLECTIONS: Collection[] = [
  { id: 'water-gloss', name: 'Water Gloss', note: '물을 머금은 듯 투명한 입술' },
  { id: 'soft-flush', name: 'Soft Flush', note: '안쪽에서 올라온 듯한 혈색' },
  { id: 'bare-veil', name: 'Bare Veil', note: '살결을 덮지 않는 얇은 색' },
  { id: 'milk-tint', name: 'Milk Tint', note: '우유 한 방울 섞은 부드러운 핑크' },
]

export const FEATURED_PRODUCTS = {
  lipstick: {
    id: 'p-sheer-melt', slug: 'sheer-melt-lipstick', name: 'Sheer Melt Lipstick', collection: 'Milk Tint', categoryId: 'lip', price: 36000,
    tagline: 'Sheer color that melts in',
    description: '체온에 녹아 입술결 사이로 스미는 시어 립스틱. 한 번은 맑게, 두 번은 또렷하게 올라오는 발색.',
    texture: 'Sheer balm',
    image: getImage('product-lipstick-pink-silver', 'product'),
    hoverImage: getImage('product-lipstick-nude-trio', 'product'),
    shades: [
      { id: 'soft-coral', code: '01', name: 'Soft Coral', hex: '#D9786C', finish: 'gloss' },
      { id: 'clear-rose', code: '02', name: 'Clear Rose', hex: '#D35D75', finish: 'gloss' },
      { id: 'bare-rose', code: '03', name: 'Bare Rose', hex: '#C48A84', finish: 'gloss' },
    ],
  },
  blush: {
    id: 'p-inner-flush', slug: 'inner-flush-blush', name: 'Inner Flush Blush', collection: 'Soft Flush', categoryId: 'face', price: 32000,
    tagline: 'A flush that looks like yours',
    description: '눈 밑까지 넓게 펴 발라도 뭉치지 않는 블러셔. 고운 입자가 얇게 깔려 혈색처럼 비치는 발색.',
    texture: 'Airy powder',
    image: getImage('product-powder-pink-brush', 'product'),
    hoverImage: getImage('product-face-powder-crushed', 'product'),
    shades: [
      { id: 'peach-milk', code: '01', name: 'Peach Milk', hex: '#F2B59F', finish: 'matte' },
      { id: 'baby-flush', code: '02', name: 'Baby Flush', hex: '#F3AEB8', finish: 'matte' },
      { id: 'rose-water', code: '03', name: 'Rose Water', hex: '#E08FA0', finish: 'shimmer' },
    ],
  },
  gloss: {
    id: 'p-water-drop', slug: 'water-drop-gloss', name: 'Water Drop Gloss', collection: 'Water Gloss', categoryId: 'lip', price: 28000,
    tagline: 'One drop, clear shine',
    description: '물방울처럼 맺히는 투명 광택의 립글로스. 끈적임 없이 얇게 감싸 입술 본래 색이 비치는 마무리.',
    texture: 'Weightless gloss',
    image: getImage('product-gloss-pink-wave', 'product'),
    hoverImage: getImage('texture-pink-gloss-lips', 'square'),
    shades: [
      { id: 'clear-drop', code: '01', name: 'Clear Drop', hex: '#F6D5D3', finish: 'gloss' },
      { id: 'rose-drop', code: '02', name: 'Rose Drop', hex: '#E5899A', finish: 'gloss' },
    ],
  },
  shadow: {
    id: 'p-bare-lid', slug: 'bare-lid-shadow', name: 'Bare Lid Shadow', collection: 'Bare Veil', categoryId: 'eye', price: 24000,
    tagline: 'Barely there, softly lit',
    description: '눈두덩에 음영만 살짝 남기는 싱글 섀도. 손끝으로 한 번 쓸면 은은한 윤기까지 표현.',
    texture: 'Silky pressed',
    image: getImage('product-shadow-pans', 'product'),
    hoverImage: getImage('product-compact-pink', 'product'),
    shades: [
      { id: 'milk-rose', code: '01', name: 'Milk Rose', hex: '#EBC9C6', finish: 'shimmer' },
      { id: 'dry-petal', code: '02', name: 'Dry Petal', hex: '#B98580', finish: 'matte' },
      { id: 'cocoa', code: '03', name: 'Cocoa', hex: '#9A6A5B', finish: 'matte' },
    ],
  },
  nail: {
    id: 'p-syrup-nail', slug: 'syrup-nail', name: 'Syrup Nail', collection: 'Water Gloss', categoryId: 'nail', price: 18000,
    tagline: 'Thin coats, clear layers',
    description: '얇게 겹칠수록 맑게 차오르는 시럽 네일. 손톱 본래의 혈색을 살리는 투명한 광택.',
    texture: 'Syrup lacquer',
    image: getImage('product-nail-pink-bottle', 'product', { focal: '60% 50%' }),
    hoverImage: getImage('texture-pink-liquid-marble', 'square'),
    shades: [
      { id: 'pink-syrup', code: '01', name: 'Pink Syrup', hex: '#EBB3B0', finish: 'gloss' },
      { id: 'milk-syrup', code: '02', name: 'Milk Syrup', hex: '#F5E3DC', finish: 'gloss' },
    ],
  },
} satisfies Record<string, ProductDetail>

export const COVER_STORY: ArticleSummary = {
  id: 'a-under-eye', slug: 'pink-under-the-eye', title: 'Pink Under the Eye',
  dek: '맨얼굴 위, 눈 아래에만 핑크를 얹는 가장 가벼운 포인트',
  topic: 'lookbook', issue: 'Issue 01', readMinutes: 7, publishedAt: '2026-12-18',
  cover: getImage('editorial-pink-graphic-eye', 'landscape', { mobile: 'portrait' }),
}

export const LATEST_ARTICLES: ArticleSummary[] = [
  {
    id: 'a-glass-lips', slug: 'how-glass-lips-stay-clear', title: 'How Glass Lips Stay Clear',
    dek: '탁해지지 않게 광택만 남기는 글로스 순서',
    topic: 'how-to', issue: 'Issue 01', readMinutes: 6, publishedAt: '2026-12-12',
    cover: getImage('texture-pink-gloss-lips', 'square'),
  },
  {
    id: 'a-skin-first', slug: 'skin-first-color-second', title: 'Skin First, Color Second',
    dek: '색을 올리기 전에 피부 결부터 정돈하는 5분',
    topic: 'how-to', issue: 'Issue 01', readMinutes: 5, publishedAt: '2026-12-08',
    cover: getImage('product-cream-tube-white', 'square'),
  },
  {
    id: 'a-one-pink', slug: 'one-pink-four-ways', title: 'One Pink, Four Ways',
    dek: '같은 핑크를 볼, 눈, 입술, 손끝에 나눠 쓰는 방법',
    topic: 'trend', issue: 'Issue 01', readMinutes: 4, publishedAt: '2026-12-01',
    cover: getImage('product-lipstick-scatter-pink', 'square'),
  },
]

export type Trend = { id: string; name: string; note: string; image: ImageAsset }

export const TRENDS: Trend[] = [
  { id: 'cream-skin', name: 'Cream Skin', note: '크림을 얇게 겹쳐 만든 고른 살결', image: getImage('product-bottle-white-pink', 'tall') },
  { id: 'pearl-glow', name: 'Pearl Glow', note: '광대 위에만 살짝 얹은 진줏빛', image: getImage('product-compact-pink', 'tall') },
  { id: 'water-lip', name: 'Water Lip', note: '입술 주름까지 비치는 맑은 물광', image: getImage('texture-pink-gloss-lips', 'tall') },
]

export type LabShade = { id: string; name: string; hex: string }
export const LAB_SHADES: LabShade[] = [
  { id: 'clear-rose', name: 'Clear Rose', hex: '#E77F93' },
  { id: 'apricot', name: 'Apricot', hex: '#F5A67F' },
  { id: 'butter', name: 'Butter', hex: '#EFCF7E' },
  { id: 'fresh-mint', name: 'Fresh Mint', hex: '#86CDBB' },
  { id: 'lilac', name: 'Lilac', hex: '#AE9CE2' },
  { id: 'pearl', name: 'Pearl', hex: '#D9D3D6' },
]

/** gain: 무채색으로 바꾼 뒤 밝기 보정값. 원본 사진 톤이 달라도 선택한 컬러에 가깝게 보이도록 */
export type LabFinish = { id: Finish; label: string; image: ImageAsset; gain: number }
export const LAB_FINISHES: LabFinish[] = [
  { id: 'gloss', label: 'Gloss', image: getImage('texture-red-gloss-liquid', 'square'), gain: 4 },
  { id: 'matte', label: 'Matte', image: getImage('texture-red-lipstick-smear', 'square'), gain: 4 },
  { id: 'shimmer', label: 'Shimmer', image: getImage('texture-silver-glitter', 'square'), gain: 1.7 },
  { id: 'metallic', label: 'Metallic', image: getImage('texture-chrome-flow', 'wide'), gain: 1.7 },
]
