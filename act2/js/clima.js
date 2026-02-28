const apiKey = "0a8d364b13d0430cd749644d37a6b1af";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Por favor escribe una ciudad");
        return;
    }

    getWeather(city);
});

async function getWeather(city) {
    try {

        weatherResult.innerHTML = "Cargando...";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`
        );

        if (!response.ok) {
            throw new Error("Ciudad no encontrada");
        }

        const data = await response.json();

        const temperature = data.main.temp;
        const description = data.weather[0].description;
        const country = data.sys.country;

        weatherResult.innerHTML = `
            <h2>${city}, ${country}</h2>
            <p>🌡 Temperatura: ${temperature}°C</p>
            <p>☁ Clima: ${description}</p>
        `;

    } catch (error) {
        weatherResult.innerHTML = `<p>${error.message}</p>`;
    }
}