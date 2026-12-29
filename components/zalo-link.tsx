import { contact } from "@/lib/contact";

const styles = {
  solid: "bg-accent text-white hover:bg-accent-dark",
  inverse: "bg-white text-accent-dark hover:bg-tint focus-visible:outline-white",
};

export function ZaloLink({
  variant = "solid",
  className = "",
}: {
  variant?: keyof typeof styles;
  className?: string;
}) {
  return (
    <a
      href={contact.zaloUrl}
      target="_blank"
      rel="noopener"
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      Nhắn Zalo
      <span className="sr-only"> (mở tab mới)</span>
    </a>
  );
}
