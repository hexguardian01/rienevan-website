// About page — rebuilt from Figma node 8818:15651

const imgCrowdPhoto = 'https://www.figma.com/api/mcp/asset/32050ae2-64de-42ca-bf9b-8c69b1a7d4df'
const imgLogoYellow = 'https://www.figma.com/api/mcp/asset/0fdd84e4-409f-4635-be37-02f2f2a66b49'

export function AboutPage() {
  return (
    <div className="bg-white">
      {/* ── Brand hero typography ─────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-black/10">
        {/* Empty top band */}
        <div className="h-[220px]" />

        {/* "Crafted With Vision" */}
        <div className="relative overflow-hidden h-[76px]">
          <p
            className="absolute left-1/2 -translate-x-1/2 top-[78px] font-['Space_Grotesk'] font-bold uppercase text-[#0c0c0c] text-center whitespace-nowrap"
            style={{ fontSize: '80px', lineHeight: '50.8px', letterSpacing: '-3.2px' }}
          >
            Crafted With Vision
          </p>
        </div>

        {/* "Connected" + "by Culture." with yellow highlight */}
        <div className="relative flex items-center overflow-hidden h-[100px] mt-0">
          <div className="relative overflow-hidden h-[76px] w-[447px]">
            <p
              className="absolute left-1/2 -translate-x-1/2 top-[78px] font-['Space_Grotesk'] font-bold uppercase text-[#0c0c0c] text-center whitespace-nowrap"
              style={{ fontSize: '80px', lineHeight: '50.8px', letterSpacing: '-3.2px' }}
            >
              Connected
            </p>
          </div>
          <div className="relative overflow-hidden h-[100px] w-[485px]">
            <div className="absolute bg-[rgba(255,194,7,0.8)] h-[100px] left-[31px] top-[123px] w-[454px]" />
            <p
              className="absolute left-1/2 -translate-x-1/2 top-[145px] font-['Space_Grotesk'] font-bold uppercase text-[#0c0c0c] text-center whitespace-nowrap"
              style={{ fontSize: '80px', lineHeight: '50.8px', letterSpacing: '-3.2px' }}
            >
              by Culture.
            </p>
          </div>
        </div>

        {/* Yellow corner markers */}
        <div className="relative h-[21px] my-9">
          <div className="absolute inset-x-0 top-[10px] h-px bg-black/10" />
          <div className="absolute left-[11px] top-[-1px] w-5 h-5 bg-[#feb101]" />
          <div className="absolute right-[11px] top-[-1px] w-5 h-5 bg-[#feb101]" />
        </div>
      </section>

      {/* ── Full-width crowd photo ─────────────────────────────────── */}
      <section className="border-b border-black/10">
        <img
          src={imgCrowdPhoto}
          alt="RieNevan community"
          className="w-full h-[700px] object-cover object-bottom"
        />
      </section>

      {/* ── Story section ─────────────────────────────────────────── */}
      <section className="px-5 py-12 border-b border-black/10">
        <div className="flex items-start justify-between mb-12">
          <p className="font-['Space_Grotesk'] font-bold text-[#feb101] text-[24px] leading-none">
            [ Câu chuyện ]
          </p>
          <p className="font-['Space_Grotesk'] font-bold text-[#feb101] text-[16px] leading-normal uppercase w-[140px]">
            MADE TO LET YOU MAKE YOURSELF
          </p>
        </div>

        {/* Yellow corner markers */}
        <div className="relative h-5 mb-8">
          <div className="absolute inset-x-0 top-[10px] h-px bg-black/10" />
          <div className="absolute left-0 top-0 w-5 h-5 bg-[#feb101]" />
          <div className="absolute right-0 top-0 w-5 h-5 bg-[#feb101]" />
        </div>

        <p
          className="font-['Space_Grotesk'] font-bold text-[#0c0c0c] uppercase leading-tight"
          style={{ fontSize: '42px', letterSpacing: '-0.42px' }}
        >
          Rienevan sinh ra từ nhịp sống đường phố Việt Nam - táo bạo, nguyên bản và luôn chuyển động. Mọi thiết kế đều mang DNA bản lĩnh của người trẻ: dám thể hiện, dám khác biệt, dám bước ra khỏi khuôn mẫu.
        </p>
      </section>

      {/* ── Collaboration section ──────────────────────────────────── */}
      <section className="border-b border-black/10">
        <div className="flex flex-col lg:flex-row">
          {/* Left: yellow logo box */}
          <div className="lg:w-[710px] shrink-0 border-r border-dashed border-black/30">
            <div className="flex items-center justify-center p-12 h-[480px]">
              <img src={imgLogoYellow} alt="RIENEVAN" className="w-full max-w-[400px] h-auto object-contain" />
            </div>
          </div>

          {/* Right: collaboration text */}
          <div className="flex-1 px-8 py-12">
            <p className="font-['Space_Grotesk'] font-bold text-[#feb101] text-[24px] leading-none mb-12">
              [ Cộng tác ]
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-['Space_Grotesk'] font-medium text-[#0c0c0c] text-[16px] leading-normal">
              <p>
                Rienevan tạo ra những hợp tác mang dấu ấn riêng—kết nối những nhà sáng tạo, nghệ sĩ, vận động viên, fashion icons và các nhà định hình văn hoá Việt Nam với một thương hiệu luôn đặt tính độc bản lên hàng đầu.
                <br /><br />
                Chúng tôi không chỉ làm việc với cộng sự; chúng tôi đồng xây dựng giá trị, câu chuyện và ảnh hưởng văn hoá.
              </p>
              <p>
                Từ những phối màu giới hạn, chất liệu được chọn lọc đến các thiết kế mang đậm DNA đường phố Việt Nam, mỗi collaboration là sự giao thoa giữa thời trang, nghệ thuật, lifestyle và bản sắc cá nhân.
                <br /><br />
                Những cú bắt tay của Rienevan là nơi các thế giới gặp nhau—tạo nên sản phẩm độc quyền, tạo nên dấu ấn, tạo nên di sản của sự sáng tạo Việt.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
