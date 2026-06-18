console.log("Script Loaded Successfully");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const description = document.getElementById("description");
const error = document.getElementById("error");

const API_KEY = "8d71f75762a7f6021aba1a9a285886c0";

searchBtn.addEventListener("click", getWeather);
async function getWeather() {
    const city = cityInput.value.trim();
    if (city === "") {
        error.textContent = "Please enter a city name.";
        return;
    }
    try {

        error.textContent = "";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        console.log(data);

        if (data.cod != 200) {
            throw new Error(data.message);
        }

        displayWeather(data);

    } catch (err) {
        console.log(err);
        cityName.textContent = "";
        temperature.textContent = "";
        humidity.textContent = "";
        wind.textContent = "";
        description.textContent = "";
        error.textContent = err.message;
    }
}
function displayWeather(data){

    cityName.textContent =
    `${data.name}, ${data.sys.country}`;

    temperature.textContent =
    `🌡 Temperature: ${data.main.temp}°C`;

    humidity.textContent =
    `💧 Humidity: ${data.main.humidity}%`;

    wind.textContent =
    `🌬 Wind Speed: ${data.wind.speed} m/s`;

    description.textContent =
    `☁ Condition: ${data.weather[0].description}`;
}