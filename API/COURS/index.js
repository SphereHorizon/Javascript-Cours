// ---------
//  FETCH API
// ---------

// On demande (fetch) le fichier texte "data.txt"
fetch("data.txt")
  // Quand on reçoit la réponse, on la transforme en texte brut
  .then((response) => response.text())
  // Ensuite, on affiche le contenu du fichier dans la console
  .then((data) => console.log(data));

// // On demande (fetch) le fichier JSON "settings.json"
fetch("settings.json")
  // Quand on reçoit la réponse, on la transforme en objet JavaScript (grâce à .json())
  .then((response) => response.json())
  // Ensuite, on affiche l'objet JSON dans la console
  .then((data) => console.log(data));

// dans le fetch on peut ajouter un objet qu'on appellera init : fetch("data.json", init);

const init = {
  method: "GET", // LES DIFFERENTES METHODES : CREATE (methode POST), read (methode GET ), update (methode PUT), delete (methode DELETE):
  headers: "myHeaders",
  mode: "cors",
  cache: "default",
};

// STRUCTURE GENERAL D'UN FETCH :
fetch("URL", {
  method: "MÉTHODE_HTTP", // Exemple: "POST" / "GET" / "PUT" / "DELETE"
  headers: {}, // En-têtes HTTP
  body: JSON.stringify("data"), // Corps de la requête (si besoin)
  mode: "cors", // Politique de CORS
  credentials: "include", // Gestion des cookies
  cache: "default", // Politique de cache
})
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error(error));

// CE QUI EST A TAPER DANS LA CONSOLE POUR UN TRAVAILLER AVEC UN SERVEUR DISTANT :
// cd cours =>  npm init => npm init -y => npm i -g json-server => json-server -w db.json (le fichier en question où on va travailler)

const init2 = {
  method: "POST",
  headers: {
    "Content-Type": "aplication/json",
  },
  body: JSON.stringify({
    // PERMET DE TRANSFORMER LES DONNER QU4ON VA LUI PASSER DANS LE FORMAT DEMA?DER, QUI EST LE JSON
    pseudo: "From-Scratch",
    message: "Bonjour",
  }),
  mode: "cors",
  credentials: "same-origin",
};

const init3 = {
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    pseudo: "DEVELOPPEUT ",
    message: "SALUT",
  }),
  mode: "cors",
};

const init4 = {
  method: "DELETE",
  headers: {
    "Content-Type": "application/json",
  },
};
// pour du coup remplacer et supprimer, il faut jaouter l'id du truc à remplacer dans le lien du fetch a la fin : http://localhost:3000/posts/0cad

const formulaire = document.querySelector("form");
const submit = document.querySelector("input");
formulaire.addEventListener("submit", (e) => {
  fetch("http://localhost:3000/posts/0cad", init4).then(() =>
    console.log("dataenvoyé")
  );
});

fetch("db.json")
  .then((res) => res.json())
  .then((data) => console.log(data));

// EXPLICATION DES DIFFERENTES METHODES ----------------------------------------

// ---------
//METHODE GET
//📦 Sert à récupérer des données.
//❌ Pas besoin de body.
// ---------
fetch("https://api.exemple.com/users", {
  method: "GET", // 🔸 Méthode utilisée
  headers: {
    "Content-Type": "application/json", // 🔸 On indique qu’on attend du JSON
  },
  mode: "cors", // 🔸 Autorise les appels entre domaines différents
  cache: "default", // 🔸 Gère le cache (default, reload, no-cache...)
})
  .then((res) => res.json()) // 🔸 On transforme la réponse en JSON
  .then((data) => console.log(data)) // 🔸 On affiche les données
  .catch((err) => console.error(err));

// ---------
//METHODE POST
// 📤 Sert à envoyer/créer une ressource.
// ✅ Nécessite un body.
// ---------
fetch("https://api.exemple.com/users", {
  method: "POST", // 🔸 On crée un nouvel utilisateur
  headers: {
    "Content-Type": "application/json", // 🔸 On envoie du JSON
  },
  body: JSON.stringify({
    // 🔸 Corps de la requête : les données à envoyer
    name: "Imrane",
    age: 25,
  }),
})
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => console.error(err));

