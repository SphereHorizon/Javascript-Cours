// ----------------
// GRAND I : LES CANVAS
// ----------------

// beginPath()
// → Commence un nouveau tracé. Sans ça, toutes les lignes se connectent entre elles.
// (pense à une nouvelle feuille blanche pour le crayon).

// moveTo(x, y)
// → Déplace le "crayon" à une position sans tracer.
// (comme si tu lèves ton crayon pour aller à une autre zone).

// lineTo(x, y)
// → Trace une ligne depuis la dernière position connue jusqu’à (x, y).
// (comme si tu poses le crayon et tu tires un trait).

// stroke()
// → Dessine réellement les lignes du chemin courant.
// (le tracé devient visible).

// strokeStyle =""
// → Pour quand on utilise stroke() pour les traits

// fill()
// → Remplit la forme fermée avec la couleur définie par fillStyle.

// fillStyle =""
// → Pour quand on utilise fill()

// closePath() (optionnel)
// → Ferme automatiquement le chemin (relie la fin au début).

// getBoundingClientRect()
// → Donne la position du <canvas> dans la page (en pixels écran).
// C’est utile si tu veux convertir event.clientX/clientY (coordonnées absolues de la souris) en coordonnées relatives au canvas.

// ⚡ Mais souvent, plus simple → utilise event.offsetX / offsetY qui donnent directement la position de la souris dans le canvas.

// function draw() {
//   const canvas = document.getElementById("canvas");
//   const ctx = canvas.getContext("2d");

//   ctx.fillStyle = "rgba(59, 223, 9, 1)"; // couleur de l'objet
//   ctx.fillRect(50, 50, 100, 150); // position + taille : fillRect (position (axe x), position (axe y), longueur (axe x), largeur (axe y))

//   ctx.fillStyle = "rgba(16, 77, 168, 0.6)";
//   ctx.fillRect(50, 100, 50, 50);

//   ctx.fillStyle = " rgba(145, 8, 160, 0.58)";
//   ctx.fillRect(100, 100, 120, 100);
//   ctx.clearRect(70, 70, 50, 50); // efface la zone donnée du canvas
//   ctx.strokeRect(125, 75, 50, 50); // cette fois dessine un objet qui sera transparent

//   // a savoir les forme geometrique prenne la derniere couleur fillstyle appelé
//   ctx.fillStyle = "rgba(169, 133, 41, 1)";
//   ctx.beginPath();
//   ctx.moveTo(10, 15);
//   ctx.lineTo(130, 10);
//   ctx.lineTo(40, 200);
//   ctx.fill();

//   ctx.strokeStyle = "rgba(48, 31, 15, 1)";
//   ctx.beginPath();
//   ctx.moveTo(0, 0);
//   ctx.lineTo(100, 400);
//   ctx.stroke();
// }

// window.addEventListener("load", draw);

// EXPLICATION
// 1. ON RECUPERE LE CANVAS, ET "ctx" = precise que ce qui sera dans le canvas (le contexte )et de la 2d
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// 2. DESSINER DES RECTANGLES :
// 2.1 RECTANGLE COLORE ENTIER
ctx.fillStyle = "rgb(29,120,30)"; // couleur
ctx.fillRect(50, 50, 100, 100); // (position (axe x), position (axe y), largeur, hauteur )

// 2.2 RECTANGLE AVEC JUSTE LES CONTOUR COLORER ET L'INTERIEUR VIDE :
ctx.strokeStyle = "rgba(47, 46, 124, 1)";
ctx.strokeRect(10, 140, 30, 200);

//2.3 EFFACER UNE ZONE :
ctx.clearRect(10, 140, 100, 100);

// 2.4 DESSINER DES FORMES PERSONNALISER : 2 lineTo au minimum et ctx.fill()
ctx.fillStyle = "rgb(34, 54, 89)";
ctx.beginPath(); // OBLIGATOIRE AVANT UN NOUVEAU TRACER
ctx.moveTo(30, 30); // DEPLACE LE CRAYON VERS CETTE POSITION
ctx.lineTo(40, 100); // DESSINE DE LA POSITION DE moveTo jusqu'à la position de LineTo
ctx.lineTo(100, 10);
ctx.fill(); // REMPLIT LA FORME AVEC LA COULEUR DE FILLSTYLE

