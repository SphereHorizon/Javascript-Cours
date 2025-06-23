let array = ["marrakech", "agadir", "casablanca", "fes", "tanger", "essaouira"];
console.log(array[0]); // premier element
console.log(array[0][1]); // deuxieme caractere du premier element

let array2 = ["rabat", 25, true, [true, false], { nom: "Marwane", age: 25 }];
console.log(array2[4].nom); // Marwane
console.log(array2[4].age); // 25

let objet = {
  nom: "Marwane",
  age: 25,
  ville: "Rabat",
  pays: "Maroc",
  hobbies: ["lecture", "sport", "voyage"],
  adresse: {
    rue: "123 rue principale",
    codePostal: "10000",
    ville: "Rabat",
  },
  afficherNom: function () {
    console.log(this.nom);
  },
};

console.log(objet.hobbies[1]); // sport
console.log(objet.adresse.rue); // 123 rue principale
console.log(objet.afficherNom());

objet.nom = "Ahmed"; // changer le nom
objet.continent = "Afrique"; // ajouter une nouvelle propriete
console.log(objet);

let tableau = [
  { nom: "Marwane", age: 25 },
  { nom: "Ahmed", age: 30 },
  { nom: "Sofia", age: 28 },
  { nom: "Sara", age: 22 },
  { nom: "Ali", age: 35 },
];

// WHILE

let k = 0;
while (k < 5) {
  console.log(k);
  k++;
}

// DO WHILE
let j = 0;
do {
  console.log(j);
  j++;
} while (j < 5);

// FOR
for (const user of tableau) {
  // PAREIL QUE FOREACH MAIS
  document.body.innertHTML += `
    <li> ${user.nom} à ${user.age} </li>
  `;
}
// valeur de i ; jusqu'où on boucle ; on increment 2 si la condition n'est pas remplie
// for (let i = 0; i < tableau.length; i++) {
//   console.log(tableau[i].nom);
//   document.body.innerHTML += `

//     <li> ${tableau[i].nom} à ${tableau[i].age} </li>
//   `;
// }

//SWITCH

const JS = document.querySelector("#js");
const php = document.querySelector("#p");
const TypeScript = document.querySelector("#ts");

document.body.addEventListener("click", (e) => {
  switch (e.target.id) {
    case "js":
      document.body.style.background = "yellow";
      break;

    case "p":
      document.body.style.background = "blue";
      break;

    case "ts":
      document.body.style.background = "red";
      break;

    default:
      break;
      null;
  }
});

// METHODE STRING
let str = "Bonjour tout le monde !";

console.log(str.length); // 24
console.log(eval("2 + 2")); // 4, transformer une chaine de caractere en nombre
console.log(typeof 45); // number
console.log(isNaN("h4")); // la valeur n'est pas un nombre, si vrai renvoie true si faux renvoie false

console.log(str.indexOf("o")); // indique l'index
console.log(str.slice(0, 5)); // tu commence a 0 et tu vas jusqu'à 5
console.log(str.slice(5)); // tu commence a 5 et tu vas jusqu'à la fin
console.log(str.split(" ")); // decoupe la chaine en un tableau en fonction ici de l'expace dans ("")
console.log(str.toLocaleUpperCase()); // met en majuscule
console.log(str.toLocaleLowerCase()); // met en minuscule
console.log(str.replace("tout le monde", "imrane")); // remplace tout le monde par IMRANE

// METHODE NUMBER
let number = 10.57428;
let numberStr = "10.34332"; // string
console.log(number.toFixed(2)); // arrondir à 2 chiffres après la virgule
console.log(parseInt(numberStr)); // transformer une chaine de caractere en nombre entier, sans chiffre après la virgule
console.log(parseFloat(numberStr)); // transformer une chaine de caractere en nombre flottant, avec chiffre après la virgule

// MATH
console.log(Math.PI); // 3.14
console.log(Math.round(10.4)); // arrondir à l'entier le plus proche

console.log(Math.floor(10.4)); // arrondir à l'entier le plus bas
console.log(Math.ceil(10.4)); // arronidie a l'entier le plus haut

console.log(Math.sqrt(16)); // racine carrée de 16 qui 4
console.log(Math.random()); // nombre aléatoire entre 0 et 1
console.log(Math.random() * 10); // nombre aléatoire entre 0 et 10
console.log(Math.random() * 10 + 9); // nombre aléatoire entre 9 et 19);
console.log(Math.floor(Math.random() * 100)); // nombre aléatoire entre 0 et 100 qui sera arrondie a l'entier le plus bas

