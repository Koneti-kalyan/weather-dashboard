const sampleWeather = {
  current: {
    city: "Bengaluru",
    condition: "partly cloudy",
    tempC: 28,
    windKmh: 14,
    humidity: 62
  },
  daily: [
    { date: "2026-12-21", condition: "sunny", minC: 21, maxC: 30 },
    { date: "2026-12-22", condition: "partly cloudy", minC: 20, maxC: 29 },
    { date: "2026-12-23", condition: "rain", minC: 19, maxC: 26 },
    { date: "2026-12-24", condition: "rainy", minC: 20, maxC: 27 },
    { date: "2026-12-25", condition: "sunny", minC: 22, maxC: 31 },
    { date: "2026-12-26", condition: "cloudy", minC: 21, maxC: 28 },
    { date: "2026-12-27", condition: "sunny", minC: 21, maxC: 30 }
  ]
};

let unit = "C";

const searchForm = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-input");
const statusMessageEl = document.querySelector(".status-message");
const unitToggleBtn = document.querySelector("#unit-toggle");
const cityNameEl = document.querySelector(".city-name");
const conditionEl = document.querySelector(".condition");
const iconEl = document.querySelector(".weather-icon");
const tempEl = document.querySelector(".current-temp");
const windEl = document.querySelector(".wind-speed");
const humidityEl = document.querySelector(".humidity");
const forecastRowEl = document.querySelector(".forecast-row");

function toFahrenheit(celsius) {
  return Math.round((celsius * 9) / 5 + 32);
}

function formatTemp(celsius) {
  if (unit === "F") {
    return `${toFahrenheit(celsius)}°F`;
  }
  return `${Math.round(celsius)}°C`;
}

function getWeatherEmoji(condition) {
  const normalized = condition.toLowerCase();
  if (normalized.includes("rain")) return "🌧️";
  if (normalized.includes("partly") || normalized.includes("partial")) return "⛅";
  if (normalized.includes("cloud")) return "☁️";
  if (normalized.includes("sun") || normalized.includes("clear")) return "☀️";
  return "🌤️";
}

function updateBackgroundTheme(condition) {
  const normalized = condition.toLowerCase();
  document.body.classList.remove("theme-sunny", "theme-cloudy", "theme-rainy");

  if (normalized.includes("rain")) {
    document.body.classList.add("theme-rainy");
  } else if (normalized.includes("cloud")) {
    document.body.classList.add("theme-cloudy");
  } else {
    document.body.classList.add("theme-sunny");
  }
}

function formatWeekday(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "short"
  });
}

function renderCurrent(data) {
  cityNameEl.textContent = data.city;
  conditionEl.textContent = data.condition;
  iconEl.textContent = getWeatherEmoji(data.condition);
  tempEl.textContent = formatTemp(data.tempC);
  windEl.textContent = `${data.windKmh} km/h`;
  humidityEl.textContent = `${data.humidity}%`;
  updateBackgroundTheme(data.condition);
}

function renderForecast(days) {
  forecastRowEl.innerHTML = days
    .map(
      (day) => `
        <article class="forecast-card">
          <p class="day-name">${formatWeekday(day.date)}</p>
          <p class="forecast-icon" aria-hidden="true">${getWeatherEmoji(day.condition)}</p>
          <p class="temp-range">${formatTemp(day.maxC)} / ${formatTemp(day.minC)}</p>
        </article>
      `
    )
    .join("");
}

function renderDashboard() {
  renderCurrent(sampleWeather.current);
  renderForecast(sampleWeather.daily);
  unitToggleBtn.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";
  unitToggleBtn.setAttribute("aria-pressed", String(unit === "F"));
}

unitToggleBtn.addEventListener("click", () => {
  unit = unit === "C" ? "F" : "C";
  renderDashboard();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const typedCity = cityInput.value.trim();

  if (!typedCity) {
    statusMessageEl.textContent = "Please enter a city name before searching.";
    cityInput.focus();
    return;
  }

  statusMessageEl.textContent = "";
  sampleWeather.current.city = typedCity;
  renderCurrent(sampleWeather.current);
  cityInput.value = "";
});

renderDashboard();
