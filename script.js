const searchForm = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-input");
const cityNameEl = document.querySelector(".city-name");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const typedCity = cityInput.value.trim();
  if (typedCity) {
    cityNameEl.textContent = typedCity;
  }
});
