import { Link } from 'react-router-dom'

// Actual Figma product images from Shop page grid
const products = [
  { src: 'https://www.figma.com/api/mcp/asset/97eb05e2-e365-4716-98de-02d3011b9e1c', slug: 'miditadi-bacxiu' },
  { src: 'https://www.figma.com/api/mcp/asset/74ee847c-ffb3-4bf2-87ac-83ae4ce1e43d', slug: 'snap-classick-2-white' },
  { src: 'https://www.figma.com/api/mcp/asset/3735c72f-f6b2-46e6-a764-1dff75407bbc', slug: 'rn541-whatever' },
  { src: 'https://www.figma.com/api/mcp/asset/b6d22c09-fd9e-4316-9dae-6445aa139af5', slug: 'miditadi-midi' },
  { src: 'https://www.figma.com/api/mcp/asset/0f9e6d42-6acb-4252-bdd3-0b668a9190b8', slug: 'snap-classick-2-black' },
  { src: 'https://www.figma.com/api/mcp/asset/40e3763f-1e0f-4116-99c6-aedd6540da9b', slug: 'snap-classick-2-thunder' },
  { src: 'https://www.figma.com/api/mcp/asset/af6e45d3-81cd-4bfa-bf29-b131b822cccc', slug: 'miditadi-tadi' },
  { src: 'https://www.figma.com/api/mcp/asset/02d3b6d6-b575-48de-bb2b-4c5a3de9e1f2', slug: 'miditadi-bacxiu' },
  { src: 'https://www.figma.com/api/mcp/asset/bc811f89-50e8-4f94-87c8-1d93522280ac', slug: 'snap-classick-2-white' },
  { src: 'https://www.figma.com/api/mcp/asset/32990d6d-4dec-4348-af94-4724367b7ac8', slug: 'rn541-whatever' },
  { src: 'https://www.figma.com/api/mcp/asset/608bb823-a2aa-4f5f-be9a-1c0e1b735186', slug: 'snap-classick-2-black' },
  { src: 'https://www.figma.com/api/mcp/asset/51e01173-bc21-4325-8894-4886c1612a0b', slug: 'miditadi-tadi' },
  { src: 'https://www.figma.com/api/mcp/asset/02b3fd15-17cb-4333-919d-3a844c6db379', slug: 'miditadi-midi' },
  { src: 'https://www.figma.com/api/mcp/asset/97eb05e2-e365-4716-98de-02d3011b9e1c', slug: 'miditadi-bacxiu' },
  { src: 'https://www.figma.com/api/mcp/asset/3735c72f-f6b2-46e6-a764-1dff75407bbc', slug: 'rn541-whatever' },
  { src: null, slug: '' },
  { src: null, slug: '' },
  { src: null, slug: '' },
]

export function ShopPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Page heading row */}
      <div className="px-5 pt-[144px] pb-0 flex items-start gap-8">
        <h1
          className="font-['Space_Grotesk'] font-medium text-[#feb101] shrink-0"
          style={{ fontSize: '48px', lineHeight: '1.25', letterSpacing: '-0.96px' }}
        >
          Tất cả sản phẩm
        </h1>
        <p className="font-['Space_Grotesk'] font-medium text-[#0c0c0c] text-[20px] leading-normal max-w-[455px] pt-2">
          Từng đôi giày đều được tạo nên để đồng hành cùng sự tự tin và phong cách của bạn. Không ồn ào, nhưng luôn nổi bật. Không rập khuôn, nhưng luôn dẫn đầu.
        </p>
      </div>

      {/* 6-column product grid */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {products.map((product, i) => (
          product.src ? (
            <Link
              key={i}
              to={`/product/${product.slug}`}
              className="relative bg-white border border-dashed border-[rgba(12,12,12,0.5)] aspect-square overflow-hidden group hover:border-[#0c0c0c] transition-colors"
            >
              <div className="absolute inset-[10.65%]">
                <img
                  src={product.src}
                  alt=""
                  className="w-full h-full object-contain"
                />
              </div>
            </Link>
          ) : (
            <div
              key={i}
              className="relative bg-white border border-dashed border-[rgba(12,12,12,0.5)] aspect-square"
            />
          )
        ))}
      </div>
    </div>
  )
}
