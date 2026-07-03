                //events file
//===========================================================
import {
  btnExplore,
  clearSelect,
  selectCountry,
  selectedInfo,
  sectionCard,
  yearSelect,
} from "./variables.js";

import {
  getCountry,
  dataInfo,
  getHolidays,
  eventsData,
  getWeekend,
  getSunTimes,
} from "./api.js";

//======================================================
// data information about country
 // api data information
// event button explore event
btnExplore.addEventListener("click", function () {
  const year = yearSelect.value;
  const countryName =
    selectCountry.options[selectCountry.selectedIndex].text;
  document.getElementById("nameCountry").textContent = countryName;
  selectedInfo.classList.remove("hidden");
  sectionCard.classList.remove("hidden");
  getCountry();
  dataInfo();
});
// clear btn
 clearSelect.addEventListener("click",function () {
  selectedInfo.classList.add("hidden");
 });
 //========================================================