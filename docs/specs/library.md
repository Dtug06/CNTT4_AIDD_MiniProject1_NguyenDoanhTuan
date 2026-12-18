# Thư viện câu lạc bộ
Người duyệt: Codex · Trạng thái: đã duyệt cho bản ôn tập

## User story
Là người phụ trách thư viện, mình muốn tra cứu tên sách và tác giả, ghi mượn trả và xem phiếu trễ, để trả lời bạn đọc ngay cả khi họ gõ không dấu.

Bốn lệnh gốc theo docs/contract.md. Thành công ghi stdout, lỗi ghi stderr, không thay đổi dữ liệu khi lỗi. Mã bỏ khoảng trắng hai đầu và so khớp không phân biệt hoa thường. Khi không tìm thấy giữ nguyên chữ hoa thường đã nhập. Hạn đúng hôm nay chưa trễ. Xét thiếu mã, sách, bạn đọc, quá hạn, giới hạn 3 rồi mới đến hết bản. Tăng số phiếu lớn nhất kể cả phiếu đã trả. Phiếu trễ xếp tăng theo hạn rồi mã.

Phần mở dùng search với một cụm liên tiếp nằm trong tên hoặc tác giả, bỏ dấu, coi đ và d như nhau, không phân biệt hoa thường, gộp khoảng trắng. In mỗi sách một lần theo thứ tự dữ liệu, kể cả sách hết. Không có kết quả vẫn thành công. Từ khoá trống là lỗi.

## Tiêu chí chấp nhận
Mỗi dòng bắt đầu từ bản sao mới ngày 18/12/2026. Dấu + nối lệnh trên cùng bản sao. Các kết quả liệt kê theo thứ tự, mỗi dòng riêng. Các bước hợp lệ trong chuỗi đều trả 0.

1. `node scripts/try.js books` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` rồi `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1` rồi `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` rồi `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2` rồi `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1` rồi `S06 | Git cho người mới | Vũ Đức Anh | còn 1/2` rồi `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1` rồi `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2` → mã thoát 0
2. `node scripts/try.js borrow S03` → `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>` → mã thoát 1
3. `node scripts/try.js borrow s99 bd09` → `Không có sách s99` → mã thoát 1
4. `node scripts/try.js borrow S02 bd09` → `Không có bạn đọc bd09` → mã thoát 1
5. `node scripts/try.js borrow S02 bd04` → `BD04 có sách quá hạn, cần trả trước khi mượn` → mã thoát 1
6. `node scripts/try.js borrow S02 BD03` → `BD03 đang mượn 3 cuốn, không mượn thêm được` → mã thoát 1
7. `node scripts/try.js borrow s02 BD01` → `Sách S02 đã hết bản` → mã thoát 1
8. `node scripts/try.js borrow s03 bd05` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0
9. `node scripts/try.js borrow S03 BD05 + borrow S06 BD05` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` rồi `Đã tạo phiếu PM011: S06 cho BD05, hạn trả 01/01/2027` → mã thoát 0
10. `node scripts/try.js return` → `Cách dùng: node src/app.js return <mã phiếu>` → mã thoát 1
11. `node scripts/try.js return pm999` → `Không có phiếu pm999` → mã thoát 1
12. `node scripts/try.js return pm001` → `Phiếu PM001 đã trả ngày 02/12/2026` → mã thoát 1
13. `node scripts/try.js return pm004` → `Đã trả phiếu PM004: S03 của BD03` → mã thoát 0
14. `node scripts/try.js return PM003` → `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` → mã thoát 0
15. `node scripts/try.js return PM008` → `Đã trả phiếu PM008: S01 của BD05` → mã thoát 0
16. `node scripts/try.js return PM002 + borrow S02 BD01` → `Đã trả phiếu PM002: S02 của BD01` rồi `Đã tạo phiếu PM010: S02 cho BD01, hạn trả 01/01/2027` → mã thoát 0
17. `node scripts/try.js overdue` → `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày` rồi `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày` → mã thoát 0
18. `node scripts/try.js return PM003 + return PM009 + overdue` → `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` rồi `Đã trả phiếu PM009: S07 của BD02 (trễ 3 ngày)` rồi `Không có phiếu quá hạn` → mã thoát 0
19. `node scripts/try.js search mang` → `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` → mã thoát 0
20. `node scripts/try.js search HUNG` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` → mã thoát 0
21. `node scripts/try.js search do hoang` → `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1` → mã thoát 0
22. `node scripts/try.js search GIAO DIEN` → `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1` → mã thoát 0
23. `node scripts/try.js search du lieu` → `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1` rồi `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2` → mã thoát 0
24. `node scripts/try.js search xyz` → `Không tìm thấy sách phù hợp` → mã thoát 0
25. `node scripts/try.js search` → `Cách dùng: node src/app.js search <từ khoá>` → mã thoát 1
26. `node scripts/try.js borrow S03 BD05 + search mạng` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` rồi `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3` → mã thoát 0

## Ngoài phạm vi
- Không thêm hay sửa đầu sách, bạn đọc, phân trang, xếp hạng kết quả hoặc tìm theo từ đồng nghĩa.
- Không hỗ trợ nhiều tiến trình cùng ghi sổ, sửa JSON hỏng hoặc thu tiền phạt.
