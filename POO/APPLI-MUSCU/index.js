const input = document.querySelectorAll(".min, .sec");
const BODY = document.body;
const section = document.querySelector("section");

console.log(section);

// CLASS:
class Exercices {
  constructor(nom, id) {
    this.id = id;
    this.nom = nom;
    this.img = `../APPLI-MUSCU/img/${id}.jpg`;
    this.minute = "00";
    this.seconde = "00";
  }
  isEnd() {
    return min === 0 && sec === 0;
  }
}

class AllExercice {
  constructor(All) {
    this.exercices = [...All];
    this.progress = 0;
  }

  MoveToTheBeggining(id) {
    let IndexId1 = this.exercices.findIndex((exo) => exo.id === id);
    console.log(IndexId1);
    let SaveValue = this.exercices[IndexId1];
    this.exercices.splice(IndexId1, 1);
    this.exercices.unshift(SaveValue);
  }

  MoveToTheEnd(id) {
    let IndexId2 = this.exercices.findIndex((exo) => exo.id === id);
    this.exercices.push(this.exercices[IndexId2]);
    this.exercices.splice(IndexId2, 1);
  }

  DeleteExo(numExo) {
    //OK!
    this.exercices = this.exercices.filter((element) => element.id != numExo);
  }

  NextExo() {
    this.progress++;
  }

  actuelExo() {
    this.exercices[this.progress];
  }

  RestorExo() {
    this.exercices = All;
  }
}

const All = [
  new Exercices("haltere (exo1)", "exo1"),
  new Exercices("boxe (exo2)", "exo2"),
  new Exercices("poids et chaussure (exo3)", "exo3"),
  new Exercices("ensemble de poids (exo4)", "exo4"),
  new Exercices("gang blue (exo5)", "exo5"),
  new Exercices("poids de 20kg (exo6)", "exo6"),
  new Exercices("haltere (exo7)", "exo7"),
  new Exercices("betlberg (exo8)", "exo8"),
];
const Tableau1 = new AllExercice(All);

