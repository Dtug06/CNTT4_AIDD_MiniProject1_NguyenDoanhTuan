const { readData } = require('./store');

function availableCopies(book, loans) {
  const borrowed = loans.filter(loan => loan.book === book.code && loan.return_date === null);
  return book.copies - borrowed.length;
}

function bookLine(book, loans) {
  const remaining = availableCopies(book, loans);
  return `${book.code} | ${book.name} | ${book.author} | còn ${remaining}/${book.copies}`;
}

function books(matches = () => true) {
  const loans = readData('loans');
  const lines = readData('books').filter(matches).map(book => bookLine(book, loans));
  return { code: 0, lines };
}

function normalize(text) {
  return text.normalize('NFD').toLowerCase()
    .replace(/\p{M}/gu, '').replace(/đ/g, 'd')
    .trim().replace(/\s+/g, ' ');
}

function search(words) {
  const query = normalize(words.join(' '));
  if (!query) return { code: 1, errors: ['Cách dùng: node src/app.js search <từ khoá>'] };
  const result = books(book =>
    normalize(book.name).includes(query) || normalize(book.author).includes(query)
  );
  if (!result.lines.length) return { code: 0, lines: ['Không tìm thấy sách phù hợp'] };
  return result;
}

module.exports = { availableCopies, books, search };