// TABLEAU

let array3 = ["html", "css", "bootstrap", "tailwind", "sass"];
let array4 = ["javascript", "php", "typescript", "python", "java"];

let Meth1newarray = array3.concat(array4); // concatene les deux tableaux
console.log(Meth1newarray); // 1ere methode ["html", "css", "bootstrap", "tailwind", "sass", "javascript", "php", "typescript", "python", "java"]

let Meth2newarray = [...array3, ...array4];
console.log(Meth2newarray); // 2eme methode ["html", "css", "bootstrap", "tailwind", "sass", "javascript", "php", "typescript", "python", "java"]

console.log(array3.join(" ")); // transforme le tableau en une chaine de caractere sans espace entre les elements a cause du ("")

console.log(array3.slice(1)); // decoupe le tableau à partir de l'index 1
console.log(array3.slice(0, 2)); // decoupe le tableau à partir de l'index 0 jusqu'à l'index 2 - 1

console.log(array3.indexOf("html")); // renvoie l'index de l'element html

array3.forEach((element) => {
  element.innerHTML = `
    <li> ${element} </li>
  `;
});

console.log(array3.every((element) => element.length >= 3)); // est ce que tous les elemetns de array3 ont plus de 3 caracteres ? si oui renvoie true sinon false
console.log(array3.some((element) => element.length >= 3)); // est ce que au moins un element de array3 a plus de 3 caracteres ? si oui renvoie true sinon false
console.log(array3.some((element) => element == "php")); // est ce que au moins un element de array3 qui vaut "php" ? si oui renvoie true sinon false
console.log(array3.shift()); // supprime le premier element du tableau
console.log(array3);
console.log(array3.pop()); // supprime le dernier element du tableau

// tableau actuelle ["css", "bootstrap", "tailwind"]
console.log(array3.splice(0, 2, ...array4));

// IMPORTANT TABLEAU
let arrayNumber = [
  89,
  9,
  35,
  454,
  30,
  62,
  27,
  18,
  69,
  110,
  "ismail",
  "asma",
  "yassine",
  "simo",
  "ahmed",
  "marwane",
];
console.log(arrayNumber.reduce((x, y) => x + y)); // additionne tous les elements du tableau
console.log(arrayNumber.push(100)); // ajoute 100 à la fin du tableau
console.log(arrayNumber.push("IMRANE")); // ajoute IMRANE à la fin du tableau

// ULTRA IMPORTANT : FILTER = FILTRER LES ELEMENTS DU TABLEAU ; SORT = TRIER LES ELEMENTS DU TABLEAU DU PLUS PETIT AU PLUS GRAND OU INVERSE; MAP = FOREACH EN MIEUX

//filter
console.log(arrayNumber.filter((element) => element > 100)); // tu filtre le tableau et tu renvoie les elements qui sont supérieurs à 100
console.log(arrayNumber.filter((element) => element < 100)); // tu filtre le tableau et tu renvoie les elements

// sort

console.log(arrayNumber.sort((a, b) => b - a)); // a + petit, b + grand ==> trie le tableau de b - a, du plus grand au plus petit
console.log(arrayNumber.sort((a, b) => a - b)); // a + petit, b + grand ==> trie le tableau de a - b, du plus petit au plus grand

console.log(
  arrayNumber
    .filter((element) => typeof element == "number")
    .sort((a, b) => a - b)
); // filtre le tableau et renvoie les elements qui sont de type string

// map
// document.body.innerHTML = arrayNumber
//   .map(
//     (element) =>
//       `
//     <li> ${element} </li>
// `
//   )
//   .join("");

// METHODE OBJECT / LE .MAP SUR LES OBJETS SONT PLUS PUISSANTS

