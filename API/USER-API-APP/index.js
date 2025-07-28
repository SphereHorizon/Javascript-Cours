let array = [];
async function ApiUser() {
  const res = await fetch("https://randomuser.me/api/?results=10");
  const data = await res.json();
  console.log(data);
  array = data.results;
  console.log(array);
}

async function AFFICHAGE() {
  await ApiUser();
  document.body.innerHTML += array
    .map((element) => {
      return `
    <div>
      <ul>
        <img src="../USER-API-APP/img/R.jpg" alt="" />
        <h3>${element.name.title} ${element.name.last} ${element.name.first}</h3>
        <p>${element.email}</p>
        <p>${element.location.city}, ${element.location.country}</p>
      </ul>
    </div>
    `;
    })
    .join("");
}
AFFICHAGE();
