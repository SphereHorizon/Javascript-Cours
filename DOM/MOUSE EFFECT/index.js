const bull1 = document.querySelector(".bull1");
const bull2 = document.querySelector(".bull2");
const bull3 = document.querySelector(".bull3");

window.addEventListener("mousemove", (e) => {
  console.log(e);
  let x = e.clientX;
  let y = e.clientY;
  bull1.style.left = x + "px";
  bull1.style.top = y + "px";

  bull2.style.left = x + "px";
  bull2.style.top = y + "px";

  bull3.style.left = x + "px";
  bull3.style.top = y + "px";
});

// -------------------------------

const nav = document.querySelector("nav");
let lastScroll = 0;

window.addEventListener("scroll", (e) => {
  let currentScroll = window.scrollY;
  console.log(currentScroll);
  if (lastScroll < currentScroll) {
    nav.classList.add("scroll");
    nav.classList.remove("scroll1");
  } else if (lastScroll > currentScroll) {
    nav.classList.remove("scroll");
    nav.classList.add("scroll1");
  }
  lastScroll = currentScroll;
});

//--------------------------------
const text1 = document.querySelector(".text1");

window.addEventListener("scroll", () => {
  const rect = text1.getBoundingClientRect();

  if (rect.top < window.innerHeight - 100) {
    text1.classList.add("scroll1");
  } else {
    text1.classList.remove("scroll1");
  }
});

//------------------------------------

const menuhamburger = document.querySelector(".sidebar");
const premiereBarre = document.querySelector("#n°1");
const deuxiemeBarre = document.querySelector("#n°2");
const troisiemeBarre = document.querySelector("#n°3");
menuhamburger.addEventListener("click", () => {
  menuhamburger.style.transform = "scale(0.9)";
  premiereBarre.classList.toggle("bar1");
  deuxiemeBarre.classList.toggle("bar2");
  troisiemeBarre.classList.toggle("bar3");
});
