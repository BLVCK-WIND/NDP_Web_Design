import { contact } from "@/lib/contact";
import { projects, projectTypeLabels } from "@/lib/projects";
import { ArrowIcon } from "./icons";

const button =
  "inline-flex min-h-13 items-center justify-center rounded-full border-[1.5px] px-7 text-lg font-semibold transition-colors";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl gap-9 px-5 pt-6 sm:px-8 lg:grid-cols-[1.04fr_1fr] lg:items-center lg:gap-10 lg:pt-10">
      <div>
        <h1 className="max-w-[40rem] text-[2.125rem] leading-[1.15] font-bold tracking-[-0.03em] text-balance sm:text-5xl sm:leading-[1.14] xl:text-6xl xl:leading-[1.14]">
          Trang web để khách hiểu quán bạn và nhắn ngay.
        </h1>
        <p className="mt-4 max-w-[33rem] text-lg leading-relaxed text-pretty text-muted sm:mt-6 sm:text-xl sm:leading-relaxed">
          Mình là Duy Phong. Mình thiết kế và làm trang web cho quán và shop nhỏ, từ bản mẫu đầu
          tiên đến lúc trang chạy trên mạng.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
          <a
            href={contact.zaloUrl}
            target="_blank"
            rel="noopener"
            className={`${button} border-ink bg-ink text-white hover:border-accent hover:bg-accent`}
          >
            Nhắn Zalo
            <span className="sr-only"> (mở tab mới)</span>
          </a>
          <a href="#du-an" className={`${button} border-[#b9bcc0] hover:border-ink`}>
            Xem dự án
          </a>
        </div>
      </div>
      <HeroFolder />
    </section>
  );
}

const sheet =
  "absolute h-auto rounded-lg border-4 border-white shadow-[0_8px_26px_rgb(20_24_30/0.14)] sm:rounded-2xl sm:border-[6px]";

/** Ảnh ở đây là ảnh chụp trang Tân An Fish. Bấm vào thì mở thư mục dự án bên dưới. */
function HeroFolder() {
  const project = projects.find((item) => item.slug === "tan-an-fish");
  if (!project) return null;

  return (
    <a
      href={`#${project.slug}`}
      className="relative mx-auto block aspect-[620/540] w-full max-w-[40rem] rounded-[1.25rem] sm:rounded-[2rem]"
    >
      <span
        aria-hidden="true"
        className="absolute top-[24%] left-0 h-[24%] w-[36%] rounded-t-[1.25rem] bg-folder-dark sm:rounded-t-[2rem]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-[31%] bottom-0 rounded-[1.25rem] rounded-tl-none bg-folder-dark sm:rounded-[2rem] sm:rounded-tl-none"
      />
      <img
        src="/projects/tan-an-fish-san-pham.webp"
        alt=""
        width={800}
        height={450}
        className={`${sheet} top-[8%] right-[4%] w-[60%] rotate-3`}
      />
      <img
        src="/projects/tan-an-fish-desktop-nho.webp"
        alt=""
        width={900}
        height={537}
        className={`${sheet} top-[34%] left-[5%] w-[70%] -rotate-2`}
      />
      <img
        src="/projects/tan-an-fish-phone.webp"
        alt=""
        width={485}
        height={992}
        className={`${sheet} top-[21%] right-[5%] w-[24%] rotate-4`}
      />
      <span className="absolute inset-x-0 bottom-0 flex h-[27%] items-center justify-between rounded-[1.25rem] bg-folder px-5 shadow-[0_-4px_14px_rgb(20_24_30/0.07)] sm:rounded-[2rem] sm:px-8">
        <span>
          <span className="block text-xl font-bold tracking-tight sm:text-3xl">{project.name}</span>
          <span className="block sm:text-lg">{projectTypeLabels[project.type]}</span>
        </span>
        <ArrowIcon className="size-6 text-accent sm:size-7" />
      </span>
    </a>
  );
}
