const { calc, division } = require("./add");

test("add 2number and the division", () => {
  expect(calc(2, 3)).toBe(5);
  expect(division(6, 3)).toBe(2);
});
