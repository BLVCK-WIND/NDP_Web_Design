import type { Metadata } from "next";
import { ArrowIcon, TabEdge } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { contact } from "@/lib/contact";

const githubUrl = "https://github.com/BLVCK-WIND";
const cyberNetUrl = `${githubUrl}/CyberNet`;
// Bản CV không có số điện thoại. Đừng thay bằng bản gốc: repo và trang này đều công khai.
const cvUrl = "/cv/nguyen-duy-phong-java-backend.pdf";

export const metadata: Metadata = {
  title: "Nguyễn Duy Phong | Junior Java Backend",
  description:
    "Nguyễn Duy Phong, cử nhân CNTT chuyên ngành Công nghệ Phần mềm, đang tìm việc Junior Java Backend. Kỹ năng, dự án CyberNet và CV.",
};

const skills = [
  {
    title: "Tự làm",
    text: "Phân tích nghiệp vụ, viết đặc tả, điều phối AI, kiểm thử bằng DevTools, code nhỏ như CRUD, lọc, tìm kiếm.",
  },
  {
    title: "Dùng trong dự án, có AI hỗ trợ",
    text: "Java 17, Spring Boot, Spring Data JPA, MySQL 8, Docker Compose.",
  },
];

const cyberNetFacts = [
  {
    title: "Mình làm",
    text: "Đặc tả, thiết kế, tiêu chí nghiệm thu, chạy thử các luồng chính.",
  },
  { title: "AI làm", text: "Viết code và test theo đặc tả." },
  {
    title: "Hiện trạng",
    text: "Chạy được trên máy với dữ liệu mẫu, còn vài lỗi đang sửa.",
  },
];

const contactRows = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, newTab: false },
  { label: "GitHub", value: "BLVCK-WIND", href: githubUrl, newTab: true },
];

const heading = "text-3xl font-bold tracking-[-0.03em] sm:text-5xl";
const darkButton =
  "inline-flex min-h-13 items-center gap-2.5 rounded-full bg-ink px-7 text-lg font-semibold text-white transition-colors hover:bg-accent";

/** Trang tĩnh cho nhà tuyển dụng: không có state, không gọi API. */
export default function AboutPage() {
  return (
    <>
      <SiteHeader about />
      <main className="mx-auto max-w-7xl px-5 sm:px-8">
        <Intro />
        <Skills />
        <CyberNet />
        <ExperienceAndContact />
      </main>
    </>
  );
}

function Intro() {
  return (
    <section className="pt-8 sm:pt-12 lg:pt-20">
      <h1 className="text-[2.125rem] leading-[1.15] font-bold tracking-[-0.03em] text-balance sm:text-5xl xl:text-6xl">
        Nguyễn Duy Phong
      </h1>
      <p className="mt-4 max-w-[46rem] text-lg leading-relaxed text-pretty text-muted sm:mt-6 sm:text-2xl sm:leading-relaxed">
        Mình là Nguyễn Duy Phong, cử nhân CNTT chuyên ngành Công nghệ Phần mềm, đang tìm việc Junior
        Java Backend. Mình viết đặc tả nghiệp vụ, thiết kế hệ thống, giao AI viết code theo đặc tả
        rồi tự chạy thử.
      </p>
    </section>
  );
}

function Skills() {
  return (
    <section className="pt-16 lg:pt-28">
      <h2 className={heading}>Kỹ năng</h2>
      <dl className="mt-6 grid gap-x-16 gap-y-7 sm:mt-10 md:grid-cols-2">
        {skills.map((skill) => (
          <div key={skill.title} className="border-t-[1.5px] border-folder-dark pt-5">
            <dt className="text-xl font-bold tracking-tight lg:text-2xl">{skill.title}</dt>
            <dd className="mt-2 text-lg leading-relaxed text-pretty text-muted">{skill.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Cùng kiểu với thư mục đang mở ở trang chủ, nhưng không đóng mở. */
function CyberNet() {
  return (
    <section className="-mx-2 pt-16 sm:mx-0 lg:pt-28">
      <div className="flex h-9 text-folder sm:h-11">
        <p className="-mb-px flex min-w-28 items-center rounded-tl-2xl bg-current pl-5 text-sm font-semibold sm:min-w-44 sm:rounded-tl-3xl sm:pl-7 sm:text-base">
          <span className="text-ink">Dự án</span>
        </p>
        <TabEdge side="right" />
      </div>
      <div className="rounded-2xl rounded-tl-none bg-folder px-2 pb-2 sm:rounded-3xl sm:rounded-tl-none sm:px-4 sm:pb-4">
        <h2 className="px-3 py-4 text-2xl font-bold tracking-tight sm:py-6 sm:text-4xl">CyberNet</h2>
        <div className="grid gap-7 rounded-xl bg-white p-4 sm:rounded-2xl sm:p-7 lg:grid-cols-2 lg:grid-rows-[1fr_auto] lg:gap-x-16 lg:p-10">
          <p className="text-lg leading-relaxed text-pretty sm:text-xl sm:leading-relaxed">
            Hệ thống quản lý tiệm net: khách quét QR gọi món, mua giờ; nhân viên quản lý máy; chủ quán
            xem doanh thu.
          </p>
          <dl className="grid gap-5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {cyberNetFacts.map((fact) => (
              <div key={fact.title}>
                <dt className="text-lg font-bold tracking-tight">{fact.title}</dt>
                <dd className="mt-0.5 text-lg leading-relaxed text-pretty text-muted">{fact.text}</dd>
              </div>
            ))}
          </dl>
          <a
            href={cyberNetUrl}
            target="_blank"
            rel="noopener"
            className={`${darkButton} justify-self-start`}
          >
            Xem trên GitHub
            <span className="sr-only"> (CyberNet, mở tab mới)</span>
            <ArrowIcon className="size-4.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ExperienceAndContact() {
  return (
    <section
      id="lien-he"
      className="mt-16 grid gap-12 border-t-[1.5px] border-line pt-12 pb-14 lg:mt-28 lg:grid-cols-2 lg:gap-16 lg:pt-20 lg:pb-24"
    >
      <div>
        <h2 className={heading}>Kinh nghiệm</h2>
        <p className="mt-6 text-xl font-bold tracking-tight sm:mt-8 lg:text-2xl">
          Thực tập sinh Java Backend
        </p>
        <p className="mt-1 text-lg leading-relaxed text-muted">
          Odinbi Software, Đà Nẵng
          <br />
          2025–2026
        </p>
      </div>
      <div>
        <h2 className={heading}>Liên hệ</h2>
        <ul className="mt-6 sm:mt-8">
          {contactRows.map((row) => (
            <li key={row.href} className="border-t-[1.5px] border-folder-dark">
              <a
                href={row.href}
                {...(row.newTab && { target: "_blank", rel: "noopener" })}
                className="group flex items-center justify-between gap-4 py-4 sm:py-5"
              >
                <span>
                  <span className="block text-muted">{row.label}</span>
                  <span className="mt-0.5 block text-xl font-bold tracking-tight group-hover:text-accent sm:text-2xl">
                    {row.value}
                  </span>
                </span>
                {row.newTab && <span className="sr-only">(mở tab mới)</span>}
                <ArrowIcon className="size-5 shrink-0 text-accent sm:size-6" />
              </a>
            </li>
          ))}
        </ul>
        <a href={cvUrl} download className={`${darkButton} mt-5`}>
          Tải CV (PDF)
        </a>
      </div>
    </section>
  );
}
