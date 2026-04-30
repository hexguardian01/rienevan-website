import { Link } from 'react-router-dom'
import { ProductCard } from '../components/product/ProductCard'
import { Button } from '../components/ui/Button'
import { getCollections, getProducts, getSiteContent } from '../data'

const HERO_IMG =
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80'
const LIFESTYLE_IMG =
  'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1400&q=80'
const SOLE_IMG =
  'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1400&q=80'

export function HomePage() {
  const products = getProducts()
  const collections = getCollections()
  const { aboutPreview } = getSiteContent()

  const miditadi = collections.find((c) => c.id === 'miditadi')
  const snapClassic = collections.find((c) => c.id === 'classic')

  const miditadiProducts = products.filter((p) =>
    miditadi?.productIds.includes(p.id)
  )
  const snapProducts = products.filter((p) =>
    snapClassic?.productIds.includes(p.id)
  )

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative flex min-h-[90vh] flex-col overflow-hidden bg-brand-black md:min-h-[85vh]">
        <img
          src={HERO_IMG}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />

        <div className="container relative z-10 flex flex-1 flex-col justify-end pb-16 pt-20 md:pt-28">
          <p className="bracket-label text-zinc-500">Crafted with Vision</p>

          {/* Mobile headline: "Born on Vietnamese Streets" */}
          <div className="mt-4 md:hidden">
            <p className="text-[clamp(2.5rem,12vw,5rem)] font-black uppercase leading-none tracking-tight text-white">
              Born on
            </p>
            <p className="text-[clamp(2.5rem,12vw,5rem)] font-black uppercase leading-none tracking-tight text-white">
              Vietnamese
            </p>
            <p className="inline-block text-[clamp(2.5rem,12vw,5rem)] font-black uppercase leading-none tracking-tight">
              <span className="bg-brand-yellow px-1 text-brand-black">Streets</span>
            </p>
          </div>

          {/* Desktop headline: kinetic "Make Yourself" */}
          <div className="mt-4 hidden overflow-hidden md:block">
            <p className="font-black uppercase leading-none tracking-tight text-white opacity-10 text-[clamp(2rem,8vw,6rem)]">
              Make Yourself
            </p>
            <p className="font-black uppercase leading-none tracking-tight text-white opacity-30 text-[clamp(2rem,8vw,6rem)]">
              Make Yourself
            </p>
            <p className="font-black uppercase leading-none tracking-tight text-brand-yellow text-[clamp(2rem,8vw,6rem)]">
              Make Yourself
            </p>
          </div>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-400">
            RieNevan tạo ra những đôi giày cho người trẻ Việt Nam — dám thể
            hiện, dám khác biệt, dám bước ra ngoài khuôn mẫu.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button to="/shop" variant="yellow">
              Mua ngay
            </Button>
            <Button to="/about" variant="outline">
              <span className="text-white">Về thương hiệu</span>
            </Button>
          </div>
        </div>
      </section>

      {/* ── LIFESTYLE STRIP (mobile) ── */}
      <section className="relative overflow-hidden bg-brand-black md:hidden">
        <img
          src={LIFESTYLE_IMG}
          alt="TỰ TIN BƯỚC ĐI CÙNG"
          className="h-52 w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <p className="text-sm font-black uppercase leading-tight tracking-wide text-brand-yellow">
            TỰ TIN BƯỚC ĐI CÙNG
          </p>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-yellow">
            TINH THẦN VIỆT
          </p>
        </div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div className="overflow-hidden border-y border-zinc-200 bg-white py-3">
        <div className="flex items-center gap-0 whitespace-nowrap text-xs font-semibold uppercase tracking-widest text-brand-gray">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="shrink-0 px-4">
              RieNevan &bull; Crafted with Vision &bull; Connected by Culture &nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ── EDITORIAL SPLIT (desktop only) ── */}
      <section className="hidden border-b border-zinc-200 bg-white md:block">
        <div className="grid md:grid-cols-2">
          <div className="overflow-hidden">
            <img
              src={LIFESTYLE_IMG}
              alt="RieNevan lifestyle"
              className="h-[480px] w-full object-cover md:h-[600px]"
            />
          </div>
          <div className="flex flex-col justify-center p-10 md:p-16">
            <p className="bracket-label">[ Bộ sưu tập nổi bật ]</p>
            <h2 className="mt-4 text-3xl font-black uppercase leading-none tracking-tight md:text-5xl">
              EZ RUN
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-600">
              Dành cho người mới chạy bộ. Đế E2-Lite cải tiến độ đàn hồi,
              giữ vững ổn định từng bước chạy.
            </p>
            <div className="mt-8">
              <Button to="/product/ezrun-sport">Khám phá ngay</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── MIDITADI COLLECTION ── */}
      <section className="border-b border-zinc-200 bg-brand-offwhite py-10 md:py-20">
        <div className="container">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="bracket-label">[ RieNevan MIDITADI ]</p>
              <h2 className="mt-2 text-xl font-black uppercase tracking-tight md:text-4xl">
                MIDITADI
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs font-semibold uppercase tracking-widest text-brand-gray hover:text-brand-black"
            >
              Xem thêm →
            </Link>
          </div>

          {/* Mobile: 3-col compact grid */}
          <div className="grid grid-cols-3 gap-1 md:hidden">
            {miditadiProducts.slice(0, 3).map((product) => (
              <Link key={product.id} to={`/product/${product.slug}`} className="block aspect-square overflow-hidden bg-zinc-100">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </Link>
            ))}
            {miditadiProducts.length < 3 && (
              <div className="aspect-square bg-brand-black flex items-center justify-center">
                <p className="text-center text-xs font-black uppercase text-brand-yellow leading-tight px-1">
                  MI DI<br />TA DI
                </p>
              </div>
            )}
          </div>

          {/* Desktop: full cards */}
          <div className="hidden gap-4 md:grid md:grid-cols-3">
            {miditadiProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {miditadiProducts.length < 3 && (
              <article className="flex aspect-[4/5] items-center justify-center bg-brand-black p-10 text-center">
                <div>
                  <p className="text-3xl font-black uppercase leading-none text-brand-yellow">
                    MI DI<br />TA DI
                  </p>
                  <p className="mt-3 text-xs text-zinc-400">Mi đi, ta đi.</p>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* ── SNAP CLASSIC 2 COLLECTION ── */}
      <section className="border-b border-zinc-200 bg-white py-10 md:py-20">
        <div className="container">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="bracket-label">[ Snap Classic 2 ]</p>
              <h2 className="mt-2 text-xl font-black uppercase tracking-tight md:text-4xl">
                SNAP CLASSIC 2
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs font-semibold uppercase tracking-widest text-brand-gray hover:text-brand-black"
            >
              Xem thêm →
            </Link>
          </div>

          {/* Mobile: 3-col compact grid */}
          <div className="grid grid-cols-3 gap-1 md:hidden">
            {snapProducts.slice(0, 3).map((product) => (
              <Link key={product.id} to={`/product/${product.slug}`} className="block aspect-square overflow-hidden bg-zinc-100">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </Link>
            ))}
            {snapProducts.length < 3 && (
              <div className="aspect-square bg-zinc-900 flex items-center justify-center">
                <p className="text-center text-xs font-black uppercase text-white leading-tight px-1">
                  THE LAST<br />BLACK<br />THUNDER
                </p>
              </div>
            )}
          </div>

          {/* Desktop: full cards */}
          <div className="hidden gap-4 md:grid md:grid-cols-3">
            {snapProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {snapProducts.length < 3 && (
              <article className="flex aspect-[4/5] items-center justify-center bg-zinc-900 p-10 text-center">
                <p className="text-2xl font-black uppercase leading-tight text-white">
                  THE LAST<br />BLACK<br />THUNDER
                </p>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* ── SOLE TECHNOLOGY STRIP ── */}
      <section className="relative overflow-hidden bg-brand-black py-14 md:py-20">
        <img
          src={SOLE_IMG}
          alt="RieNevan sole technology"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="container relative z-10 text-center">
          <p className="bracket-label text-zinc-500">[ Công nghệ đế ]</p>
          <h2 className="mt-4 text-4xl font-black uppercase leading-none text-white md:text-7xl">
            E-LIGHTWEIGHT
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-zinc-400">
            Tăng cường tối đa độ êm ái và đàn hồi khi di chuyển trên mọi
            địa hình — công nghệ đặc trưng của RieNevan.
          </p>
        </div>
      </section>

      {/* ── ABOUT TEASER ── */}
      <section className="border-t border-zinc-200 bg-brand-offwhite py-10 md:py-20">
        <div className="container">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10">
            <div>
              <p className="bracket-label">[ Câu chuyện ]</p>
              <h2 className="mt-4 text-2xl font-black uppercase leading-tight tracking-tight md:text-5xl">
                {aboutPreview.title}
              </h2>
            </div>
            <div>
              <p className="text-sm leading-relaxed text-zinc-600">
                Rienevan sinh ra từ nhịp sống đường phố Việt Nam - táo bạo,
                nguyên bản và luôn chuyển động. Mọi thiết kế đều mang DNA
                bản lĩnh của người trẻ: dám thể hiện, dám khác biệt, dám
                bước ra khỏi khuôn mẫu.
              </p>
              <div className="mt-6">
                <Button to="/about" variant="outline">
                  Về thương hiệu
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAKE YOURSELF CLOSING ── */}
      <section className="overflow-hidden bg-brand-black py-14 md:py-20">
        <div className="container text-center">
          <p className="font-black uppercase leading-none tracking-tight text-white/10 text-[clamp(1.5rem,7vw,4rem)]">
            Make Yourself
          </p>
          <p className="mt-1 font-black uppercase leading-none tracking-tight text-white/30 text-[clamp(1.5rem,7vw,4rem)]">
            Make Yourself
          </p>
          <p className="mt-1 font-black uppercase leading-none tracking-tight text-brand-yellow text-[clamp(1.5rem,7vw,4rem)]">
            Make Yourself
          </p>
          <p className="mt-6 text-xs uppercase tracking-widest text-zinc-500">
            RieNevan — Crafted with Vision, Connected by Culture
          </p>
          <div className="mt-6 flex justify-center">
            <Button to="/shop" variant="yellow">
              Mua ngay
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
