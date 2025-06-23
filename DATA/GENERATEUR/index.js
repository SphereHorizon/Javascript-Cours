const valeur = document.querySelector("#valeur");
const range = document.querySelector("#inp-range");
const checkboxALL = document.querySelectorAll("input[type=checkbox]");
const Mdp = document.querySelector("#mdp");
const generer = document.querySelector("#replay");
const copier = document.querySelector("#copier");
range.addEventListener("input", (e) => {
  console.log((valeur.textContent = e.target.value));
});

let array = [
  { caractereSpeciaux: "!@#$%^&*()_+{}[]:;\"'<>?,./`~|\\-=" },
  { majuscules: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
  { minuscules: "abcdefghijklmnopqrstuvwxyz" },
  { chiffres: "0123456789" },
];

console.log(array[0].caractereSpeciaux); // !@#$%^&*()_+{}[]:;"'<>?,./`~|\-=
console.log(array[1].majuscules); // ABCDEFGHIJKLMNOPQRSTUVWXYZ
console.log(array[2].minuscules); // abcdefghijklmnopqrstuvwxyz
console.log(array[3].chiffres); // 0123456789

let composantMdp = ""; // variable qui va contenir les composants du mot de passe

const Composition = () => {};
const Generation = () => {};

const GenerateurMDP = () => {
  // etape 1 : composition du mdp
  checkboxALL.forEach((checkbox) => {
    checkbox.addEventListener("change", (e) => {
      console.log(e.target.checked);
      if (e.target.checked == true) {
        switch (e.target.id) {
          case "cs":
            composantMdp += array[0].caractereSpeciaux;
            console.log(composantMdp);
            break;

          case "maj":
            composantMdp += array[1].majuscules;
            console.log(composantMdp);
            break;

          case "min":
            composantMdp += array[2].minuscules;
            console.log(composantMdp);
            break;

          case "ch":
            composantMdp += array[3].chiffres;
            console.log(composantMdp);
            break;

          default:
            break;
        }
      } else if (e.target.checked == false) {
        switch (e.target.id) {
          case "cs":
            composantMdp = composantMdp.replace(
              "!@#$%^&*()_+{}[]:;\"'<>?,./`~|\\-=",
              ""
            );
            console.log(composantMdp);
            break;

          case "maj":
            composantMdp = composantMdp.replace(
              "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
              ""
            );
            console.log(composantMdp);
            break;

          case "min":
            composantMdp = composantMdp.replace(
              "abcdefghijklmnopqrstuvwxyz",
              ""
            );
            console.log(composantMdp);
            break;

          case "ch":
            composantMdp = composantMdp.replace("0123456789", "");
            console.log(composantMdp);
            break;

          default:
            break;
        }
      }
    });
  });

  // etape2: afficher le mdp
  generer.addEventListener("click", (e) => {
    Mdp.textContent = ""; // on vide le mot de passe avant de le générer
    e.preventDefault();
    console.log(composantMdp);
    if (composantMdp == "") {
      alert("Veuillez cocher au moins une case !");
      return;
    } else {
      for (let i = 0; i < valeur.textContent; i++) {
        Mdp.textContent +=
          composantMdp[Math.floor(Math.random() * composantMdp.length)];
      }
    }
  });

  // etape 3 : copier le mdp
  copier.addEventListener("click", (e) => {
    e.preventDefault();
    if (Mdp.textContent >= "") {
      navigator.clipboard
        .writeText(Mdp.textContent)
        .then(() => {
          alert("Mot de passe copié");
        })
        .catch((err) => {
          alert("erreur dans la copie");
        });
    } else {
      alert("il n y'a rien a copié ");
    }
  });
};

GenerateurMDP();
