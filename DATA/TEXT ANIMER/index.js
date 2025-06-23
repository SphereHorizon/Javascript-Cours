const mot = document.querySelector("#mot");

let array = ["DEVELOPPEUR", "DESIGNER", "ANIMATEUR", "GRAPHISTE"];
let wordIndex = 0;
let letterIndex = 0;

const add = () => {
  mot.innerHTML += array[wordIndex][letterIndex];
  letterIndex++;
};

const suppr = () => {
  const arret = setInterval(() => {
    mot.innerHTML = mot.innerHTML.slice(0, -1);
    if (mot.innerHTML === "") {
      clearInterval(arret);
    }
  }, 100);
};

const injection = () => {
  const interval = setInterval(() => {
    if (
      wordIndex >= array.length - 1 &&
      letterIndex >= array[wordIndex].length
    ) {
      clearInterval(interval);
      wordIndex = 0;
      letterIndex = 0;
      setTimeout(() => {
        suppr();
      }, 2000);
      setTimeout(() => {
        injection();
      }, 3000);
    } else if (
      wordIndex < array.length &&
      letterIndex >= array[wordIndex].length
    ) {
      clearInterval(interval);
      wordIndex++;
      letterIndex = 0;
      setTimeout(() => {
        suppr();
      }, 2000);
      setTimeout(() => {
        injection();
      }, 3000);
    } else {
      add();
    }
  }, 100);
};

injection();
