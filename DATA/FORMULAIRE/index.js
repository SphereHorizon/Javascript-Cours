const inpUsername = document.querySelector("input[type = text]");
const inpMail = document.querySelector("input[type = email]");
const inpPassword = document.querySelector("#mdp");
const inpConfirm = document.querySelector("#confirm");
const usernameAlert = document.querySelector("#usernameAlert");
const mailAlert = document.querySelector("#mailAlert");
const passwordAlert = document.querySelector("#passwordAlert");
const confirmAlert = document.querySelector("#confirmAlert");
let username = "";
let email = "";
let password = "";
let confirmpassword = "";

// 1 USERNAM FUNCTION
function USERNAMEFUNCTION(valeur) {
  if (valeur.length == 0) {
    usernameAlert.classList.add("alertRouge");
    usernameAlert.textContent = "you must give a name";
    inpUsername.classList.remove("borderVerte");
    inpUsername.classList.add("borderRouge");
    username = valeur;
  } else {
    usernameAlert.textContent = "";
    usernameAlert.classList.remove("alertRouge");
    inpUsername.classList.remove("borderRouge");
    inpUsername.classList.add("borderVerte");
    username = "";
  }
}

inpUsername.addEventListener("input", (e) => {
  console.log(e.target.value);
  USERNAMEFUNCTION(e.target.value);
});

// 2 MAIL FUNCTION
function MAILFUNCTION(valeur) {
  if (valeur.match(/^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/i)) {
    mailAlert.textContent = "";
    mailAlert.classList.remove("alertRouge");
    inpMail.classList.remove("borderRouge");
    inpMail.classList.add("borderVerte");
    email = valeur;
  } else {
    mailAlert.classList.add("alertRouge");
    mailAlert.textContent = "your mail's not valid";
    inpMail.classList.remove("borderVerte");
    inpMail.classList.add("borderRouge");
  }
}

inpMail.addEventListener("input", (e) => {
  console.log(e.target.value);
  MAILFUNCTION(e.target.value);
});

// 3 PASSWORD FUNCTION + CONFIRM
function PASSWORDFUNCTION(valeur) {
  const remove = passwordAlert.classList.remove;
  const add = passwordAlert.classList.add;

  if (valeur.length <= 5) {
    passwordAlert.classList.remove("barreOrange");
    passwordAlert.classList.remove("barreVerte");
    passwordAlert.classList.add("barreRouge");
    inpPassword.classList.remove("borderVerte");
    inpPassword.classList.remove("borderOrange");
    inpPassword.classList.add("borderRouge");
    password = "";
  } else if (valeur.length > 5 && valeur.length <= 9) {
    passwordAlert.classList.remove("barreRed");
    passwordAlert.classList.remove("barreVerte");
    passwordAlert.classList.add("barreOrange");
    inpPassword.classList.remove("borderVerte");
    inpPassword.classList.remove("borderRouge");
    inpPassword.classList.add("borderOrange");
    password = "";
  } else if (valeur.length > 9 && valeur.length <= 15) {
    passwordAlert.classList.remove("barreOrange");
    passwordAlert.classList.remove("barreRed");
    passwordAlert.classList.add("barreVerte");
    inpPassword.classList.remove("borderOrange");
    inpPassword.classList.remove("borderRouge");
    inpPassword.classList.add("borderVerte");
    password = valeur;
  }
}

inpPassword.addEventListener("input", (e) => {
  console.log(e.target.value);
  PASSWORDFUNCTION(e.target.value);
});

// 4 CONFIRM FUNCTION
function CONFIRMFUNCTION(valeur) {
  confirmpassword = valeur;
  if (confirmpassword == password) {
    inpConfirm.classList.remove("borderRouge");
    inpConfirm.classList.add("borderVerte");
  } else {
    inpConfirm.classList.add("borderRouge");
    inpConfirm.classList.remove("borderVerte");
  }
}

inpConfirm.addEventListener("input", (e) => {
  console.log(e.target.value);
  CONFIRMFUNCTION(e.target.value);
});
