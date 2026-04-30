import { Link } from 'react-router-dom'

// Yellow RIENEVAN logo image (inverted/yellow version from Figma)
const imgLogoYellow = 'https://www.figma.com/api/mcp/asset/32fe248a-1979-47a1-b43c-ae22460fca32'

export function Footer() {
  return (
    <footer className="bg-[#0c0c0c] relative h-[331px] overflow-hidden">
      {/* Tagline — top left */}
      <div className="absolute left-5 top-[34px] text-[#feb101] font-['Space_Grotesk'] font-normal text-[16px] leading-normal">
        <p>Crafted with Vision</p>
        <p>Connected by Culture</p>
      </div>

      {/* Yellow logo — bottom left */}
      <div className="absolute left-5 bottom-[34px]">
        <img src={imgLogoYellow} alt="RIENEVAN" className="h-[93px] w-auto object-contain" />
      </div>

      {/* Links column — center */}
      <div className="absolute left-[50%] translate-x-[15px] top-[34px] flex flex-col gap-6 font-['Space_Grotesk'] font-normal text-[16px] leading-normal w-[77px]">
        <p className="text-[#feb101] whitespace-nowrap">[ Liên kết ]</p>
        <div className="flex flex-col gap-1 text-white">
          <Link to="/" className="hover:text-[#feb101] transition-colors">Trang chủ</Link>
          <Link to="/shop" className="hover:text-[#feb101] transition-colors">Cửa hàng</Link>
          <Link to="/about" className="hover:text-[#feb101] transition-colors">About us</Link>
        </div>
        <p className="text-white whitespace-nowrap">Chính sách đổi trả</p>
      </div>

      {/* Social column — right */}
      <div className="absolute right-[calc(100%-1096px)] top-[34px] flex flex-col gap-6 font-['Space_Grotesk'] font-normal text-[16px] leading-normal w-[113px]">
        <p className="text-[#feb101] whitespace-nowrap">[ Mạng xã hội ]</p>
        <div className="flex flex-col gap-1 text-white">
          <a href="#" className="hover:text-[#feb101] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[#feb101] transition-colors">Facebook</a>
          <a href="#" className="hover:text-[#feb101] transition-colors">Shopee</a>
        </div>
        <p className="text-white">+84 777521722</p>
      </div>
    </footer>
  )
}
