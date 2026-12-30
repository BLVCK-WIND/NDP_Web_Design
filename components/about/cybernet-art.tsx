// Hình minh hoạ cho CyberNet: trích đặc tả và mã thật trong repo CyberNet, không phải ảnh màn hình.

export function SpecSheet({ className }: { className?: string }) {
  return (
    <div
      className={`absolute bg-white text-[0.66rem] leading-normal shadow-[0_8px_22px_rgb(28_22_51/0.2)] ${className}`}
    >
      <p className="border-b-[1.5px] border-folder pb-2 text-[0.95rem] leading-tight font-bold">
        Hệ thống Quản lý Tiệm Net Thông Minh
      </p>
      <p className="mt-2 text-xs font-bold">1. Giới thiệu chung</p>
      <p>
        Đây là một hệ thống phần mềm được thiết kế để thay thế cách vận hành thủ công truyền thống
        tại các tiệm net (quán game/internet).
      </p>
      <p className="mt-2 text-xs font-bold">2. Vấn đề thực tế mà hệ thống giải quyết</p>
      <ul className="list-disc pl-3.5">
        <li>
          Khách muốn ăn uống hoặc thêm giờ chơi phải đứng dậy ra quầy, gây gián đoạn trải nghiệm
          chơi.
        </li>
        <li>
          Nhân viên khó theo dõi chính xác máy nào đang có khách, khách đó gọi những gì, đã thanh
          toán chưa.
        </li>
        <li>
          Việc thanh toán tiền mặt dễ xảy ra sai sót hoặc thất thoát nếu không ghi chép rõ ràng.
        </li>
      </ul>
    </div>
  );
}

const type = "text-[#f3c98b]";

export function CodeWindow({ className }: { className?: string }) {
  return (
    <div
      className={`absolute overflow-hidden rounded-xl bg-[#1c1633] font-mono text-[0.68rem] leading-[1.75] text-[#ede9fb] shadow-[0_12px_28px_rgb(28_22_51/0.3)] ${className}`}
    >
      <p className="border-b border-[#352c57] px-4 py-2 text-[#c9bfea]">SessionService.java</p>
      <pre className="px-4 py-2.5 font-[inherit]">
        <span className="text-[#bba7ff]">public</span> <span className={type}>SessionResponse</span>
        {" endSession(\n        "}
        <span className={type}>Long</span>
        {" sessionId) {\n  ...\n  // 1. Cập nhật Session\n  session.setStatus("}
        <span className={type}>Status.ENDED</span>
        {");\n  // 2. Mở khoá máy tính\n  releaseComputer(computer, sessionId);"}
      </pre>
    </div>
  );
}

export function RunningComputer() {
  return (
    <svg
      viewBox="0 0 240 170"
      className="absolute inset-0 m-auto h-[76%] w-auto drop-shadow-[0_12px_18px_rgb(28_22_51/0.22)]"
    >
      <rect x="22" y="8" width="196" height="122" rx="14" fill="#1c1633" />
      <rect x="31" y="17" width="178" height="104" rx="7" fill="#f6f3fe" />
      <path d="M98 130h44l6 24H92z" fill="#c0b1f4" />
      <rect x="70" y="152" width="100" height="10" rx="5" fill="#1c1633" />
      <circle cx="120" cy="69" r="31" fill="#5a41b5" />
      <path
        d="m106 70 10 10 19-21"
        fill="none"
        stroke="#fff"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
