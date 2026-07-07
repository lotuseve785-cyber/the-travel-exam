import {
  selectCountry,
  flag,
} from "./variables.js";
//----------------------------------------//
export function getCountry() {
  const countryName =
    selectCountry.options[selectCountry.selectedIndex].text;
  const countryCode = selectCountry.value.toLowerCase();
  flag.src = `https://flagcdn.com/w80/${countryCode}.png`;

  document.getElementById("selected-country-name").textContent = countryName;
  document.getElementById("selected-city-name").textContent = countryCode;
}