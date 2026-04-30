import { useState } from 'react'
import { Link } from 'react-router-dom'

// --- Figma asset URLs (fetched 2026-04-30, valid ~7 days) ---
// Hero shoes — allwhite from GiayHero component; dark/green from Component7/9 image nodes
const imgHeroShoeAllwhite = 'https://www.figma.com/api/mcp/asset/2909bf8f-17b8-4620-8507-51d0dde88371'
const imgHeroShoeDark     = 'https://www.figma.com/api/mcp/asset/0a5d5dc1-132c-402c-b9b7-989c7b32a3a2'
const imgHeroShoeGreen    = 'https://www.figma.com/api/mcp/asset/5d5f7947-5a6e-4557-acee-af3b50ccf4b3'

// Background ellipse (large dashed circle behind the shoe)
const imgHeroEllipse = 'https://www.figma.com/api/mcp/asset/2cfbc026-67bf-4c75-9489-1af4ad17f4fb'

// Variant circles — Ellipse5 dashed ring + per-variant shoe thumbnails
// Component10 = allwhite (top), Component7 = dark (middle), Component9 = green (bottom)
const imgVariantRing  = 'https://www.figma.com/api/mcp/asset/443eca0a-54d4-4ab2-8786-8c81c214a1e1'
const imgVariantWhite = 'https://www.figma.com/api/mcp/asset/7b8823b8-951e-4a52-af0e-53c2918cd1f0'
const imgVariantDark  = 'https://www.figma.com/api/mcp/asset/520858de-b4cd-4919-8942-4b4ec8017ca3'
const imgVariantGreen = 'https://www.figma.com/api/mcp/asset/b57f57b3-e45a-43a5-83bb-bc93df8bff55'

const imgSection1Lifestyle = 'https://www.figma.com/api/mcp/asset/ffcb98a5-f3dd-49ef-86ca-10602f62551e'

// Section 2 — lifestyle editorial
const imgEditorialMain = 'https://www.figma.com/api/mcp/asset/a741dcbf-8058-4347-8370-b998bbf15f85'
const imgEditorialSide = 'https://www.figma.com/api/mcp/asset/9c82c031-bb9b-43f2-aa06-0b000a29bac5'

// Đế giày sole-tech section
const imgSoleTech = 'https://www.figma.com/api/mcp/asset/1d174851-cfcd-4816-afe4-deb49d3dc61c'

const imgMiditadi1 = 'https://www.figma.com/api/mcp/asset/6f660eb6-d504-485d-8bea-fc8643ff911a'
const imgMiditadi2 = 'https://www.figma.com/api/mcp/asset/1418b04e-3e8e-46c5-bcce-41e94a79bef0'
const imgMiditadi3 = 'https://www.figma.com/api/mcp/asset/c80075d6-64f7-4c3e-8540-e2891a367f5b'

const imgSnap1 = 'https://www.figma.com/api/mcp/asset/a1d59a2a-3cc1-4501-bf80-ec429628793b'
const imgSnap2 = 'https://www.figma.com/api/mcp/asset/f95fde3e-b77e-4f26-8871-fab38b1c41be'
const imgSnap3 = 'https://www.figma.com/api/mcp/asset/0118fd44-fcd9-4609-997f-0a34dfc14ab1'

