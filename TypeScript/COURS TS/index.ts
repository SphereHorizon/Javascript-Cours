// INITIALISATION : tsc --init => permet d'avoir un fichier tsconfig.json
// COMPILER TYPESCRIPT EN JS : TERMINAL : tsc index.ts => sa transformera le fichier en index.js
// tsc -w => permet de compiler automatiquement a chaque sauvegarde et d'afficher dans la console les erreurs
// dans l'html on met juste <script src="index.js"></script>

//
// I-NUMBER
// Premiere facon de declarer une variable :
// 1. SI ON A DEJA LA VALEUR? LA VAIRABLE PRENDRA AUTOMATIQUEMENT SON TYPE
let num = 1;
num = "sfzefe"; // ne marche pas , car le type de num est "number"

// 2. SOIT ON LUI DIT A QUELLE TYPE IL APPARTIENT SI ON A PAS ENCORE DE VALEUR
let num2: number; // permet de declarer que cette variable ne peut etre qu'un number
num2 = 5;
num2 = "sdf"; // ne marche pas

// 3. SI ON A PAS ENCORE DE VALEUR MAIS QUE SA PEUT ETRE PLUSIEURS TYPE ON FAIT :
let variable: string | number;
variable = "tesr";
console.log(variable);
variable = 5;
console.log(variable);

// II- TABLEAUX
// 1. SOIT ON DONNE DIRECTEMENT UNE VALEUR, LE TABLEAU PRENDRA LE TYPE DE LA VALEUR DONNER
let arr = ["cheval", "chien", "poisson ", 2]; // [0] ET [1] ET [2] SERONT QUE DES STRING et [3] sera un number
// 2. SOIT ON DECLARE DIRECT LE TYPE DE DONNER QU'IL Y'AURA DANS LE TABLEAUX
let tableau: number[] = []; // que des number
tableau.push(5);
tableau.push(10);
tableau.push(15);
console.log(tableau);

// 3. SI ON A PAS LES VALEURS, MAIS QU'ON LE(S) TYPE(S) QU'ON VEUT:
let tab: (number | boolean)[] = [];
tab.push(4);
tab.push(true);
tab.push(false);
console.log(tab);

// III- OBJET
// 1. SOIT ON CREE DIRECTEMENT L'OBJET, IL PRENDRA LE TYPE DES VALEURS DONNEES
let player = {
  name: "sacha",
  age: 10,
  isMarried: false,
};

player.name = 19; // ne marche pas
player.isMarried = "oui"; // ne marche pas

// 2. SOIT ON DECLARE UN TYPE POUR L'OBJET, DEUX DE MANIERE
//2.1 : LES INTERFACES : UN PEU COMME LES METHODES
// A SAVOIR, SI DANS joueur on ne met pas isMarried par exemple, sa renverra une erreur, parce qu'il sera manquant. Si isMarried risque de ne pas avoir de valeur ou d'etre undefined on met "?" devant la clé de objet concerné, "?" veut soit dire : "cette clé peut exister ou etre undefined" (ex: boolean | undefined) ou "cette clé peut exister ou ne pas exister"

interface PLAYER {
  name: string;
  age: number;
  isMarried?: boolean;
}

const joueur: PLAYER = {
  name: "sacha",
  age: 10,
};

//2.2 LES CLASSES:
class Employer {
  nom: string;
  age: number;
  status: boolean | undefined;
  constructor(nom: string, age: number, admin?: boolean) {
    this.nom = nom;
    this.age = age;
    this.status = admin;
  }
}

const employer1 = new Employer("sacha", 19); // precise qu'il manqueun argument pour admin, si ne veut pas de status on met "?" devant admin
console.log(employer1);

// IV- FONCTIONS
function SayName(name?: string) {
  console.log(`Bonjour ${name}`);
}

SayName("imrane");

function ageDuCapitaine(age: number | string, size?: number): number {
  // apres la paranthese des parametres : "void" = on n'attend que sa ne retourne rien / "number" = on attend a ce que return renvoie un number / "number | boolean" = on attent a ce que sa retourne soit un number ou un boolean, ect...
  if (size) {
    console.log(`La taille du capitaine est de ${size}cm`);
  } else {
    console.log(`Le capitaine est agé de ${age} ans`);
  }
  return age;
}

// V. TUPLES => TABLEAUX dans les objets
interface User {
  name: string;
  attributes: [string, number, boolean];
}

const user1: User = {
  name: "imrane",
  attributes: ["developer", 30, true],
};

// VI. ENUMS permet de definir une liste de constante, tres utile pour les classe si on veut faire ADMIN, USER, ect...
enum STATUS {
  ADMIN, // vaut 0
  USER, // vaut 1
  GUEST, // vaut 2
}

interface USER {
  name: string;
  age: number;
  status: STATUS; // faudra preciser que status a pour type l'enum STATUS
}

const user: USER = {
  name: "mal",
  age: 24,
  status: STATUS.ADMIN,
};

console.log(user);

//
enum STATUS2 {
  ADMIN = "Admin",
  USER = "User",
  GUEST = "Guest",
}

interface USER2 {
  name: string;
  age: number;
  status: STATUS2;
}

const user2: USER2 = {
  name: "mal",
  age: 24,
  status: STATUS2.ADMIN,
};

console.log(user2);
