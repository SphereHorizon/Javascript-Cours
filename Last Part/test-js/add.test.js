const Number = require("./add2");

test("add 2 numbers", () => {
  expect(Number(5, 9)).toBe(45);
});
