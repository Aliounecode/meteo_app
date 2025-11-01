const apiKey = "d216856f934f2ba7b878c36533c4e8d0";
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weather-icon");
const errorMessage = document.getElementById("error-message");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) {
    errorMessage.textContent = "⚠️ Veuillez entrer un nom de ville.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`;

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Ville non trouvée !");
      }
      return response.json();
    })
    .then((data) => {
      errorMessage.textContent = "";
      cityName.textContent = data.name;
      temperature.textContent = `🌡️ ${data.main.temp.toFixed(1)}°C`;
      description.textContent = data.weather[0].description;
      const iconCode = data.weather[0].icon;
      weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
      weatherIcon.style.display = "inline";
    })
    .catch((error) => {
      errorMessage.textContent = "❌ " + error.message;
      cityName.textContent = "";
      temperature.textContent = "";
      description.textContent = "";
      weatherIcon.style.display = "none";
    });
});
