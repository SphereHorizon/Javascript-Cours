const span = document.querySelector("span");
const range = document.querySelector("#rangeInp");
const search = document.querySelector("#searchInp");
const section = document.querySelector("section");
const croissant = document.querySelector("#croissant");
const decroissant = document.querySelector("#decroissant");
const alphabetique = document.querySelector("#alphabetique");
const buttons = document.querySelectorAll("button");
console.log(buttons);

let arrayCountry = [];
let data;
let arrayFiltred1;

// RANGE = SPAN
range.addEventListener("input", (e) => {
  span.textContent = range.value;
});

function Trillage(tableau) {
  buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      console.log(e.target.id);
      switch (e.target.id) {
        case "croissant":
          tableau.sort((a, b) => a.population - b.population);
          renderCountries(tableau);
          break;
        case "decroissant":
          tableau.sort((a, b) => b.population - a.population);
          renderCountries(tableau);
          break;
        case "alphabetique":
          tableau.sort((a, b) => a.name.common.localeCompare(b.name.common));
          renderCountries(tableau);
          break;

        default:
          break;
      }
    });
  });
}

function renderCountries(array) {
  section.innerHTML = array

    .map((country) => {
      return `
        <div class="container2">
        <ul id="result">
          <li> <img src="${country.flags.png}" alt=""></li>
          <li>${country.name.common}</li>
          <li>${country.population}</li>
        </ul>
      </div>
    `;
    })
    .join("");
}

// 1.FETCH
async function fetchData() {
  const res = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region",
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      mode: "cors",
    }
  );
  const data = await res.json();
  console.log(data);
  arrayCountry = data;
  console.log(arrayCountry);
}

//2.FILTRER LA RECHERCHE PUIS L'AFFICHER
search.addEventListener("input", async (e) => {
  data = e.target.value;
  //   console.log(e.target.value);
  //   console.log(data);
  //   console.log(
  //     arrayCountry.filter((country) =>
  //       country.name.common.toLowerCase().includes(data.toLowerCase())
  //     )
  //   );

  await fetchData();
  arrayFiltred1 = arrayCountry.filter((country) =>
    country.name.common.toLowerCase().includes(data.toLowerCase())
  );

  span.textContent = arrayFiltred1.length;
  range.value = arrayFiltred1.length;
  renderCountries(arrayFiltred1);
  Trillage(arrayFiltred1);
  // 3. GERER LE NOMBRE QUE L'UTILISATEUR VEUT AFFICHER
  range.addEventListener("input", (e) => {
    if (e.target.value > arrayFiltred1.length) {
      alert("limite de pays depasser");
      span.textContent = arrayFiltred1.length;
      range.value = arrayFiltred1.length;
    } else {
      const arrayFiltred2 = arrayFiltred1.slice(0, range.value); // arrayFiltred2 = decoupe arrayFilter ne laissant s'afficher que le nombre de pays que veux l'utilisateur
      console.log(arrayFiltred2);
      renderCountries(arrayFiltred2);
      Trillage(arrayFiltred2);
    }
  });
});
