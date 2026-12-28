const items = [
  { id: 10, name: "Sword" },
  { id: 42, name: "Shield" },
  { id: 77, name: "Helmet" },
];

function removeItem(id) {
  const index = items.findIndex((item) => item.id === id);
  console.log("matched index: ", index);
  if (index === -1) return false;
  items.splice(index, 1);
  return true;
}
// console.log(removeItem(42)); // true
// console.log(items);
// console.log(removeItem(999)); // false; nothing removed
// console.log(items);

const tasks = [
  { id: 2, title: "eat" },
  { id: 8, title: "study" },
  { id: 15, title: "walk" },
];

function removeTask(id) {
  const index = tasks.findIndex((task) => task.id === id);
  console.log("matched index: ", index);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

console.log(tasks);
removeTask(2);
console.log(tasks);
removeTask(999);
console.log(tasks);
removeTask(15);
console.log(tasks);
