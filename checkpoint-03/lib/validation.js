const HttpError = require("./http-error");
function parseId(value) {
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) {
    throw new HttpError(400, "Invalid id");
  }
  const id = Number(value);
  if (!Number.isInteger(id) || id > 2147483647) throw new HttpError(400, "Invalid id");
  return id;
}
function validHp(value) {
  return Number.isInteger(value) && value >= 0 && value <= 1000;
}
function parseMinHp(value) {
  if (value === undefined) return undefined;
  if (typeof value !== "string" || !/^\d+$/.test(value) || !validHp(Number(value))) {
    throw new HttpError(400, "Invalid minHp");
  }
  return Number(value);
}
function objectBody(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "JSON object required");
  }
}
function characterInput(body, partial = false) {
  objectBody(body);
  const keys = Object.keys(body);
  if (keys.some(key => !["name", "hp"].includes(key))) {
    throw new HttpError(400, "Unknown field");
  }
  if (partial && keys.length === 0) throw new HttpError(400, "Empty patch");
  const result = {};
  if (!partial || Object.hasOwn(body, "name")) {
    if (typeof body.name !== "string" || !body.name.trim() || body.name.trim().length > 80) {
      throw new HttpError(400, "Name must be 1–80 characters");
    }
    result.name = body.name.trim();
  }
  if (!partial || Object.hasOwn(body, "hp")) {
    if (!validHp(body.hp)) throw new HttpError(400, "HP must be an integer from 0 to 1000");
    result.hp = body.hp;
  }
  return result;
}
module.exports = { parseId, parseMinHp, characterInput, objectBody };
