const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

function tryCommands(...args) {
  const script = path.join(__dirname, '..', 'scripts', 'try.js');
  const result = spawnSync(process.execPath, [script, ...args], {
    encoding: 'utf8', env: { ...process.env, TODAY: '2026-12-18' },
  });
  assert.equal(result.stderr, '');
  return { code: result.status, lines: result.stdout.trimEnd().split(/\r?\n/) };
}

test('search: không phân biệt đ/d, dấu, khoảng trắng hoặc kiểu chữ', () => {
  const result = tryCommands('search', '  DO   hoÀng ');
  assert.deepEqual(result, { code: 0, lines: [
    'S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1', 'mã thoát 0',
  ] });
});

test('search: giữ thứ tự, kể cả sách hết bản', () => {
  assert.deepEqual(tryCommands('search', 'du', 'lieu').lines, [
    'S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1',
    'S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2',
    'mã thoát 0',
  ]);
});

test('search: không ghép cuối tên sách với đầu tên tác giả', () => {
  assert.deepEqual(tryCommands('search', 'mon tran'), {
    code: 0, lines: ['Không tìm thấy sách phù hợp', 'mã thoát 0'],
  });
});

test('search: chỉ có khoảng trắng là lỗi', () => {
  assert.deepEqual(tryCommands('search', '   '), {
    code: 1, lines: ['Cách dùng: node src/app.js search <từ khoá>', 'mã thoát 1'],
  });
});

test('search: tồn kho phản ánh mượn và trả trong cùng bản sao', () => {
  const result = tryCommands('borrow', ' s03 ', ' bd05 ', '+', 'search', 'mang',
    '+', 'return', ' pm010 ', '+', 'search', 'MẠNG');
  assert.equal(result.code, 0);
  assert.deepEqual(result.lines.filter(line => line.startsWith('S03 |')), [
    'S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3',
    'S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3',
  ]);
});
