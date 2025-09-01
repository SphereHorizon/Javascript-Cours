/******************************************************
 * 📘 COURS JEST - Tests en JavaScript
 ******************************************************/

/******************************************************
 * 1. Installation de Jest
 ******************************************************/
// Dans ton terminal :
//   npm init -y                  → crée package.json si pas déjà là
//   npm install --save-dev jest  → installe Jest en mode dev

// Ensuite, dans ton package.json, ajoute :
/*
  "scripts": {
    "test": "jest",
    "test:coverage": "jest --coverage"
  }
*/

/******************************************************
 * 2. Code à tester
 ******************************************************/
// Exemple dans add.js
// function add(a, b) {
//   return a + b;
// }
// module.exports = add;

/******************************************************
 * 3. Test avec Jest
 ******************************************************/

// On importe la fonction à tester
const add = require("./add");

// Premier test
test("additionne 2 + 3 = 5", () => {
  expect(add(2, 3)).toBe(5); // ✅ OK si résultat = 5
});

// Exemple d’un autre test qui échouera
test("additionne 1 + 1 ≠ 3", () => {
  expect(add(1, 1)).not.toBe(3); // ✅ OK car 2 n’est pas 3
});

/******************************************************
 * 4. Lancer les tests
 ******************************************************/
// Dans le terminal :
//   npm test
//
// Résultat attendu :
//   ✓ additionne 2 + 3 = 5
//   ✓ additionne 1 + 1 ≠ 3
//
// Si un test échoue, Jest le montre en rouge.

/******************************************************
 * 5. Coverage (couverture de code)
 ******************************************************/
// Pour voir combien de ton code est testé :
//   npm run test:coverage
//
// Cela génère un rapport (coverage/index.html).
// Tu peux l’ouvrir dans ton navigateur pour voir :
//   - % de fonctions testées
//   - % de lignes testées
//   - Les parties de ton code non testées
//
// Exemple de sortie dans la console :
//
// -------------------|---------|----------|---------|---------|
// File               | % Stmts | % Branch | % Funcs | % Lines |
// -------------------|---------|----------|---------|---------|
// All files          |   100%  |    100%  |   100%  |   100%  |
// -------------------|---------|----------|---------|---------|

/******************************************************
 * 🚀 Récapitulatif
 ******************************************************/
//
// 1. Installer Jest : npm install --save-dev jest
// 2. Ajouter dans package.json : "test": "jest"
// 3. Créer ton fichier à tester (ex: add.js)
// 4. Créer un fichier .test.js pour écrire tes tests
// 5. Lancer : npm test
// 6. Vérifier la couverture : npm run test:coverage
//
