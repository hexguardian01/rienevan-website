import { Button } from '../components/ui/Button'

const COLLAB_IMG =
  'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1400&q=80'
const STREET_IMG =
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80'

export function AboutPage() {
  return (
    <>
      {/* ── HERO BAND ── */}
      <section className="relative overflow-hidden bg-brand-black pb-16 pt-20 md:pb-24 md:pt-32">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <p className="bracket-label text-zinc-500">[ Câu chuyện ]</p>
            <h1 className="mt-4 font-black uppercase leading-none tracking-tight text-white text-[clamp(2.5rem,7vw,6rem)]">
              About<br />us
            </h1>
          </div>
        </div>
        {/* Decorative corner lines */}
        <div className="absolute left-5 top-1/2 h-20 w-px bg-zinc-700" />
        <div className="absolute right-5 top-1/2 h-20 w-px bg-zinc-700" />
      </section>

      {/* ── BRAND STORY ── */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="grid md:grid-cols-2">
          <div className="overflow-hidden">
            <img
              src={STREET_IMG}
              alt="Street culture"
              className="h-[480px] w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-10 md:p-16">
            <h2 className="text-2xl font-black uppercase leading-tight tracking-tight md:text-4xl">
              Sinh ra từ đường phố Việt Nam
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-zinc-600">
              Rienevan sinh ra từ nhịp sống đường phố Việt Nam — táo bạo,
              nguyên bản và luôn chuyển động. Mọi thiết kế đều mang DNA bản
              lĩnh của người trẻ: dám thể hiện, dám khác biệt, dám bước ra
              khỏi khuôn mẫu.
            </p>
            <div className="mt-8">
              <Button to="/shop">Xem sản phẩm</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── HORIZONTAL RULE ── */}
      <div className="relative border-t border-zinc-200">
        <div className="absolute left-4 -top-2.5 h-5 w-5 rounded-full border border-zinc-200 bg-white" />
        <div className="absolute right-4 -top-2.5 h-5 w-5 rounded-full border border-zinc-200 bg-white" />
      </div>

      {/* ── COLLABORATION ── */}
      <section className="bg-brand-offwhite py-14 md:py-20">
        <div className="container">
          <div className="grid items-start gap-10 md:grid-cols-2">
            <div>
              <p className="bracket-label">[ Cộng tác ]</p>
              <p className="mt-5 text-sm leading-relaxed text-zinc-700">
                Rienevan tạo ra những hợp tác mang dấu ấn riêng — kết nối
                những nhà sáng tạo, nghệ sĩ, vận động viên, fashion icons và
                các nhà định hình văn hoá Việt Nam với một thương hiệu luôn
                đặt tính độc bản lên hàng đầu.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                Chúng tôi không chỉ làm việc với cộng sự; chúng tôi đồng xây
                dựng giá trị, câu chuyện và ảnh hưởng văn hoá.
              </p>
            </div>
            <div>
              <p className="text-sm leading-relaxed text-zinc-700">
                Từ những phối màu giới hạn, chất liệu được chọn lọc đến các
                thiết kế mang đậm DNA đường phố Việt Nam, mỗi collaboration
                là sự giao thoa giữa thời trang, nghệ thuật, lifestyle và bản
                sắc cá nhân.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                Những cú bắt tay của Rienevan là nơi các thế giới gặp nhau —
                tạo nên sản phẩm độc quyền, tạo nên dấu ấn, tạo nên di sản
                của sự sáng tạo Việt.
              </p>
            </div>
          </div>

          {/* Collaboration image */}
          <div className="mt-12">
            <img
              src={COLLAB_IMG}
              alt="RieNevan collaboration"
              className="h-80 w-full object-cover md:h-[480px]"
            />
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section className="bg-brand-black py-14 md:py-20">
        <div className="container text-center">
          <p className="font-black uppercase leading-none tracking-tight text-brand-yellow text-[clamp(2rem,6vw,5rem)]">
            Make Yourself
          </p>
          <p className="mx-auto mt-5 max-w-md text-sm text-zinc-400">
            RieNevan — Crafted with Vision, Connected by Culture
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button to="/shop" variant="yellow">
              Cửa hàng
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
