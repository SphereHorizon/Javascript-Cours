// // class MalisteDeFilm {
// //   constructor() {
// //     this.film = [];
// //   }

// const { use } = require("react");

// //   ajouterFilm(film) {
// //     this.film.push(film);
// //   }

// //   supprimerFilm(film) {}
// // }

// // class Film {
// //   constructor(titre, realisateur, anneeSortie) {
// //     this.titre = titre;
// //     this.realisateur = realisateur;
// //     this.anneeSortie = anneeSortie;
// //     this.vu;
// //   }
// //   AfficherInfos() {
// //     console.log(
// //       `Film : ${this.titre}, realisateur: ${this.realisateur}, annee de sortie : ${this.anneeSortie}`
// //     );
// //   }
// //   marquerCommeVu() {
// //     this.vu = true;
// //   }
// // }

// // const Avengers = new Film("Civil War", "Georges Lucas", 2015);
// // const Batman = new Film("Batman et le Joker", "CArtman", 2023);
// // const BlackPanther = new Film("black et la panther", "BOB", 2015);
// // Avengers.marquerCommeVu();
// // Batman.marquerCommeVu();

// // console.log(Avengers);
// // console.log(Batman);
// // console.log(BlackPanther);
// // //
// // Batman;
// // console.log(Avengers.AfficherInfos());

// //---------------------
// // EXO2
// //---------------------
// class Film {
//   constructor(titre, realisateur, annee) {
//     this.titre = titre;
//     this.realisateur = realisateur;
//     this.annee = annee;
//   }

//   afficherInfos() {
//     console.log(
//       `titre: ${this.titre}, realisateur: ${this.realisateur}, date de sortie: ${this.annee}`
//     );
//   }
// }

// class MalisteDeFilm {
//   constructor() {
//     this.listes = [];
//   }

//   ajouterFilm(film) {
//     this.listes.push(film);
//   }

//   supprimerFilm(film) {
//     this.listes = this.listes.filter((element) => element != film);
//   }

//   afficherTousLesFilms() {
//     this.listes.forEach((element) => element.afficherInfos());
//   }
// }

// const film1 = new Film("Avengers1", "georges lucas", "2010");
// const film2 = new Film("Avengers2", "georges lucas", "2013");
// const film3 = new Film("Avengers3", "georges lucas", "2016");
// const film4 = new Film("Avengers4", "georges lucas", "2023");
// const film5 = new Film("Thor", "bob marlein", "1999");
// const film6 = new Film("captain america", "chikaco", "2017");
// const film7 = new Film("spider man", "gdabata", "2019");

// const film8 = new Film("star wars 1", "georges lucas", "2010");
// const film9 = new Film("star wars 2", "georges lucas", "2013");
// const film10 = new Film("star wars 3", "georges lucas", "2016");
// const film11 = new Film("star wars 4", "georges lucas", "2023");
// const film12 = new Film("star wars 5", "georges lucas", "1999");
// const film13 = new Film("star wars 6", "georges lucas", "2017");
// const film14 = new Film("star wars 7", "georges lucas", "2019");

// const Maliste1 = new MalisteDeFilm();
// Maliste1.ajouterFilm(film1);
// Maliste1.ajouterFilm(film2);
// Maliste1.ajouterFilm(film3);
// Maliste1.ajouterFilm(film4);
// Maliste1.ajouterFilm(film5);
// Maliste1.ajouterFilm(film6);
// Maliste1.ajouterFilm(film7);
// Maliste1.supprimerFilm(film4);
// Maliste1.supprimerFilm(film3);
// Maliste1.supprimerFilm(film2);
// Maliste1.supprimerFilm(film1);
// console.log(Maliste1);
// console.log(Maliste1.afficherTousLesFilms());

// const Maliste2 = new MalisteDeFilm();
// Maliste2.ajouterFilm(film10);
// console.log(Maliste2);

//----------------------
// EXO 3 // this fait référence à l’objet qu’on est en train de créer avec new.
//----------------------

// class MesUSER {
//   constructor() {
//     this.listesUser = [];
//   }
// }

// class USER {
//   constructor(nom, email) {
//     this.nom = nom;
//     this.email = email;
//     this.role = "utilisateur";
//   }

//   sePresenter() {
//     console.log(
//       `je m'appelle ${this.nom}, voci mon adresse email : ${this.email}`
//     );
//   }
// }

// class admin extends USER {
//   constructor(nom, email, gestionnaire) {
//     super(nom, email); //en gros reprend sans qu'on est besoin de retaper this.name et this.email
//     this.role = "admin"; // on ajoute un this.role
//     this.gestionnaire = gestionnaire;
//   }

