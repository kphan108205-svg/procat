# procat

Công cụ dòng lệnh (CLI) gọn nhẹ, không phụ thuộc thư viện ngoài (zero-dependency), giúp đọc, nối nội dung nhiều file hoặc toàn bộ thư mục kèm thanh tiêu đề ngăn cách rõ ràng — tối ưu cho việc chia sẻ ngữ cảnh mã nguồn cho AI hoặc xem nhanh trên terminal.

## Tính năng nổi bật

- **Zero-dependency:** Xây dựng hoàn toàn bằng các module lõi của Node.js (`node:fs`, `node:path`, `node:child_process`).
- **Quét thư mục đệ quy thông minh:** Tự động duyệt sâu vào các thư mục con, loại bỏ trùng lặp và bỏ qua các thư mục/file không cần thiết (`node_modules`, `.git`, `dist`, `.DS_Store`, `package-lock.json`).
- **Tự động nhận diện file nhị phân:** Kiểm tra 512 byte đầu tiên để bỏ qua các file hình ảnh, file thực thi, tránh làm hỏng định dạng văn bản.
- **Đánh số dòng căn lề (`-n`):** Hỗ trợ đánh số thứ tự từng dòng code thẳng hàng cho mỗi file.
- **Tích hợp Clipboard (`-c`):** Đẩy thẳng toàn bộ nội dung đã định dạng vào bộ nhớ đệm (Windows) để dán ngay lập tức.
- **Xuất ra file (`-o`):** Lưu kết quả ra file mới và tự động loại trừ chính file đích nếu chạy lại nhiều lần.

## Yêu cầu hệ thống

- [Node.js](https://nodejs.org/) phiên bản 18 trở lên.
- Hệ điều hành Windows (tính năng `-c` sử dụng tiện ích `clip` mặc định của Windows).

## Cài đặt

1. Clone repository về máy:
   ```bash
   git clone [https://github.com/](https://github.com/)<username>/procat.git
   cd procat
   ```

2. Liên kết lệnh toàn cục (Global CLI) bằng `npm`:
   ```bash
   npm link
   ```

*(Để gỡ cài đặt lệnh toàn cục bất cứ lúc nào, chạy `npm unlink -g procat`).*

## Cách sử dụng

Cú pháp tổng quát:
```bash
procat [options] <file_hoặc_thư_mục...>
```

### Danh sách các cờ (Options)

| Cờ ngắn | Cờ dài | Mô tả |
| :--- | :--- | :--- |
| `-h` | `--help` | Hiển thị hướng dẫn sử dụng |
| `-n` | `--line-numbers` | Đánh số thứ tự từng dòng code |
| `-c` | `--copy` | Copy kết quả vào clipboard |
| `-o <file>` | `--output <file>` | Ghi kết quả ra một file mới |

### Ví dụ

- **Đọc một hoặc nhiều file cụ thể:**
  ```bash
  procat package.json src/parser.js
  ```

- **Quét toàn bộ thư mục hiện tại và in ra terminal:**
  ```bash
  procat .
  ```

- **Đọc toàn bộ thư mục `src/`, đánh số dòng và copy thẳng vào clipboard:**
  ```bash
  procat -n -c src/
  ```

- **Gom toàn bộ dự án và lưu ra file `context.txt`:**
  ```bash
  procat . -o context.txt
  ```

## Cấu trúc dự án

```text
procat/
├── bin/
│   └── cli.js          # Điểm vào (Entry point) điều phối luồng chạy CLI
├── src/
│   ├── parser.js       # Phân tích tham số và các cờ dòng lệnh
│   ├── walker.js       # Duyệt đệ quy thư mục, lọc file rác và file nhị phân
│   └── formatter.js    # Định dạng tiêu đề và đánh số dòng
├── package.json
└── README.md
```