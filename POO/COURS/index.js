// -----------------------
// RAPPEL ET METHODE
// -----------------------
const obj = {
  pseudo: "from scraatch",
  ville: "bordeaux",
  age: 24,
  //premiee maniere pour faire une METHODE
  direBonjour() {
    // voici une methode, pareil qu'une fonction sauf qu'on ne met pas function au  debut
    console.log(`bonjour je suis ${this.pseudo}`); //this.pseudo = obj.pseudo
  },

  // deuxieme maniere ( MIEUX ) pour faire une METHODE
  direBonjour2: function () {
    console.log(`bonjour je suis ${this.pseudo}`); //this.pseudo = obj.pseudo
  },
};
console.log(obj);

//ajouter un objet
obj.age = 24;
obj.pays = "france";
console.log(obj);

//supprimer un objet
delete obj.pays;
console.log(obj);

// modifier un objet : on change juste le paramaetre a modifier
obj.pseudo = "IMRANE";
console.log(obj);

// boucle for pour les objet
for (const key in obj) {
  // key ( clé ) = parametre : pesudo / ville / age ect...
  // pour chaque parametre tu effectuera les chsoes suivantes
  console.log(key); // affiche le parametre
  console.log(obj[key]); // affiche la valeurs du paramtres
  console.log(key + " :" + obj[key]);
}

console.log(obj.direBonjour());
console.log(obj.direBonjour2());

// obtenir les key / clé ( les parametres ) d'un objet et met les mois dans un tableau :
const keys = Object.keys(obj); // recupere moi les keys de obj
console.log(keys);

// obtenir les valeus des keys dans un tableau:
const values = Object.values(obj); // recupere moi les valeus des keys de obj et met les dans un tableau
console.log(values);

// rassembler les keys et leurs valeurs ensemble dans un tableau :
const nestedArray = Object.entries(obj); // rassemble moi les keys de obj et leurs valeurs dans un tableau
console.log(nestedArray);

//fusionner des objects (object 2 et object 3):
const object2 = {
  taille: 1.8,
  rue: " 4 rue FontFace",
  region: "touf",
};

const object3 = {
  age: 34,
  pseudo: "RHE",
  taille: 1.99, // QUAND LA MEME KEYS EST PRESENTES DANS LES DEUX OBJECTS, LORS DE LA FUSION SEUL LA DERNIERE DES DEUX SERA GARDER, ICI object3 et APPELLER APRES object2, LA "taille" DE OBJECT 3 ECRASERA CELLE DE OBJECT 2
};

const fusion = Object.assign({}, object2, object3);
console.log(fusion);

// Empecher toutes modifications dans l'objet ( ajouts, modification, ect...)
const freez = Object.freeze(object2);
object2.tribut = "dta"; // SA NE MARCHERA PAS VU QUE L'OBJET EST FREEZER
object2.region = "tagada";
console.log(freez);

// empeche seulement l'ajout, mais on peut mmodifier l'objet:
const seal = Object.seal(object3);
object3.tribut = "dta"; // SA NE MARCHERA PAS VU QUE L'OBJET EST FREEZER
object3.region = "tagada";
object3.taille = "2.90";
console.log(seal);

//---------------------------------
// CONSTRUIRE DES OBJECT: PERMET DE FACILITER LA CONSTRUCION D'OBJECT, SURTOUT QUAND ON A PLUSIEURS OBJET A CONSTRUIRE, UTILE QUAND ON VEUT FAIRE UN MEME OBJET POUR PLUSIEURS FOIS :
//---------------------------------

// 1. PREMIERE MANIERE : FUNCTION CONSTRUCTOR
function MethUser1(pseudo, ville) {
  this.pseudo = pseudo;
  this.ville = ville;
  this.getCity = function () {
    console.log(`${this.pseudo} habite au ${this.ville}`);
  };
}

const User1 = new MethUser1("imrane", "maroc"); // "new" = voici un nouvel utilisateur pour l'objet USER
const User2 = new MethUser1("ismail", "rabat");
const User3 = new MethUser1("sarah", "saudi");
const User4 = new MethUser1("mael", "tunss");
const User5 = new MethUser1("sa'd", "marrakech");

