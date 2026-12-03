# procat

Công cụ CLI viết bằng Node.js thuần (zero-dependency) dùng để đọc và nối nội dung nhiều file hoặc thư mục kèm thanh tiêu đề ngăn cách.

## Cài đặt

Yêu cầu Node.js >= 18 (hỗ trợ Windows cho cờ `-c`).

```bash
git clone https://github.com/kphan108205-svg/procat.git
cd procat
npm link
```

Gỡ cài đặt:

```bash
npm unlink -g procat
```

## Sử dụng

```bash
procat [options] <files_or_dirs...>
```

### Options

| Cờ                      | Mô tả                                |
| :---------------------- | :----------------------------------- |
| `-h`, `--help`          | Hiển thị hướng dẫn sử dụng           |
| `-n`, `--line-numbers`  | Đánh số thứ tự từng dòng             |
| `-c`, `--copy`          | Copy kết quả vào clipboard (Windows) |
| `-o`, `--output <file>` | Ghi kết quả ra file                  |

### Ví dụ

```bash
# Đọc file cụ thể
procat package.json src/parser.js

# Quét toàn bộ thư mục hiện tại (bỏ qua node_modules, .git, dist, file nhị phân)
procat .

# Đánh số dòng và copy vào clipboard
procat -n -c src/

# Xuất ra file
procat . -o output.txt
```
