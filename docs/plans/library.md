# Kế hoạch triển khai library
**Spec:** `docs/specs/library.md`

Dùng Git Bash ở gốc repo. Mỗi lần thử tự sao dữ liệu. Với chuỗi lệnh, so từng dòng theo thứ tự và mã cuối. Chạy npm test sau mỗi bước, các lệnh chưa triển khai có thể còn đỏ.

### Task 1: Liệt kê sách và số bản còn

**Files:**
- Modify: `src/app.js`
- Create: `src/catalog.js`

**Interfaces:**
- Consumes: Dữ liệu books và loans qua readData
- Produces: availableCopies và bookLine

1. Đếm phiếu chưa trả theo mã sách, trừ khỏi copies. Nối books vào run và giữ cách dùng cho lệnh lạ.
2. Chạy các phép kiểm sau.

Run: `node scripts/try.js books`
Expected: `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` rồi `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1` rồi `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` rồi `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2` rồi `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1` rồi `S06 | Git cho người mới | Vũ Đức Anh | còn 1/2` rồi `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1` rồi `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2` → mã thoát 0

3. Dừng để đọc diff, kiểm tra cả tệp mới và xác nhận dữ liệu gốc còn nguyên.

### Task 2: Ghi phiếu mượn

**Files:**
- Modify: `src/app.js`
- Create: `src/loans.js`

**Interfaces:**
- Consumes: Task 1, availableCopies
- Produces: borrow và kiểm tra quá hạn

1. Chuẩn hoá mã, áp sáu lỗi theo thứ tự đặc tả. Tạo mã từ max, tính hạn cộng 14 ngày và chỉ ghi một lần.
2. Chạy các phép kiểm sau.

Run: `node scripts/try.js borrow S03`
Expected: `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>` → mã thoát 1

Run: `node scripts/try.js borrow s99 bd09`
Expected: `Không có sách s99` → mã thoát 1

Run: `node scripts/try.js borrow S02 bd09`
Expected: `Không có bạn đọc bd09` → mã thoát 1

Run: `node scripts/try.js borrow S02 bd04`
Expected: `BD04 có sách quá hạn, cần trả trước khi mượn` → mã thoát 1

Run: `node scripts/try.js borrow S02 BD03`
Expected: `BD03 đang mượn 3 cuốn, không mượn thêm được` → mã thoát 1

Run: `node scripts/try.js borrow s02 BD01`
Expected: `Sách S02 đã hết bản` → mã thoát 1

Run: `node scripts/try.js borrow s03 bd05`
Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0

Run: `node scripts/try.js borrow S03 BD05 + borrow S06 BD05`
Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` rồi `Đã tạo phiếu PM011: S06 cho BD05, hạn trả 01/01/2027` → mã thoát 0

3. Dừng để đọc diff, kiểm tra cả tệp mới và xác nhận dữ liệu gốc còn nguyên.

### Task 3: Trả sách và giải phóng bản

**Files:**
- Modify: `src/app.js`
- Modify: `src/loans.js`

**Interfaces:**
- Consumes: Task 2, cấu trúc phiếu
- Produces: returnBook

1. Tìm phiếu, chặn trả trùng, tính số ngày trễ và cập nhật return_date. Kiểm tra mượn lại sau trả.
2. Chạy các phép kiểm sau.

Run: `node scripts/try.js return`
Expected: `Cách dùng: node src/app.js return <mã phiếu>` → mã thoát 1

Run: `node scripts/try.js return pm999`
Expected: `Không có phiếu pm999` → mã thoát 1

Run: `node scripts/try.js return pm001`
Expected: `Phiếu PM001 đã trả ngày 02/12/2026` → mã thoát 1

Run: `node scripts/try.js return pm004`
Expected: `Đã trả phiếu PM004: S03 của BD03` → mã thoát 0

Run: `node scripts/try.js return PM003`
Expected: `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` → mã thoát 0

Run: `node scripts/try.js return PM008`
Expected: `Đã trả phiếu PM008: S01 của BD05` → mã thoát 0

Run: `node scripts/try.js return PM002 + borrow S02 BD01`
Expected: `Đã trả phiếu PM002: S02 của BD01` rồi `Đã tạo phiếu PM010: S02 cho BD01, hạn trả 01/01/2027` → mã thoát 0

3. Dừng để đọc diff, kiểm tra cả tệp mới và xác nhận dữ liệu gốc còn nguyên.

### Task 4: Báo cáo phiếu quá hạn

**Files:**
- Modify: `src/app.js`
- Modify: `src/loans.js`

**Interfaces:**
- Consumes: Task 2 và Task 3, quy tắc quá hạn và trả sách
- Produces: overdue

1. Lọc phiếu còn mở có hạn trước hôm nay, xếp hạn rồi mã và in ngày trễ. Thử cả danh sách rỗng.
2. Chạy các phép kiểm sau.

Run: `node scripts/try.js overdue`
Expected: `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày` rồi `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày` → mã thoát 0

Run: `node scripts/try.js return PM003 + return PM009 + overdue`
Expected: `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` rồi `Đã trả phiếu PM009: S07 của BD02 (trễ 3 ngày)` rồi `Không có phiếu quá hạn` → mã thoát 0

3. Dừng để đọc diff, kiểm tra cả tệp mới và xác nhận dữ liệu gốc còn nguyên.

### Task 5: Tra cứu theo tên hoặc tác giả

**Files:**
- Modify: `src/app.js`
- Modify: `src/catalog.js`
- Create: `test/search.test.js`
- Modify: `AGENTS.md`

**Interfaces:**
- Consumes: Task 1 và Task 2, dòng sách và tồn kho sau mượn
- Produces: search và các ca kiểm tra mở rộng

1. Chuẩn hoá Unicode, khoảng trắng và đ. So từng trường, giữ thứ tự. Thêm dòng trợ giúp, ghi lệnh vào quy ước và kiểm thử tìm kiếm.
2. Chạy các phép kiểm sau.

Run: `node scripts/try.js search mang`
Expected: `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` → mã thoát 0

Run: `node scripts/try.js search HUNG`
Expected: `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` → mã thoát 0

Run: `node scripts/try.js search do hoang`
Expected: `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1` → mã thoát 0

Run: `node scripts/try.js search GIAO DIEN`
Expected: `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1` → mã thoát 0

Run: `node scripts/try.js search du lieu`
Expected: `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1` rồi `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2` → mã thoát 0

Run: `node scripts/try.js search xyz`
Expected: `Không tìm thấy sách phù hợp` → mã thoát 0

Run: `node scripts/try.js search`
Expected: `Cách dùng: node src/app.js search <từ khoá>` → mã thoát 1

Run: `node scripts/try.js borrow S03 BD05 + search mạng`
Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` rồi `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3` → mã thoát 0

3. Dừng để đọc diff, kiểm tra cả tệp mới và xác nhận dữ liệu gốc còn nguyên.
