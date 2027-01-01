function validatePatch(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Object required";
  }
  const keys = Object.keys(body);
  if (keys.length === 0) return "Empty patch";
  if (keys.some((key) => !["label", "stock"].includes(key))) {
    return "Unknown field";
  }
  const result = {};
  if (Object.hasOwn(body, "label")) {
    if (typeof body.label !== "string" || !body.label.trim())
      return "Invalid label";
    result.label = body.label.trim();
  }
  if (Object.hasOwn(body, "stock")) {
    if (!Number.isInteger(body.stock) || body.stock < 0) return "Invalid stock";
    result.stock = body.stock;
  }
  return result;
}

/// exercise

function validateProfile(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "object required";
  }
  const keys = Object.keys(body);

  if (keys.length === 0) {
    return "empty patch";
  }
  if (keys.some((key) => !["nickname", "level"].includes(key))) {
    return "unkown field";
  }

  const result = {};

  if (Object.hasOwn(body, "nickname")) {
    if (typeof body.nickname !== "string" || !body.nickname.trim()) {
      return "invalid nickname";
    }
    result.nickname = body.nickname.trim();
  }

  if (Object.hasOwn(body, "level")) {
    if (!Number.isInteger(body.level) || body.level < 0) return "Invalid Level";
    result.level = body.level;
  }
  return result;
}

console.log(validateProfile({ nickname: "luckyman", level: 21 }));
console.log(validateProfile({ nickname: "  luckyman   ", level: 25 }));
console.log(validateProfile({ nickname: "luckyman" }));
console.log(validateProfile({ level: 21 }));
console.log(validateProfile({ nickname: "  luckyman   ", level: -2 }));