console.log(User1.getCity());
console.log(User2.getCity());
console.log(User3.getCity());
console.log(User4.getCity());
console.log(User5.getCity());

// 2. DEUXIEME MANIERE : FACTORY FUNCTION
function MethUser2(pseudo, ville, age) {
  return {
    pseudo,
    ville,
    age,
  };
}

const User6 = MethUser2("imra", "casa", 24);
console.log(User6);

// 3. troisieme maniere : CLASS : LE PLUS UTILISER
// A SAVOIR : // LES PROTOTYPES ( en gros se sont les fonctions qu'on ajoute ) : par exemple dans "array.toLocalString()", .toLocalString() est un prototype, pareil pour Math.random(), ou .delete() , ou encore .filter(), ou .map(), ect...
// LES PROTOTYPES C'EST PAREIL QUE LES METHODES OU QUE LES FONCTIONS C'EST LE MEME PRINCIPES
// LE MIEUX C'EST D'AJOUTER LES FUNCTIONS VIA Object.assign, parce que c'est plus rapide que de les mettre direct dans la class
class Utilisateur {
  constructor(pseudo, ville, pays, region) {
    this.pseudo = pseudo;
    this.ville = ville;
    this.pays = pays;
    this.region = region;
  }

  // 1ere facons: mettre directement les FUNCTION / PROTOTYPE / METHODE dans la class
  getPays = function () {
    console.log(`${this.pseudo} habite à ${this.pays} `);
  };
}
// 2eme façon ajouter une function / prototype / methode dans la class
Utilisateur.prototype.sayVille = function () {
  console.log(`${this.pseudo} se trouve dans la ville de ${this.ville}`);
};

// 3emme façons ( la meilleur ) ajouter plusieurs function / prototype / methode dans la class
Object.assign(Utilisateur.prototype, {
  methode1() {
    console.log(`je m'appelle ${this.pseudo}`);
  },
  methode2() {
    console.log(`et j'habite à ${this.region}`);
  },
});
const user7 = new Utilisateur("Samia", "Lyon", "france", "aquitane");
const user8 = new Utilisateur("'ali'", "Saudi", "arabie", "mosque");
const user9 = new Utilisateur("moussa", "Medine", "arabie", "mosque");
const user10 = new Utilisateur("omar", "Riyad", "arabie", "mosquee");
const user11 = new Utilisateur("Moss'ab", "BAHRAYN", " al bahrayn", " mosque");

console.log(user7);
console.log(user8);
console.log(user9);
console.log(user10);
console.log(user11);
console.log(user7.getPays());
console.log(user8.getPays());
console.log(user9.getPays());
console.log(user10.getPays());
console.log(user11.getPays());
console.log(user7.sayVille());
console.log(user8.sayVille());
console.log(user9.sayVille());
console.log(user10.sayVille());
console.log(user11.sayVille());
console.log(user11.methode1());
console.log(user11.methode2());

// -----------------------
// L'HERITAGE : PAS TRES UTILISER EN JS, PLUS EN PHP
// -----------------------

class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  saySomething = function () {
    console.log(`je suis un animal et je m'appelle ${this.name}`);
  };
}

class Cat extends Animal {
  // LE EXTENDS PERMET A CE QU'UNE CLASS HERITE,  EN PLUS DE CE QU'ONT VA LUI DONNER COMME OBJET, D'UNE AUTRE CLASS
  run = function () {
    console.log(`${this.name} à ${this.age} ans`);
  };
}
class Ours extends Animal {
  // LE EXTENDS PERMET A CE QU'UNE CLASS HERITE,  EN PLUS DE CE QU'ONT VA LUI DONNER COMME OBJET, D'UNE AUTRE CLASS
  hibernation = function () {
    console.log(` l'${this.name} hiberne`);
  };
}

const chat1 = new Cat("minou", 2);
console.log(chat1.run());
