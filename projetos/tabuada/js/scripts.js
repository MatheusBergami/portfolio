const multiplicationForm = document.querySelector("#form-container");
const numberImput = document.querySelector("#number");
const multiplicationInput = document.querySelector("#reach");
const multiplicationTable = document.querySelector(
  "#multiplication-operations",
);
const multiplicationTitle = document.querySelector(
    "#multiplication-title span"
);

const createTable = (multiplicando, multiplicador) => {
  multiplicationTable.innerHTML = "";
  for (let i = 1; i <= multiplicador; i++) {
    const result = multiplicando * i;

    const template = `<div class = "row">
        <div class = "operation">  ${multiplicando} x ${i} = </div>
        <div class = "result"> ${result}</div>
        </div>`;
    
    const parser = new DOMParser();

    const htmlTemplate = parser.parseFromString(template, "text/html");

    const row = htmlTemplate.querySelector(".row")

    multiplicationTable.appendChild(row)
  }
  multiplicationTitle.innerText = multiplicando;
};

multiplicationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const multiplicando = +numberImput.value;

  const multiplicador = +multiplicationInput.value;

  if (!multiplicando || !multiplicador) return;

  createTable(multiplicando, multiplicador);
});
