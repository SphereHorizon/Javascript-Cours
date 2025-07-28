let dataArray = [];
let donneeDeLaRecherche;
const searchInput = document.querySelector("#searchinp");
const section = document.querySelector("section");
// console.log(searchInput);

//1. function de la recherche fetch en fonction  de ce qu'à taper l'utilisateur:
async function getData(recherche) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${recherche}`
  );
  const data = await res.json();
  console.log(res);
  console.log(data.meals);
  dataArray = data.meals;
  console.log(dataArray);
  return dataArray;
}
//2.sauvegarde ce qu'à taper l'utilisateur pour lancer la function:

searchInput.addEventListener("input", async (e) => {
  // ON PEUT FAIRE DE LA FUNCTION (e) UNE FONCTION ASYNCHRONE
  console.log(e.target.value);
  donneeDeLaRecherche = e.target.value;
  console.log(donneeDeLaRecherche);
  await getData(donneeDeLaRecherche);
  //3. Afficher les résultats dans la section:
  if (searchInput.value === "" || !dataArray) {
    section.innerHTML = `
          <h1>AUCUN RESULTAT TROUVER</h1>
      `;
  } else {
    section.innerHTML = dataArray.map((element) => {
      let ingredientsArray = [];
      let measureArray = [];
      for (let i = 1; i < 20; i++) {
        let ing = element[`strIngredient${i}`]; // = element.strIngredient1, element.strIngredient2, etc.
        let mea = element[`strMeasure${i}`]; // = element.strMeasure1, element.strMeasure2, etc.

        ing ? ingredientsArray.push(ing) : console.log(`Pas d'ingrédient ${i}`); // est ce que ing est défini ? si oui, on le pousse dans le tableau ingredientsArray, sinon on affiche un message dans la console
        // mea ? measureArrayArray.push(mea) : console.log(`Pas de mesure ${i}`); // est ce que mea est défini ? si oui, on le pousse dans le tableau measureArrayArray, sinon on affiche un message dans la console

        if (!mea || mea === " ") {
          console.log(`Pas de mesure ${i}`);
        } else {
          measureArray.push(mea);
        }
      }

      console.log(ingredientsArray, measureArray);
      console.log(ingredientsArray.join(`: <br/>`)); // pour afficher les ingrédients séparés par un tiret

      return `
      <div class="container2">
          <ul class="meals">
            <li><h3>${element.strMeal}</h3></li>
            <li><img src="${element.strMealThumb}" alt="" /></li>
            <ul id="ingredientETmeasure">
              <li>
                ${ingredientsArray
                  .map((ing) => {
                    return `
                  <p>${ing} :</p>
                  `;
                  })
                  .join("")}
              </li>
              <li>
                ${measureArray
                  .map((mea) => {
                    return `
                    <p>${mea}</p>
                  `;
                  })
                  .join("")}
              </li>
            </ul>
            <li><p>${element.strInstructions}</p></li>
          </ul>
      </div>
    `;
    });
  }
});
//
