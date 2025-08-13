const base_url =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

let dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector(".btn");
const fromcurr = document.querySelector(".form select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Dropdown fill
for (let select of dropdowns) {
  for (let currcode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currcode.toUpperCase();
    newOption.value = currcode.toLowerCase();

    if (select.name === "from" && currcode === "USD") {
      newOption.selected = true;
    } else if (select.name === "to" && currcode === "INR") {
      newOption.selected = true;
    }

    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateflag(evt.target);
  });
}

// Flag update
const updateflag = (element) => {
  let currcode = element.value;
  let countrycode = countryList[currcode.toUpperCase()];
  let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newsrc;
};

// Main function to update rate
async function updateExchangeRate() {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  const URL = `${base_url}/${fromcurr.value}.json`;
  let response = await fetch(URL);
  let data = await response.json();
  let rate = data[fromcurr.value][tocurr.value];
  let finalamount = (amtVal * rate).toFixed(2);
  msg.innerText = `${amtVal} ${fromcurr.value.toUpperCase()} = ${finalamount} ${tocurr.value.toUpperCase()}`;
}

// Page load pe call
updateExchangeRate();

// Button click pe call
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});
