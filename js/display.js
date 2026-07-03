// file display
//===============================================================
// import

import {
  dashboardView,
  holidaysView,
  eventsView,
  weatherView,
  weekendsView,
  currencyView,
  sunView,
  planView,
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
} from "./variables.js";

//-----------------------------------//
function hideAllViews() {
  dashboardView.classList.remove("active");
  holidaysView.classList.remove("active");
  eventsView.classList.remove("active");
  weatherView.classList.remove("active");
  weekendsView.classList.remove("active");
  currencyView.classList.remove("active");
  sunView.classList.remove("active");
  planView.classList.remove("active");
}
holidaysItem.addEventListener("click", function () {
  hideAllViews();
  holidaysView.classList.add("active");

  window.location.hash = "holidays";
});
dashboardItem.addEventListener("click", function () {
  hideAllViews();
  dashboardView.classList.add("active");
    window.location.hash = "dashboard";
});

eventsItem.addEventListener("click", function () {
  hideAllViews();
  eventsView.classList.add("active");
    window.location.hash = "events";
});
weatherItem.addEventListener("click", function () {
  hideAllViews();
  weatherView.classList.add("active");
    window.location.hash = "weather";
});
weekendItem.addEventListener("click", function () {
  hideAllViews();
  weekendsView.classList.add("active");
    window.location.hash = "weekends";
});
currencyItem.addEventListener("click", function () {
  hideAllViews();
  currencyView.classList.add("active");
    window.location.hash = "currency";
});
sunItem.addEventListener("click", function () {
  hideAllViews();
  sunView.classList.add("active");
    window.location.hash = "suntime";
});
planItem.addEventListener("click", function () {
  hideAllViews();
  planView.classList.add("active");
  window.location.hash = "plan";
});
