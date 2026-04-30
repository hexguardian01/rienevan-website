import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

// Product images from Figma node 8818:15619
const imgMainShoe = 'https://www.figma.com/api/mcp/asset/79ec72db-f08a-43dd-a20d-eeb5b08a23ca'
const imgDetail1 = 'https://www.figma.com/api/mcp/asset/59c39549-35eb-4899-b97a-5e87e7d2d7db'
const imgDetail2 = 'https://www.figma.com/api/mcp/asset/07e018ff-aaeb-4e5d-bdef-ce6eec08b2d9'
const imgDetail3 = 'https://www.figma.com/api/mcp/asset/6cef0288-876a-4999-93d9-e78e97ffeac4'
const imgDetail4 = 'https://www.figma.com/api/mcp/asset/ff9a3219-6667-4453-9beb-220e45a380f6'
const imgDetail5 = 'https://www.figma.com/api/mcp/asset/a4b11c97-139b-4902-b479-cd15d304f432'

const SIZES = ['36', '37', '38', '40', '42']

export function ProductDetailPage() {
  const { slug: _slug } = useParams()
  const [selectedSize, setSelectedSize] = useState('37')
  const [qty, setQty] = useState(1)

  return (
    <div className="bg-white min-h-screen">
      {/* ── Top card: breadcrumb + main product area ────────────── */}
      <div className="border-b border-dashed border-black/50 flex flex-col lg:flex-row">
        {/* Left column: main image */}
        <div className="lg:w-[691px] shrink-0 border-r border-dashed border-black/50 relative">
          {/* Breadcrumb */}
          <div className="absolute top-5 left-5 flex items-center gap-1 font-['Space_Grotesk'] text-[16px]">
            <Link to="/shop" className="text-[#0c0c0c] hover:underline tracking-[-0.64px]">
              Cửa hàng /
            </Link>
            <span className="text-[#0c0c0c]/50 ml-1">RN541 - WHATEVER</span>
          </div>

          {/* Main shoe image with carousel arrows */}
          <div className="relative flex items-center justify-center h-[455px] mt-[68px]">
            <button className="absolute left-3 w-8 h-8 flex items-center justify-center text-[#0c0c0c] hover:text-[#feb101] transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <img src={imgMainShoe} alt="RN541 - WHATEVER" className="w-[455px] h-[455px] object-contain" />
            <button className="absolute right-3 w-8 h-8 flex items-center justify-center text-[#0c0c0c] hover:text-[#feb101] transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Carousel pagination dots */}
          <div className="flex justify-center gap-2 py-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-[#0c0c0c]' : 'bg-[#0c0c0c]/20'}`} />
            ))}
          </div>
        </div>

        {/* Right column: product info */}
        <div className="flex-1 p-5">
          {/* Size guide button — top right */}
          <div className="flex justify-end mb-8">
            <button className="border border-[#0c0c0c] h-[44px] px-6 font-['Space_Grotesk'] font-normal text-[16px] text-[#0c0c0c] hover:bg-[#0c0c0c] hover:text-white transition-colors">
              Size guide
            </button>
          </div>

          <div className="flex flex-col gap-12">
            {/* Name + purchase count */}
            <div className="flex flex-col gap-3">
              <p className="font-['Space_Grotesk'] font-bold text-[24px] text-[#0c0c0c]">
                RN541 - WHATEVER
              </p>
              <p className="font-['Space_Grotesk'] font-medium text-[16px] text-[#0c0c0c]">
                (99,999 lượt mua)
              </p>
            </div>

            {/* Price */}
            <div className="flex flex-col gap-2">
              <p className="font-['Space_Grotesk'] font-medium text-[20px] text-[#0c0c0c]/50 line-through">
                990,000₫
              </p>
              <div className="flex items-center gap-3">
                <p className="font-['Space_Grotesk'] font-bold text-[24px] text-[#0c0c0c]">
                  495,000₫
                </p>
                <div className="border border-[#0c0c0c] px-1 h-[30px] flex items-center justify-center">
                  <span className="font-['Space_Grotesk'] font-medium text-[16px] text-[#0c0c0c]">-50%</span>
                </div>
              </div>
            </div>

            {/* Size selector */}
            <div className="flex flex-col gap-3">
              <p className="font-['Space_Grotesk'] font-medium text-[20px] text-[#0c0c0c]">Kích thước:</p>
              <div className="flex items-center gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-[50px] h-[40px] flex items-center justify-center font-['Space_Grotesk'] font-normal text-[16px] border transition-colors ${
                      selectedSize === size
                        ? 'bg-[#0c0c0c] text-white border-[#0c0c0c]'
                        : 'bg-white text-[#0c0c0c] border-[#0c0c0c]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color swatch */}
            <div className="flex flex-col gap-3">
              <p className="font-['Space_Grotesk'] font-medium text-[20px] text-[#0c0c0c]">Màu sắc</p>
              <div className="flex items-center gap-3">
                <div className="w-[50px] h-[40px] bg-[#f2f2f2] border border-[#0c0c0c]" />
                <div className="w-[50px] h-[40px] border border-transparent" />
              </div>
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex items-end gap-4">
              {/* Quantity control */}
              <div className="flex items-center">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-[50px] h-[50px] border border-[#0c0c0c] flex items-center justify-center font-['Space_Grotesk'] font-medium text-[24px] text-[#0c0c0c] hover:bg-[#0c0c0c] hover:text-white transition-colors"
                >
                  -
                </button>
                <div className="w-[70px] h-[50px] border-y border-[#0c0c0c] flex items-center justify-center font-['Space_Grotesk'] font-medium text-[24px] text-[#0c0c0c]">
                  {qty}
                </div>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-[50px] h-[50px] border border-[#0c0c0c] flex items-center justify-center font-['Space_Grotesk'] font-medium text-[24px] text-[#0c0c0c] hover:bg-[#0c0c0c] hover:text-white transition-colors"
                >
                  +
                </button>
              </div>

              {/* Add to cart button */}
              <button className="flex-1 h-[54px] bg-[#0c0c0c] text-white font-['Space_Grotesk'] font-medium text-[20px] hover:bg-black/80 transition-colors">
                Thêm vào giỏ
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Description + detail images ─────────────────────────── */}
      <div className="flex flex-col lg:flex-row">
        {/* Left: description */}
        <div className="lg:w-[691px] shrink-0 border-r border-dashed border-black/50 p-5">
          <h3 className="font-['Space_Grotesk'] font-bold text-[24px] text-[#0c0c0c] mb-6">
            Thông tin sản phẩm
          </h3>
          <div className="font-['Space_Grotesk'] font-normal text-[16px] text-[#0c0c0c] leading-relaxed space-y-4">
            <p>
              RN541 là dòng sản phẩm sneaker "best seller" của Rienevan, phù hợp cho nhiều hoạt động đi-dạo với chất lượng tiêu chuẩn tốt đảm bảo tiêu thị trường.
            </p>
            <p>
              Với thiết kế lấy cảm hứng từ Trống Đồng Đông Sơn khu vực thổ địa Việt, chất liệu da nhân tạo cao cấp và vải lưới thổi, giúp chân thoáng khí, êm ái khi sử dụng. Được trang bị công nghệ đế E-LIGHTWEIGHT trong cấu trúc đế giày giúp vững chắc tốt đa khi di chuyển trên mọi địa hình.
            </p>
            <div className="mt-4">
              <p className="font-bold mb-2">Đặc điểm:</p>
              <ul className="space-y-1 list-none">
                <li>• Đứng thổi thoáng</li>
                <li>• Phối màu Trắng</li>
                <li>• Chất liệu: Da Cao Cấp / Vải 3D Mesh</li>
                <li>• Công nghệ đế E-LIGHTWEIGHT</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right: detail images stacked */}
        <div className="flex-1">
          {[imgDetail1, imgDetail2, imgDetail3, imgDetail4, imgDetail5].map((src, i) => (
            <div key={i} className="border-b border-dashed border-black/20">
              <img src={src} alt="" className="w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
