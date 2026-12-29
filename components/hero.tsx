import { ZaloLink } from "./zalo-link";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 pt-8 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-stretch lg:gap-14 lg:pt-6">
      <div className="lg:self-center lg:py-16">
        <h1 className="text-[2.5rem] leading-[1.14] font-semibold tracking-tight text-balance sm:text-6xl sm:leading-[1.12] xl:text-7xl xl:leading-[1.1]">
          Trang web để khách hiểu quán bạn và nhắn ngay.
        </h1>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-pretty text-muted sm:text-xl sm:leading-relaxed">
          Mình là Duy Phong. Mình thiết kế và làm trang web cho quán và shop nhỏ, từ bản mẫu đầu
          tiên đến lúc trang chạy trên mạng.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <ZaloLink className="px-8 text-lg" />
          <a
            href="#du-an"
            className="py-3 text-lg font-semibold text-accent underline decoration-line decoration-2 underline-offset-8 hover:decoration-accent"
          >
            Xem dự án
          </a>
        </div>
      </div>

      <div className="flex h-80 justify-center overflow-hidden rounded-3xl bg-tint px-6 pt-10 sm:h-[28rem] lg:h-auto lg:max-h-[42rem] lg:pt-14">
        <img
          src="/projects/tan-an-fish-phone.webp"
          alt="Trang web Tân An Fish trên điện thoại: ảnh hồ nuôi, câu giới thiệu và nút đặt hàng"
          width={485}
          height={992}
          fetchPriority="high"
          className="h-auto w-full max-w-72 self-start rounded-t-[2rem] border-8 border-b-0 border-ink lg:max-w-[21rem]"
        />
      </div>
    </section>
  );
}
