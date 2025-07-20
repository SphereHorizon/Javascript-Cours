const h3 = document.querySelector("h3");
const p = document.querySelector("p");
fetch("https://api.blablagues.net/?rub=blagues")
  .then((response) => response.json())
  .then((data) => {
    console.log(data.data.content);
    const lien = data.data.content;
    h3.innerHTML = lien.text_head;
    p.innerHTML = lien.text_hidden;
  });
