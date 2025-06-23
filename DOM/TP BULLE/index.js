const repeat = () => {
  //1. Créer une bulle
  const bubble = document.createElement("span");
  bubble.classList.add("bulle");
  document.body.appendChild(bubble);

  //1.2 nombre d ebulle eclater
  const number = document.querySelector(".number");

  // 2. dimensions de la bulle
  const tailleBulle = Math.floor(Math.random() * 170 + 30);
  bubble.style.height = tailleBulle + "px";
  bubble.style.width = tailleBulle + "px";

  let y = Math.floor(Math.random() * window.innerHeight);
  let x = Math.floor(Math.random() * window.innerWidth);

  bubble.style.top = y + "px";
  bubble.style.left = x + "px";

  //3. Créer une animation de bulle
  let dx = (Math.random() - 0.5) * 2; // -1 à 1 px par frame
  let dy = -2; // toujours vers le haut

  const move = () => {
    y += dy;
    x += dx;

    bubble.style.top = y + "px";
    bubble.style.left = x + "px";

    if (y + tailleBulle > 0) {
      requestAnimationFrame(move);
    }
  };

  move();

  bubble.addEventListener("click", () => {
    number.textContent = parseInt(number.textContent) + 1;
    bubble.remove();
    repeat();
  });
};

setTimeout(() => {
  setInterval(() => {
    repeat();
  }, 200);
}, 500);
