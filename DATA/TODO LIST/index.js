const container = document.querySelector(".container");
const input = document.querySelector("input");

input.addEventListener("keypress", (e) => {
  //   console.log(e.target.value);
  //   console.log(e.key);
  valeur = e.target.value;
  if (e.key === "Enter") {
    input.value = "";
    const span = document.createElement("span");
    container.appendChild(span);
    span.classList.add("span");
    span.textContent = valeur;

    span.addEventListener("click", (e) => {
      span.classList.remove("span");
      span.classList.add("cliqued");
      setTimeout(() => {
        span.remove();
      }, 1000);
    });
  }
});
