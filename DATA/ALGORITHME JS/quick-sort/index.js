const array = [5, 6, 3, 8, 2, 7, 4, 1, 3];
let lastNumberPrincipal;
let lastNumberDroit;
let lastNumberGauche;
let tableauDroit1 = [];
let tableauGauche1 = [];
let tableauDroit2 = [];
let tableauGauche2 = [];
let tableauDroit3 = [];
let tableauGauche3 = [];

function quickSort(arr, right, left, NUMBER) {
  let lastNumber = arr[arr.length - 1];
  console.log(lastNumber);
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < lastNumber) {
      left.push(arr[i]);
    } else if (arr[i] > lastNumber) {
      right.push(arr[i]);
    }
  }
  console.log(left, right, arr);
  NUMBER = lastNumber;
  console.log(NUMBER);
}

quickSort(array, tableauDroit1, tableauGauche1, lastNumberPrincipal);
quickSort(tableauDroit1, tableauDroit2, tableauGauche2, lastNumberDroit);
quickSort(tableauGauche1, tableauDroit3, tableauGauche3, lastNumberGauche);

console.log(lastNumberPrincipal);
