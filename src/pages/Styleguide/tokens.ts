/** 스타일 가이드 문서화용 토큰 메타데이터 (실제 값의 출처는 src/styles/tokens.css) */

export const PRIMITIVES = [
  { name: 'Clear Rose', token: '--gl-pink', hex: '#D35D75', role: 'Primary · 큰 제목, 장식, 포커스', dark: true },
  { name: 'Rose Ink', token: '--gl-pink-ink', hex: '#BF4660', role: 'Primary · 버튼 면, 작은 로즈 텍스트', dark: true },
  { name: 'Rose Deep', token: '--gl-pink-deep', hex: '#A63850', role: '버튼 호버·눌림', dark: true },
  { name: 'Blush', token: '--gl-soft-pink', hex: '#FDECEE', role: 'Support · 작은 면적', dark: false },
  { name: 'Cream', token: '--gl-cream', hex: '#F9EFE5', role: 'Support · 히어로, 푸터', dark: false },
  { name: 'Ivory', token: '--gl-ivory', hex: '#FDF9F5', role: 'Support · 섹션 구획, 서피스', dark: false },
  { name: 'Pure White', token: '--gl-white', hex: '#FFFFFF', role: '기본 배경', dark: false },
  { name: 'Soft Ink', token: '--gl-black', hex: '#33282B', role: '텍스트', dark: true },
  { name: 'Gray Ink', token: '--gl-gray-ink', hex: '#706367', role: '보조 텍스트', dark: true },
] as const

export const SEMANTIC = [
  { group: 'Background', token: '--bg', tw: 'bg-bg', value: '#FFFFFF', use: '페이지·섹션 배경' },
  { group: 'Surface', token: '--surface', tw: 'bg-surface', value: '#FDF9F5', use: '카드 이미지 영역, 입력 배경' },
  { group: 'Text Primary', token: '--fg', tw: 'text-fg', value: '#33282B', use: '제목, 본문' },
  { group: 'Text Secondary', token: '--fg-muted', tw: 'text-fg-muted', value: '#706367', use: '캡션, 메타 정보' },
  { group: 'Accent text', token: '--accent-fg', tw: 'text-accent-fg', value: '#BF4660', use: '작은 강조 텍스트, 링크 호버' },
  { group: 'Border', token: '--border', tw: 'border-line', value: '#EAE0DC', use: '구분선, 기본 테두리' },
  { group: 'Border strong', token: '--border-strong', tw: 'border-line-strong', value: '#33282B', use: '강조 테두리, 포커스 입력' },
  { group: 'Hover', token: '--hover', tw: 'bg-hover', value: '#A63850', use: '버튼·인터랙티브 호버' },
  { group: 'Hover surface', token: '--hover-surface', tw: 'bg-hover-surface', value: '#FDF9F5', use: '리스트·아이콘 버튼 호버 면' },
  { group: 'Active', token: '--active', tw: 'bg-active', value: '#A63850', use: '눌림 상태' },
  { group: 'Disabled', token: '--disabled / --disabled-fg', tw: 'bg-disabled', value: '#E4E4E8 / #9C9CA6', use: '비활성 요소' },
  { group: 'Success', token: '--success / --success-soft', tw: 'text-success', value: '#007A4D / #DFF5EA', use: '완료, 복사됨 (5.3:1)' },
  { group: 'Error', token: '--error / --error-soft', tw: 'text-error', value: '#D92D20 / #FFE4E0', use: '오류 안내 (4.9:1)' },
  { group: 'Focus', token: '--focus', tw: 'outline', value: '#D35D75', use: '키보드 포커스 링' },
] as const

export const SURFACES = [
  { id: 'light', label: 'Light', note: '기본' },
  { id: 'cream', label: 'Cream', note: 'Hero · Footer' },
  { id: 'ivory', label: 'Ivory', note: 'Editorial' },
  { id: 'blush', label: 'Blush', note: '작은 강조 면' },
] as const

export const TYPE_SCALE = [
  { cls: 't-display', name: 'Display', sample: 'Glossy', font: 'Outfit 300', size: '48 → 152', lh: '1', ls: '-0.04em' },
  { cls: 't-h1', name: 'H1', sample: 'Beauty Lab', font: 'Outfit 300', size: '44 → 96', lh: '1.04', ls: '-0.035em' },
  { cls: 't-h2', name: 'H2', sample: 'How glass lips stay clear', font: 'Outfit 300', size: '34 → 64', lh: '1.1', ls: '-0.03em' },
  { cls: 't-h3', name: 'H3', sample: 'Water gloss collection', font: 'Outfit 400', size: '24 → 34', lh: '1.2', ls: '-0.02em' },
  { cls: 't-h4', name: 'H4', sample: 'Water Drop Gloss 01 Clear Drop', font: 'Outfit 400', size: '20 → 24', lh: '1.3', ls: '-0.01em' },
  { cls: 't-body-lg', name: 'Body Large', sample: '맑은 피부 위에 물기 한 겹, 가볍게 스미는 색', font: 'Pretendard 400', size: '17 → 20', lh: '1.6', ls: '-0.005em' },
  { cls: 't-body', name: 'Body', sample: '얇게 겹칠수록 맑게 차오르고, 입술 본래의 색이 비치는 투명한 광택.', font: 'Pretendard 400', size: '16 → 18', lh: '1.7', ls: '-0.003em (KO -0.01em)' },
  { cls: 't-caption', name: 'Caption', sample: 'Photo — Issue 01 · 2026.12.01', font: 'Pretendard 400', size: '15', lh: '1.5', ls: '0.01em' },
  { cls: 't-label', name: 'Label', sample: 'Issue 01 / Trend', font: 'Outfit 400', size: '15', lh: '1.3', ls: '0' },
] as const

