const Allspan = document.querySelectorAll("span");
console.log(Allspan);
const div = document.querySelector(".countdown");
const minutespan = document.querySelector("#minute");
const secondspan = document.querySelector("#second");
const hourspan = document.querySelector("#hour");

const Allinputs = document.querySelectorAll("inputs");
const inputMinute = document.querySelector("#minuteInput");
const inputSecond = document.querySelector("#secondInput");
const inputHour = document.querySelector("#hourInput");

const startButton = document.querySelector("#startButton");
const stopButton = document.querySelector("#stopButton");
const resetButton = document.querySelector("#resetButton");

let totalSeconds;

let hour;
let minute;
let second;

function affichage() {
  hour = parseInt(inputHour.value) || 0; // les || veulent dire que si la valeur est NaN, on prend 0
  minute = parseInt(inputMinute.value) || 0;
  second = parseInt(inputSecond.value) || 0;

  totalSeconds = hour * 3600 + minute * 60 + second;
}

function decompte() {
  hourspan.textContent = Math.floor(totalSeconds / 3600);
  minutespan.textContent = Math.floor((totalSeconds / 60) % 60);
  secondspan.textContent = totalSeconds % 60;

  Allspan.forEach((spans) => {
    if (spans.textContent < 10) {
      spans.textContent = "0" + spans.textContent;
    } else {
      spans.textContent = spans.textContent;
    }
  });

  if (totalSeconds != 0) {
    totalSeconds--;
  } else if (totalSeconds === 0) {
    div.innerHTML = `<span> TERMINER !!! </span>`;
  }
}

function reset(element) {
  element.remove();
}

let intervallID; // est vide de base
startButton.addEventListener("click", (e) => {
  e.preventDefault;
  if (intervallID != undefined) {
    // verifie si il y'a un compte à ebours en cours, si oui, alors :
    alert("un compte à rebours est en cours est en cours");
  } else if (
    // verifie si il y a deja un compte a rebours mais en stop, dans ce cas le relance simplement
    (intervallID = (undefined && hour > 0) || minute > 0 || second > 0)
  ) {
    intervallID = setInterval(decompte, 1000);
  } else {
    e.preventDefault;
    affichage();
    intervallID = setInterval(decompte, 1000);
  }
});

stopButton.addEventListener("click", (e) => {
  clearInterval(intervallID);
  intervallID = undefined;
});

resetButton.addEventListener("click", (e) => {
  clearInterval(intervallID);
  intervallID = undefined;
  hour = 0;
  minute = 0;
  second = 0;
  hourspan.textContent = "00";
  minutespan.textContent = "00";
  secondspan.textContent = "00";
});
