const { readData } = require('./store');

function availableCopies(book, loans) {
  const borrowed = loans.filter(loan => loan.book === book.code && loan.return_date === null);
  return book.copies - borrowed.length;
}

function bookLine(book, loans) {
  const remaining = availableCopies(book, loans);
  return `${book.code} | ${book.name} | ${book.author} | còn ${remaining}/${book.copies}`;
}

function books() {
  const loans = readData('loans');
  const lines = readData('books').map(book => bookLine(book, loans));
  return { code: 0, lines };
}

module.exports = { availableCopies, books };