// ---------
//METHODE PUT
// 🔁 Sert à remplacer entièrement une ressource existante.
// ✅ Nécessite un body.
// ✅ L’URL doit contenir l’ID de la ressource à remplacer.
// ---------
fetch("https://api.exemple.com/users/123", {
  // 🔸 Remplace entièrement l’utilisateur avec l’ID 123
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Nouveau Nom",
    age: 30,
  }),
})
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => console.error(err));

// ---------
//METHODE PATCH
// 🩹 Sert à modifier partiellement une ressource (pas tout remplacer).
// ✅ Nécessite un body.
// ✅ L’URL contient aussi l’ID.
// ---------

fetch("https://api.exemple.com/users/123", {
  // 🔸 Modifie seulement une partie des infos de l’utilisateur 123
  method: "PATCH",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    age: 31, // 🔸 On ne change que l'âge
  }),
})
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => console.error(err));

//METHODE DELETE
//❌ Sert à supprimer une ressource.
// ❌ Généralement pas besoin de body (juste l’URL avec l’ID).
// ---------
fetch("https://api.exemple.com/users/123", {
  method: "DELETE", // 🔸 On supprime l'utilisateur avec l'ID 123
  headers: {
    "Content-Type": "application/json",
  },
})
  .then((res) => {
    if (res.ok) {
      console.log("Utilisateur supprimé !");
    } else {
      console.log("Erreur lors de la suppression");
    }
  })
  .catch((err) => console.error(err));

// ----------------------------------------------------------

//  L'ASYNCRONE ---------

// les differentes maniere de faire de l'asynchrone => att avant de passer a la suite / att avant de faire ça

// 1. LE SETTIMEOUT : att x secondes avant de faire ça
setTimeout(() => {
  console.log("data");
}, 2000);

// 2.LE THEN DANS LE FETCH: quand ça sera fait, alors (then) tu fait ça, et si c'est fait, alros ( then ) tu fait ça :
fetch("data.txt")
  // Quand on reçoit la réponse, on la transforme en texte brut
  .then((response) => response.text())
  // Ensuite, on affiche le contenu du fichier dans la console
  .then((data) => console.log(data));

// 3. le "async" et "await" dans une function:

async function DATAAWAIT() {
  // async dit à l'ordi " attention c'est une function asynchrone"
  // await = attend que ça sa se fasse avant de passer au reste :
  // on peut pas faire "await setTimoueout()", pour setTimoueat il faut faire "await new Promise((resolve) => {setimout(console.log("efze"); resolve() } )"  / le resolve sert a dire que s'est terlminé apres ça
  await new Promise((resolve) => {
    setTimeout(() => {
      console.log("dataenvoye");
      resolve();
    }, 4000);
  });
  await new Promise((resolve) => {
    setTimeout(() => {
      console.log("dataenvoyeFZEaf");
      resolve();
    }, 4000);
  });

  await fetch("data.txt");
}

DATAAWAIT();

// IMPORTANT :
// NOUVEL METHODE POUR LE FETCH asynchrone => tres utilse, permet à l'ordi d'attendre que le fetch fonctionne avant de passer à la suite:

// GET :
async function fetchGet() {
  const res = await fetch("data.txt");
  const data = await res.txt();
  console.log(data);
}
fetchGet();

//POST:
async function fetchPost() {
  const res = await fetch("db.json", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      body: JSON.stringify({
        name: "ISM",
        age: 2,
        birth: "1998-01-01",
      }),
      mode: "cors",
    },
  });

  const data = await res.json();
  console.log(data);
}

//DELETE:
async function fetchDelete(id) {
  const res = await fetch(`https://api.exemple.com/users/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    mode: "cors",
  });
  const data = await res.json();
  if (res.ok) {
    console.log("utilisateur supprimé");
  } else {
    console.log("ERREUR");
  }
}

// PUT:
async function fetchPut(id) {
  const res = await fetch(`https://api.exemple.com/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: "NEW NAME",
    }),
    mode: "cors",
  });
  const data = await res.json();
  console.log(data);
}

// PATCH:

// JSON
// JSON.stringify() : transforme un objet en chaîne de caractères JSON
// JSON.parse() : transforme une chaîne de caractères JSON en objet JavaScript

// LOCAL.STORAGE
localStorage.data = "je stock de la data";
