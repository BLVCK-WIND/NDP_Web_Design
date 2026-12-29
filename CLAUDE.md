# NDP Web Design - web cá nhân

## Mục tiêu
Giới thiệu dự án web của Duy Phong để khách tin tưởng và liên hệ.
- Khách chính: chủ quán, shop nhỏ, không rành kỹ thuật.
- Khách phụ: nhà tuyển dụng, có trang Giới thiệu riêng.
- Hành động chính: nhắn Zalo. Phụ: email, form.

## Stack
- Next.js + TypeScript + Tailwind, chạy trên Cloudflare Workers.
- D1: dữ liệu. R2: ảnh, video.
- Phải nằm trong gói miễn phí. Trang khách ưu tiên tĩnh hoặc cache
  vì giới hạn 10 ms CPU/request.
- Tra tài liệu chính thức về phiên bản và cách deploy, không đoán.

## Dữ liệu
- Project: tên, slug, mô tả ngắn, vấn đề đã giải quyết, loại
  (landing page / quản lý / đặt bàn), ảnh bìa, ảnh, video,
  link web đã deploy, trạng thái (nháp / công khai), thứ tự.
- Message: tên, liên hệ, nội dung, thời gian, đã đọc.

## Thiết kế
- Nền sáng, nhiều khoảng trắng, chữ lớn rõ, một màu nhấn.
- Theo tinh thần Apple: tiết chế, nội dung là trung tâm.
  Không sao chép logo, hình ảnh, bố cục của Apple.
- Ưu tiên điện thoại, dùng tốt từ 360px.

## Không làm
Đăng ký tài khoản, blog, bình luận, thanh toán, đa ngôn ngữ.

## Quy tắc làm việc
- Trước mỗi phần, giải thích ngắn: có component nào, state ở đâu,
  gọi API ra sao. Chờ tôi đồng ý rồi mới code.
- Làm từng phần nhỏ, xong thì chỉ tôi cách tự kiểm tra.
- Không bịa dự án, số liệu, đánh giá khách hàng.
  Thiếu thì ghi [CẦN BỔ SUNG].
- Không ghi mật khẩu, token vào code hoặc Git.
- Thiếu thông tin quan trọng thì hỏi, không đoán.
