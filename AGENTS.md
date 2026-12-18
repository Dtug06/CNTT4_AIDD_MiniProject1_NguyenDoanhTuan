# Thư viện câu lạc bộ · bản ôn tập với Codex

## Lệnh
- Tìm theo tên sách hoặc tác giả bằng `node scripts/try.js search mang`.
- Chạy `npm test` bằng Node.js 18 trở lên, không cần cài phụ thuộc.
- Dùng `node scripts/try.js books` để xem tồn kho. Mọi thử nghiệm ghi phiếu phải qua scripts/try.js trên bản sao tạm.
- Dùng `git status --short` và `git diff` để kiểm tra phạm vi trước khi lưu tiến độ.

## Cấu trúc thư mục
- `src/app.js` phân tuyến lệnh và in kết quả. `src/store.js` cô lập I/O. `src/dates.js` xử lý ngày.
- `data/` chứa sách, bạn đọc và phiếu. `docs/contract.md` định nghĩa kết quả bắt buộc.
- `test/` chứa kiểm thử Node. Mỗi ca thay đổi dữ liệu phải có bản sao độc lập.

## Quy ước code
- CommonJS, thụt hai dấu cách. Đọc bằng readData, ghi bằng writeData. Không bỏ qua APP_DATA.
- Lấy ngày từ today(), lưu ngày ISO và in qua formatDate. Tính hạn bằng addDays.
- Thành công chỉ in stdout, mã 0. Lỗi chỉ in stderr, mã 1. Khớp từng chữ và đúng thứ tự kiểm của hợp đồng.
- Kiểm tra hết điều kiện trước khi ghi. Giữ cách viết mã người dùng đã gõ sau khi trim nếu không tìm thấy.

## Không được làm
- Không sửa tay data/, test/contract.test.js, docs/contract.md hay thay đổi scripts/try.js.
- Không cài gói npm, ghi cứng ngày, mã phiếu, số bản còn hay đưa nhật ký ngoài repo vào Git.
- Agent không tự commit nếu chưa được giao quyền. Mỗi task có một commit riêng sau khi kiểm tra.
