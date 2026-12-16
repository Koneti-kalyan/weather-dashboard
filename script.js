const searchForm = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-input");
const cityNameEl = document.querySelector(".city-name");
const conditionEl = document.querySelector(".condition");
const iconEl = document.querySelector(".weather-icon");
const tempEl = document.querySelector(".current-temp");
const windEl = document.querySelector(".wind-speed");
const humidityEl = document.querySelector(".humidity");

const sampleCities = {
  tadipatri: { condition: "Sunny", icon: "☀️", temp: "34°C", wind: "16 km/h", humidity: "42%" },
  hyderabad: { condition: "Clear Sky", icon: "🌤️", temp: "31°C", wind: "12 km/h", humidity: "48%" },
  bengaluru: { condition: "Partly Cloudy", icon: "⛅", temp: "28°C", wind: "14 km/h", humidity: "62%" },
  chennai: { condition: "Humid & Warm", icon: "☀️", temp: "33°C", wind: "19 km/h", humidity: "74%" }
};

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const typedCity = cityInput.value.trim();
  if (!typedCity) return;

  cityNameEl.textContent = typedCity;
  const data = sampleCities[typedCity.toLowerCase()];

  if (data) {
    conditionEl.textContent = data.condition;
    iconEl.textContent = data.icon;
    tempEl.textContent = data.temp;
    windEl.textContent = data.wind;
    humidityEl.textContent = data.humidity;
  }

  cityInput.value = "";
});