// Callout label bubble
function Callout({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-1 border border-black/50 px-3 py-2 bg-white text-[10px] leading-tight text-[#0c0c0c] font-['Space_Grotesk'] font-normal tracking-[-0.04em] max-w-[80px]">
      {text}
    </div>
  )
}

// VariantCircle — matches Figma Component10 (allwhite), Component7 (dark), Component9 (green).
//
// Figma stacking (from design context): ring is always rendered FIRST (behind the shoe).
// The shoe is always on top. The active/inactive visual difference comes purely from
// the shoe's size and position:
//   Active   → size 100×100 at (-10, -17) — shoe overflows the 80×80 ring → "pops out"
//   Inactive → size  60×60  at ( 10,   7) — shoe fits inside the ring → "framed"
//
// Shoe transform: -scale-y-100 rotate-180 (from Figma code) = scaleY(-1) + rotate(180deg)
function VariantCircle({
  src,
  active = false,
  onClick,
}: {
  src: string
  active?: boolean
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'relative',
        width: 80,
        height: 80,
        flexShrink: 0,
        overflow: 'visible',
        cursor: 'pointer',
        background: 'none',
        border: 'none',
        padding: 0,
      }}
    >
      {/* Ring always behind (rendered first) */}
      <img
        src={imgVariantRing}
        alt=""
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      />
      {/* Shoe always on top (rendered second); size+position drives the effect */}
      <div
        style={
          active
            ? { position: 'absolute', left: -10, top: -17, width: 100, height: 100, pointerEvents: 'none' }
            : { position: 'absolute', left: 10, top: 7, width: 60, height: 60, pointerEvents: 'none' }
        }
      >
        <div style={{ transform: 'scaleY(-1) rotate(180deg)', width: '100%', height: '100%' }}>
          <img
            src={src}
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
          />
        </div>
      </div>
    </button>
  )
}

// Product card with dashed border
function ProductCard({
  image,
  name,
  href,
}: {
  image: string
  name: string
  href: string
}) {
  return (
    <Link
      to={href}
      className="block bg-white border border-dashed border-[rgba(12,12,12,0.5)] overflow-hidden hover:border-[#0c0c0c] transition-colors"
    >
      <div className="flex items-center justify-center p-8 pt-16 pb-0">
        <img src={image} alt={name} className="w-[240px] h-[240px] object-contain" />
      </div>
      <div className="py-6 text-center">
        <p className="font-['Space_Grotesk'] font-medium text-[20px] text-[#0c0c0c] tracking-[0]">
          {name}
        </p>
      </div>
    </Link>
  )
}

const variants = [
  { heroShoe: imgHeroShoeAllwhite, circle: imgVariantWhite },
  { heroShoe: imgHeroShoeDark,     circle: imgVariantDark },
  { heroShoe: imgHeroShoeGreen,    circle: imgVariantGreen },
]

