import type { Metadata } from "next";
import { CodeWindow, SpecSheet } from "@/components/about/cybernet-art";
import { FloatingCv } from "@/components/about/floating-cv";
import { ProjectDeck } from "@/components/about/project-deck";
import { ScrollFallback } from "@/components/about/scroll-fallback";
import { SkillTabs } from "@/components/about/skill-tabs";
import { ArrowIcon } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { contact } from "@/lib/contact";
import "./effects.css";

const githubUrl = "https://github.com/BLVCK-WIND";
// Bản CV không có số điện thoại. Đừng thay bằng bản gốc: repo và trang này đều công khai.
const cvUrl = "/cv/nguyen-duy-phong-java-backend.pdf";

export const metadata: Metadata = {
  title: "Nguyễn Duy Phong | Junior Java Backend",
  description:
    "Nguyễn Duy Phong, cử nhân CNTT chuyên ngành Công nghệ Phần mềm, đang tìm việc Junior Java Backend. Kỹ năng, dự án CyberNet và CV.",
};

const button =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border-[1.5px] px-7 text-lg font-semibold transition-colors";
const cvButton = `${button} border-accent bg-accent text-white hover:border-ink hover:bg-ink`;

/**
 * Trang tĩnh cho nhà tuyển dụng, bố cục theo CV: dải lụa, ảnh chân dung đè lên dải, hai cột.
 * Từ 768px là bản máy tính đứng yên. Dưới 768px có ảnh ghim, chồng thẻ, tab và hiệu ứng vào/ra.
 */
export default function AboutPage() {
  return (
    <div id="gioi-thieu" className="overflow-x-clip">
      <Hero />
      <main className="relative z-2 mx-auto max-w-7xl bg-[#fefeff] px-5 sm:px-8 md:grid md:grid-cols-[minmax(0,0.595fr)_minmax(0,1fr)] md:gap-x-10 md:pt-14 md:pb-24 lg:gap-x-24">
        <div className="flex flex-col gap-14 pt-6 md:order-2 md:pt-0">
          <Experience />
          <CyberNet />
        </div>
        <div className="flex flex-col gap-14 pt-14 pb-16 md:pt-0 md:pb-0">
          <section>
            <div className="sink">
              <Heading>Kỹ năng</Heading>
            </div>
            <SkillTabs />
          </section>
          <Education />
        </div>
      </main>
      <Contact />
      <FloatingCv cvUrl={cvUrl} className={cvButton} />
      <ScrollFallback />
    </div>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <>
      <h2 className="rise text-[1.625rem] leading-tight font-bold tracking-tight uppercase md:text-3xl">
        {children}
      </h2>
      <Rule className="mt-2.5 md:mt-3.5" />
    </>
  );
}

function Rule({ className }: { className: string }) {
  return <div aria-hidden="true" className={`draw h-[1.5px] bg-[#9c89de] ${className}`} />;
}

/**
 * Điện thoại: phần trên ghim lại, tờ giới thiệu trượt lên phủ dần.
 * Từ 768px: các khối trong .hero-stage thành ô của lưới, ảnh chân dung đè lên mép dải lụa.
 */
