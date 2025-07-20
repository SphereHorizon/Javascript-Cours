const DateDepart = document.querySelector("#depart");
const DateArriver = document.querySelector("#retour");
const Total = document.querySelector("#Total");
const submit = document.querySelector("#soummettre");
function DepartFunctionDate(x) {
  date = new Date(x).toISOString().split("T")[0];
  return date;
}
function ArriverFunctionDate(y) {
  date = new Date(y);
  date.setDate(date.getDate() + 1); // tu ajoute un jour à date
  return date.toISOString().split("T")[0];
}

window.addEventListener("load", () => {
  DateDepart.value = DepartFunctionDate(new Date());
  DateArriver.value = ArriverFunctionDate(new Date());
  DateArriver.min = ArriverFunctionDate(new Date());
});

console.log(ArriverFunctionDate(new Date()));

DateDepart.addEventListener("change", (e) => {
  DateArriver.value = ArriverFunctionDate(new Date(e.target.value));
  DateArriver.min = ArriverFunctionDate(new Date(e.target.value));
});
DateArriver.addEventListener("change", (e) => {
  console.log(e.target.value);
  console.log(DateDepart.value.split("-"), DateArriver.value.split("-"));
});

function CalculDuTotal() {
  depart = new Date(DateDepart.value);
  arriver = new Date(DateArriver.value);
  difference = Math.abs(arriver - depart);
  console.log(depart, arriver, difference);
  jours = difference / (1000 * 60 * 60 * 24);
  console.log(jours);
  Total.textContent = jours * 46 + " $";
}

submit.addEventListener("click", (e) => {
  e.preventDefault();
  CalculDuTotal();
});