export default function HomePage() {
  const [activeVariant, setActiveVariant] = useState(0)
  const currentShoe = variants[activeVariant].heroShoe

  return (
    <div className="bg-white">
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative w-full h-[850px] bg-white overflow-hidden border-b border-black/10">
        {/* Grid lines (vertical) */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block">
          <div className="absolute left-[237px] top-0 bottom-0 w-px bg-black/8" />
          <div className="absolute left-[710px] top-0 bottom-0 w-px bg-black/8" />
          <div className="absolute left-[1182px] top-0 bottom-0 w-px bg-black/8" />
          <div className="absolute left-0 right-0 top-[435px] h-px bg-black/8" />
        </div>

        {/* Yellow accent rectangles on left */}
        <div className="absolute left-0 top-[210px] w-[50px] h-[250px] bg-[#feb101]" />
        <div className="absolute left-0 top-[709px] w-[50px] h-[140px] bg-[#feb101]" />

        {/* Yellow accent rectangle on right */}
        <div className="absolute right-0 top-[499px] w-[50px] h-[250px] bg-[#feb101]" />

        {/* Ellipse background circle */}
        <div className="absolute left-[483px] top-[209px] w-[454px] h-[454px]">
          <img src={imgHeroEllipse} alt="" className="w-full h-full object-contain" />
        </div>

        {/* Main hero shoe — GiayHero from Figma */}
        {/* GiayHero = 965×965 absolute at x=217, y=-20; inner shoe div rotated -23.14deg */}
        <div
          className="absolute pointer-events-none"
          style={{ left: 217, top: -20, width: 965, height: 965 }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div style={{ width: 735, height: 735, flexShrink: 0, transform: 'rotate(-23.14deg)' }}>
              <img
                key={activeVariant}
                src={currentShoe}
                alt="RieNevan Sneaker"
                className="w-full h-full object-contain shoe-slide-up"
              />
            </div>
          </div>
        </div>

        {/* Callout: Vải 3D Mesh – top left of shoe */}
        <div className="absolute left-[113px] top-[112px] hidden lg:flex items-start gap-2">
          <Callout text="Vải 3D Mesh" />
          <div className="mt-4 w-24 border-t border-dashed border-black/50" />
        </div>

        {/* Callout: Da nhân tạo cao cấp – top right */}
        <div className="absolute left-[666px] top-[136px] hidden lg:flex items-start gap-2">
          <div className="mt-4 w-24 border-t border-dashed border-black/50" />
          <Callout text="Da nhân tạo cao cấp" />
        </div>

        {/* Callout: Công nghệ Đế E-lightweight – middle left */}
        <div className="absolute left-[8px] top-[405px] hidden lg:flex items-center gap-2">
          <Callout text="Công nghệ Đế E-lightweight" />
          <div className="w-20 border-t border-dashed border-black/50" />
        </div>

        {/* Callout: Thiết kế đế Trống Đồng – bottom center */}
        <div className="absolute left-[244px] top-[607px] hidden lg:flex items-center gap-2">
          <Callout text="Thiết kế đế Trống Đồng" />
          <div className="w-16 border-t border-dashed border-black/50" />
        </div>

        {/* "Xem thêm" button – center right */}
        <Link
          to="/shop"
          className="absolute left-[1006px] top-[399px] flex items-center justify-center w-[176px] h-[55px] bg-[#0c0c0c] text-white font-['Space_Grotesk'] font-medium text-[20px] hover:bg-black/80 transition-colors"
        >
          Xem thêm
        </Link>

        {/* Color variant thumbnails – far right */}
        <div className="absolute right-[61px] top-[75px] flex flex-col gap-4 z-10">
          {variants.map((v, i) => (
            <VariantCircle
              key={i}
              src={v.circle}
              active={activeVariant === i}
              onClick={() => setActiveVariant(i)}
            />
          ))}
        </div>

        {/* Barcode + Make Yourself – bottom left */}
        <div className="absolute left-[61px] bottom-[50px]">
          {/* Barcode SVG */}
          <svg
            width="180"
            height="56"
            viewBox="0 0 180 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mb-3"
          >
            {[0,4,7,9,13,17,20,23,26,30,34,38,41,44,47,51,55,58,62,66,70,73,76,80,84,88,91,95,98,102,106,109,113,116,120,124,128,131,135,139,142,145,149,153,157,160,164,168,172,176].map((x, i) => {
              const w = i % 5 === 0 ? 5 : i % 3 === 0 ? 3 : 1.5
              const h = i % 7 === 0 ? 56 : i % 4 === 0 ? 44 : 50
              return <rect key={i} x={x} y={(56-h)/2} width={w} height={h} fill="#0c0c0c" />
            })}
          </svg>
          <p className="font-['Space_Grotesk'] font-medium text-[48px] leading-[1.25] tracking-[-0.96px] text-[#0c0c0c] whitespace-nowrap">
            Make Yourself
          </p>
        </div>
      </section>

      {/* ── SECTION 1 — Born on Vietnamese Streets ─────────────── */}
      <section className="relative w-full h-[850px] bg-white overflow-hidden border-b border-black/10">
        {/* Grid lines */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block">
          <div className="absolute left-[237px] top-0 bottom-0 w-px bg-black/8" />
          <div className="absolute left-0 right-0 top-[218px] h-px bg-black/8" />
          <div className="absolute left-0 right-0 top-[436px] h-px bg-black/8" />
          <div className="absolute left-0 right-0 top-[654px] h-px bg-black/8" />
        </div>

        {/* Lifestyle photo — left column */}
        <div className="absolute left-[20px] top-[172px] w-[453px] h-[412px]">
          <img
            src={imgSection1Lifestyle}
            alt="Born on Vietnamese Streets"
            className="w-full h-full object-cover"
          />
        </div>

        {/* "Born on" text */}
        <div className="absolute left-[239px] top-[264px] h-[170px] overflow-hidden">
          <p
            className="font-['Space_Grotesk'] font-medium text-[#0c0c0c] whitespace-nowrap leading-[170px]"
            style={{ fontSize: '160px', letterSpacing: '-5px' }}
          >
            Born on
          </p>
        </div>

        {/* "Vietnamese" text */}
        <div className="absolute left-[454px] top-[482px] h-[170px] overflow-hidden">
          <p
            className="font-['Space_Grotesk'] font-medium text-[#0c0c0c] whitespace-nowrap leading-[170px]"
            style={{ fontSize: '160px', letterSpacing: '-5px' }}
          >
            Vietnamese
          </p>
        </div>

        {/* "Streets" text with yellow highlight */}
        <div className="absolute left-[454px] top-[700px] h-[170px] overflow-hidden">
          <div className="absolute bg-[rgba(255,194,7,0.8)] h-[100px] left-[347px] top-[222px] w-[619px]" />
          <p
            className="font-['Space_Grotesk'] font-medium text-[#0c0c0c] whitespace-nowrap leading-[170px]"
            style={{ fontSize: '160px', letterSpacing: '-5px' }}
          >
            Streets
          </p>
        </div>
      </section>

      {/* ── SECTION 2 — MIDITADI Collection ─────────────────────── */}
      <section className="relative w-full bg-white border-b border-black/10">
        <div className="px-5 pt-10 pb-0">
          {/* Collection header row */}
          <div className="flex items-center justify-between mb-0 py-4 border-b border-black/10">
            <p className="font-['Space_Grotesk'] font-bold text-[24px] text-[#feb101] leading-none">
              [Bộ sưu tập MIDITADI ]
            </p>
            <Link
              to="/shop"
              className="flex items-center justify-center px-8 h-[55px] bg-[#0c0c0c] text-white font-['Space_Grotesk'] font-medium text-[20px] hover:bg-black/80 transition-colors"
            >
              Xem thêm
            </Link>
          </div>
        </div>

        {/* Product grid — 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          <ProductCard image={imgMiditadi1} name="RIENEVAN TRAINER MIDITADI - MIDI" href="/product/miditadi-midi" />
          <ProductCard image={imgMiditadi2} name="RIENEVAN MIDITADI - BACXIU" href="/product/miditadi-bacxiu" />
          <ProductCard image={imgMiditadi3} name="RIENEVAN MIDITADI - TADI" href="/product/miditadi-tadi" />
        </div>
      </section>

      {/* ── SECTION 2 — Lifestyle editorial: Tự tin bước đi ──────── */}
      <section className="relative w-full bg-white overflow-hidden border-b border-black/10">
        {/* Grid line */}
        <div className="absolute left-[237px] top-0 bottom-0 w-px bg-black/8 hidden lg:block" />

        <div className="relative h-[850px] hidden lg:block">
          {/* Left small portrait */}
          <div className="absolute left-0 top-[218px] w-[453px] h-[414px] overflow-hidden">
            <img src={imgEditorialSide} alt="" className="w-full h-full object-cover" />
            {/* Yellow strip accent */}
            <div className="absolute right-0 top-0 w-[81px] h-[255px] bg-[rgba(255,194,7,0.8)]" />
          </div>

          {/* Right large lifestyle photo */}
          <div className="absolute left-[237px] top-[218px] w-[945px] h-[473px]">
            <img src={imgEditorialMain} alt="" className="w-full h-full object-cover" />
          </div>

          {/* Brand statement text */}
          <div className="absolute left-[557px] bottom-[80px] w-[880px]">
            <p
              className="font-['Space_Grotesk'] font-bold uppercase text-[#0c0c0c]"
              style={{ fontSize: '64px', lineHeight: '1.25', letterSpacing: '-1.017px' }}
            >
              Tự tin bước đi cùng{' '}
              <span className="text-[#feb101]">tinh thần Việt</span>
            </p>
          </div>

          {/* Decorative ellipse top-left */}
          <div className="absolute left-5 top-0 w-[218px] h-[218px] rounded-full border border-black/10" />
        </div>

        {/* Mobile layout */}
        <div className="lg:hidden">
          <img src={imgEditorialMain} alt="" className="w-full aspect-video object-cover" />
          <div className="px-5 py-8">
            <p className="font-['Space_Grotesk'] font-bold uppercase text-[#0c0c0c] text-[32px] leading-tight tracking-tight">
              Tự tin bước đi cùng{' '}
              <span className="text-[#feb101]">tinh thần Việt</span>
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 3 — Snap Classic 2 Collection ────────────────── */}
      <section className="relative w-full bg-white border-b border-black/10">
        <div className="px-5 pt-10 pb-0">
          <div className="flex items-center justify-between mb-0 py-4 border-b border-black/10">
            <p className="font-['Space_Grotesk'] font-bold text-[24px] text-[#feb101] leading-none">
              [ Bộ sưu tập Snap Classic 2 ]
            </p>
            <Link
              to="/shop"
              className="flex items-center justify-center px-8 h-[55px] bg-[#0c0c0c] text-white font-['Space_Grotesk'] font-medium text-[20px] hover:bg-black/80 transition-colors"
            >
              Xem thêm
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3">
          <ProductCard image={imgSnap1} name="SNAP CLASSICK 2 - WHITE CEMENT" href="/product/snap-classick-2-white" />
          <ProductCard image={imgSnap2} name="SNAP CLASSICK 2 - OG BLACK" href="/product/snap-classick-2-black" />
          <ProductCard image={imgSnap3} name="THE LAST BLACK THUNDER" href="/product/snap-classick-2-thunder" />
        </div>
      </section>

      {/* ── Đế giày — sole technology full-bleed photo ───────────── */}
      <section className="relative w-full overflow-hidden border-b border-black/10">
        <div className="relative h-[850px]">
          <img
            src={imgSoleTech}
            alt="Sole Technology"
            className="w-full h-full object-cover"
          />
          {/* Yellow accent squares */}
          <div className="absolute top-[118px] left-[137px] w-[100px] h-[100px] bg-[rgba(255,194,7,0.8)]" />
          <div className="absolute bottom-[197px] right-[257px] w-[100px] h-[100px] bg-[rgba(255,194,7,0.8)]" />
        </div>
      </section>

      {/* ── SECTION 4 — Make Yourself (kinetic text) ─────────────── */}
      <section className="relative w-full bg-[#0c0c0c] flex items-center justify-center py-24">
        <div className="flex flex-col items-center text-center leading-none" style={{ gap: '0' }}>
          <p
            className="font-['Space_Grotesk'] font-medium text-white/20 w-full"
            style={{ fontSize: '100px', letterSpacing: '-4px', lineHeight: '1' }}
          >
            Make Yourself
          </p>
          <p
            className="font-['Space_Grotesk'] font-medium text-white/17 w-full"
            style={{ fontSize: '100px', letterSpacing: '-4px', lineHeight: '1' }}
          >
            Make Yourself
          </p>
          <p
            className="font-['Space_Grotesk'] font-medium text-[#ffc207] w-full"
            style={{ fontSize: '100px', letterSpacing: '-4px', lineHeight: '1' }}
          >
            Make Yourself
          </p>
          <p
            className="font-['Space_Grotesk'] font-medium text-white/15 w-full"
            style={{ fontSize: '100px', letterSpacing: '-4px', lineHeight: '1' }}
          >
            Make Yourself
          </p>
          <p
            className="font-['Space_Grotesk'] font-medium text-white/10 w-full"
            style={{ fontSize: '100px', letterSpacing: '-4px', lineHeight: '1' }}
          >
            Make Yourself
          </p>
        </div>
      </section>
    </div>
  )
}
