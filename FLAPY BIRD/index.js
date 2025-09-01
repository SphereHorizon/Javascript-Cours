const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const BestScoreSpan = document.getElementById("best-score");
const currentScoreSpan = document.getElementById("current-score");
// class IMAGE {
//   constructor(back, flappy1, flappy2, flappy3, pipeNorth, pipeSouth) {
//     this.back =
//   }
// }

// // GENERAL SETTINGS
// ball = new Image();
// ball.src = "./img/ball.png";

// back = new Image();
// back.src = "./img/flappy-back.png";

// pipe = new Image();

img = new Image();
img.src = "./img/flappy-bird-set.png";

// GAME'S SETTINGS
const gravity = 0.6;
const speed = 7;
const birdWidth = 51;
const birdHeight = 36;
const jump = -11.5;
const cTengh = canvas.width / 10;
let index = 0;
let velocity = 0;
let BestScore = 0;
let Score = 0;
let flyHeightInit = canvas.height / 2 - birdHeight / 2;
let flyHeight = canvas.height / 2 - birdHeight / 2;
let flyWidthGameStop = canvas.width / 2 - birdWidth / 2;
let flyWidthGameStart = canvas.width / 4 - birdWidth / 2;
let gameplaying = false;
const birdImg = [0, birdHeight * 1, birdHeight * 2];

//PIPES SETTINGS
const pipeHeight = 480;
const pipesWidth = 78;
const pipeX = {
  pipeX1: canvas.width,
  pipeX2: canvas.width * 2 - pipesWidth,
};

const pipesY = {
  pipeY1: [-canvas.height / 1.4, canvas.height / 2.5],
  pipeY2: [-canvas.height / 1.8, canvas.height / 1.8],
  pipeY3: [-canvas.height / 3, canvas.height / 1.25],
  pipeY4: [-canvas.height / 4.2, canvas.height / 1.1],
  pipeY5: [-canvas.height / 3.4, canvas.height / 1.3],
  pipeY6: [-canvas.height / 2, canvas.height / 1.9],
  pipeY7: [-canvas.height / 6, canvas.height / 1.1],
  pipeY8: [-canvas.height / 1.4, canvas.height / 3],
  pipeY9: [-canvas.height / 1.6, canvas.height / 2.4],
};
let xAxies;
const RANDOM = [pipesY.pipeY1, pipesY.pipeY2, pipesY.pipeY3, pipesY.pipeY4];
let randomIndex = Math.floor(Math.random() * RANDOM.length);
let NewRandomValue1 = RANDOM[Math.floor(Math.random() * RANDOM.length)];
let NewRandomValue2 = RANDOM[Math.floor(Math.random() * RANDOM.length)];
const PIPES = [
  [510, 432, pipeX.pipeX1, NewRandomValue1, pipeX.pipeX1],
  [510, 432, pipeX.pipeX2, NewRandomValue2, pipeX.pipeX2],
];

// DISPLAY FUNCTION
function display() {
  index++;
  ctx.drawImage(
    // FOND1
    img,
    0,
    0,
    431,
    768,
    -(((index * speed) / 3) % 431),
    0,
    canvas.width,
    canvas.height
  );
  ctx.drawImage(
    // FOND2
    img,
    0,
    0,
    431,
    768,
    -(-431 + (((index * speed) / 3) % 431)),
    0,
    canvas.width,
    canvas.height
  );

  if (gameplaying === true) {
    velocity += gravity;
    flyHeight += velocity;
    // console.log(flyHeight);
    ctx.drawImage(
      img,
      433,
      birdImg[index % 3],
      birdWidth,
      birdHeight,
      flyWidthGameStart,
      flyHeight,
      birdWidth,
      birdHeight
    );
    // console.log(flyHeight);
    PIPES.map((element) => {
      xAxies = element[2];
      element[2] -= speed / 2;

      function RESET() {
        gameplaying = false;
        flyHeight = flyHeightInit;
        index = 0;
        velocity = 0;
        currentScoreSpan.textContent = 0;
        Score = 0;
        setTimeout(() => {
          PIPES[0][2] = canvas.width;
          PIPES[1][2] = canvas.width * 2 - 78;
          element[3] = RANDOM[Math.floor(Math.random() * RANDOM.length)];
        }, 10);
      }

      let bird = {
        x: flyWidthGameStart,
        y: flyHeight,
        width: birdWidth,
        height: birdHeight,
      };

      let pipeDown = {
        x: xAxies,
        y: element[3][0],
        width: pipesWidth,
        height: pipeHeight,
      };
      let pipeUp = {
        x: xAxies,
        y: element[3][1],
        width: pipesWidth,
        height: pipeHeight,
      };

      function isCollding(rect1, rect2) {
        return !(
          rect1.x + rect1.width < rect2.x ||
          rect1.x > rect2.x + rect2.width ||
          rect1.y > rect2.y + rect2.height ||
          rect1.y + rect1.height < rect2.y
        );
      }

      if (
        isCollding(bird, pipeDown) ||
        isCollding(bird, pipeUp) ||
        flyHeight <= 36 ||
        flyHeight >= canvas.height
      ) {
        RESET();
      }

      if (element[2] <= -pipesWidth) {
        element[2] = canvas.width * 1.5;
        element[3] = RANDOM[Math.floor(Math.random() * RANDOM.length)];
        if (Number(BestScoreSpan.textContent) > Score) {
          Score++;
          currentScoreSpan.textContent = Score;
        } else {
          BestScore++;
          Score++;
          currentScoreSpan.textContent = Score;
          BestScoreSpan.textContent = BestScore;
        }
      }

      ctx.drawImage(
        // PIPES DOWN1
        img,
        element[1],
        birdHeight * 3,
        pipesWidth, // pipe's width
        pipeHeight, //  pipe's height
        xAxies,
        element[3][0],
        pipesWidth, // pipe's width on the canva
        pipeHeight // pipe's height on the canva
      );
      ctx.drawImage(
        // PIPES UP1
        img,
        element[0],
        birdHeight * 3,
        pipesWidth, // pipe's width
        pipeHeight, //  pipe's height
        xAxies,
        element[3][1],
        pipesWidth, // pipe's width on the canva
        pipeHeight // pipe's height on the canva
      );
      ctx.fillText(`Bird Y: ${Math.floor(flyHeight)}`, 10, 30);
    });
  } else {
    ctx.drawImage(
      // OISEAU
      img,
      433,
      birdImg[index % 3],
      birdWidth,
      birdHeight,
      flyWidthGameStop,
      flyHeight,
      birdWidth,
      birdHeight
    );
    ctx.font = " bold 25px Courier New, Courier, monospace";
    ctx.fillStyle = "black";
    ctx.fillText(
      `Best Score : ${String(Score)}`,
      canvas.width / 2 -
        ctx.measureText(`Best Score : ${String(Score)}`).width / 2,
      canvas.height / 4
    );
    ctx.font = " bold 25px Courier New, Courier, monospace";
    ctx.fillStyle = "black";
    ctx.fillText(
      "Click to start the game",
      canvas.width / 2 - ctx.measureText("Click to start the game").width / 2,
      canvas.height / 1.4
    );
  }

  window.requestAnimationFrame(display);
}

img.onload = display();
window.onclick = () => {
  gameplaying = true;
};
window.addEventListener("keypress", (e) => {
  if (e.code === "Space") {
    velocity = jump;
  }
});
