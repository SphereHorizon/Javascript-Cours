const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  console.log(rect);

  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
  };
}

function draw(e) {
  const actuelPos = getPos(e);
  ctx.lineTo(actuelPos.x, actuelPos.y);
  ctx.stroke();
}

canvas.addEventListener("mousedown", (e) => {
  const start = getPos(e);
  console.log(start);
  ctx.strokeStyle = "rgb(43, 35, 222)";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(start.x, start.y);
  canvas.addEventListener("mousemove", draw);
  canvas.addEventListener("mouseup", () => {
    canvas.removeEventListener("mousemove", draw);
  });
});
refresh.addEventListener("click", (e) => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
