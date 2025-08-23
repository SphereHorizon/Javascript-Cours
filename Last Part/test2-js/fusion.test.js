const FUS = require("./fusion");

test("fusionner deux tableau", () => {
  array1 = ["fef", 2, 3, "jiej"];
  array2 = [2, 4, "mrkaof"];
  expect(FUS(array1, array2)).toEqual(["fef", 2, 3, "jiej", 2, 4, "mrkaof"]);
});
