const { readData, writeData } = require('./store');
const { today, addDays, formatDate, daysBetween } = require('./dates');
const { availableCopies } = require('./catalog');

function error(message) {
  return { code: 1, errors: [message] };
}

function isOverdue(loan, date) {
  return loan.return_date === null && loan.due_date < date;
}

function findCode(items, code) {
  const key = code.toUpperCase();
  return items.find(item => item.code === key);
}

function borrow(rawBook = '', rawReader = '') {
  const bookCode = rawBook.trim();
  const readerCode = rawReader.trim();
  if (!bookCode || !readerCode) {
    return error('Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>');
  }
  const book = findCode(readData('books'), bookCode);
  if (!book) return error(`Không có sách ${bookCode}`);
  const reader = findCode(readData('readers'), readerCode);
  if (!reader) return error(`Không có bạn đọc ${readerCode}`);

  const loans = readData('loans');
  const date = today();
  const held = loans.filter(loan => loan.reader === reader.code && loan.return_date === null);
  if (held.some(loan => isOverdue(loan, date))) {
    return error(`${reader.code} có sách quá hạn, cần trả trước khi mượn`);
  }
  if (held.length >= 3) return error(`${reader.code} đang mượn 3 cuốn, không mượn thêm được`);
  if (availableCopies(book, loans) <= 0) return error(`Sách ${book.code} đã hết bản`);

  const maxId = loans.reduce((max, loan) => Math.max(max, Number(loan.code.slice(2))), 0);
  const code = 'PM' + String(maxId + 1).padStart(3, '0');
  const due = addDays(date, 14);
  loans.push({
    code, book: book.code, reader: reader.code,
    borrow_date: date, due_date: due, return_date: null,
  });
  writeData('loans', loans);
  const message = `Đã tạo phiếu ${code}: ${book.code} cho ${reader.code}, hạn trả ${formatDate(due)}`;
  return { code: 0, lines: [message] };
}

function returnBook(rawCode = '') {
  const code = rawCode.trim();
  if (!code) return error('Cách dùng: node src/app.js return <mã phiếu>');
  const loans = readData('loans');
  const loan = findCode(loans, code);
  if (!loan) return error(`Không có phiếu ${code}`);
  if (loan.return_date !== null) {
    return error(`Phiếu ${loan.code} đã trả ngày ${formatDate(loan.return_date)}`);
  }

  const date = today();
  const delay = daysBetween(loan.due_date, date);
  const suffix = delay > 0 ? ` (trễ ${delay} ngày)` : '';
  loan.return_date = date;
  writeData('loans', loans);
  const message = `Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader}${suffix}`;
  return { code: 0, lines: [message] };
}

function overdue() {
  const date = today();
  const lines = readData('loans')
    .filter(loan => isOverdue(loan, date))
    .sort((a, b) => a.due_date.localeCompare(b.due_date) || a.code.localeCompare(b.code))
    .map(loan => {
      const days = daysBetween(loan.due_date, date);
      return `${loan.code} | ${loan.book} | ${loan.reader} | hạn ${formatDate(loan.due_date)} | trễ ${days} ngày`;
    });
  return { code: 0, lines: lines.length ? lines : ['Không có phiếu quá hạn'] };
}

module.exports = { borrow, returnBook, overdue };
