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
      className="mx-auto max-w-7xl scroll-mt-6 px-5 py-20 sm:px-8 lg:py-32"
    >
      <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.15]">
        Cách làm việc
      </h2>
      <ol className="mt-8 grid gap-x-10 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[3rem_1fr] border-t border-line py-6 lg:block lg:border-t-2 lg:border-accent lg:pb-0"
          >
            <span
              aria-hidden="true"
              className="text-3xl leading-none font-semibold text-accent lg:text-5xl lg:leading-none"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="text-xl font-semibold lg:mt-8 lg:text-2xl">{step.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-pretty text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
