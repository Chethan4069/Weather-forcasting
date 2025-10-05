function handleKeyPress(event) {
    if (event.key === "Enter") {
        fetchWeather();
    }
}

async function fetchWeather() {
    const cityInput = document.getElementById('city');
    const city = cityInput.value.trim();
    if (!city) {
        alert('Please enter a city name.');
        return;
    }

    const apiKey = "04da1fc566701286837d864813a966fd"; // Your API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const weatherInfoDiv = document.getElementById('weatherInfo');
    const weatherIcon = document.getElementById('weatherIcon');
    const weatherMessage = document.getElementById('weatherMessage');
    const locationElem = document.getElementById('location');
    const temperatureElem = document.getElementById('temperature');
    const humidityElem = document.getElementById('humidity');
    const windSpeedElem = document.getElementById('windSpeed');

    // Clear previous results and show loading/initial message
    weatherIcon.style.display = "none";
    weatherIcon.src = ""; // Clear previous icon
    weatherMessage.style.display = "block";
    weatherMessage.innerText = "Fetching weather...";
    locationElem.innerText = "";
    temperatureElem.innerText = "";
    humidityElem.innerText = "";
    windSpeedElem.innerText = "";


    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            weatherMessage.innerText = 'City not found. Please try again.';
            return;
        }

        // Display weather data
        locationElem.innerText = data.name;
        temperatureElem.innerText = `Temperature: ${Math.round(data.main.temp)}°C`;
        humidityElem.innerHTML = `Humidity: ${data.main.humidity}% <img src='images/humidity.png' alt='Humidity' width='20' height='20' style='vertical-align: middle;'/>`;
        windSpeedElem.innerHTML = `Wind Speed: ${data.wind.speed} km/h <img src='images/wind.png' alt='Wind' width='20' height='20' style='vertical-align: middle;'/>`;

        let iconPath = '';
        switch (data.weather[0].main.toLowerCase()) {
            case 'clear':   iconPath = 'images/clear.png'; break;
            case 'clouds':  iconPath = 'images/cloud.png'; break;
            case 'drizzle': iconPath = 'images/drizzle.png'; break;
            case 'rain':    iconPath = 'images/rain.png'; break;
            case 'snow':    iconPath = 'images/snow.png'; break;
            case 'mist':    iconPath = 'images/mist.png'; break; // Added mist
            case 'haze':    iconPath = 'images/mist.png'; break; // Haze can often use mist icon
            default:        iconPath = 'images/clear.png'; // Fallback
        }

        // Update icon and message display
        if (iconPath) {
            weatherIcon.src = iconPath;
            weatherIcon.style.display = "block"; // Show the icon
            weatherMessage.style.display = "none"; // Hide the message
        } else {
            weatherIcon.style.display = "none";
            weatherMessage.style.display = "block";
            weatherMessage.innerText = "Weather data available, but no specific icon found.";
        }
    } catch (error) {
        console.error("Error fetching weather data:", error);
        weatherMessage.innerText = "An error occurred while fetching the weather. Please try again.";
        weatherIcon.style.display = "none";
    }
}