let arrayObject = [
  {
    nom: "Marwane",
    age: 25,
    ville: "Rabat",
    pays: "Maroc",
    hobbies: ["lecture", "sport", "voyage"],
    adresse: {
      rue: "123 rue principale",
      codePostal: "10000",
      ville: "Rabat",
    },
  },

  {
    nom: "Ahmed",
    age: 30,
    ville: "Casablanca",
    pays: "Maroc",
    hobbies: ["lecture", "sport", "voyage"],
    adresse: {
      rue: "456 rue principale",
      codePostal: "20000",
      ville: "Casablanca",
    },
  },

  {
    nom: "Sofia",
    age: 28,
    ville: "Marrakech",
    pays: "Maroc",
    hobbies: ["lecture", "sport", "voyage"],
    adresse: {
      rue: "789 rue principale",
      codePostal: "30000",
      ville: "Marrakech",
    },
  },

  {
    nom: "Sara",
    age: 22,
    ville: "Tanger",
    pays: "Maroc",
    hobbies: ["lecture", "sport", "voyage"],
    adresse: {
      rue: "101 rue principale",
      codePostal: "40000",
      ville: "Tanger",
    },
  },

  {
    nom: "Ali",
    age: 35,
    ville: "Agadir",
    pays: "Maroc",
    hobbies: ["lecture", "sport", "voyage"],
    adresse: {
      rue: "202 rue principale",
      codePostal: "50000",
      ville: "Agadir",
    },
  },
];

document.body.innerHTML = arrayObject
  .sort((a, b) => a.age - b.age)
  .map(
    (element) =>
      `
    <div class="card">
      <ul>
        <li><h2>${element.nom}</h2></li>
        <li><p>${element.age}</p></li>
        <li><p>${element.ville}</p></li>
        <li><p>${element.pays}</p></li>
        <li><p>${element.hobbies[Math.floor(Math.random() * 2 + 1)]}</p></li>
        <li><p>${element.adresse.rue}</p></li>
      </ul>
    </div>
   `
  )
  .join("");

console.log(Math.floor(Math.random() * 3 + 0));

// DATE ------------------------

// date classique
let date = new Date(); //affiche la date actuelle de la maniere la plus classique
console.log(date);

// time stamp = nbr de millisecondes depuis le 1er janvier 1970
let timestamp = Date.parse(date);
console.log(timestamp);

// ISOSTRING = format de date standard
let isostring = date.toISOString();
console.log(isostring); // 2023-10-04T16:00:00.000Z

// afficher une date classique comme 10/10/2023 ou 10 octobre 2023 ou 10 octobre 2023 à 16:00:00

function dateParser(chaine) {
  let Newdate = new Date(chaine).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  return Newdate;
}

console.log(dateParser(date));
console.log(dateParser("2023-10-04T16:00:00.000Z"));

// DESTRUCTURING
// premoier utilité : pour eviter d'appeller les elements à chaque fois en faisant par ex: moreData.destVar[0], on peut utiliser cette methode
let moreData = {
  destVar: ["element1", "element2", "element3"],
  destVar2: ["element4", "element5", "element6"],
  destVar3: ["element7", "element8", "element9"],
  destVar4: ["element10", "element11", "element12"],
  destVar5: ["element13", "element14", "element15"],
  destVar6: ["element16", "element17", "element18"],
  destVar7: ["element19", "element20", "element21"],
  destVar8: ["element22", "element23", "element24"],
  destVar9: ["element25", "element26", "element27"],
};

const { destVar, destVar2, destVar3, destVar4, destVar5 } = moreData; // moreData.destVar sera egal à destVar, moreData.destVar2 sera egal à destVar2, etc.....
console.log(destVar); // ["element1", "element2", "element3"]

// deuxieme utilité :

let array5 = [10, 20, 30, { nom: "Marwane", age: 25, ville: "Rabat" }];
let [a, b, c, d] = array5; // a,b,c,d prennent les valeurs du tableau
console.log(a, b, c, d);

// troisieme methode : pour afficher une date normal dans l'ordre du comme plus haut
function dateDestructuring(dateAmodifier) {
  let Newdate2 = new Date(dateAmodifier).toISOString().split("T")[0];
  let [x, y, z] = Newdate2.split("-");
  return [z, y, x].join("/");
}

console.log(dateDestructuring(date));

// -----------
// LES REGEX
// -----------

let mail = "ghostalpha50@gmail.com";
console.log(mail.match(/sCRATCH/i)); // EST CE QU4IL y'a scratch
console.log(mail.match(/[s3]/)); // est ce que les lettre entre [] sont present

// TOUTES LES LETTRES
console.log(mail.match(/[a - z]/)); // Y'A T-IL UNE LETTRE DE L'ALPHABET , si oui envoie un truc bizzarre si non un "null"

// TOUS LES CHIFFRES
console.log(mail.match(/\d/)); // est ce que le mail contient des chiffres,  si oui envoie un truc bizzarre si non un "null"

// REGEX MAIL
console.log(mail.match(/^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/i));

// REGEX SEPARATOR DE DONNE
