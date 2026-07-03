













 //-------------------------//
async function dataInfo() {

    const countryCode = selectCountry.value;

  //  const response = await fetch(
   //     `https://restcountries.com/v3.1/alpha/${countryCode}`
  //  );

  ///  const data = await response.json();

    //displayCardInfo(data[0]);
}

 function displayCard(country) {

    document.getElementById("dashboard-country-flag").src =
        country.flags.svg;

    document.getElementById("country-name").textContent =
        country.name.common;

    document.getElementById("country-capital").textContent =
        country.capital[0];

    document.getElementById("country-area").textContent =
        `${country.area.toLocaleString()} km²`;


 }
