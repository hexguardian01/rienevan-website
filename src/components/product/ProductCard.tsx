import { Link } from 'react-router-dom'
import type { Product } from '../../types'

type ProductCardProps = {
  product: Product
  compact?: boolean
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  return (
    <article className="group bg-white">
      <Link to={`/product/${product.slug}`} className="block overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            compact ? 'aspect-square' : 'aspect-[4/5]'
          }`}
          loading="lazy"
        />
      </Link>
      <div className="border-t border-zinc-100 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-brand-black">
              {product.name}
            </h3>
            <p className="mt-0.5 text-xs text-brand-gray">{product.colorway}</p>
          </div>
          <p className="shrink-0 text-xs font-semibold text-brand-black">
            {new Intl.NumberFormat('vi-VN').format(product.price)}đ
          </p>
        </div>
        <Link
          to={`/product/${product.slug}`}
          className="mt-3 inline-block text-xs font-semibold uppercase tracking-widest text-brand-black underline-offset-4 hover:underline"
        >
          Chi tiết →
        </Link>
      </div>
    </article>
  )
}
