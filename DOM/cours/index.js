// MOUSEMOVE
const mouse = document.querySelector(".mousemove");
const btn1 = document.querySelector(".btn1");
const div = document.querySelector(".clickbox");
window.addEventListener("mousemove", (e) => {
  mouse.style.left = e.pageX + "px";
  mouse.style.top = e.pageY + "px";
});

//MOUSEDOWN = quand on reste appuyer sur la souris
window.addEventListener("mousedown", () => {
  mouse.style.transform = "scale(0.5) translate(-100%, -100%)";
  mouse.style.border = "2px solid yellow";
});

//MOUSEUP = quand on relache le bouton de la souris
window.addEventListener("mouseup", () => {
  mouse.style.transform = "scale(1) translate(-50%, -50%)";
  mouse.style.border = "2px solid black";
});

//MOUSEENTER = quand on passe la souris sur un élément
btn1.addEventListener("mouseenter", () => {
  mouse.background = "red";
});
btn1.addEventListener("mouseout", () => {
  mouse.background = "white";
});

//MOUSEOVER = hover en css:
div.addEventListener("mouseover", () => {
  div.style.background = "blue";
});
div.addEventListener("mouseout", () => {
  div.style.background = "white";
});

/*------------------------------*/

// KEYPRESS Event : // Quand on appuie sur une touche du clavier

const bloc = document.querySelector(".bloc");
const texte = document.querySelector("#texte");

document.addEventListener("keydown", (e) => {
  console.log(e.key);
  texte.textContent += e.key;

  switch (texte.textContent) {
    case "bleu":
      bloc.style.background = "blue";
      break;
    case "rouge":
      bloc.style.background = "red";
      break;
    case "vert":
      bloc.style.background = "green";
    default:
      break;
  }
});

// SCROLLL EVENT

const nav = document.querySelector("nav");
let first = 0;
let second = 0;
window.addEventListener("scroll", () => {
  console.log(window.scrollY);
  if (window.scrollY > first) {
    second = first;
    first = window.scrollY;
    nav.style.opacity = "0";
  } else if (window.scrollY < first) {
    second = first;
    first = window.scrollY;
    nav.style.opacity = "1";
    nav.style.top = "1";
  }
});

// INPUT TEXT EVENT
const input = document.querySelector("input[type='text']");
let pseudo;
input.addEventListener("input", (e) => {
  console.log(e.target.value);
  pseudo = e.target.value;
  switch (e.target.value) {
    case "rouge":
      document.body.style.background = "red";
      break;
    case "bleu":
      document.body.style.background = "blue";
      break;
    case "vert":
      document.body.style.background = "green";
      break;

    default:
      break;
  }
});

//SELECT EVENT
const select = document.querySelector("select");
let langage;
select.addEventListener("input", (e) => {
  console.log(e.target.value);
  langage = e.target.value;
  switch (e.target.value) {
    case "PHP":
      document.body.innerHTML += `
        <div>
            <h1>PHP</h1>
            <p>Le PHP est une couleur chaude.</p>
        <div>
      `;
      break;
    case "JS":
      document.body.innerHTML += `
        <div>
            <h1>JS</h1>
            <p>Le JS est une couleur chaude.</p>
        <div>
      `;
      break;
    case "HTML":
      document.body.innerHTML += `
        <div>
            <h1>vert</h1>
            <p>Le vert est une couleur chaude.</p>
        <div>
      `;
      break;

    default:
      break;
  }
});

//FORM EVENT
const form = document.querySelector("form");
const check = document.querySelector("input[type='checkbox']");
form.addEventListener("submit", (e) => {
  console.log("submit");

  if (check.checked) {
    console.log("checked");
    e.preventDefault(); //pour ne pas recharger la page
  } else {
    alert("Veuillez accepter les conditions d'utilisation.");
  }
});

// LOAD EVENT = quand la page est chargée

window.addEventListener("load", () => {});

// FOR EACH
const boxes = document.querySelectorAll(".container");
boxes.forEach((boxe) => {
  `
    <h4>${boxe.textContent}</h4>`;
});

//CONFIRM = un alert qui demande si on veut vraiment faire une action
btn1.addEventListener("click", (e) => {
  confirm("Voulez-vous vraiment faire ça ?");
});

// PROMPT = un alert qui demande une valeur à l'utilisateur
div.addEventListener("click", (e) => {
  let pseudo = prompt("Quel est votre pseudo ?");
  console.log(pseudo);
  if (pseudo) {
    div.innerHTML = `<h1>BRAVO ${pseudo}</h1>`;
  } else {
    alert("Veuillez entrer un pseudo valide.");
    pseudo;
  }
});

// SET TIMOUT = pour faire une action après un certain temps
setTimeout(() => {
  console.log("Bonjour !");
}, 2000);

// SET INTERVAL = pour faire une action toutes les X secondes
document.body.addEventListener("click", () => {
  setInterval(() => {
    document.body.innerHTML += `<h3>a !</h3>`;
  }, 1000);
});

// LOCATION = pour rediriger l'utilisateur vers une autre page
window.location.href = "https://www.google.com/";
// window.location.reload(); //pour recharger la page
// window.location.replace("https://www.google.com/"); //pour remplacer l'url actuelle par une autre
window.location.assign("https://www.google.com/"); //pour rediriger l'utilisateur vers une autre page sans remplacer l'url actuelle
window.location.pathname; //pour récupérer le chemin de l'url actuelle ex: /index.html
window.location.search; //pour récupérer les paramètres de l'url actuelle ex: ?id=1&name=John
window.location.hostname; //pour récupérer le nom de domaine de l'url actuelle ex : www.google.com
window.location.protocol; //pour récupérer le protocole de l'url actuelle ex : https://
