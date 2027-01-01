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
