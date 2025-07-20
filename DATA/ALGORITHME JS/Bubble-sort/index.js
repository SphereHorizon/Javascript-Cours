const array = [1, 43, 98, 3, 12, 8, 90, 45, 67, 23, 56, 78, 34, 89, 21, 10];
// premiere maniere
for (let i = 0; i < array.length; i++) {
  for (let j = i + 1; j < array.length; j++) {
    if (array[j] < array[j + 1]) {
      const temp = array[j];
      array[j] = array[j + 1];
      array[j + 1] = temp;
      console.log(array);
    }
  }
}
// deuxieme maniere
array.sort((a, b) => a - b);
console.log(array);