//   // LES "...utilisateurs" PERMETTENT DE FAIRE EN SORTE QU'ON PUISSE METTRE PLUSIERUS PARAMETRE PARCONTRE DU COUP FAUDRA FAIRE UN FOREACH DANS LE CODE QU'ON VA TAPRE  POUR QUE SA SE FASSE POUR TOUS LES PARAMETRE
//   ajouterUnUtilisateur(...utilisateurs) {
//     utilisateurs.forEach((element) =>
//       this.gestionnaire.listesUser.push(element)
//     );
//   }

//   supprimerUnUtilisateur(...utilisateurs) {
//     utilisateurs.forEach((user) => {
//       this.gestionnaire.listesUser = this.gestionnaire.listesUser.filter(
//         (element) => element != user
//       );
//     });
//   }

//   adminiséUnUtilisateur(...utilisateurs) {
//     utilisateurs.forEach((user) => (user.role = "admin"));
//   }
// }
// const AllUser = new MesUSER();
// const user1 = new USER("mael", "mael@gmail.com");
// const user2 = new USER("sarah", "sarah@gmail.com");
// const user3 = new USER("imrane", "imrane@gmail.com");
// const user4 = new USER("ismail", "ismail@gmail.com");
// const user5 = new USER("ibrahim", "ibrahim@gmail.com");
// const user6 = new USER("mohamed", "mohamed@gmail.com");
// const user7 = new USER("fares", "fares@gmail.com");
// const admin1 = new admin("khalid", "khalid@gmail.com", AllUser);

// console.log(AllUser);
// admin1.ajouterUnUtilisateur(user2, user3, user4, user5);
// console.log(AllUser);

// admin1.supprimerUnUtilisateur(user2, user3, user4, user5);
// console.log(AllUser);
// admin1.adminiséUnUtilisateur(user2, user3, user3);
// console.log(user2, user3, user3);

//----------------------
// EXO 4 :
//----------------------
class bibliotheque {
  constructor() {
    this.listeDesLivres = [];
    this.listeDesMembres = [];
  }

  ajouterUnLivre(...livres) {
    livres.forEach((element) => this.listeDesLivres.push(element));
  }

  ajouterUnMembres(...membres) {
    membres.forEach((element) => this.listeDesMembres.push(element));
  }

  afficherTousLesLivres() {
    this.listeDesLivres.forEach((element) => element.afficherInfo());
  }
  afficherMembres() {
    this.listeDesMembres.forEach((element) => element.afficherInfo());
  }
}

class Livres {
  constructor(titre, auteur) {
    this.titre = titre;
    this.auteur = auteur;
    this.aLaBibili = true;
    this.emprunté = false;
  }

  afficherInfo() {
    console.log(
      `tire du livre : ${this.titre} ; auteur : ${this.auteur} ; disponibilité : ${this.dispo}`
    );
  }
}

class Membre {
  constructor(nom, maBibli) {
    this.nom = nom;
    this.livresEmprunté = [];
    this.maBibli = maBibli;
  }

  emprunterLivre(...livres) {
    livres.forEach((element) => {
      if (element.aLaBibili != true) {
        console.log("le livre a dejà etait emprunté!");
      } else if (this.livresEmprunté.length > 2) {
        console.log("vous avez atteint la limite d'emprunt de livre!");
      } else {
        element.aLaBibili = false;
        element.emprunté = true;
        this.livresEmprunté.push(element);
      }
    });
  }

  rendreLivre(...livres) {
    livres.forEach((element) => {
      this.livresEmprunté = this.livresEmprunté.filter((elm) => elm != element);
      element.aLaBibili = true;
      element.emprunté = false;
    });
  }
}

const GrandeBibliotheque = new bibliotheque();
const membre1 = new Membre("Amine", "Bibli du Rire");
const membre2 = new Membre("Salma", "Bibli du Rire");
const membre3 = new Membre("Imrane", "Bibli du Rire");
const membre4 = new Membre("Sarah", "Bibli du Rire");
const membre5 = new Membre("Fares", "Bibli du Rire");
const livre1 = new Livres("Fleu Noir", "Jean valgean");
const livre2 = new Livres("Fleur Rose", "Jean de la fontaine");
const livre3 = new Livres("Fleu Rouge", "Montpelier");
const livre4 = new Livres("Fleu violette", "Montpelier");

GrandeBibliotheque.ajouterUnMembres(membre1, membre2, membre3, membre4);
GrandeBibliotheque.ajouterUnLivre(livre1, livre2, livre3, livre4);

membre4.emprunterLivre(livre1, livre2, livre3, livre4);
console.log(GrandeBibliotheque);
console.log(membre4);
