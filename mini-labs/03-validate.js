function checkProduct(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "expected an object";
  }
  const { name, quantity } = body;
  if (typeof name !== "string" || !name.trim()) {
    return "name required";
  }
  if (!Number.isInteger(quantity) || quantity < 0) {
    return "Quantity must eb a nonnegative integer";
  }
  return { name: name.trim(), quantity };
}

// console.log(checkProduct({ name: "  Pen ", quantity: 0 }));
// console.log(checkProduct({ name: "", quantity: 1 }));
// console.log(checkProduct({ name: "Pen", quantity: "3" }));
// console.log(checkProduct(null));

function checkScore(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "expected an object";
  }
  const { player, score } = body;
  if (typeof player !== "string" || !player.trim()) {
    return "name required";
  }
  if (!Number.isInteger(score) || score < 0) {
    return "a positive quantity is required";
  }
  return { player: player.trim(), score };
}

console.log(checkScore({ player: "x1", score: 100 }));
console.log(checkScore({ player: "x2", score: 0 }));
console.log(checkScore({ player: "x3", score: -1 }));

console.log(checkScore({ score: 30 }));
