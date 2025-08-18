// PARAMETRE

class Quiz {
  constructor(allquestions) {
    this.allquestions = allquestions;
    this.score = 0;
    this.progress = 0;
  }

  Restart() {
    this.score = 0;
    this.progress = 0;
  }

  QuestionActuel() {
    return this.allquestions[this.progress];
  }

  passerAlaQuestionSuivante() {
    this.progress++;
  }

  verifierReponse(userchoise) {
    if (this.QuestionActuel().isTheGoodAnswer(userchoise) === true) {
      this.score++;
    }
  }

  TotalScore() {
    return this.score;
  }

  EstTerminé() {
    return this.progress >= this.allquestions.length;
  }
}

class Question {
  constructor(question, choise, goodAnswer) {
    this.question = question;
    this.choise = choise;
    this.goodAnswer = goodAnswer;
  }

  isTheGoodAnswer(userchoise) {
    return userchoise === this.goodAnswer;
  }
}

const All = [
  new Question(
    " quelle est la methode javascript permettant de filtrer les elements d'un tableau,",
    ["index.map", "map()", "filter()", "reduce"],
    "filter()"
  ),
  new Question(
    "quelle methofe permet de veririfier si un element est juste en javascript",
    ["isNan()", "includes()", "findIndex()", "isOdd"],
    "includes()"
  ),
  new Question(
    " quelle methode transforme du Json en un objet javascritp ?",
    ["JSON.parse()", "JSON.stringyfy()", "JSON.object()", "JSON.toJS"],
    "JSON.parse()"
  ),
  new Question(
    "Quelle objet permet d'arrondir à l'entier le plus proche",
    ["Math.ceil()", "Math.floor", "Math.random", "Math.around()"],
    "Math.random()"
  ),
];

const Quiz1 = new Quiz(All);
console.log(Quiz1.allquestions);

const question = document.querySelector("#question");
const response1 = document.querySelector("#btn1");
const response2 = document.querySelector("#btn2");
const response3 = document.querySelector("#btn3");
const response4 = document.querySelector("#btn4");
const progression = document.querySelector("#p2");
const scoreFinal = document.querySelector("#score");
const btns = document.querySelectorAll("button");
const ul = document.querySelector("#container2");
const div = document.querySelector(".Quiz");

console.log(btns);

console.log(response1);

// reponse1.textContent = Quiz1.allQuestions[0].question;

function display(ques, res1, res2, res3, res4, progress, score) {
  nombreQuestion = Quiz1.allquestions.length;
  question.textContent = ques;
  response1.textContent = res1;
  response2.textContent = res2;
  response3.textContent = res3;
  response4.textContent = res4;
  progression.textContent = `Question ${progress + 1} sur ${nombreQuestion}`;
  scoreFinal.textContent = `Score ${score}/${nombreQuestion}`;
}

function FinalScore(score) {
  question.textContent = "";
  ul.textContent = "";
  scoreFinal.textContent = `Score ${score}/4`;
  scoreFinal.style.fontSize = "2rem";
  scoreFinal.style.fontWeight = "bold";
  scoreFinal.style.color = "var(--color3)";
}

// CODE
window.addEventListener("load", () => {
  display(
    Quiz1.allquestions[0].question,
    Quiz1.allquestions[0].choise[0],
    Quiz1.allquestions[0].choise[1],
    Quiz1.allquestions[0].choise[2],
    Quiz1.allquestions[0].choise[3],
    Quiz1.progress,
    Quiz1.score
  );
});

let UserChoise;
console.log(Quiz1.QuestionActuel());

btns.forEach((buttons) => {
  buttons.addEventListener("click", (e) => {
    console.log(buttons.textContent);
    UserChoise = buttons.textContent;
    console.log(UserChoise);
    Quiz1.verifierReponse(UserChoise);
    Quiz1.passerAlaQuestionSuivante();
    if (Quiz1.EstTerminé()) {
      FinalScore(Quiz1.TotalScore());
    } else {
      q = Quiz1.QuestionActuel();
      display(
        q.question,
        q.choise[0],
        q.choise[1],
        q.choise[2],
        q.choise[3],
        Quiz1.progress,
        Quiz1.score
      );
    }
  });
});
