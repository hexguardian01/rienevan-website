import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Tag } from '../components/ui/Tag'
import { getProductBySlug, getProducts } from '../data'
import { ProductCard } from '../components/product/ProductCard'

export function ProductDetailPage() {
  const { slug = '' } = useParams()
  const product = useMemo(() => getProductBySlug(slug), [slug])
  const [activeImg, setActiveImg] = useState(0)
  const [size, setSize] = useState<string | null>(null)
  const [qty, setQty] = useState(1)

  const related = useMemo(
    () => getProducts().filter((p) => p.slug !== slug).slice(0, 3),
    [slug]
  )

  if (!product) return <Navigate to="/" replace />

  const prevImg = () =>
    setActiveImg((i) => (i === 0 ? product.images.length - 1 : i - 1))
  const nextImg = () =>
    setActiveImg((i) => (i === product.images.length - 1 ? 0 : i + 1))

  return (
    <>
      {/* ── PRODUCT MAIN ── */}
      <div className="bg-white">
        <div className="container py-6 md:py-14">
          <div className="grid gap-8 lg:grid-cols-2">

            {/* ── GALLERY ── */}
            <div>
              {/* Mobile: swipeable carousel */}
              <div className="relative overflow-hidden bg-brand-offwhite md:hidden">
                <img
                  src={product.images[activeImg] ?? product.images[0]}
                  alt={product.name}
                  className="aspect-[4/3] w-full object-cover"
                />
                {/* Prev / Next */}
                <button
                  type="button"
                  onClick={prevImg}
                  aria-label="Previous"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/70 p-1.5 text-brand-black"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={nextImg}
                  aria-label="Next"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/70 p-1.5 text-brand-black"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                {/* Pagination dots */}
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImg(i)}
                      aria-label={`Image ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        activeImg === i ? 'w-4 bg-brand-black' : 'w-1.5 bg-zinc-400'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Desktop: main + thumbnail strip */}
              <div className="hidden md:block">
                <div className="overflow-hidden bg-brand-offwhite">
                  <img
                    src={product.images[activeImg] ?? product.images[0]}
                    alt={product.name}
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {product.images.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImg(i)}
                      className={`overflow-hidden border-2 transition ${
                        activeImg === i
                          ? 'border-brand-black'
                          : 'border-transparent hover:border-zinc-300'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} view ${i + 1}`}
                        className="aspect-square w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* ── INFO ── */}
            <div className="flex flex-col">
              <p className="bracket-label">{product.colorway}</p>
              <h1 className="mt-2 text-2xl font-black uppercase leading-tight tracking-tight md:text-5xl">
                {product.name}
              </h1>

              {/* Purchase count — mobile only */}
              <p className="mt-1 text-xs text-zinc-400 md:hidden">
                (99,999 lượt mua)
              </p>

              {/* Price */}
              <div className="mt-3 flex items-baseline gap-3">
                <p className="text-xl font-bold md:text-2xl">
                  {new Intl.NumberFormat('vi-VN').format(product.price)}đ
                </p>
                <span className="rounded bg-brand-yellow px-2 py-0.5 text-xs font-bold text-brand-black md:hidden">
                  -10%
                </span>
              </div>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Tag key={tag} label={tag} />
                ))}
              </div>

              {/* Size selector */}
              <div className="mt-6 border-t border-zinc-100 pt-5">
                <p className="bracket-label mb-3">Kích thước:</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`min-w-[2.75rem] border px-3 py-2 text-sm font-semibold transition ${
                        size === s
                          ? 'border-brand-black bg-brand-black text-white'
                          : 'border-zinc-200 bg-white hover:border-brand-black'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div className="mt-4">
                <p className="bracket-label mb-3">Màu sắc</p>
                <div className="h-9 w-9 border-2 border-brand-black bg-white" />
              </div>

              {/* Quantity + Add to cart */}
              <div className="mt-6 flex items-stretch gap-3">
                {/* Quantity */}
                <div className="flex border border-zinc-200">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-10 text-lg font-semibold hover:bg-zinc-50"
                  >
                    −
                  </button>
                  <span className="flex w-10 items-center justify-center text-sm font-semibold">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-10 text-lg font-semibold hover:bg-zinc-50"
                  >
                    +
                  </button>
                </div>

                {/* Add to cart */}
                <button
                  type="button"
                  className="flex-1 bg-brand-black py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-zinc-800"
                >
                  Thêm vào giỏ
                </button>
              </div>

              {/* Buy now */}
              <div className="mt-3 hidden md:block">
                <Button variant="outline">Mua ngay</Button>
              </div>

              {/* Description */}
              <div className="mt-8 border-t border-zinc-100 pt-6">
                <p className="bracket-label mb-3">Thông tin sản phẩm</p>
                <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-600">
                  {product.description}
                </p>
              </div>

              {/* Contact */}
              <p className="mt-6 text-xs text-zinc-400">
                Hotline: +84 777521722
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── RELATED PRODUCTS ── */}
      <div className="border-t border-zinc-200 py-10 md:py-14">
        <div className="container">
          <h2 className="mb-6 text-base font-black uppercase tracking-tight md:text-xl">
            Sản phẩm liên quan
          </h2>

          {/* Mobile: 3-col compact */}
          <div className="grid grid-cols-3 gap-1 md:hidden">
            {related.map((p) => (
              <Link key={p.id} to={`/product/${p.slug}`} className="block aspect-square overflow-hidden bg-zinc-100">
                <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" loading="lazy" />
              </Link>
            ))}
          </div>

          {/* Desktop: full cards */}
          <div className="hidden gap-4 md:grid md:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
