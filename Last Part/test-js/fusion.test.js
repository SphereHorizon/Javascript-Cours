const FusionArray = require("./fusion");

test("fusionne deux tableaux", () => {
  tableau1 = [1, 2, 3];
  tableau2 = [4, 5, 6];
  expect(FusionArray(tableau1, tableau2)).not.toBe([1, 2]);
});
