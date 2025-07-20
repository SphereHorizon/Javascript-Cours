const tableau = [1, 43, 98, 3, 12, 8, 90, 45, 67, 23, 56, 78, 34, 89, 21, 10];

function selectionSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let indexMin = i;
    for (let j = i + 1; j < arr.length - i - 1; j++) {
      if (arr[j] < arr[indexMin]) {
        indexMin = j;
      }
    }
    [arr[i], (arr[indexMin] = arr[indexMin]), arr[i]];
    console.log(arr);
  }
}

selectionSort(tableau);
// tableau.push(tableau[0]);
// tableau.splice(0, 1);
// console.log(tableau);
