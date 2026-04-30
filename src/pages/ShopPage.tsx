import { Link } from 'react-router-dom'
import { ProductCard } from '../components/product/ProductCard'
import { getProducts } from '../data'

export function ShopPage() {
  const products = getProducts()

  return (
    <>
      {/* ── PAGE HEADER ── */}
      <div className="border-b border-zinc-200 bg-white">
        <div className="container py-8 md:py-14">
          {/* Mobile: yellow centered title */}
          <h1 className="text-center text-2xl font-black uppercase tracking-tight text-brand-yellow md:hidden">
            Tất cả sản phẩm
          </h1>

          {/* Desktop: large two-col heading */}
          <div className="hidden items-end gap-6 md:grid md:grid-cols-2">
            <h1 className="text-3xl font-black uppercase leading-none tracking-tight md:text-6xl">
              Tất cả<br />sản phẩm
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-zinc-600">
              Từng đôi giày đều được tạo nên để đồng hành cùng sự tự tin và
              phong cách của bạn. Không ồn ào, nhưng luôn nổi bật. Không rập
              khuôn, nhưng luôn dẫn đầu.
            </p>
          </div>
        </div>
      </div>

      {/* ── PRODUCT GRID ── */}
      <div className="container py-4 md:py-10">
        {/* Mobile: tight 3-column compact squares */}
        <div className="grid grid-cols-3 gap-1 md:hidden">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.slug}`}
              className="block aspect-square overflow-hidden bg-zinc-100"
            >
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </Link>
          ))}
          {/* Brand filler tiles */}
          <div className="aspect-square bg-brand-black flex items-center justify-center">
            <p className="text-center text-[10px] font-black uppercase leading-tight text-brand-yellow px-1">
              RN541<br />ALLWHITE
            </p>
          </div>
          <div className="aspect-square bg-zinc-800 flex items-center justify-center">
            <p className="text-center text-[10px] font-black uppercase leading-tight text-white px-1">
              EZ RUN<br />SPORT
            </p>
          </div>
          <div className="aspect-square bg-zinc-900 flex items-center justify-center">
            <p className="text-center text-[10px] font-black uppercase leading-tight text-brand-yellow px-1">
              EZ<br />BOOST
            </p>
          </div>
        </div>

        {/* Desktop: full product cards */}
        <div className="hidden gap-4 md:grid md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          <article className="flex aspect-[4/5] items-center justify-center bg-brand-black">
            <p className="text-center text-2xl font-black uppercase leading-tight text-brand-yellow">
              RN541<br />ALLWHITE
            </p>
          </article>
          <article className="flex aspect-[4/5] items-center justify-center bg-zinc-800">
            <p className="text-center text-2xl font-black uppercase leading-tight text-white">
              EZ RUN<br />SPORT
            </p>
          </article>
        </div>
      </div>
    </>
  )
}
