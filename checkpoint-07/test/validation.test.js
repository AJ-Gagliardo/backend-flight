const test = require("node:test");
const assert = require("node:assert/strict");
const { parseId, characterInput } = require("../lib/validation");
test("valid IDs are numbers; invalid IDs throw 400", () => {
  assert.equal(parseId("3"), 3);
  for (const input of ["abc", "0", "1.5", "2147483648"]) {
    assert.throws(() => parseId(input), { status: 400 });
  }
});
test("patch preserves zero and rejects forbidden fields", () => {
  assert.deepEqual(characterInput({ hp: 0 }, true), { hp: 0 });
  assert.throws(() => characterInput({ id: 3 }, true), { status: 400 });
  assert.throws(() => characterInput({}, true), { status: 400 });
  assert.throws(() => characterInput({ hp: null }, true), { status: 400 });
});
