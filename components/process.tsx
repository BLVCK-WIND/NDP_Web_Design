const steps = [
  {
    title: "Trao đổi",
    text: "Bạn kể về quán, khách của bạn là ai và bạn cần trang web làm gì.",
  },
  {
    title: "Làm bản mẫu",
    text: "Mình dựng bản xem thử để bạn mở ngay trên điện thoại.",
  },
  { title: "Chỉnh sửa", text: "Bạn góp ý trên bản xem thử, mình sửa lại theo góp ý." },
  { title: "Đưa lên mạng", text: "Trang chạy trên mạng, bạn có link để gửi cho khách." },
];

export function Process() {
  return (
    <section
      id="cach-lam-viec"
      className="mx-auto max-w-7xl scroll-mt-6 px-5 pt-16 pb-14 sm:px-8 lg:pt-28 lg:pb-24"
    >
      <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-5xl">Cách làm việc</h2>
      <ol className="mt-7 grid gap-x-10 gap-y-7 md:grid-cols-2 lg:mt-11 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4 lg:block">
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-folder text-lg font-bold lg:size-12 lg:text-xl"
            >
              {index + 1}
            </span>
            <div className="pt-1.5 lg:pt-5">
              <h3 className="text-xl font-bold tracking-tight lg:text-2xl">{step.title}</h3>
              <p className="mt-1 text-lg leading-relaxed text-pretty text-muted lg:mt-2">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
