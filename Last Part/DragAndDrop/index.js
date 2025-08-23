let item;

document.addEventListener("dragstart", (e) => {
  console.log(e.target);

  item = e.target;
});

document.addEventListener("dragover", (e) => {
  e.preventDefault();
});

document.addEventListener("drop", (e) => {
  console.log(e.target.dataset.draggable);

  if (e.target.dataset.draggable === "target") {
    e.preventDefault(e);
    console.log(e);
    e.target.appendChild(item);
  }
});

document.addEventListener("dragend", (e) => {
  item = null;
});
