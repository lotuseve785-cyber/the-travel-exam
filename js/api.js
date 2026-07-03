//Api file
//=========================================================

import {
  selectCountry,
  btnExplore,
  selectedInfo,
  clearSelect,
  sectionCard,
  noInfo,
  flag,
  countryNameSelect,
  yearSelect,
  name,
  cardEvent,
  holidayContent,
  weekEndCard,
  lwContent,
  currencyCard,
  amountInput,
  fromCurrency,
  toCurrency,
  convertBtn,
  swapBtn,
} from "./variables.js";

import { displayCurrency } from "./ui.js";
//-------------------------------//
///ApI data country
export async function displayCountry() {
  var response = await fetch("https://date.nager.at/api/v3/AvailableCountries");
  var mydata = await response.json();
  console.log(mydata);
  country(mydata);
}
// function data country display in select
function country(data) {
  let box = "";
  for (let i = 0; i < data.length; i++) {
    box += `
<option value="${data[i].countryCode}">
    ${data[i].name}
</option>
`;
  }
  document.getElementById("global-country").innerHTML = box;
}
//========================================================
                      //holidays
//Api Holidays
async function getHolidays() {
  const countryCode = selectCountry.value;
  const year = yearSelect.value;
  var response = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`,
  );
  var data = await response.json();
  cardsHoliday(data);
}
//display cards holiday
function cardsHoliday(data) {
  let boxHoliday = "";

  data.forEach(function (holiday) {
    const date = new Date(holiday.date);

    const day = date.getDate();

    const month = date.toLocaleString("en-US", {
      month: "short",
    });

    const weekDay = date.toLocaleString("en-US", {
      weekday: "long",
    });

    boxHoliday += `
        <div class="holiday-card">

            <div class="holiday-card-header">
                <div class="holiday-date-box">
                    <span class="day">${day}</span>
                    <span class="month">${month}</span>
                </div>

                <button class="holiday-action-btn">
                    <i class="fa-regular fa-heart"></i>
                </button>
            </div>

            <h3>${holiday.localName}</h3>

            <p class="holiday-name">${holiday.name}</p>

            <div class="holiday-card-footer">
                <span class="holiday-day-badge">
                    <i class="fa-regular fa-calendar"></i>
                    ${weekDay}
                </span>

                <span class="holiday-type-badge">
                    ${holiday.types[0]}
                </span>
            </div>

        </div>
        `;
  });

  document.getElementById("holidays-content").innerHTML = boxHoliday;
}
//====================================================
             //events section
  //Api data Events
async function eventsData() {
const countryCode = selectCountry.value;

  let response = await fetch(
    `https://app.ticketmaster.com/discovery/v2/events.json?apikey=HrFGaIJimIGWQuyYDvowBFgcaiL8kLOE&countryCode=${countryCode}`

  );
  let data = await response.json();
  console.log(data);
  const events = data._embedded?.events || [];
  cardsEvents(events);


};



function cardsEvents(events) {
  let boxEvent = "";

  events.forEach(event => {

    const image = event.images?.[0]?.url;
    const date = event.dates?.start?.localDate;
    const time = event.dates?.start?.localTime;
    const venue = event._embedded?.venues?.[0];

    boxEvent += `
      <div class="event-card">
        <div class="event-card-image">
          <img src="${image}" alt="${event.name}" />

          <span class="event-card-category">
            ${event.classifications?.[0]?.segment?.name || "Event"}
          </span>
        </div>

        <div class="event-card-body">
          <h3>${event.name}</h3>

          <div class="event-card-info">
            <div>
              <i class="fa-regular fa-calendar"></i>
              ${date || "No date"} ${time ? "at " + time : ""}
            </div>

            <div>
              <i class="fa-solid fa-location-dot"></i>
              ${venue?.name || "No venue"}, ${venue?.city?.name || ""}
            </div>
          </div>
        </div>
      </div>
    `;
  });

  document.getElementById("events-content").innerHTML = boxEvent;
};

//=======================================================
                //Api Weather



                //==================================//
                //Weekend section
 async function getWeekend() {
 const year = yearSelect.value;
  const countryCode = selectCountry.value;

  const response = await fetch(
    `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`
  );

  var data = await response.json();

  console.log(data);
  displayLongWeekends(data);
};
function displayLongWeekends(data) {

  let box = "";

  data.forEach((weekend, index) => {

    const start = new Date(weekend.startDate);
    const end = new Date(weekend.endDate);

    const startMonth = start.toLocaleString("en-US", { month: "short" });
    const endMonth = end.toLocaleString("en-US", { month: "short" });

    const message = weekend.needBridgeDay
      ? "Requires taking a bridge day off"
      : "No extra days off needed!";

    const className = weekend.needBridgeDay
      ? "warning"
      : "success";

    const icon = weekend.needBridgeDay
      ? "fa-info-circle"
      : "fa-check-circle";

    box += `
      <div class="lw-card">

        <div class="lw-card-header">

          <span class="lw-badge">
            <i class="fa-solid fa-calendar-days"></i>
            ${weekend.dayCount} Days
          </span>

          <button class="holiday-action-btn">
            <i class="fa-regular fa-heart"></i>
          </button>

        </div>

        <h3>Long Weekend #${index + 1}</h3>

        <div class="lw-dates">
          <i class="fa-regular fa-calendar"></i>
          ${startMonth} ${start.getDate()} - ${endMonth} ${end.getDate()}, ${start.getFullYear()}
        </div>

        <div class="lw-info-box ${className}">
          <i class="fa-solid ${icon}"></i>
          ${message}
        </div>

      </div>
    `;
  });

  document.getElementById("lw-content").innerHTML = box;
};
//==========================//
                 //currency
async function getCurrency() {

  const response = await fetch(
    "https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/latest/USD"
  );

  const data = await response.json();

  console.log(data);

}

async function loadCurrencies() {
  const response = await fetch(
    "https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/latest/USD"
  );

  const data = await response.json();

  const from = document.getElementById("currency-from");
  const to = document.getElementById("currency-to");

  let options = "";

  for (let code in data.conversion_rates) {
    options += `<option value="${code}">${code}</option>`;
  }

  from.innerHTML = options;
  to.innerHTML = options;

  from.value = "USD";
  to.value = "EGP";
}
loadCurrencies();

convertBtn.addEventListener("click", convertCurrency);

async function convertCurrency() {
  const amount = amountInput.value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  const response = await fetch(
    `https://v6.exchangerate-api.com/v6/843423329ce16689f3eb3dbb/pair/${from}/${to}/${amount}`
  );

  const data = await response.json();

  document.querySelector(".conversion-from .amount").textContent = amount;
  document.querySelector(".conversion-from .currency-code").textContent = from;

  document.querySelector(".conversion-to .amount").textContent =
    data.conversion_result.toFixed(2);

  document.querySelector(".conversion-to .currency-code").textContent = to;

  document.querySelector(".exchange-rate-info p").textContent =
    `1 ${from} = ${data.conversion_rate} ${to}`;

  document.querySelector(".exchange-rate-info small").textContent =
    "Live Exchange Rate";
}
const swapBtn = document.getElementById("swap-currencies-btn");

swapBtn.addEventListener("click", () => {
  let temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;
});
document.getElementById("currency-result").style.display = "block";
//=====================================================================