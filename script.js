const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

const dropdown = document.querySelectorAll(".dropdown select");

const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
let msg = document.querySelector(".msg")

window.addEventListener("load", () => {
  updateExchangeRate();
})



for (let select of dropdown) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.value = currCode;
    newOption.innerText = currCode;
    if (select.name === 'from' && currCode === 'USD') {
      newOption.selected = "selected";
    } else if (select.name === 'to' && currCode === 'INR') {
      newOption.selected = true;
    }

    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
    updateExchangeRate();
  })
}

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

  let img = element.parentElement.querySelector("img");

  img.setAttribute("src", newSrc);
};


btn.addEventListener("click",  (evt) => {
  evt.preventDefault();
  updateExchangeRate();

});

const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtValue = amount.value;
  if (amtValue === "" || amtValue < 1) {
    amtValue = "1";
    amount.value = 1;
  }


  const URL = `${BASE_URL}${fromCurr.value.toLowerCase()}.json`;
  console.log(URL);
  let response = await fetch(URL);
  let data = await response.json();
  let exchangeRate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

  let finalAmount = amtValue * exchangeRate;
  msg.innerText = `${amtValue} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`

}