//2.5 DESSINER UN TRAITS SIMPLES : 1 seul LineTo et ctx.stroke(), et pour la couleur on utilise "srtrokeStyle" et pas "fillStyle";
ctx.strokeStyle = "rgba(108, 48, 173, 1)";
ctx.beginPath();
ctx.moveTo(300, 10);
ctx.lineTo(300, 300);
ctx.stroke(); // DONNE LA COULEUR AU TRAIT VIA "strokeStyle"

// A SAVOIR LA DERNIERE COULEUR APPELLER SERA UTILSER SUR LE DESSIN REALISER SI ON LUI PAS DONNER DE COULEUR PROPRE

// ----------------
// GRAND II : TRY CATCH : ASYNC / AWAIT : PROMESSE
// ----------------
// 1. TRY / CATCH
function division(a, b) {
  if (a === 0 || b === 0 || isNaN(a) || isNaN(b)) {
    throw new Error( //
      `les valeurs ne doivent pas etre egal à 0, et ne doivent pas etre des nombres `
    );
  }
  return console.log(a / b);
}

function connexion(x) {
  if (x < 50) {
    throw new Error(`la connexion à echoué`);
  }

  return console.log(`la connexion est de ${x} %`);
}

try {
  // voici du code à essayer, si tu vois la moindre erreur tu arrete d'executer le code, tu prend l'error et tu la renvoie dans le catch et tu execute ce qu'il y'a dans le catch
  console.log("Bonjour");
  console.log("nomralemnt");
  console.log("ghfervbjavbcrhvberjfqb hfb zcza ca");
  division(2, 3);
  connexion(Math.round(Math.random() * 99 + 1));
  carre(10, "e");
} catch (err) {
  // renvoie la premiere error trouvé
  console.log(err);
} finally {
  // apres avoir
  console.log(" Tous a été exécuté ");
}

// 2. LES PROMESSES :
let i;
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    i = Math.round(Math.random() * 99 + 1);
    console.log(i);
    if (i > 50) {
      resolve("connexion etablie");
    } else {
      reject("mauvaise connexion");
    }
  }, 2000);
});

async function Trying() {
  try {
    const res = await promise;
    console.log(res);
  } catch (err) {
    console.log(`Attention ${err}`);
  }
}

Trying();

// -------------
// STRICT MODE
// -------------
("use strict");
// POUR PASSER EN STRICT MODE IL FAUT METTRE "use strict"; TOUT EN HAUT DE LA PAGE , SA PERMET DE POUVOIR TRAVAAILLER AVEC UN JAVASCRIPT PLUS MODERNE, SA EMPECHE L'UTILISATION DES ANCIENNES TECHNIQUE EN JS EN ENVOYANT DES MESSAGES D'ERREURS, PAR EXEMPLE NORMALEMEBT ON PEUT TOUJOURS APPELEER DES VARIABLES SANS DEFINIR CONST OU LET, SI ON FAIT "use stric" ON NE POURRAS PLUS SA RENVERRAS UN MESSAGE D'ERREUR PARCE QUE C'EST UNE ANCEINNE METHODE

// MODULE (IMPORT / EXPORT)
// UTILE POUR SEPARER LE CODE JAVASCRIPT QUAND ON EN A BEACOUP

// 1 : avoir les different fichier javascript
// 2 : initialiser npm : dans terminal : npm init -y
// 3 : INSTALLER PARCEL : le navigauteur ne sais pas forcement gerer tout seul l'imort / export des fihcier js dans le package.json, aller dans script et ajouter "start" : " parcel index.html " => on met l'index html de notre projet
// TERMINAL : cd "chemin du dossier" : pour se mettre dans le dossier
// TERMINAL : npm init -y : initialise npm => ajouter un package.json
// TERMINAL : npm install parcel : installe parcel
// dans le package.json => ajouter dans script : "start" : " parcel index.html " / et supprimer "main" : "index.js"
// Terminal : npm start : pour lancer le projet
// dans l'Idex.html : dans le script ajouter type="module" pour que le navigateur comprenne qu'on va faire de l'import / export
// 4 : faire l'import / export dans les fichier js

import { Add } from "./add"; // ./ = le meme dossier

console.log(Number(5, 9));

// LES TEST //
// npm i --save-dev jest
