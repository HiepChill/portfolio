# Quy trình đăng bài Journal

Journal dùng Markdown để bài viết nằm cùng mã nguồn, dễ sao lưu, xem lại thay đổi và triển khai cùng website.

## 1. Tạo bài nháp

```bash
pnpm journal:new "Tên bài viết"
```

Lệnh tạo hai nơi, đồng thời không ghi đè nếu slug đã tồn tại:

- `src/content/journal/<slug>.md`: nội dung bài.
- `public/journal/<slug>/`: ảnh dành riêng cho bài.

## 2. Điền frontmatter

Mỗi bài cần tối thiểu:

```yaml
---
title: "Tên bài viết"
slug: "ten-bai-viet"
publishedAt: "2026-08-18"
excerpt: "Mô tả ngắn xuất hiện trong danh sách Journal."
tags:
  - "data"
  - "ai"
cover: "./journal/ten-bai-viet/cover.webp"
draft: true
---
```

`title`, `slug`, `publishedAt`, `excerpt` và `draft` là bắt buộc. Chỉ `draft: false` mới được xuất bản; thiếu trường này vẫn được website coi là bản nháp để tránh đăng ngoài ý muốn. `publishedAt` phải là ngày hợp lệ theo dạng `YYYY-MM-DD`. `slug` phải duy nhất và trùng chính xác với tên file Markdown. `tags` là danh sách chủ đề giúp nhóm và lọc bài; có thể xóa cả trường này nếu chưa cần. `cover` là tùy chọn; nếu dùng, đường dẫn phải nằm trong `./journal/<slug>/`.

## 3. Thêm ảnh

Chép mọi ảnh local của bài vào `public/journal/<slug>/`. Đường dẫn cover và ảnh trong Markdown đều phải bắt đầu bằng `./journal/<slug>/`; checker không cho một bài dùng nhầm thư mục ảnh của bài khác. Ưu tiên WebP/AVIF đã nén và giữ mỗi ảnh dưới 2 MB.

Ảnh trong bài dùng cú pháp Markdown sau. Phần `"Chú thích ảnh"` (title) sẽ được hiển thị như caption:

```md
![Mô tả ảnh cho accessibility](./journal/ten-bai-viet/bieu-do.webp "Chú thích ảnh")
```

Ảnh cover chỉ khai báo trong frontmatter, không cần chèn lại ở đầu nội dung.

Liên kết sang bài Journal khác dùng đường dẫn route của ứng dụng:

```md
[Đọc bài liên quan](/journal/slug-bai-lien-quan)
```

Chỉ dùng cú pháp ảnh Markdown ở trên; HTML thô trong bài không được render.

## 4. Kiểm tra và xuất bản

Trong lúc viết, giữ `draft: true`. Chạy local để xem trước và kiểm tra nội dung:

```bash
pnpm dev
pnpm journal:check
```

Khi sẵn sàng, đổi thành `draft: false`, rồi chạy:

```bash
pnpm journal:check -- --publish
pnpm build
```

Chế độ `--publish` bỏ qua bài nháp khỏi danh sách xuất bản nhưng vẫn kiểm tra frontmatter và ảnh của mọi bài. Lỗi làm lệnh thất bại; ảnh lớn hơn 2 MB chỉ tạo cảnh báo để bạn tối ưu trước khi deploy.
