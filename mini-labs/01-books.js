const books = [
  { id: 4, title: "Dune", pages: 300 },
  { id: 9, title: "Other book", pages: 120 },
];

const rawId = 4;
const id = Number(rawId);
const target = books.find((book) => book.id === id);

// console.log(target);
const body = { pages: 0 }; //pretending this comes from req.body
const { title, pages } = body ?? {};

if (title !== undefined) target.title = title;
if (pages !== undefined) target.pages = pages;
// console.log(books);

function patchBook(rawId, body) {
  const id = Number(rawId);
  const target = books.find((book) => book.id === id);

  if (!target) return null;
  const { title, pages } = body ?? {};

  // console.log(`id: ${id}`);
  // console.log(`title: ${title}`);
  // console.log(`pages: ${pages}`);
  // console.log(`target: ${target}`);

  if (title !== undefined) target.title = title;
  if (pages !== undefined) target.pages = pages;

  return target;
}

console.log(patchBook("9", { title: "New title" }));
console.log(patchBook("9", { pages: 0 }));
console.log(patchBook("999", { pages: 10 }));
