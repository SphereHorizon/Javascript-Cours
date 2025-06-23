const span = document.querySelector("span");
const container = document.querySelector(".container");

function colorGenerator() {
  const randomnumber1 = Math.floor(Math.random() * 255);
  const randomnumber2 = Math.floor(Math.random() * 255);
  const randomnumber3 = Math.floor(Math.random() * 255);

  span.innerHTML = `(${randomnumber1}, ${randomnumber2}, ${randomnumber3})`;
  span.style.transition = "0.5s";
  // console.log(container.textContent);
  document.body.style.backgroundColor = `rgb(${randomnumber1}, ${randomnumber2}, ${randomnumber3})`;
}

setInterval(() => {
  colorGenerator();
}, 1500);