export const FONT_ROLES = [
  { font: 'Outfit', family: 'font-display / font-heading', use: '영문 제목 · 라벨 · 버튼 · 내비 · 가격', not: '한글, 긴 본문' },
  { font: 'Pretendard', family: 'font-body / font-ko', use: '본문 · 한글 제목 · 숫자 (.t-num)', not: '영문 대형 제목' },
] as const

export const SPACING = [
  ['space-1', 4], ['space-2', 8], ['space-3', 12], ['space-4', 16], ['space-6', 24], ['space-8', 32],
  ['space-12', 48], ['space-16', 64], ['space-24', 96], ['space-32', 128], ['space-40', 160],
] as const

export const LAYOUT_TOKENS = [
  { token: '--content-max', value: '1440px', use: '최대 콘텐츠 너비' },
  { token: '--reading-max', value: '680px', use: '기사 본문 읽기 폭' },
  { token: '--gutter-x', value: '20 → 80px (fluid)', use: '좌우 여백 · PC 1440 기준 80px' },
  { token: '--section-y', value: '80 → 160px', use: '섹션 상하 간격' },
  { token: '--section-y-sm', value: '56 → 96px', use: '작은 섹션·푸터' },
  { token: '--grid-gap', value: '16 / 20 / 24px', use: '그리드 거터 (Mobile / Tablet·Laptop / Desktop)' },
  { token: '--card-gap', value: '16 / 20 / 24px', use: '카드 간격' },
  { token: '--header-h', value: '64 / 72 / 80px', use: '헤더 높이' },
] as const

export const BREAKPOINTS = [
  { name: 'Mobile', range: '360 – 767', prefix: '(기본)', cols: 4, gutter: '20–34px', note: '1열 스택, 커서·패럴랙스 제거, 햄버거 메뉴' },
  { name: 'Tablet', range: '768 – 1023', prefix: 'md:', cols: 8, gutter: '34–45px', note: '2열, 가로 스크롤은 스와이프, 햄버거 메뉴' },
  { name: 'Laptop', range: '1024 – 1439', prefix: 'lg:', cols: 12, gutter: '45–61px', note: '비대칭 스플릿 시작, 데스크톱 내비' },
  { name: 'Desktop', range: '1440 +', prefix: 'xl:', cols: 12, gutter: '80px', note: '풀 연출, 최대 폭 1440 고정' },
] as const

export const RATIOS = [
  { cls: 'ratio-tall', label: '2:3', use: '대형 제품·룩' },
  { cls: 'ratio-product', label: '3:4', use: '제품 카드' },
  { cls: 'ratio-portrait', label: '4:5', use: '에디토리얼 카드' },
  { cls: 'ratio-square', label: '1:1', use: '썸네일·모달' },
  { cls: 'ratio-landscape', label: '3:2', use: '기사 본문' },
  { cls: 'ratio-wide', label: '16:9', use: '피처 배너' },
  { cls: 'ratio-cinema', label: '21:9', use: '풀블리드 히어로' },
] as const

export const INTERACTIONS = [
  { el: 'Primary button', hover: '핑크 → 오렌지 + Gloss Sweep', active: 'Active 색 + scale 0.97', focus: '3px 핑크 링 · offset 3', dur: '300ms / sweep 600ms' },
  { el: 'Secondary button', hover: '배경·글자 반전', active: 'scale 0.97', focus: '동일', dur: '300ms' },
  { el: 'Text link', hover: '밑줄 왼→오 드로잉 + Accent 색', active: '—', focus: '밑줄 고정 + 링', dur: '300ms' },
  { el: 'Card', hover: '이미지 교체 + 1.04 확대 + 셰이드 칩 등장', active: '—', focus: '카드 전체 링 (stretched)', dur: '300 / 600ms' },
  { el: 'Image', hover: 'scale 1.04 (부모 group 호버)', active: '—', focus: '—', dur: '600ms' },
  { el: 'Navigation', hover: '75% → 100% 불투명 + 밑줄', active: '현재 페이지 밑줄 고정 (aria-current)', focus: '링', dur: '150 / 300ms' },
  { el: 'Filter · Category', hover: '테두리 강조 + Hover surface', active: '선택 시 반전, 밑줄 이동(layout)', focus: '링 · 방향키 이동', dur: 'spring' },
  { el: 'Overlay (modal·menu)', hover: '—', active: '—', focus: '포커스 트랩 · ESC · 닫으면 복귀', dur: '450–600ms' },
] as const