function Hero() {
  return (
    <div className="relative [--band:11.5rem] lg:[--band:17rem] xl:[--band:21.5rem]">
      <div className="mx-auto max-w-7xl md:grid md:grid-cols-[minmax(0,0.595fr)_minmax(0,1fr)] md:grid-rows-[5.75rem_var(--band)_auto] md:gap-x-10 md:px-8 lg:gap-x-24">
        <div className="top-0 overflow-hidden max-md:sticky max-md:h-[min(calc(100svh-7rem),45rem)] max-md:min-h-[29rem] md:contents">
          <div className="hero-stage flex h-full flex-col px-5 sm:px-8 md:contents">
            <div
              aria-hidden="true"
              className="silk absolute inset-x-0 top-0 h-[62%] md:h-[calc(5.75rem+var(--band))]"
            />
            <div className="relative -mx-5 sm:-mx-8 md:col-span-2">
              <SiteHeader about />
            </div>
            <p className="relative px-1.5 pt-1 max-md:mx-auto max-md:w-full max-md:max-w-104 md:col-start-2 md:row-start-2 md:self-center md:px-0">
              <span className="sr-only">Java Backend Developer</span>
              <img
                src="/about/java-backend.webp"
                alt=""
                width={1600}
                height={136}
                className="h-auto w-full max-w-176"
              />
              <img
                src="/about/developer.webp"
                alt=""
                width={1055}
                height={148}
                className="mt-2.5 ml-[16%] h-auto w-[83%] max-w-146 md:mt-6"
              />
            </p>
            <div className="relative mt-4.5 mb-0 min-h-0 flex-1 overflow-hidden bg-[#dcdbe0] max-md:mx-auto max-md:w-full max-md:max-w-104 md:col-start-1 md:row-span-2 md:row-start-2 md:m-0 md:self-start">
              <img
                src="/about/chan-dung.webp"
                alt="Ảnh chân dung của Nguyễn Duy Phong"
                width={941}
                height={1672}
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_30%] md:h-auto"
              />
            </div>
          </div>
        </div>
        <div className="relative z-1 bg-[#fefeff] px-5 pt-3.5 pb-12 max-md:rounded-t-[1.625rem] max-md:shadow-[0_-12px_30px_rgb(28_22_51/0.13)] sm:px-8 md:col-start-2 md:row-start-3 md:flex md:flex-col md:justify-between md:gap-8 md:bg-transparent md:px-0 md:pt-8 md:pb-0">
          <div>
            <div aria-hidden="true" className="mx-auto mb-4 h-1 w-11 rounded-full bg-folder md:hidden" />
            <h1 className="text-[clamp(1.9rem,9.4vw,2.4rem)] leading-tight font-bold tracking-[-0.03em] whitespace-nowrap md:text-[2.5rem] lg:text-5xl xl:text-[3.9rem]">
              Nguyễn Duy Phong
            </h1>
            <div aria-hidden="true" className="mt-3 h-[1.5px] bg-[#9c89de] md:mt-4" />
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-pretty text-muted md:mt-5 md:text-lg md:leading-relaxed xl:text-xl xl:leading-relaxed">
              Mình là Nguyễn Duy Phong, cử nhân CNTT chuyên ngành Công nghệ Phần mềm, đang tìm việc
              Junior Java Backend. Mình phân tích nghiệp vụ, viết đặc tả, thiết kế hệ thống, điều phối
              AI triển khai và kiểm thử kết quả.
            </p>
          </div>
          <div className="mt-3 flex flex-col items-start gap-4 md:mt-0 xl:flex-row xl:items-center xl:justify-between">
            <p className="flex flex-col text-muted xl:flex-row xl:gap-x-7">
              <a href={`mailto:${contact.email}`} className="py-2 hover:text-accent">
                {contact.email}
              </a>
              <a href={githubUrl} target="_blank" rel="noopener" className="py-2 hover:text-accent">
                GitHub · BLVCK-WIND<span className="sr-only"> (mở tab mới)</span>
              </a>
            </p>
            <a id="tai-cv" href={cvUrl} download className={cvButton}>
              Tải CV (PDF)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section className="sink">
      <Heading>Kinh nghiệm</Heading>
      <div className="from-left mt-6 flex gap-4.5 md:mt-6">
        <span
          aria-hidden="true"
          className="mt-2 ml-1 size-3.5 shrink-0 rounded-full bg-accent shadow-[0_0_0_0.3rem_var(--color-folder)] md:hidden"
        />
        <div className="flex-1">
          <div className="flex-wrap items-baseline justify-between gap-x-4 md:flex">
            <h3 className="text-lg font-semibold md:text-xl">Thực tập sinh Java Backend</h3>
            <p className="text-muted max-md:hidden md:text-lg">2025–2026</p>
          </div>
          <p className="text-muted md:mt-0.5 md:text-lg">Odinbi Software, Đà Nẵng</p>
          <p className="text-muted md:hidden">2025–2026</p>
        </div>
      </div>
    </section>
  );
}

function CyberNet() {
  return (
    <section>
      <div className="sink">
        <Heading>Dự án</Heading>
        <h3 className="rise mt-5 text-3xl font-bold tracking-tight md:mt-6">CyberNet</h3>
        <p className="rise mt-1.5 text-[1.0625rem] leading-relaxed text-pretty text-muted md:text-lg md:leading-relaxed">
          Hệ thống quản lý tiệm net: khách quét QR gọi món, mua giờ; nhân viên quản lý máy; chủ quán
          xem doanh thu.
        </p>
      </div>
      <div className="sink">
        <div className="grow">
          <div
            aria-hidden="true"
            className="silk relative mt-6 h-80 overflow-hidden rounded-2xl max-md:hidden"
          >
            <SpecSheet className="top-8 -bottom-10 left-[6%] w-[46%] -rotate-3 px-5 py-5" />
            <CodeWindow className="right-[4%] bottom-8 w-[56%] rotate-1 lg:text-[0.8rem]" />
          </div>
          <ProjectDeck />
          <a
            href={`${githubUrl}/CyberNet`}
            target="_blank"
            rel="noopener"
            className={`${button} border-folder-dark hover:border-ink md:mt-7`}
          >
            Xem trên GitHub
            <span className="sr-only"> (CyberNet, mở tab mới)</span>
            <ArrowIcon className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Education() {
  const pill =
    "flex min-h-14 items-center rounded-full border-[1.5px] border-[#a897e6] bg-tint px-6 py-2 text-[1.0625rem] md:text-lg";
  return (
    <section className="sink">
      <Heading>Học vấn</Heading>
      <ul className="mt-6 grid gap-3">
        <li className={`from-left ${pill}`}>Cử nhân CNTT - Phần Mềm</li>
        <li className={`from-right ${pill}`}>Chứng chỉ Tiếng Anh B1</li>
      </ul>
    </section>
  );
}

function Contact() {
  const rows = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, newTab: false },
    { label: "GitHub", value: "BLVCK-WIND", href: githubUrl, newTab: true },
  ];
  return (
    <section id="lien-he" className="relative z-2 overflow-clip bg-folder">
      <div aria-hidden="true" className="cloth silk absolute -inset-[8%]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-5 px-5 pt-12 pb-16 sm:px-8 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-8 md:py-20">
        <h2 className="text-[1.625rem] font-bold tracking-tight uppercase md:text-3xl">Liên hệ</h2>
        {rows.map((row) => (
          <p key={row.label}>
            <span className="block">{row.label}</span>
            <a
              href={row.href}
              {...(row.newTab && { target: "_blank", rel: "noopener" })}
              className="inline-block py-1.5 text-[1.375rem] leading-tight font-bold tracking-tight whitespace-nowrap hover:text-accent xl:text-2xl"
            >
              {row.value}
              {row.newTab && <span className="sr-only"> (mở tab mới)</span>}
            </a>
          </p>
        ))}
        <a href={cvUrl} download className={`${cvButton} max-md:mt-2`}>
          Tải CV (PDF)
        </a>
      </div>
    </section>
  );
}