console.log(Tableau1.exercices.findIndex((exo) => exo.id === "exo7"));
//----------------
// DISPLAY:
//----------------
let i = 0;
let timer;
const display = {
  // FIRST Page ------------------
  FirstPage: function () {
    section.innerHTML = `
        <div class="container">
            <h1>WELCOME</h1>
            <button class = "btnClass" id="StartGame">START</button>
        </div>
    `;
  },

  // CHOISE---------------------
  // TIMER:
  ChoiseCountdown: function (time) {
    time.forEach((element) => {
      element.addEventListener("input", (e) => {
        if (eval(element.value) < 10) {
          element.value = "0" + element.value;
        }
        if ((element.value = "")) {
          alert(`please choise a value for ${element.dataset.id}`);
          element.value = "00";
        }
        console.log(e.target.dataset.id);
        let IndexAll = Tableau1.exercices.findIndex(
          (exo) => exo.id === e.target.dataset.id
        );
        if (e.target.classList[0] === "min") {
          Tableau1.exercices[IndexAll].minute = element.value;
        } else if (e.target.classList[0] === "sec") {
          Tableau1.exercices[IndexAll].seconde = element.value;
        }

        console.log(Tableau1);
      });
    });
  },

  ChoiseStyle: function () {
    // body style
    BODY.style.display = "flex";
    BODY.style.justifyContent = "center";
    BODY.style.alignItems = "center";
    BODY.style.flexDirection = "column";
    BODY.style.marginBottom = "10%";
    BODY.style.gap = "20px";
    // restore btn
    const Restore = document.createElement("button");
    Restore.classList.add("btnClass");
    Restore.textContent = "RESTOR EXERCICES";
    Restore.id = "RestorExo";
    BODY.appendChild(Restore);
    // start btn
    const StartExo = document.createElement("button");
    StartExo.classList.add("btnClass");
    StartExo.id = "StartExo";
    StartExo.textContent = "START";
    BODY.appendChild(StartExo);
    //
  },

  ChoisePage: function () {
    section.innerHTML = Tableau1.exercices
      .map((element) => {
        return `
        <div class="container2">
          <ul class="ul1">
            <ul class="ul2">
              <li><input type="number" data-id="${element.id}" name="" min="0" class="min" value="00" /></li>
              <li><input type="number" data-id="${element.id}" name="" min="0" class="sec" value="00" /></li>
            </ul>
            <li><img class ="img1" src="${element.img}" alt="" /></li>
            <li><p id="${element.id}">${element.nom}</p></li>
            <ul class ="ul3">
              <li><i class="move-beginning" data-id="${element.id}" >&#8617;</i></li>
              <li><i class="delete-exo" data-id="${element.id}" >&#10006;</i></li>
              <li><i class="move-end" data-id="${element.id}" >&#8618;</i></li>
            </ul>
          </ul>
        </div>
        `;
      })
      .join("");
  },

  ChoiseEvent: function () {
    section.addEventListener("click", (e) => {
      if (e.target.classList[0] === "delete-exo") {
        console.log(e.target.dataset.id);
        id1 = e.target.dataset.id;
        Tableau1.DeleteExo(id1);
        console.log(Tableau1);
        console.log(All);
        display.UpdatePageAndInputs();
      } else if (e.target.classList[0] === "move-end") {
        console.log(e.target.dataset.id);
        id2 = e.target.dataset.id;
        Tableau1.MoveToTheEnd(id2);
        // console.log(Tableau1.exercices.findIndex((exo) => exo.id === id2));
        console.log(Tableau1);
        console.log(All);
        display.UpdatePageAndInputs();
      } else if (e.target.classList[0] === "move-beginning") {
        console.log(e.target.dataset.id);
        id3 = e.target.dataset.id;
        console.log(id3);
        Tableau1.MoveToTheBeggining(id3);
        console.log(Tableau1);
        display.UpdatePageAndInputs();
      }
    });

    BODY.addEventListener("click", (e) => {
      if (e.target.id === "RestorExo") {
        Tableau1.RestorExo();
        display.UpdatePageAndInputs();
      }
    });
  },

  UpdatePageAndInputs: function () {
    display.ChoisePage();
    const min = document.querySelectorAll(".min");
    const sec = document.querySelectorAll(".sec");
    console.log(min);
    display.ChoiseCountdown(min);
    display.ChoiseCountdown(sec);
  },

  ChoiseAll: function () {
    display.ChoiseStyle();
    display.UpdatePageAndInputs(); // display.ChoisePage() + display.ChoiseCountdown()
    display.ChoiseEvent();
  },

  //START EXO--------------------
  showExercices: function (id, text) {
    const element = document.querySelector(id);
    element.innerHTML = text;
  },

  StartCountdown: function (value) {
    if (value < 10) {
      value = "0" + value;
    }
    return value;
  },

  StartStyle: function () {
    section.style.display = "flex";
    section.style.justifyContent = "center";
    section.style.alignItems = "center";

    const StopExo = document.createElement("button");
    StopExo.classList.add("btnClass");
    StopExo.id = "StopExo";
    StopExo.textContent = "STOP";
    BODY.appendChild(StopExo);
  },

  StartTheShow: async function () {
    const display = `
        <div class="container3">
          <ul class="ul4">
            <ul class="ul5">
              <li class="minuteur">
                <span class="minute">${Tableau1.exercices[i].minute}</span>:<span class="seconde">${Tableau1.exercices[i].seconde}</span>
              </li>
            </ul>
            <li><img class = "img2" src="${Tableau1.exercices[i].img}" alt="" /></li>
            <li><p class="nomExo" id="${Tableau1.exercices[i].id}">${Tableau1.exercices[i].nom}</p></li>
          </ul>
        </div>
      `;
    section.innerHTML = await display;

    const MinuteSpan = document.querySelector(".minute");
    const SecondeSpan = document.querySelector(".seconde");
    let MinuteNumber = eval(Tableau1.exercices[i].minute) * 60;
    let SecondeNumber = eval(Tableau1.exercices[i].seconde);

    let TotalSeconde = MinuteNumber + SecondeNumber;

    // 1ereMethode
    let x = Math.floor(TotalSeconde / 60);
    let y = Math.floor(TotalSeconde % 60);
    MinuteSpan.textContent = display.StartCountdown(x);
    SecondeSpan.textContent = display.StartCountdown(y);
    // 2eme methoed
    // MinuteSpan.textContent = display.StartCountdown(
    //   Math.floor(TotalSeconde / 60)
    // );
    // SecondeSpan.textContent = display.StartCountdown(
    //   Math.floor(TotalSeconde % 60)
    // );

    //
    timer = setInterval(() => {
      if (TotalSeconde === 0 && i === Tableau1.exercices.length - 1) {
        clearInterval(timer);
        i = 0;
        BODY.removeChild(document.getElementById("StopExo"));
        display.FinalPage();
      } else if (TotalSeconde === 0 && i < Tableau1.exercices.length - 1) {
        clearInterval(timer);
        i++;
        display.StartTheShow();
        display.StartCountdown();
      } else {
        TotalSeconde--;
        // 1ereMethode
        let x = Math.floor(TotalSeconde / 60);
        let y = Math.floor(TotalSeconde % 60);
        MinuteSpan.textContent = display.StartCountdown(x);
        SecondeSpan.textContent = display.StartCountdown(y);
        // 2eme methode
        // MinuteSpan.textContent = display.StartCountdown(
        //   Math.floor(TotalSeconde / 60)
        // );
        // SecondeSpan.textContent = display.StartCountdown(
        //   Math.floor(TotalSeconde % 60)
        // );
      }
    }, 100);
  },

  StartAll: function () {
    display.StartTheShow();
    display.StartCountdown();
    display.StartStyle();
  },

  // FINAL PAGE------------------------

  FinalStyle: function () {},

  FinalPage: function () {
    section.innerHTML = `
    <div class="container">
      <h1>FINISH</h1>
      <button class = "btnClass" id="Restart">RESTART</button>
    </div>
    `;
  },

  GameLogic2: function () {
    BODY.addEventListener("click", (e) => {
      console.log(e.target.id);
      switch (e.target.id) {
        case "StartGame":
          display.ChoiseAll();
          break;
        case "StartExo":
          display.StartAll();
          BODY.removeChild(document.getElementById("StartExo"));
          BODY.removeChild(document.getElementById("RestorExo"));
          break;

        case "StopExo":
          i = 0;
          BODY.removeChild(document.getElementById("StopExo"));
          clearInterval(timer);
          display.ChoiseAll();
          break;

        case "Restart":
          display.ChoiseAll();
          break;
        default:
          break;
      }
    });
  },
};

// display.StartStyle();
// display.StartTheShow();
// display.FirstPage()
//---
// display.ChoiseStyle();
// display.UpdatePageAndInputs(); // display.ChoisePage() + display.ChoiseCountdown()
// display.ChoiseEvent();
//---

//--------------
// GAME LOGIC
//-------------
display.FirstPage();
display.GameLogic2();
//Partie Choise
// console.log(MinuteNumber, SecondeNumber);
